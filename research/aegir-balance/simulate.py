"""Isolated fan-class simulator. All timings and stat conversions are model inputs."""
import heapq
import itertools
import json
import math
import random
from dataclasses import dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CFG = json.loads((ROOT / "balance-config.json").read_text())
SPEC = json.loads((ROOT / CFG["spec"]).read_text())
SKILLS = {row["slot"]: row for row in SPEC["skills"]}
BUFFS = {row["id"]: row for row in SPEC["buffsDebuffs"]}
PASSIVES = SPEC["passiveModel"]
HUMANITY_DATA = json.loads((ROOT.parents[1] / "src/content/classes/aegir-humanity.json").read_text())
HUMANITY = HUMANITY_DATA["resource"]
HUMANITY_COSTS = {int(slot): cost for slot, cost in HUMANITY["skillCosts"].items()}
HOMELAND_ELEGY, = HUMANITY_DATA["items"]["items"]
INSIGHT_REQUIRED = SPEC["skill5"]["requiresInsightStacks"]
INSIGHT_STATS = BUFFS["predators-insight"]["statsPerStack"]
PREY_STATS = BUFFS["preys-smell"]["statsPerStack"]
EQUATION_STATS = BUFFS["equation-break"]["statsPerStack"]
EROSION_STATS = BUFFS["erosion"]["statsPerStack"]
FINISHER = SPEC["skill5"]
SHARED_BURDEN = BUFFS["shared-burden"]
TIDAL = BUFFS["tidal-momentum"]
PRECISION = BUFFS["abyssal-precision"]
HIT_BUFF = BUFFS["advanced-hit-chance"]
EPS = 1e-7

def clamp(x):
    return max(0, min(1, x))

@dataclass
class Auras:
    entries: dict = field(default_factory=dict)

    def get(self, name, t):
        stacks, end = self.entries.get(name, (0, 0))
        return stacks if end > t + EPS else 0

    def apply(self, name, t, duration=None):
        spec = BUFFS[name]
        self.entries[name] = (
            min(spec["maxStacks"], self.get(name, t) + 1),
            t + (spec["durationSeconds"] if duration is None else duration),
        )

@dataclass
class Target:
    auras: Auras = field(default_factory=Auras)
    dot_epoch: int = 0
    forge_stacks: int = 0
    forge_until: float = 0.

    def forge_level(self, t):
        return self.forge_stacks if self.forge_until > t + EPS else 0


@dataclass
class Corruption:
    stacks: int = 0
    end: float = 0.

    def get(self, t):
        if self.end <= t + EPS:
            self.stacks, self.end = 0, 0.
        return self.stacks

    def change(self, t, delta):
        self.stacks = min(SPEC["stack"]["maxStacks"], max(0, self.get(t) + delta))
        self.end = t + SPEC["stack"]["durationSeconds"] if self.stacks else 0.
        return self.stacks


@dataclass
class Ally:
    max_hp: float
    hp: float
    healing_intake: float = 0.
    decay: bool = False
    auras: Auras = field(default_factory=Auras)
    recovery_until: float = 0.
    nuke_healing: float = 0.
    damage_taken: float = 0.
    shared_outgoing_loss: float = 0.

    def heal(self, amount, t):
        if not self.hp or self.decay:
            return 0.
        burden = self.auras.get("shared-burden", t)
        amount *= max(0, 1 + self.healing_intake + SHARED_BURDEN["stats"]["healingIntake"] * burden)
        restored = min(amount, self.max_hp - self.hp)
        self.hp += restored
        return restored

    def recovery_stats(self, t):
        recovery = FINISHER["allyRecovery"]
        return {stat: recovery[stat] if self.recovery_until > t + EPS else 0.
                for stat in ("hitChance", "critChance")}


def phase_for(stacks):
    return 0 if stacks <= 6 else 1 if stacks <= 13 else 2

def hunter_song(stacks):
    return {stat: value
            for threshold in PASSIVES["hunterSongThresholds"]
            if stacks >= threshold["minStacks"]
            for stat, value in threshold.items() if stat != "minStacks"}

def covenant_dr(stacks):
    return max((tier["selfDR"] for tier in PASSIVES["covenantTiers"]
                if stacks >= tier["minStacks"]), default=0)

def coefficient(stacks, insight):
    maximum = SPEC["stack"]["maxStacks"]
    stacks = min(maximum, max(0, stacks))
    insight = min(BUFFS["predators-insight"]["maxStacks"], max(0, insight))
    multiplier = FINISHER["fullInsightMultiplier"] if insight == INSIGHT_REQUIRED else 1
    return FINISHER["baseMultiplierAtFullStacks"] * (stacks / maximum) ** 2 * multiplier

