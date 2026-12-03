import assert from "node:assert/strict";
import fs from "node:fs";
import test, { after } from "node:test";
import { build } from "esbuild";
import { importThalunethEquipment } from "../scripts/lib/farm-ultra-import.mjs";
import { validateFarmV2 } from "../src/lib/farm-v2.mjs";
import { farmBoost, guidePaths } from "../src/lib/farm-details.mjs";
import { groupCounts, matchesGroup } from "../src/lib/farm-groups.mjs";
import { farmItemHref, farmItemId } from "../src/lib/farm-catalog.mjs";

const read = path => JSON.parse(fs.readFileSync(path));
const bundle = await build({
  stdin: { contents: `
    export * from './src/content/ultra/thaluneth-strategy';
    export * from './src/features/ultra/thaluneth-tactics';
    export * from './src/features/ultra/thaluneth-mechanic-demo';
    export * from './src/features/ultra/thaluneth-anh-rotation';
  `, resolveDir: process.cwd(), loader: "ts" }, bundle: true, write: false, format: "esm", platform: "node",
});
const {
  strategies, fighters, planFor, focusFor, clock, skills, mechanics, choir, phases,
  startHeroDemo, applyHeroAction, heroDebuffs, startMigration, applyMigration, nextMigrationEvent,
  anhTeamRotation, homelandElegy, hunterEnhancements,
} = await import("data:text/javascript;base64," + Buffer.from(bundle.outputFiles[0].text).toString("base64"));

const profile = slug => read(`public/content/classes/${slug}.json`);
const hunter = profile(fighters.hunter.slug);
const humanity = read("src/content/classes/aegir-humanity.json").resource;
const hunterSkills = new Map(hunter.skills.filter(skill => skill.skillNumber).map(skill => [skill.skillNumber, skill]));
const hasArt = skill => fs.existsSync("public" + (skill.conceptImage ?? skill.iconAsset?.imagePath));

test("Team 3 uses the ANH body and fixed roles across all phases", () => {
  const teams = strategies.survival.teams;
  assert.deepEqual(teams.map(team => team.id), ["watch", "cover", "nameless-hunter"]);
  assert.deepEqual(strategies.sacrifice.teams.map(team => team.id), ["breach", "relay"]);
  const ids = teams[2].slots.map(options => options[0]);
  assert.deepEqual(teams[2].slots, [["avenger"], ["paladin"], ["order"], ["hunter"]]);
  for (const phase of [0, 1, 2]) {
    const plan = planFor("survival", ids, phase);
    assert.deepEqual(plan.focusOrder, [0, 1, 2]);
    assert.deepEqual(plan.zoneOrder, [2, 1, 3]);
    assert.match(plan.rows.find(row => row.event === skills.listen.name).action[0], /Scroll dự phòng/);
    assert.match(plan.rows.find(row => row.event === "Ones").result, /Focus.*DoT/);
  }
  const cueOffsets = Array.from({ length: 6 }, (_, i) => i * clock.hunter);
  for (let i = 0; i < 3; i++) {
    const interval = cueOffsets[i + 3] - cueOffsets[i];
    assert.equal(interval, 24);
    assert.ok(interval > Math.max(focusFor(ids[i]).cooldown, clock.equation));
  }
  assert.deepEqual([parseInt(skills.listen.cooldown), mechanics.zone.cooldownSeconds, mechanics.zone.glowDurationSeconds], [22, 29, 4]);
  assert.equal(mechanics.zone.occupantsMustHoldFocus, false);
  assert.equal(choir.nuke.controller, "drowned-choir");
  assert.equal(choir.nuke.affectedByHaste, false);
  assert.equal(hunter.classId, "aegirs-unnamed-hunter");
  assert.deepEqual(anhTeamRotation.hunter.prebuff, []);
  assert.equal(homelandElegy.name, "Homeland Elegy");
  assert.ok(fs.existsSync("public" + homelandElegy.image));
  assert.equal(anhTeamRotation.hunter.notes.find(note => note.skill === 6).useScroll, undefined);
  assert.deepEqual(hunterEnhancements.map(build => [build.class, build.weapon, build.helm, build.cape]),
    [["Fighter", "Valiance", "Hearty", "Penitence"], ["Lucky", "Valiance", "Forge", "Penitence"]]);
  for (const id of ids) {
    const rotation = anhTeamRotation[id];
    const slots = [...rotation.prebuff, ...rotation.combos.flatMap(combo => combo.steps), ...rotation.notes.map(note => note.skill)]
      .map(slot => typeof slot === "object" ? slot.skill : slot).filter(slot => Number.isInteger(slot) && slot !== 6);
    for (const number of slots) {
      const skill = profile(fighters[id].slug).skills.find(skill => skill.skillNumber === number && !skill.passive && !skill.quarantined);
      assert.ok(skill && hasArt(skill), `${id} slot ${number}`);
    }
  }
});

