"""Search repeatable ANH rotations with Skill 1 scheduled as an automatic attack."""
import itertools
import json
from dataclasses import asdict, dataclass, replace

from simulate import (
    BUFFS, CFG, EPS, HUMANITY_COSTS, INSIGHT_REQUIRED, ROOT, SPEC, HOMELAND_ELEGY, Combat,
)

BENCHMARK = CFG["benchmark"]
WINDOWS = BENCHMARK["windows"]
AUTO = 1
FINISHER = 5
BUILDER_COST = HUMANITY_COSTS[AUTO]
NUKE_COST = HUMANITY_COSTS[FINISHER]
FULL_MARK = SPEC["stack"]["maxStacks"]
FULL_PREY = BUFFS["preys-smell"]["maxStacks"]
FINISHER_DOT_POWER = SPEC["skill5"]["dot"]["powerPerConsumedStack"]


@dataclass(frozen=True)
class Rotation:
    priority: tuple[int, ...]
    min_mark: int
    min_insight: int
    finish_at_humanity: int
    item_below: int
    reserve_for_insight: bool = False


def run_rotation(limit, rotation, scenario=None, seed=None, manual_pause=()):
    combat = Combat(scenario, seed)
    last_start = limit - combat.o.get("cast_time", 0)
    t = 0.
    while t <= last_start + EPS:
        combat.advance(t)
        if not combat.hp:
            break
        if not combat.targetable(t):
            t = max(end for start, end in combat.o["blocked_windows"] if start <= t < end)
            continue
        paused_until = next((end for start, end in manual_pause if start <= t < end), None)
        humanity = combat.humanity
        ready = combat.ready
        insight = combat.self_buffs.get("predators-insight", t)
        priority = ((2,) if rotation.reserve_for_insight and insight == INSIGHT_REQUIRED - 1
                    and combat.corruption.get(t) >= 16 else rotation.priority)
        if paused_until is None:
            can_nuke = ready[FINISHER] <= t + EPS and humanity >= NUKE_COST
            full_nuke = (combat.corruption.get(t) >= rotation.min_mark
                         and insight >= rotation.min_insight
                         and humanity <= rotation.finish_at_humanity)
            if can_nuke and full_nuke:
                combat.cast(FINISHER, t)
                t = combat.locked
                continue
            if humanity < rotation.item_below and combat.can_use_homeland_elegy(t):
                combat.use_homeland_elegy(t)
                humanity = combat.humanity
            if ready[FINISHER] <= t + EPS and humanity == NUKE_COST and combat.corruption.get(t):
                combat.cast(FINISHER, t)
                t = combat.locked
                continue

        # A due auto takes the shared action slot before any manual builder.
        # It is always scheduled independently of the player's button priority.
        if ready[AUTO] <= t + EPS and combat.can_auto_attack():
            combat.cast(AUTO, t)
            t = combat.locked
            continue

        if paused_until is None and humanity >= NUKE_COST + BUILDER_COST:
            slot = next((slot for slot in priority if ready[slot] <= t + EPS), None)
            if slot is not None:
                keys = ("boss", "add") if slot == 4 and combat.o.get("farm_pair") else ("boss",)
                combat.cast(slot, t, keys)
                t = combat.locked
                continue

        events = []
        if combat.can_auto_attack():
            events.append(ready[AUTO])
        if paused_until is None:
            if humanity >= NUKE_COST:
                events.append(ready[FINISHER])
            if humanity >= NUKE_COST + BUILDER_COST:
                events.extend(ready[slot] for slot in priority)
            if humanity < rotation.item_below:
                events.append(combat.homeland_elegy_ready)
        else:
            events.append(paused_until)
        t = min((event for event in events if event > t + EPS), default=float("inf"))
    combat.advance(limit)
    return combat