class Combat:
    def __init__(self, scenario=None, seed=None):
        self.o = {**CFG["model"], **(scenario or {})}
        if "base_hp" in self.o:
            self.o["max_hp"] = self.o["base_hp"] * (1 + PASSIVES["endurance"])
        if "natural_hit" in self.o:
            self.o["hit"] = self.o["natural_hit"] + PASSIVES["hitChance"]
        self.rng = random.Random(seed) if seed is not None else None
        self.targets = {}
        self.self_buffs = Auras()
        self.corruption = Corruption()
        self.predator_consumed = 0
        self.predator_until = 0.
        self.tidal_end_stacks = 0
        self.tidal_end_until = 0.
        self.release = None
        self.release_until = 0.
        self.forge_weapon = self.o.get("forge_weapon")
        self.forge_ready = self.forge_until = 0.
        self.forge_rng = random.Random(self.o.get("forge_seed", 17))
        self.uptime_windows = {key: [] for key in ("predator", "erosion", "preys-smell")}
        self.ready = {i: 0. for i in SKILLS}
        self.locked = 0.
        self.hp = self.o["max_hp"]
        self.min_hp = self.hp
        self.damage = 0.
        self.direct = 0.
        self.dot_damage = 0.
        self.dot_ticks = []
        self.pending_dot = []
        self.dot_serial = itertools.count()
        self.allies = [Ally(**ally) for ally in self.o.get("allies", [])]
        self.rows = []
        self.humanity = min(HUMANITY["maximum"], max(HUMANITY["minimum"],
                           self.o.get("initial_humanity", HUMANITY["initial"])))
        self.homeland_elegy_ready = self.o.get("item_ready_at", 0.)
        self.item_uses = []
        self.next_attack = self.o.get("enemy_interval", 1)
        self.burden = []
        self.paid = self.healed = self.incoming = 0.
        self.death_at = None

    def target(self, key, t):
        return self.targets.setdefault(key, Target())

    def kill_target(self, key):
        self.targets.pop(key, None)

    def stat(self, name, t, default=0):
        return self.o.get(name, default) + sum(
            w["stats"].get(name, 0) for w in self.o.get("support_windows", [])
            if w["start"] <= t < w["end"]
        )

    def haste(self, t):
        a = self.self_buffs
        return min(self.o["haste_cap"], self.stat("haste", t)
                   + TIDAL["statsPerStack"]["haste"] * a.get("tidal-momentum", t)
                   + hunter_song(self.corruption.get(t)).get("haste", 0)
                   + EQUATION_STATS["haste"] * a.get("equation-break", t))

    def max_hp(self, t):
        tidal = (self.tidal_end_stacks * FINISHER["tidalConsumption"]["endurancePerStack"]
                 if self.tidal_end_until > t + EPS else 0.)
        baseline = self.o["max_hp"]
        # Approximation for this model's HP calibration. Add END alongside the
        # existing passive, then convert to max HP without granting current HP.
        hearty = self.o.get("hearty_hp_sensitivity", 0.)
        valiance = 1.3 if self.forge_weapon == "Valiance" and t + EPS < self.forge_until else 1.
        return baseline * (1 + hearty) * (1 + tidal / (1 + PASSIVES["endurance"])) * valiance

    def forge_proc(self, slot, t, target):
        # Compare utility traits without modeling proc damage, unknown target
        # HP curves, or conversion of STR/DEX/INT/WIS/LUK to class damage.
        weapon = self.forge_weapon
        if t + EPS < self.forge_ready:
            return
        if weapon == "Valiance" and slot == 1:
            self.forge_ready, self.forge_until = t + 15, t + 20
        elif weapon == "Lacerate" and slot == 2:
            self.forge_ready, target.forge_until = t + 2, t + 15
            target.forge_stacks = 1
        elif weapon == "Ravenous" and slot == 3:
            self.forge_until = t + 10
            target.forge_stacks = min(20, target.forge_level(t) + 1)
            target.forge_until = t + 10
        elif weapon == "Arcana's Concerto" and slot == 1 and self.forge_rng.random() < .50:
            target.forge_stacks = min(11, target.forge_level(t) + 1)
            target.forge_until = t + 22

    def release_defense(self, t):
        defense = FINISHER["defense"]
        if self.release_until <= t + EPS:
            return 0., 0.
        return (0., defense["fullAllIn"]) if self.release == "full" else (defense["partialDodge"], 0.)

    def targetable(self, t):
        return not any(start <= t < end for start, end in self.o.get("blocked_windows", ()))

    def advance(self, t, key="boss"):
        while min(self.next_attack if self.hp else math.inf,
                  self.pending_dot[0][0] if self.pending_dot else math.inf) <= t + EPS:
            if self.pending_dot and (not self.hp or self.pending_dot[0][0] <= self.next_attack):
                at, _, target_key, target, epoch, phase, amount = heapq.heappop(self.pending_dot)
                if self.targets.get(target_key) is target and target.dot_epoch == epoch:
                    damage = self.limit(amount, 5, phase) if self.targetable(at) else 0.
                    self.dot_damage += damage
                    self.damage += damage
                    self.dot_ticks.append(dict(t=at, target=target_key, damage=damage))
                continue
            at = self.next_attack
            self.next_attack += self.o.get("enemy_interval", 1)
            target = self.target(key, at)
            a, e = self.self_buffs, target.auras
            stacks = self.corruption.get(at)
            self.hp = min(self.hp, self.max_hp(at))
            song = hunter_song(stacks)
            all_in = self.all_in(at, stacks)
            incoming_type = self.o.get("incoming_type", "normal")
            bypasses_release = incoming_type in FINISHER["defense"]["bypassesDefense"]
            release_dodge, release_all_in = (0., 0.) if bypasses_release else self.release_defense(at)
            dr = covenant_dr(stacks) + .18 * a.get("abyssal-sanctuary", at) + self.stat("party_dr", at)
            dr += .25 if self.o.get("penitence") else 0.
            forge_stacks = target.forge_level(at)
            hit_debuff = .10 if self.forge_weapon == "Lacerate" and forge_stacks else 0.
            chance = clamp(self.o.get("enemy_hit", 1) + PREY_STATS["hitChance"] * e.get("preys-smell", at) - hit_debuff)
            if self.o.get("enemy_can_miss", True):
                chance = clamp(chance - song.get("dodge", 0) - release_dodge)
            else:
                chance = 1
            enemy_output = max(0, 1 - .08 * e.get("oath-of-drowning", at)
                               + EROSION_STATS["allOut"] * e.get("erosion", at))
            if self.forge_weapon == "Ravenous" and forge_stacks:
                enemy_output = max(0, enemy_output - (.10 + .01 * forge_stacks))
            damage = self.o.get("incoming", 0)
            if incoming_type == "true":
                damage *= chance
            elif not bypasses_release:
                damage *= max(FINISHER["defense"]["incomingDamageFloor"], 1 + all_in + release_all_in - dr) * enemy_output * chance
            burden_stats = SHARED_BURDEN["stats"]
            for ally in self.allies:
                if not ally.hp:
                    continue
                burden = ally.auras.get("shared-burden", at)
                ally_damage = min(ally.hp, self.o.get("ally_incoming", 0) * enemy_output * (1 + burden_stats["allIn"] * burden))
                ally.hp -= ally_damage
                ally.damage_taken += ally_damage
                ally.shared_outgoing_loss -= burden_stats["allOut"] * burden * self.o.get("ally_damage_per_interval", 0)
                ally.heal(self.o.get("ally_external_heal", 0), at)
            self.incoming += damage
            self.hp = max(0, self.hp - damage)
            if self.hp == 0:
                self.death_at = at
            self.min_hp = min(self.hp, self.min_hp)
        self.hp = min(self.hp, self.max_hp(t))

    def limit(self, damage, slot, phase):
        if phase in self.o.get("immune", []):
            return 0.
        shield = self.o.get("shield", math.inf)
        if damage > shield:
            damage = shield + (damage - shield) ** self.o.get("shield_exponent", .1)
        return min(damage, self.o.get("cap", math.inf))

    def can_auto_attack(self):
        return self.humanity > HUMANITY["autoAttackHoldsAtOrBelow"]

    def can_use_homeland_elegy(self, t):
        return self.humanity < HOMELAND_ELEGY["humanityBelow"] and t + EPS >= self.homeland_elegy_ready

    def use_homeland_elegy(self, t, key="boss"):
        if not key or not self.can_use_homeland_elegy(t) or t + EPS < self.locked:
            return False
        self.advance(t, key)
        if self.hp <= 0:
            return False
        before, pre = self.humanity, self.corruption.get(t)
        self.humanity = min(HUMANITY["maximum"], before + HOMELAND_ELEGY["humanityRecovery"])
        post = self.corruption.change(t, -HOMELAND_ELEGY["corruptedHunterLoss"])
        self.homeland_elegy_ready = t + HOMELAND_ELEGY["cooldownSeconds"]
        self.item_uses.append(dict(t=t, item=HOMELAND_ELEGY["id"], target=key, pre=pre, post=post,
                                   humanity_before=before, humanity_after=self.humanity))
        return True

    def all_in(self, t, stacks):
        return (stacks * SPEC["stack"]["allInPerStack"] + hunter_song(stacks).get("allIn", 0)
                + EQUATION_STATS["allIn"] * self.self_buffs.get("equation-break", t))

    def hybrid_base(self, t, phase_id):
        # Phase 3 uses the same normalized Hybrid base as phase 2.
        # Preserve the existing damage modifier / True-bypass model.
        return self.stat("base_by_phase_" + str(min(phase_id, 1)), t, self.o.get("base", 6000))

    def predator_stats(self, t):
        stacks = self.predator_consumed if t + EPS < self.predator_until else 0
        stats = FINISHER["predatorConsumption"]
        return {stat: stacks * stats[stat] for stat in ("hitChance", "critChance", "critDamage")}

    def finish(self, key, target, impact, phase, base, pre, insight, prey, erosion, equation, tidal):
        coeff = coefficient(pre, insight)
        damage = self.limit(base * coeff, 5, phase)
        self.release = "full" if pre == SPEC["stack"]["maxStacks"] else "partial"
        self.release_until = impact + FINISHER["defense"]["durationSeconds"]

        dot = FINISHER["dot"]
        ticks = int(dot["durationSeconds"] / dot["tickSeconds"])
        power = self.o.get("dot_power_per_stack", dot["powerPerConsumedStack"])
        total = base * (prey + erosion) * power
        if self.o.get("penitence"):
            total *= .75
        for name in ("erosion", "preys-smell"):
            target.auras.entries.pop(name, None)
            if key == "boss":
                self.end_uptime(name, impact)
        if total:
            target.dot_epoch += 1
            for tick in range(1, ticks + 1):
                heapq.heappush(self.pending_dot, (impact + tick * dot["tickSeconds"],
                    next(self.dot_serial), key, target, target.dot_epoch, phase, total / ticks))

        self.self_buffs.entries.pop("predators-insight", None)
        if insight:
            self.predator_consumed = insight
            self.predator_until = impact + FINISHER["predatorConsumption"]["durationSeconds"]
            self.end_uptime("predator", impact)
            self.uptime_windows["predator"].append((impact, self.predator_until))

        if tidal:
            self.self_buffs.entries.pop("tidal-momentum", None)
            self.tidal_end_stacks = tidal
            self.tidal_end_until = impact + FINISHER["tidalConsumption"]["durationSeconds"]
            self.hp = min(self.hp, self.max_hp(impact))

        self.self_buffs.entries.pop("equation-break", None)
        ally_healing = 0.
        if equation:
            recovery = FINISHER["allyRecovery"]
            for ally in self.allies:
                if ally.hp:
                    ally.recovery_until = impact + recovery["durationSeconds"]
                    healed = ally.heal(recovery["maxHpFraction"] * ally.max_hp, impact)
                    ally.nuke_healing += healed
                    ally_healing += healed

        self.corruption.stacks, self.corruption.end = 0, 0.
        recovery = HUMANITY["finisherRecovery"]
        if pre >= recovery["fullAtStacks"]:
            self.humanity = HUMANITY["maximum"]
        else:
            restored = recovery["partial"] if pre >= recovery["partialMinStacks"] else recovery["zero"]
            self.humanity = min(HUMANITY["maximum"], self.humanity + restored)
        return damage, coeff, total, ally_healing

    def cast(self, slot, t, keys=("boss",)):
        if len(keys) != len(set(keys)) or not 1 <= len(keys) <= (2 if slot == 4 else 1):
            raise ValueError("Invalid target selection")
        if slot == 1 and not self.can_auto_attack():
            return False
        if t + EPS < max(self.locked, self.ready[slot]):
            raise ValueError("Cast before ready")
        cost = HUMANITY_COSTS[slot]
        if self.humanity - cost < HUMANITY["minimum"]:
            return False
        self.advance(t, keys[0])
        if self.hp <= 0:
            return False
        humanity_before = self.humanity
        if slot == 5:
            snapshot = (
                self.corruption.get(t),
                self.self_buffs.get("predators-insight", t),
                self.self_buffs.get("tidal-momentum", t),
                self.self_buffs.get("equation-break", t),
                *(self.target(keys[0], t).auras.get(name, t) for name in ("preys-smell", "erosion")),
            )
        self.humanity -= cost
        haste = self.haste(t)
        self.ready[slot] = round(t + max(self.o["cooldown_floor"],
                                        SKILLS[slot]["cooldownSeconds"] * (1 - haste)), 6)
        impact = round(t + self.o.get("cast_time", 0), 6)
        self.locked = round(max(t + self.o["lock"], impact), 6)
        a = self.self_buffs
        if slot == 3:
            duration = SHARED_BURDEN["durationSeconds"]
            for ally in self.allies:
                if ally.hp:
                    ally.auras.apply("shared-burden", t)
            a.apply("abyssal-sanctuary", t)
            self.burden.append((t, t + duration))
        if slot == 4:
            cost = .06 * self.hp
            self.hp -= cost
            self.paid += cost
            self.min_hp = min(self.hp, self.min_hp)
        self.advance(impact, keys[0])
        snapshot_at = t if slot == 5 else impact
        if slot == 5:
            pre, insight, tidal, equation, nuke_prey, nuke_erosion = snapshot
        else:
            pre = self.corruption.get(impact)
            insight = a.get("predators-insight", impact)
            tidal = a.get("tidal-momentum", impact)
            equation = a.get("equation-break", impact)
        precision = a.get("abyssal-precision", snapshot_at)
        successful_hit = False
        phase_id = phase_for(pre)
        phase = ("Physical", "Hybrid", "True")[phase_id]
        base = self.hybrid_base(snapshot_at, phase_id)
        predator = self.predator_stats(snapshot_at)
        if self.hp <= 0:
            return True
        first_row = len(self.rows)
        for key in keys:
            target = self.target(key, impact)
            e = target.auras
            if slot == 5:
                prey, erosion = nuke_prey, nuke_erosion
            else:
                prey = e.get("preys-smell", impact)
                erosion = e.get("erosion", impact)
            forge_stacks = target.forge_level(impact)
            laceration = .10 if self.forge_weapon == "Lacerate" and forge_stacks else 0.
            ravenous = self.forge_weapon == "Ravenous" and self.forge_until > impact + EPS
            chance = 1. if SKILLS[slot]["guaranteedHit"] else clamp(
                self.stat("hit", impact, 1) + predator["hitChance"]
                + HIT_BUFF["stats"]["hitChance"] * a.get("advanced-hit-chance", impact)
                - self.stat("enemy_dodge", impact) - EROSION_STATS["dodge"] * erosion + laceration)
            if not SKILLS[slot]["guaranteedHit"] and "effective_hit" in self.o:
                chance = clamp(self.o["effective_hit"])
            hit = self.targetable(impact) and chance > 0 and (self.rng is None or self.rng.random() < chance)
            coeff = 0.
            damage = 0.
            crit = False
            dot_scheduled = ally_healing = 0.
            if slot == 5 and hit:
                damage, coeff, dot_scheduled, ally_healing = self.finish(
                    key, target, impact, phase, base, pre, insight, prey, erosion, equation, tidal)
            elif hit:
                successful_hit = True
                song = hunter_song(pre)
                crit_chance = clamp(
                    SPEC["simulationAssumptions"]["naturalCritChance"] + PASSIVES["critChance"]
                    + INSIGHT_STATS["critChance"] * insight + song.get("critChance", 0)
                    + self.stat("crit", impact) + predator["critChance"] + (.25 if ravenous else 0.)
                )
                mult = SPEC["simulationAssumptions"]["naturalCritMultiplier"] + PASSIVES["critDamage"] + INSIGHT_STATS["critDamage"] * insight + PRECISION["stats"]["critDamage"] * precision + self.stat("crit_damage", impact) + predator["critDamage"]
                base_damage = base * SKILLS[slot]["powerPercent"] / 100
                outgoing = 1 + self.stat("outgoing", impact) + song.get("allOut", 0)
                outgoing += EQUATION_STATS["allOut"] * equation + (.10 if ravenous else 0.)
                shred = -PREY_STATS["damageResistance"] * prey
                dr = self.o.get("dr", 0) - shred - self.stat("shred", impact)
                raw = base_damage if phase_id == 2 else base_damage * outgoing * max(0, 1 - dr)
                if phase_id != 2 and self.forge_weapon == "Arcana's Concerto":
                    raw *= 1 + .02 * forge_stacks
                normal, critical = self.limit(raw, slot, phase), self.limit(raw * mult, slot, phase)
                if self.o.get("all_crit") or self.rng is not None:
                    crit = self.o.get("all_crit", False) or self.rng.random() < crit_chance
                    damage = critical if crit else normal
                else:
                    damage = (normal + crit_chance * (critical - normal)) * chance
                if slot == 1:
                    a.apply("tidal-momentum", impact)
                if slot == 2:
                    a.apply("predators-insight", impact)
                    self.apply_enemy_aura(key, target, "preys-smell", impact)
                if slot == 3:
                    e.apply("oath-of-drowning", impact)
                    hp_limit = self.max_hp(impact)
                    heal = min(.30 * damage, .30 * hp_limit)
                    heal *= max(0, 1 + self.stat("healing_intake", impact))
                    heal = min(heal, hp_limit - self.hp)
                    self.hp += heal
                    self.healed += heal
                if slot == 4:
                    self.apply_enemy_aura(key, target, "erosion", impact)
                    if prey >= PRECISION["minPreyStacks"]:
                        a.apply("abyssal-precision", impact)
                    if prey == HIT_BUFF["requiredPreyStacks"]:
                        a.apply("advanced-hit-chance", impact)
                self.direct += damage
            self.damage += damage
            self.rows.append(dict(t=impact, cast=t, skill=slot, target=key, pre=pre,
                                  post=self.corruption.get(impact), phase=phase, haste=haste, insight=insight,
                                  equation=equation, prey=prey, erosion=erosion,
                                  tidal=tidal, tidal_after=a.get("tidal-momentum", impact),
                                  max_hp=self.max_hp(impact), hit_chance=chance,
                                  insight_after=a.get("predators-insight", impact),
                                  prey_after=e.get("preys-smell", impact),
                                  erosion_after=e.get("erosion", impact),
                                  dot_scheduled=dot_scheduled, ally_healing=ally_healing,
                                  hit=hit, damage=damage,
                                  coefficient=coeff, hp=self.hp, humanity_before=humanity_before,
                                  humanity_after=self.humanity))
            if key == keys[0] and self.targetable(impact):
                self.forge_proc(slot, impact, target)
        if successful_hit:
            post = self.corruption.change(impact, SPEC["stack"]["stackGainPerSuccessfulCast"])
            for row in self.rows[first_row:]:
                row["post"] = post
            if slot == 4:
                a.apply("equation-break", impact)
        return True

    def end_uptime(self, name, t):
        windows = self.uptime_windows[name]
        if windows and windows[-1][1] > t:
            windows[-1] = (windows[-1][0], t)

    def apply_enemy_aura(self, key, target, name, t):
        target.auras.apply(name, t)
        if key == "boss":
            self.end_uptime(name, t)
            self.uptime_windows[name].append((t, t + BUFFS[name]["durationSeconds"]))

    def summary(self, limit):
        ends = [r for r in self.rows if r["skill"] == 5]
        coverage, end = 0., 0.
        for start, stop in self.burden:
            coverage += max(0, min(stop, limit) - max(end, start))
            end = max(end, stop)
        return dict(dps=self.damage / limit, damage=self.damage, direct=self.direct,
                    dot_damage=self.dot_damage, dot_ticks=self.dot_ticks,
                    uptime={name: sum(max(0, min(end, limit) - start) for start, end in windows) / limit
                            for name, windows in self.uptime_windows.items()},
                    allies=[dict(hp=ally.hp, nuke_healing=ally.nuke_healing,
                                 damage_taken=ally.damage_taken, shared_outgoing_loss=ally.shared_outgoing_loss)
                            for ally in self.allies],
                    nuke=max((r["damage"] for r in ends), default=0),
                    finishers=ends, count_1_4=len({r["cast"] for r in self.rows if r["skill"] != 5}),
                    stack20_at=next((r["t"] for r in self.rows if r["post"] == 20), None),
                    max_skill2_stacks_at=next((r["t"] for r in self.rows
                                               if r["insight_after"] == INSIGHT_REQUIRED
                                               and r["prey_after"] == BUFFS["preys-smell"]["maxStacks"]), None),
                    burden_uptime=coverage / limit, hp=self.hp, min_hp=self.min_hp,
                    hp_paid=self.paid, hp_healed=self.healed, incoming=self.incoming, death_at=self.death_at,
                    humanity=self.humanity, item_uses=self.item_uses)


if __name__ == "__main__":
    from nuke_rotation import main

    main()
