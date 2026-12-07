import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { applyShopUnlockRecovery } from "../scripts/lib/farm-shop-unlock-recovery.mjs";

const catalog = JSON.parse(fs.readFileSync("src/content/farm/catalog-v2.generated.json", "utf8"));
const workflows = JSON.parse(fs.readFileSync("src/content/farm/quest-workflows.generated.json", "utf8"));
const items = catalog.items || catalog;
const byId = Object.fromEntries(items.map((item) => [item.id, item]));

test("1. Mandatory VDK reference case: Shop, NPC, map, price, 8-quest order, individual levels & Q1 materials", () => {
  const vdk = byId["verus-doomknight-class"];
  assert.ok(vdk, "verus-doomknight-class must exist");
  const route = vdk.acquisitionRoutes[0];
  assert.equal(route.method, "Shop");
  assert.equal(route.npc, "A Mysterious Stranger");
  assert.equal(route.mapCommand, "/join terminatemple");
  assert.deepEqual(route.purchase, { amount: 0, currency: "ACs" });

  assert.ok(route.shopUnlock, "VDK must expose structured shopUnlock");
  assert.equal(route.shopUnlock.classification, "QUEST_CHAIN_REQUIRED");
  assert.equal(route.shopUnlock.shop, "Verus DoomKnight (Shop)");
  assert.equal(route.shopUnlock.terminalQuestName, "Unleash Doom");
  assert.ok(route.shopUnlock.shopConditions.some((c) => /Level 40/i.test(c)));
  assert.ok(route.shopUnlock.itemConditions.some((c) => /Unleash Doom/i.test(c)));

  const expectedOrder = [
    "Body, Soul and, Domination",
    "Of the Same Cloak",
    "Refracted Light",
    "Life Carve",
    "Soul Fracture",
    "Doom Spikes",
    "Necrotic Blade",
    "Unleash Doom",
  ];
  assert.equal(route.questWorkflowIds.length, 8);
  const actualOrder = route.questWorkflowIds.map((id) => workflows.quests[id]?.quest);
  assert.deepEqual(actualOrder, expectedOrder);

  // Verify individual level requirements (do not copy Level 40 onto Quests 2-8)
  const q1 = workflows.quests[route.questWorkflowIds[0]];
  const q2 = workflows.quests[route.questWorkflowIds[1]];
  const q3 = workflows.quests[route.questWorkflowIds[2]];
  const q4 = workflows.quests[route.questWorkflowIds[3]];
  const q5 = workflows.quests[route.questWorkflowIds[4]];
  const q6 = workflows.quests[route.questWorkflowIds[5]];
  const q7 = workflows.quests[route.questWorkflowIds[6]];
  const q8 = workflows.quests[route.questWorkflowIds[7]];

  assert.ok(q1.preconditions.includes("Must be Level 40."));
  assert.ok(q2.preconditions.includes("Must be Level 50.") && !q2.preconditions.includes("Must be Level 40."));
  assert.ok(q3.preconditions.includes("Must be Level 60.") && !q3.preconditions.includes("Must be Level 40."));
  assert.ok(q4.preconditions.includes("Must be Level 70.") && q4.preconditions.includes("Must have Rank 10 Evil."));
  assert.ok(!q5.preconditions.includes("Must be Level 40."));
  assert.ok(q6.preconditions.includes("Must be Level 80.") && !q6.preconditions.includes("Must be Level 40."));
  assert.ok(!q7.preconditions.includes("Must be Level 40."));
  assert.ok(!q8.preconditions.includes("Must be Level 40."));

  // Verify Quest 1 materials & map commands
  assert.deepEqual(
    q1.rows.map((r) => [r.name, r.quantity]),
    [
      ["Fear's Bones", 13],
      ["Gray Matter", 13],
      ["Titanic Spine", 13],
      ["Doom Knight Plating", 13],
    ],
  );
  assert.equal(workflows.materials["fear-s-bones"]?.tasks?.[0]?.rows?.[0]?.map, "/join underrealm");
  assert.equal(workflows.materials["gray-matter"]?.tasks?.[0]?.rows?.[0]?.map, "/join brainmeat");
  assert.equal(workflows.materials["titanic-spine"]?.tasks?.[0]?.rows?.[0]?.map, "/join titanattack");
  assert.equal(workflows.materials["doom-knight-plating"]?.tasks?.[0]?.rows?.[0]?.map, "/join valleyofdoom");
});

test("2. Direct unrestricted purchases do not receive spurious shopUnlock panels", () => {
  const direct = items.find(
    (item) =>
      item.acquisitionRoutes.some(
        (r) => r.method === "Shop" && !(r.questWorkflowIds || []).length && !r.shopUnlock,
      ),
  );
  assert.ok(direct, "At least one direct unrestricted shop item should remain clean without shopUnlock");
});