// Analytical ledger only. Cast/hit are treated as one observation, action
// spacing is an assumed 0.5s minimum, and the supplied Haste is held constant.
const ledgerEvidence = {
  assumptions: "0% Haste by default, samples 1.25s apart, assumed minimum action gap 0.5s, cast and hit coincide. Analytical examples, not measured timestamps.",
};
after(() => {
  if (process.env.AQW_ANH_LEDGER)
    fs.writeFileSync(process.env.AQW_ANH_LEDGER, JSON.stringify(ledgerEvidence, null, 2) + "\n");
});
const initial = () => ({
  h: humanity.initial, ch: 0, chEnd: 0, pi: 0, piEnd: 0, prey: {}, erosion: {}, dot: {}, ready: {}, at: -1, burdenEnd: 0,
});
function ledger(actions, start = initial()) {
  let state = start;
  return actions.map((action, index) => {
    const { slot, target = "choir", hit = true, at = index * 1.25, haste = 0,
      zone = false, bossSafe = true, choirSafe = true, hpSafe = true } = action;
    const skill = hunterSkills.get(slot);
    const before = structuredClone(state);
    const after = structuredClone(state);
    if (at >= after.chEnd) after.ch = 0;
    if (at >= after.piEnd) after.pi = 0;
    for (const effects of [after.prey, after.erosion]) {
      for (const [enemy, effect] of Object.entries(effects)) if (at >= effect.end) delete effects[enemy];
    }
    const cost = humanity.skillCosts[slot] ?? homelandElegy.humanityCost;
    const readyAt = after.ready[slot] ?? 0;
    const aoe = skill?.targetCount > 1;
    const blocked = at < Math.max(readyAt, after.at + 0.5) || after.h < cost ||
      (slot === 1 && after.h <= humanity.autoAttackHoldsAtOrBelow) ||
      (slot === 6 && after.h >= homelandElegy.humanityBelow) ||
      (slot !== 6 && ((target === "choir" && (zone || !choirSafe || (aoe && !bossSafe))) ||
        (target === "boss" && (!bossSafe || (aoe && (!choirSafe || zone)))))) || (aoe && !hpSafe);
    const afterSpending = after.h - (blocked ? 0 : cost);
    if (!blocked) {
      after.at = at;
      after.h = afterSpending;
      after.ready[slot] = at + (slot === 6 ? homelandElegy.cooldownSeconds : skill.cooldownSeconds * (1 - haste));
      if (slot === 6) {
        after.h = Math.min(humanity.maximum, after.h + homelandElegy.humanityRecovery);
        after.ch = Math.max(0, after.ch - homelandElegy.corruptedHunterLoss);
        after.chEnd = after.ch ? at + 6 : at;
      } else if (slot === 5) {
        const { fullAtStacks, partial, zero } = humanity.finisherRecovery;
        after.h = after.ch === fullAtStacks ? humanity.maximum : Math.min(humanity.maximum, after.h + (after.ch ? partial : zero));
        after.ch = after.pi = 0;
        if (hit && (after.prey[target] || after.erosion[target])) after.dot[target] = at + 4;
        delete after.prey[target];
        delete after.erosion[target];
      } else {
        if (slot === 3) after.burdenEnd = at + 4;
        if (hit) {
          after.ch = Math.min(20, after.ch + 1);
          after.chEnd = at + 6;
          if (slot === 2) {
            after.pi = Math.min(6, after.pi + 1);
            after.piEnd = at + 8;
            after.prey[target] = { stacks: Math.min(6, (after.prey[target]?.stacks ?? 0) + 1), end: at + 8 };
          }
          if (slot === 4) after.erosion[target] = { stacks: Math.min(6, (after.erosion[target]?.stacks ?? 0) + 1), end: at + 4 };
        }
      }
    }
    state = after;
    return { action: { at, slot, hit, target, haste, zone, bossSafe, choirSafe, hpSafe }, readyAt, blocked, before, afterSpending, after };
  });
}
const slots = values => values.map(slot => ({ slot }));
const full = [1, 2, 1, 4, 1, 2, 1, 1, 2, 1, 1, 2, 1, 1, 4, 2, 1, 1, 2, 1];