def measure(limit, combat):
    metrics = combat.summary(limit)
    casts = combat.rows
    finishers = metrics["finishers"]
    landed = [row for row in finishers if row["hit"]]
    nuke_damage = sum(row["damage"] for row in landed)
    metrics.update(
        auto_attacks=sum(row["skill"] == AUTO for row in casts),
        humanity_min=min((row["humanity_after"] for row in casts), default=combat.humanity),
        depleted_casts=len({row["cast"] for row in casts if row["humanity_after"] == 0}),
        full_nukes=sum(row["pre"] == FULL_MARK and row["insight"] == INSIGHT_REQUIRED
                       and row["prey"] == FULL_PREY for row in finishers),
        nuke_damage=nuke_damage,
        average_nuke=nuke_damage / len(landed) if landed else 0,
        first_nuke_at=landed[0]["t"] if landed else None,
        average_nuke_cycle=(landed[-1]["t"] - landed[0]["t"]) / (len(landed) - 1) if len(landed) > 1 else None,
        nuke_damage_share=nuke_damage / metrics["damage"] if metrics["damage"] else 0,
        dot_dps=metrics["dot_damage"] / limit,
        ally_healing_intake_penalty=BUFFS["shared-burden"]["stats"]["healingIntake"],

    )
    return metrics


def candidates():
    for priority in itertools.permutations((2, 3, 4)):
        for mark, insight in ((20, 6), (20, 0), (17, 6), (14, 0)):
            for finish_at, item_below in itertools.product((25, 10, 6, 4, 2), (3, 5)):
                yield Rotation(priority, mark, insight, finish_at, item_below)
                if insight == INSIGHT_REQUIRED:
                    yield Rotation(priority, mark, insight, finish_at, item_below, reserve_for_insight=True)


def nuke_score(result):
    policy, metrics = result
    first = metrics["finishers"][0]
    # Maximize the first Skill 5 hit, then its attached DoT, then break ties by time.
    return (first["damage"], first["dot_scheduled"], -first["t"], metrics["dps"],
            policy.finish_at_humanity)


def export_rotation(policy, scenario):
    traces = {seconds: run_rotation(seconds, policy, scenario) for seconds in WINDOWS}
    return {
        "policy": asdict(policy),
        "windows": {seconds: measure(seconds, trace) for seconds, trace in traces.items()},
        "casts": traces[120].rows,
    }


