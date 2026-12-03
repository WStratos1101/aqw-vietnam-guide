import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { materialLeaves } from "../src/lib/material-requirements.mjs";
import { planAcquisitions } from "../src/lib/farm-acquisition-plan.mjs";

const read = path => JSON.parse(fs.readFileSync(path, "utf8"));
const items = read("src/content/farm/catalog-v2.generated.json").items;
const workflows = read("src/content/farm/quest-workflows.generated.json");
const acquisition = read("src/content/classes/acquisition.json").classes;

test("Dual BLoD keeps the prior route key and separates map access, ingredient quest and direct merge", () => {
  const item = items.find(row => row.id === "dual-blinding-light-of-destiny");
  const [route] = item.acquisitionRoutes;
  assert.equal(route.id, "wiki-location");
  assert.equal(route.method, "Merge");
  assert.equal(route.mapCommand, "/join nostalgiaquest");
  assert.match(route.prerequisites[0].value, /Golden 8th Birthday Candle/);
  assert.deepEqual(route.directMaterials.map(row => [row.itemId, row.quantity]), [
    ["blinding-light-of-destiny", 1], ["weapon-reflection", 1],
  ]);
  assert.equal(route.questFinishIds?.length || 0, 0);
  assert.equal(route.ingredientApplicability.quest, "not_applicable");
  assert.match(route.guidePaths[0].steps[1].text, /Dual Wield Forge/);
  assert.equal(route.materialTotalsComplete, false);
});

test("Beyond the Portal resolves as an access prerequisite without changing direct merge ingredients", () => {
  const portal = workflows.quests["death-s-head-s-quest:beyond-the-portal"];
  assert.deepEqual(portal.rows.map(row => [row.itemId, row.quantity]), [["death-s-head-bested", 1]]);
  assert.deepEqual(portal.fixedRewards, []);
  const quests = Object.values(workflows.quests);
  assert.ok(quests.some(q => q.dependencies?.includes(portal.id)));
  const vhl = items.find(row => row.id === "void-highlord-class").acquisitionRoutes[0];
  assert.ok(vhl.storyPrerequisites.some(row => row.questId === portal.id));
  assert.equal(vhl.materialTotalsComplete, true);
  assert.ok(vhl.farmModes.every(mode => !mode.questIds.includes(portal.id)));
  assert.ok(items.every(item => item.acquisitionRoutes.every(route => !route.questFinishIds?.includes(portal.id))));
  assert.ok(quests.every(q => !q.unresolvedDependencies?.some(dep => dep.name === portal.quest)));
  assert.ok(items.every(item => item.acquisitionRoutes.every(route =>
    !route.directMaterials?.some(row => row.itemId === "death-s-head-bested"))));
});

test("Reciprocal conversions retain both options and planning the loop remains incomplete", () => {
  for (const [a, b] of [["crag-bamboozle", "drudgen-the-assistant"],
    ["dual-blinding-light-of-destiny", "blinding-light-of-destiny"]]) {
    const [first, second] = [a, b].map(id => items.find(item => item.id === id));
    const hasInput = (item, id) => item.acquisitionRoutes.some(route =>
      [...(route.directMaterials || []), ...materialLeaves(route.materialTree),
        ...(route.questOptions || []).flatMap(option => option.directMaterials || [])].some(row => row.itemId === id));
    assert.ok(hasInput(first, b));
    assert.ok(hasInput(second, a));
    const definitions = {};
    for (const [reward, cost] of [[a, b], [b, a]]) {
      definitions[reward] = { id: reward, status: "verified", rewards: [{ itemId: reward, quantity: 1 }],
        materialTree: { kind: "item", itemId: cost, quantity: 1 } };
    }
    const plan = planAcquisitions([{ itemId: a, quantity: 1 }], definitions);
    assert.ok(plan.gaps.some(gap => gap.reason === "DEPENDENCY_CYCLE"));
    assert.equal(plan.complete, false);
  }
});

test("Class recovery pins six exact shops and the Yami end quest without merging payment and access", () => {
  const phase = read("content-sources/class-recovery/phase-02a-acquisition.json");
  for (const shop of phase.shops) {
    const method = acquisition[shop.classId].methods.find(row => row.id === shop.methodId);
    assert.equal(method.detailsStatus, "complete");
    assert.equal(method.shop.source, shop.url);
    assert.equal(method.shop.price.amount, 0);
    assert.equal(method.shop.price.currency, "AC");
    assert.ok(method.prerequisites.includes(shop.prerequisite));
    assert.equal(method.merge, undefined);
    assert.equal(method.isAvailable, null);
  }
  const yami = acquisition[phase.quest.classId].methods.find(row => row.id === phase.quest.methodId);
  assert.equal(yami.detailsStatus, "complete");
  assert.equal(yami.availability, "available");
  assert.deepEqual(yami.quest.materials.requirements.map(row => [row.name, row.quantity]), phase.quest.materials);
  for (const entry of phase.partialLevels) {
    const method = acquisition[entry.classId].methods.find(row => row.id === entry.methodId);
    assert.equal(method.levelRequirement, entry.level);
    assert.equal(method.detailsStatus, "partial");
  }
});

test("Ultra partial counter data keeps missing damage explicit and Kasuko quest scope separate", () => {
  const inspections = read("src/content/ultra/inspection.json");
  const get = (boss, id) => inspections[boss].activeSkills.find(row => row.id === id);
  assert.match(get("ultra-ezrajal", "counter").activation, /2 giây/);
  assert.match(get("ultra-engineer", "drone-counter").bossEffects[0], /6 giây/);
  assert.equal(get("ultra-nulgath", "contracts").damageConfidenceStatus, "needs_verification");
  assert.equal(get("ultra-drago", "judgement").confidenceStatus, "conflicting");
  const kasuko = read("src/content/ultra/recovery.json").bosses.find(row => row.id === "kasuko");
  assert.equal(kasuko.questAcceptanceEvidence.confidenceStatus, "needs_verification");
  assert.match(kasuko.questRequirements.join(" "), /Molten Heart ×1.*Volcanic Essence ×1/);
});