test("Humanity ledger verifies full and early finishers using source cooldowns", () => {
  assert.deepEqual([...hunterSkills.values()].map(skill => skill.cooldownSeconds), [1, 1.75, 4, 2.5, 8]);
  assert.equal(humanity.automaticCombatRecovery, false);
  const ideal = ledger(slots([...full, 5]));
  assert.ok(ideal.every(row => !row.blocked));
  assert.deepEqual([ideal.at(-2).after.h, ideal.at(-2).after.ch, ideal.at(-2).after.pi], [5, 20, 6]);
  assert.deepEqual([ideal.at(-1).afterSpending, ideal.at(-1).after.h, ideal.at(-1).after.ch], [3, 25, 0]);
  const early = ledger(slots([...full.slice(0, 12), 5]));
  assert.deepEqual([early.at(-2).after.h, early.at(-2).after.ch, early.at(-1).after.h], [13, 12, 21]);
  const cycles = ledger(slots([...Array(3)].flatMap(() => [...full.slice(0, 9), 5])));
  assert.deepEqual(cycles.filter(row => row.action.slot === 5).map(row => row.after.h), [24, 23, 22]);
  Object.assign(ledgerEvidence, { ideal, early, cycles });
});

test("Humanity ledger handles misses, timeout, Auto stop, Elegy and target safety", () => {
  const results = ledger([{ slot: 1 }, { slot: 3, hit: false }, { slot: 5, at: 7 }]);
  assert.equal(results[1].after.ch, 1);
  assert.equal(results[1].after.burdenEnd, 5.25);
  assert.deepEqual([results[2].after.h, results[2].after.ch], [21, 0]);
  assert.match(hunterSkills.get(3).effects.find(effect => effect.name === "Shared Burden").text, /kể cả khi đánh hụt/);
  assert.equal(ledger([{ slot: 6 }], { ...initial(), h: 5 })[0].blocked, true);
  const low = ledger([{ slot: 1 }, { slot: 6 }, { slot: 1 }, { slot: 6, at: 2.6 }], { ...initial(), h: 2, ch: 7, chEnd: 6 });
  assert.deepEqual(low.map(row => row.blocked), [true, false, false, true]);
  assert.deepEqual([low[1].after.h, low[1].after.ch, low[1].after.chEnd, low[1].after.ready[6]], [12, 2, 7.25, 31.25]);
  const empty = ledger([{ slot: 5 }, { slot: 6 }], { ...initial(), h: 2, ch: 2, chEnd: 6 });
  assert.deepEqual([empty[0].after.h, empty[1].after.h, empty[1].after.ch], [10, 10, 0]);
  const guards = ledger([
    { slot: 2 }, { slot: 4, bossSafe: false }, { slot: 4, zone: true }, { slot: 4, hpSafe: false },
    { slot: 2, target: "boss", bossSafe: false }, { slot: 2, target: "boss" }, { slot: 5, target: "boss" },
  ]);
  assert.deepEqual(guards.map(row => row.blocked), [false, true, true, true, true, false, false]);
  assert.deepEqual(guards[5].after.prey.boss, { stacks: 1, end: 14.25 });
  assert.equal(guards[5].after.prey.choir.stacks, 1);
  assert.deepEqual(guards[6].after.dot, { boss: 11.5 });
  const faster = ledger([{ slot: 2, at: 0, haste: 0.2 }, { slot: 2, at: 1.25, haste: 0.2 }, { slot: 2, at: 1.5, haste: 0.2 }]);
  assert.deepEqual(faster.map(row => row.blocked), [false, true, false]);
  Object.assign(ledgerEvidence, { missAndTimeout: results, lowHumanityAndElegy: low, finisherAtTwo: empty, targetAndZoneGuards: guards, hasteSample: faster });
  assert.equal(hunterSkills.get(4).targetCount, 2);
  assert.match(hunterSkills.get(5).effects.find(effect => /Erosion/.test(effect.text)).text, /4 giây/);
});