def main():
    scenario = CFG["scenarios"]["reference"]
    results = [(policy, measure(120, run_rotation(120, policy, scenario)))
               for policy in candidates()]
    sustainable = [(policy, metrics) for policy, metrics in results
                   if policy.min_mark == FULL_MARK and len(metrics["finishers"]) > 1
                   and not metrics["depleted_casts"]]
    nuke_policy, _ = max((result for result in sustainable if result[1]["finishers"][0]["t"] <= 15),
                         key=nuke_score)
    dps_policy, _ = max(sustainable, key=lambda result: result[1]["dps"])
    rotations = {"nuke": export_rotation(nuke_policy, scenario),
                 "dps": export_rotation(dps_policy, scenario)}
    # Stress-test the policy taught by the Class Codex.
    policy = nuke_policy
    stress = {}
    party = {**CFG["scenarios"]["party"],
             "allies": [{"max_hp": 10000, "hp": 8000} for _ in range(3)],
             "ally_incoming": 300, "ally_external_heal": 320, "ally_damage_per_interval": 1000}
    for name, settings, seed, pause in (
        ("slower_actions", {**scenario, "lock": 0.5}, None, ()),
        ("misses", {**scenario, "hit": 0.8}, 4, ()),
        ("manual_pause", scenario, None, ((6, 12),)),
        ("solo", CFG["scenarios"]["solo"], 4, ()),
        ("party_pve", party, None, ()),
        ("ultra_party", {**party, **CFG["scenarios"]["boss"]}, 4, ()),
        ("protection_or_reversal", {**scenario, "blocked_windows": ((9, 15),)}, None, ()),
        ("high_dodge", {**scenario, "enemy_dodge": .20}, 4, ()),
        ("unavoidable", {**CFG["scenarios"]["solo"], "incoming": 850, "incoming_type": "forced", "enemy_can_miss": False}, 4, ()),
        ("farm_two_targets", {**scenario, "farm_pair": True}, None, ()),
        ("ultra_shield", CFG["scenarios"]["boss"], 4, ()),
        ("untargetable_4s", {**scenario, "blocked_windows": ((6, 10),)}, None, ()),
        ("untargetable_6s", {**scenario, "blocked_windows": ((6, 12),)}, None, ()),
        ("homeland_on_cooldown", {**scenario, "item_ready_at": 30}, None, ()),
        ("insufficient_humanity", {**scenario, "initial_humanity": 1, "item_ready_at": 6}, None, ()),
    ):
        stress[name] = measure(120, run_rotation(120, policy, settings, seed, pause))
    stress["party_hold_skill3"] = measure(120, run_rotation(
        120, replace(policy, priority=tuple(slot for slot in policy.priority if slot != 3)), party))
    builds = json.loads((ROOT.parents[1] / "src/content/classes/aegir-enhancements.json").read_text())["builds"]
    forge_scenarios = {
        "neutral": {**party, "enemy_dodge": .20},
        "ultra": {**party, **CFG["scenarios"]["boss"], "incoming": 1100,
                  "enemy_can_miss": False, "enemy_dodge": .10},
    }
    forge = {
        name: {build["id"]: measure(120, run_rotation(120, policy, {
            **settings, "forge_weapon": build["weapon"], "penitence": build["cape"] == "Penitence",
            # Sensitivity input, not the actual stat difference of Hearty.
            "hearty_hp_sensitivity": .10 if build["helm"] == "Hearty" else 0.,
        }, 4)) for build in builds}
        for name, settings in forge_scenarios.items()
    }
    dot_comparison = {power: {seconds: measure(seconds, run_rotation(
        seconds, policy, {**scenario, "dot_power_per_stack": power}))
        for seconds in (15, 120)} for power in (0, FINISHER_DOT_POWER, .60)}
    grid = {}
    for haste, hit in itertools.product(BENCHMARK["externalHaste"], BENCHMARK["effectiveHitOnNonGuaranteedSkills"]):
        dps_by_window = {}
        for seconds in WINDOWS:
            trials = [measure(seconds, run_rotation(seconds, policy, {
                **scenario, "haste": haste, "effective_hit": hit,
            }, seed)) for seed in BENCHMARK["seeds"]]
            dps_by_window[seconds] = {
                "meanDps": sum(trial["dps"] for trial in trials) / len(trials),
                "nukeCount": [len(trial["finishers"]) for trial in trials],
                "minHumanity": min(trial["humanity_min"] for trial in trials),
            }
        grid[f"{haste:.0%} haste / {hit:.0%} effective hit"] = dps_by_window
    low_stack_policy = replace(policy, min_mark=0, min_insight=0, finish_at_humanity=25, reserve_for_insight=False)
    low_stack = measure(120, run_rotation(120, low_stack_policy, {**scenario, "item_ready_at": 121}))
    output = {
        "candidate_count": len(results),
        "model": "Skill 1 auto-starts at t=0 when Humanity exceeds 2. Auto and active skills share the existing action lock. No forced nuke at a measurement cutoff.",
        "rotations": rotations,
        "stress_mode": "nuke",
        "stress_120s": stress,
        "forge_sensitivity_120s": forge,
        "forge_scope": "Utility traits only. Hearty is a +10% HP sensitivity. No external proc damage, enemy crit model, or core-stat conversion to outgoing damage.",
        "dot_comparison": dot_comparison,
        "haste_hit_grid": grid,
        "low_stack_without_item": low_stack,
        "dps_hit_90_trials": {
            seed: measure(120, run_rotation(120, dps_policy, {**scenario, "hit": .90}, seed))
            for seed in (4, 11, 37)
        },
    }
    (ROOT / "nuke-rotation.json").write_text(json.dumps(output, indent=2) + "\n")


if __name__ == "__main__":
    main()