test("3. Shop-level quest unlock & shared quest deduplication: Vordred (6 items share 5-quest chain)", () => {
  const vordredIds = [
    "vordred-s-blade",
    "vordred-s-armor",
    "vordred-s-chestpiece",
    "vordred-s-helm",
    "vordred-s-cape",
    "rolling-vordred-head",
  ];
  const expectedChain = [
    "vordred-s-quests:skulls",
    "vordred-s-quests:more-skulls",
    "vordred-s-quests:more-skulls-on-the-skulls",
    "vordred-s-quests:more-skulls-on-those-skulls",
    "vordred-s-quests:voiduminance",
  ];
  for (const id of vordredIds) {
    const route = byId[id].acquisitionRoutes.find((r) => r.method === "Shop");
    assert.deepEqual(route.questWorkflowIds, expectedChain, `${id} should share 5-quest VOIDUMINANCE chain`);
    assert.equal(route.mapCommand, "/join stonewood");
    assert.equal(route.shopUnlock?.shop, "(Grave)Rob Vordred");
    assert.equal(route.shopUnlock?.terminalQuestName, "VOIDUMINANCE");
  }
});

test("4. Item-level & combined shop+item conditions: King's Echo (ownership + quest) & Martial Artist (8 quests)", () => {
  const ke = byId["king-s-echo"].acquisitionRoutes[0];
  assert.equal(ke.shopUnlock?.shop, "Alteon's Gear");
  assert.equal(ke.shopUnlock?.terminalQuestName, "Echo of the King");
  assert.equal(ke.mapCommand, "/join terminatemple");
  const keQuest = workflows.quests[ke.questWorkflowIds.at(-1)];
  assert.ok(
    keQuest.ownedItems.length >= 4 || keQuest.preconditions.some((p) => /Alteon's Reforged Armor/i.test(p) && /Alden's Mace/i.test(p)),
    "King's Echo must preserve non-consumed owned equipment items",
  );

  const ma = byId["martial-artist-class"].acquisitionRoutes[0];
  assert.equal(ma.shopUnlock?.shop, "Martial Artist (Shop)");
  assert.equal(ma.shopUnlock?.terminalQuestName, "Cheater Cheater");
  assert.equal(ma.mapCommand, "/join hakuvillage");
  assert.equal(ma.questWorkflowIds.length, 8);
});

test("5. Shared quest chains with different terminal quests: Awe (1/6/7/8) & Celestial Fiend Shard (6)", () => {
  assert.equal(byId["apprentice-of-awe"].acquisitionRoutes[0].questWorkflowIds.length, 1);
  assert.equal(byId["adept-of-awe"].acquisitionRoutes[0].questWorkflowIds.length, 6);
  assert.equal(byId["archmaster-of-awe"].acquisitionRoutes[0].questWorkflowIds.length, 7);
  assert.equal(byId["awescended"].acquisitionRoutes[0].questWorkflowIds.length, 8);

  for (const id of ["celestial-archfiend", "celestial-blade-of-judgement", "celestial-abyss-blade"]) {
    const r = byId[id].acquisitionRoutes[0];
    assert.ok(r.questWorkflowIds.length >= 6, `${id} must include full Fiend Shard quest chain`);
    assert.equal(r.questWorkflowIds.at(-1), "fiend-shard-s-quests:the-fiend-shard-s-finale");
    assert.equal(r.shopUnlock?.terminalQuestId, "fiend-shard-s-quests:the-fiend-shard-s-finale");
  }
});

test("6. Reusable equipment ownership shop unlock: Digital ArchFiend DoomLord (non-consumed)", () => {
  for (const id of ["digital-doomlord-s-blade-0-ac", "digital-archfiend-doomlord-armor", "digital-doomlord-s-mask"]) {
    const r = byId[id].acquisitionRoutes[0];
    assert.equal(r.shopUnlock?.classification, "SHOP_UNLOCK_REQUIRED");
    assert.ok(r.shopUnlock.shopConditions.some((c) => /ArchFiend DoomLord/i.test(c)));
    assert.equal(r.questWorkflowIds.length, 0);
  }
});

test("7. Circular dependency protection throws cleanly rather than recursing infinitely", () => {
  const cyclicRegistry = {
    quests: {
      "test:a": { id: "test:a", quest: "A", dependencies: ["test:b"], rows: [] },
      "test:b": { id: "test:b", quest: "B", dependencies: ["test:a"], rows: [] },
    },
    materials: {},
    materialLinks: {},
  };
  assert.throws(
    () =>
      applyShopUnlockRecovery(
        [{ id: "celestial-archfiend", acquisitionRoutes: [{ method: "Shop", sources: [] }] }],
        {
          quests: {
            ...cyclicRegistry.quests,
            "fiend-shard-s-quests:the-fiend-shard-s-finale": {
              id: "fiend-shard-s-quests:the-fiend-shard-s-finale",
              quest: "The Fiend Shard's Finale",
              dependencies: ["test:a"],
              rows: [],
            },
          },
          materials: {},
          materialLinks: {},
        },
        new Map(),
        JSON.parse(fs.readFileSync("content-sources/farm/source-recovery/shop-unlock-sources.json", "utf8")),
      ),
    /Cyclic shop-unlock quest dependency/,
  );
});

test("8. Fan-made acquisition preservation: Aegir / Thaluneth items are untouched by Wiki shop unlocks", () => {
  const aegirItems = items.filter((i) => /aegir|thaluneth/i.test(i.id + " " + (i.primaryGroupId || "")));
  assert.ok(aegirItems.length > 0, "Aegir fan-made items must remain in catalogue");
  for (const item of aegirItems) {
    for (const r of item.acquisitionRoutes) {
      assert.equal(r.shopUnlock, undefined, `Fan-made item ${item.id} must not receive Wiki shopUnlock`);
    }
  }
});