const eventAt = (state, event, phase = 3, at = nextMigrationEvent(state, event)) =>
  applyMigration(state, { type: "event", event, at, phase });

test("Migration enforces source windows, cast consumption, Evolution and the DoT", () => {
  const start = startMigration();
  assert.equal(eventAt(start, "zone-failure", 3, 3), start);
  assert.equal(eventAt(start, "zone-failure", 2), start);
  assert.equal(eventAt(start, "zone-success").stacks, 0);
  let step = eventAt(start, "zone-failure");
  assert.equal(step.stacks, 1);
  assert.equal(nextMigrationEvent(step, "zone-success"), 33);
  assert.equal(eventAt(step, "zone-success", 3, 4), step);
  assert.equal(eventAt(step, "zone-success").nukes, 1);
  step = eventAt(step, "overload");
  assert.equal(eventAt(step, "overload", 3, 4), step);
  assert.equal(step.nextEquation, 22);
  let choirStep = eventAt(start, "choir-nuke");
  assert.equal(choirStep.nextNuke, 36);
  choirStep = eventAt(choirStep, "choir-nuke");
  assert.equal(choirStep.stacks, 2);
  assert.equal(eventAt(choirStep, "choir-clear").stacks, 2);
  const clear = eventAt(startMigration(2), "choir-clear");
  assert.equal(clear.stacks, 1);
  assert.equal(eventAt(clear, "choir-clear"), clear);
  assert.equal(eventAt(clear, "choir-nuke"), clear);
  const cast = eventAt(startMigration(4), "zone-failure");
  assert.deepEqual([cast.stacks, cast.cast.kind, cast.cast.remaining], [0, "humanity", 20]);
  assert.equal(mechanics.extinction.bossIncomingDamageIncreasePercent, 100);
  assert.equal(eventAt(cast, "choir-nuke"), cast);
  const half = applyMigration(cast, { type: "step", seconds: 10 });
  assert.equal(half.cast.remaining, 10);
  const finish = applyMigration(half, { type: "step", seconds: 10 });
  assert.equal(finish.resolved, "humanity");
  assert.deepEqual([
    mechanics.extinction.damage, mechanics.extinction.dotTickDamage, mechanics.extinction.dotTickIntervalSeconds, mechanics.extinction.dotDurationSeconds,
  ], [100000000, 2000000, 2, 10]);
  const evolution = applyMigration(cast, { type: "evolution" });
  assert.deepEqual([evolution.stacks, evolution.cast.kind, evolution.cast.remaining], [0, "evolution", 5]);
  assert.equal(mechanics.evolution.appliesExtinctionDot, false);
  assert.equal(applyMigration(evolution, { type: "step", seconds: 5 }).resolved, "evolution");
});

