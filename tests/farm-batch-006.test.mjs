import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { applyBatch006FarmRecovery } from "../scripts/lib/farm-batch006-recovery.mjs";
import { sumMaterials, mainWorkflowTasks } from "../src/lib/farm-workflows.mjs";
import { validateFarmV2 } from "../src/lib/farm-v2.mjs";
const read = path => JSON.parse(fs.readFileSync(path, "utf8"));
const recovery = read("content-sources/farm/source-recovery/batch-006.json");
const catalog = read("src/content/farm/catalog-v2.generated.json");
const registry = read("src/content/farm/quest-workflows.generated.json");
const item = id => catalog.items.find(i => i.id === id);

test("Batch 006 retains twenty exact canonical identities and hash-bound sources", () => {
  assert.equal(recovery.records.length, 20);
  assert.equal(new Set(recovery.records.map(r => r.id)).size, 20);
  for (const record of recovery.records) {
    assert.equal(item(record.id).wikiUrl, record.wikiUrl);
    assert.equal(item(record.id).batch006Review.status, "PARTIAL");
  }
  assert.deepEqual(validateFarmV2(catalog), []);
  for (const proof of recovery.sources)
    assert.equal(createHash("sha256").update(fs.readFileSync(proof.path)).digest("hex"), proof.sha256);
  const broken = structuredClone(recovery);
  broken.sources[0].sha256 = "changed";
  assert.throws(() => applyBatch006FarmRecovery([], {}, broken), /Changed Batch 006 source/);
});

test("boosts keep exact item-specific targets and percentages, and class effects are not equipment boosts", () => {
  for (const id of ["empowered-paragon-plate", "empowered-prismatic-paragon"]) {
    assert.deepEqual(item(id).boosts.map(b => [b.kind, b.percent]), [
      ["damageToAll", 35], ["gold", 25], ["experience", 25], ["reputation", 25], ["classPoints", 25],
    ]);
  }
  assert.deepEqual(item("sin-of-the-underworld").boosts.map(b => b.percent), [51, 30, 30, 30, 30]);
  assert.deepEqual(item("ancient-shogun-armor").boosts[0].targets, ["Human"]);
  assert.equal(item("ancient-shogun-armor").boosts[0].percent, 40);
  for (const id of ["ancient-shogun-katana", "ancient-shogun-katanas", "ancient-shogun-katana-and-sheath", "ancient-shogun-sheathed-katana"]) {
    assert.equal(item(id).boosts[0].percent, 50);
    assert.deepEqual(item(id).boosts[0].targets, ["Human"]);
  }
  for (const id of ["adept-of-awe-hood", "adept-of-awe-battle-scarf"])
    assert.deepEqual(item(id).boosts, [{ kind: "damageToTagged", percent: 10,
      targets: ["Chaos", "Dragon", "Elemental", "Human", "Undead"], scope: "equipped",
      source: item(id).wikiUrl, sourceHash: item(id).batch006Review.sourceHash }]);
  for (const id of ["frost-spiritreaver-class", "frostval-barbarian-0-ac"]) {
    assert.equal(item(id).boostReviewStatus, "unverified");
    assert.equal(item(id).boosts?.length || 0, 0);
  }
});

test("Awe purchases stop at the evidenced unlock and preserve the global quest registry", () => {
  for (const id of ["apprentice-of-awe", "apprentice-of-awe-armblades", "apprentice-of-awe-hood", "adept-of-awe-hood", "adept-of-awe-battle-scarf"]) {
    const current = item(id), route = current.acquisitionRoutes[0];
    const apprentice = id.startsWith("apprentice");
    assert.equal(current.level, apprentice ? 25 : 50);
    assert.equal(route.questWorkflowIds.length, apprentice ? 1 : 6);
    assert.equal(registry.quests[route.questWorkflowIds.at(-1)].quest, apprentice ? "The Dawn of Lore" : "Artifact Hunting");
    assert.deepEqual(route.purchase, { amount: 0, currency: "ACs" });
    assert.equal(route.ingredientApplicability.purchase, "not_applicable");
    assert.equal(route.materialTree, null);
    assert.ok(route.storyPrerequisites.every(q => !q.questId || route.questWorkflowIds.includes(q.questId)));
  }
  assert.ok(registry.quests["trissa-s-quests:awe-scention"]);
  assert.ok(registry.quests["trissa-s-quests:what-does-lore-have-in-store"]);
});

