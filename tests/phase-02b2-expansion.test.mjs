import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { createHash } from "node:crypto";
import { planAcquisitions } from "../src/lib/farm-acquisition-plan.mjs";
import { validateFarmV2 } from "../src/lib/farm-v2.mjs";

const read = file => JSON.parse(fs.readFileSync(file, "utf8"));
const catalog = read("src/content/farm/catalog-v2.generated.json");
const reg = read("src/content/farm/quest-workflows.generated.json").quests;
const get = id => catalog.items.find(item => item.id === id);
const wiki = "https://aqwwiki.wikidot.com/";
const recipe = route => Object.fromEntries(route.directMaterials.map(row => [row.itemId, row.quantity]));

test("P1 equipment has unique canonical pages, explicit costs and only approved artwork", () => {
  assert.deepEqual(validateFarmV2(catalog), []);
  const expected = {
    "empowered-blade-of-chaos": { "blade-of-chaos": 1, "champion-drakath-insignia": 5 },
    "empowered-drakath-armor": { "drakath-armor-permanent": 1, "champion-drakath-insignia": 5 },
    "empowered-original-drakath-armor": { "original-drakath-armor": 1, "champion-drakath-insignia": 5 },
    "empowered-grandmaster-gramiel": {
      "gramiel-the-graceful-s-insignia": 25, "grandmaster-gramiel-armor": 1, "gramiel-s-emblem": 100,
    },
    "dual-necrotic-swords-of-doom": { "necrotic-sword-of-doom": 1, "weapon-reflection": 1 },
    "ultimate-blinding-light-of-destiny": { "overwhelmed-axe": 1, "shard-of-an-orb": 5, "purified-undead-dragon-essence": 1 },
    "polished-blinding-light-of-destiny": {
      "undead-energy": 3000, "bright-tonic": 10, "purification-orb": 10,
      "shoelace-of-a-fallen-paladin": 3, "slimed-sigil": 75, "medal-of-justice": 150,
    },
  };
  for (const [id, costs] of Object.entries(expected)) {
    const item = get(id);
    assert.equal(item.wikiUrl, wiki + id);
    for (const route of item.acquisitionRoutes) {
      assert.equal(route.isolationStatus, "VERIFIED_DIRECT");
      assert.equal(route.materialTotalsComplete, false);
      assert.deepEqual(recipe(route), costs);
    }
    if (id.startsWith("empowered-")) {
      assert.equal(item.imageEvidence.usageStatus, "approved");
      assert.equal(createHash("sha256").update(fs.readFileSync("public" + item.image)).digest("hex"),
        item.imageEvidence.fileHash);
    } else assert.equal(item.image, null);
  }
  assert.deepEqual(get("empowered-grandmaster-gramiel").acquisitionRoutes.map(r => r.mapCommand),
    ["/join ultragramiel", "/join ultragramielhub"]);
  assert.equal(get("empowered-grandmaster-gramiel").level, 80);
});

test("Polished BLoD ownership gate and both Necrotic exchanges stay separate from repeatable costs", () => {
  const polished = get("polished-blinding-light-of-destiny").acquisitionRoutes[0];
  const quest = reg[polished.questFinishIds[0]];
  assert.deepEqual(quest.ownedItems.map(row => row.wikiUrl), [wiki + "blinding-light-of-destiny-axe"]);
  assert.ok(quest.rows.every(row => row.wikiUrl !== wiki + "blinding-light-of-destiny-axe"));
  assert.deepEqual(quest.fixedRewards.map(row => [row.wikiUrl, row.quantity]),
    [[wiki + "polished-blinding-light-of-destiny", 1]]);
  const single = get("necrotic-sword-of-doom");
  const dual = get("dual-necrotic-swords-of-doom");
  const reverse = single.acquisitionRoutes.find(r => r.id === "reverse-dual-exchange");
  assert.deepEqual(recipe(reverse), { [dual.id]: 1 });
  assert.ok(reverse.prerequisites.some(proof => proof.source === wiki + "nostalgia-quest"));
  assert.ok(single.acquisitionRoutes.some(r => r.id === "merge-1"));
  const result = planAcquisitions([{itemId: dual.id, quantity: 1}], {
    dual: { id: "dual", status: "verified", materialTree: dual.acquisitionRoutes[0].materialTree, rewards: [{ itemId: dual.id, quantity: 1 }] },
    single: { id: "single", status: "verified", materialTree: reverse.materialTree, rewards: [{ itemId: single.id, quantity: 1 }] },
  });
  assert.equal(result.complete, false);
  assert.ok(result.gaps.some(gap => gap.reason === "DEPENDENCY_CYCLE"));
});

test("exact story panels link prerequisites without entering acquisition terminals", () => {
  for (const [id, count] of [["shakaz-s-quests:evil-of-humanity", 10],
    ["do-dusk-s-quests:temptation-reversed", 6], ["arthelyn-s-quests:azalith-faced", 10]]) {
    const quest = reg[id];
    assert.ok(quest.sourceHash);
    const dependents = Object.values(reg).filter(task => task.dependencies?.includes(id));
    assert.equal(dependents.length, count);
    assert.ok(dependents.every(task => !task.unresolvedDependencies?.some(entry => entry.name === quest.quest)));
    for (const item of catalog.items) for (const route of item.acquisitionRoutes) {
      assert.ok(!route.questWorkflowIds?.includes(id) && !route.questFinishIds?.includes(id));
    }
  }
});