test("Hero Death clears only the fallen Hero, revives without old debuffs and locks wipe", () => {
  let state = startHeroDemo(2);
  state.encounter = { ...state.encounter, elapsed: 32, migration: 3, choirHp: 100,
    monsterBuffs: ["Choir"], choirStacks: 2, cooldowns: { choir: 4 }, pendingCast: "Humanity" };
  const saved = state.encounter;
  state = applyHeroAction(state, 1, false);
  assert.deepEqual(state.heroes[1].debuffs, []);
  assert.deepEqual(state.heroes[2].debuffs, heroDebuffs);
  assert.equal(state.encounter, saved);
  state = applyHeroAction(state, 1, true);
  assert.deepEqual(state.heroes[1], { alive: true, debuffs: [] });
  assert.equal(state.encounter, saved);
  for (let i = 0; i < 4; i++) {
    state = applyHeroAction(state, i, false);
    assert.equal(state.heroes.filter(hero => hero.alive).length, 3 - i);
    assert.equal(state.stage, i < 3 ? "death" : "reset");
  }
  assert.equal(applyHeroAction(state, 0, true), state);
  assert.deepEqual(state.encounter, startHeroDemo().encounter);
  assert.deepEqual([state.encounter.bossHp, state.encounter.choirHp, state.encounter.migration], [phases[0].startHp, choir.maxHp, 0]);
});

test("Aegir importer uses exact equipment identities, materials and project provenance", () => {
  const catalog = read("src/content/farm/catalog-v2.generated.json");
  const items = catalog.items.filter(item => matchesGroup(item, "aegir"));
  const [sword, armor] = items;
  assert.equal(items.length, 2);
  assert.deepEqual(groupCounts(items, catalog.groups).find(group => group.id === "aegir").count, 2);
  assert.deepEqual(validateFarmV2(catalog), []);
  const duplicate = { ...sword, id: "duplicate-project-equipment" };
  assert.match(validateFarmV2({ ...catalog, items: [...items, duplicate] }).join(), /Invalid project equipment identity/);
  assert.deepEqual([sword.category, sword.level, sword.equipmentDamage], ["Weapons", 95, "Stable 30–30"]);
  assert.deepEqual([armor.category, armor.level], ["Armors", 80]);
  assert.deepEqual(items.map(item => item.name), ["Greatsword of Aegir Nameless Hunter", "Aegir Nameless Hunter"]);
  assert.match(farmBoost(sword).join(), /51%.*All Monsters/);
  assert.match(farmBoost(armor).join(), /50%.*Chaos, Dragon, Elemental, Human và Undead/);
  assert.deepEqual(items.map(item => item.acquisitionRoutes[0].materialTree.requirements.map(mat => [mat.itemId, mat.quantity])), [
    [["seaborn-insigina", 5], ["nameless-sword-bag", 1]],
    [["endless-dream", 1], ["hopeless-life", 1], ["loneliness-soul", 1], ["pure-love", 1]],
  ]);
  assert.equal(sword.acquisitionRoutes[0].mapCommand, "/join ultrathaluneth");
  assert.match(guidePaths(sword.acquisitionRoutes[0])[0].steps[1].text, /The peace before ×1 → nhận Deep Insignia ×5/);
  assert.ok(guidePaths(armor.acquisitionRoutes[0])[0].steps.every(step => !/Weekly|join/.test(step.text)));
  for (const item of items) {
    assert.equal(item.wikiUrl, null);
    assert.equal(item.projectIdentity.guideHref, "/ultra-boss/ultra-thaluneth");
    assert.equal(farmItemId(farmItemHref(item.id)), item.id);
    assert.ok(fs.existsSync("public" + item.image));
    assert.notEqual(item.id, hunter.classId);
  }
  const portable = [{ id: hunter.classId, originalName: armor.name, category: "Classes" }];
  importThalunethEquipment(portable);
  const first = structuredClone(portable);
  importThalunethEquipment(portable);
  assert.deepEqual(portable, first);
  assert.equal(portable.length, 3);
  const previous = [{ id: "existing-greatsword", originalName: sword.name, category: "Weapons",
    acquisitionRoutes: [{ id: "old-farm-route" }] }];
  importThalunethEquipment(previous);
  assert.equal(previous[0].id, "existing-greatsword");
  assert.ok(previous[0].acquisitionRoutes.some(route => route.id === "old-farm-route"));
});