test("Vordred and SDKA keep ownership gates separate from consumed and temporary inputs", () => {
  const vordred = registry.quests["vordred-s-quests:empower-vordred-s-armor"];
  assert.equal(vordred.rows.length, 1);
  assert.equal(vordred.rows[0].temporary, true);
  assert.equal(vordred.rows[0].map, "/join epicvordred");
  assert.deepEqual(vordred.ownedItems.map(i => i.name), ["Sepulchure's DoomKnight Armor", "Vordred's Armor"]);
  assert.deepEqual(sumMaterials([vordred]), []);
  assert.equal(vordred.fixedRewards.length, 3);
  const sdka = registry.quests["vayle-s-quests:summoning-sepulchure-s-armor"];
  assert.deepEqual(sdka.rows.map(r => [r.name, r.quantity]), [
    ["Corrupt Spirit Orb", 250], ["Ominous Aura", 125], ["Diabolical Aura", 75], ["Doom Aura", 1],
    ["Dark Spirit Orb", 500], ["Experimental Dark Item", 1], ["Heart of Darkness", 1], ["DoomKnight Weapon Kit", 1],
  ]);
  assert.equal(sumMaterials([sdka]).length, 7);
  assert.ok(sdka.preconditions.some(s => s.includes("Legend")));
  assert.equal(item("sepulchure-s-doomknight-armor").membership, "non-member");
});

test("Frost SpiritReaver uses 9/15 direct resources without summing their source quests twice", () => {
  const route = item("frost-spiritreaver-class").acquisitionRoutes[0];
  assert.deepEqual(route.directMaterials.map(r => [r.name, r.quantity]), [["Ice-Ninth", 9], ["Glaceran Attunement", 15]]);
  const main = mainWorkflowTasks(route, registry);
  assert.deepEqual(main.map(q => q.quest), ["Ice See You"]);
  assert.deepEqual(sumMaterials(main).map(r => [r.name, r.quantity]), [["Ice-Ninth", 9], ["Glaceran Attunement", 15]]);
  for (const [id, name] of [["ice-ninth", "Ice-Ninth"], ["glaceran-attunement", "Glaceran Attunement"]]) {
    const source = registry.quests[registry.materials[id].questIds.at(-1)];
    assert.deepEqual(source.fixedRewards, [{ name, quantity: 1,
      wikiUrl: "https://aqwwiki.wikidot.com/" + id }]);
    assert.ok(source.ownedItems.length);
  }
  assert.equal(route.materialTotalsComplete, false);
});

test("direct merges keep recipes and do not invent acquisition quests to satisfy coverage", () => {
  for (const id of ["necrotic-sword-of-doom", "titan-drakath-s-blades", "adeptus-kathooli", "ancient-shogun-armor", "ancient-shogun-katana", "ancient-shogun-katanas", "ancient-shogun-katana-and-sheath", "ancient-shogun-sheathed-katana"]) {
    const route = item(id).acquisitionRoutes[0];
    assert.equal(route.method, "Merge");
    assert.equal(route.materialTree.kind, "allOf");
    assert.equal(route.ingredientApplicability.quest, "not_applicable");
    assert.equal(route.questWorkflowIds?.length || 0, 0);
    assert.ok(route.steps.length);
  }
});

test("all twenty existing images retain matching hashes and exact Wiki artwork references", () => {
  const portraits = read("src/content/classes/portrait-registry.json");
  for (const record of recovery.records) {
    const current = item(record.id), evidence = current.imageEvidence;
    const portrait = portraits.find(p => p.id === evidence.assetId);
    const hash = createHash("sha256").update(fs.readFileSync("public" + current.image)).digest("hex");
    assert.equal(hash, evidence.fileHash || portrait?.sha256, record.id);
    assert.equal(evidence.source, current.wikiUrl);
    const proof = recovery.sources.find(p => p.url === current.wikiUrl);
    assert.ok(fs.readFileSync(proof.path, "utf8").includes(evidence.originalImageUrl || portrait?.originalImageUrl), record.id);
    assert.ok(evidence.credit);
    assert.ok(evidence.usageStatus.startsWith("approved"));
  }
});

test("Frostval Barbarian keeps chest purchase separate from the six-input seasonal quest", () => {
  const routes = item("frostval-barbarian-0-ac").acquisitionRoutes;
  const shop = routes.find(r => r.id === "wiki-reviewed-shop");
  const quest = routes.find(r => r.id === "wiki-reviewed-quest");
  assert.equal(shop.method, "Shop");
  assert.equal(shop.materialTree, null);
  assert.deepEqual(shop.purchase, { amount: 0, currency: "ACs" });
  assert.match(shop.steps.join(" "), /IceStorm Collection Chest Pet 2018/);
  assert.deepEqual(quest.directMaterials.map(r => [r.name, r.quantity]), [
    ["Sword Of Hope (Sword)", 1], ["Sassafras' War Helm", 1], ["Fur Tuft", 1],
    ["Icy Holly", 1], ["Glaceran Key", 1], ["Infernal Ice Heart", 1],
  ]);
  assert.equal(quest.materialTree.requirements.length, 6);
  assert.equal(quest.materialTotalsComplete, false);
});
