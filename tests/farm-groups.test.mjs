import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { applyDirectUltraGroups } from "../scripts/lib/farm-public-workflows.mjs";
import { assignFarmGroups } from "../scripts/lib/farm-groups.mjs";
import { validateFarmV2 } from "../src/lib/farm-v2.mjs";
import {
  groupCounts,
  matchesGroup,
  resolveGroup,
} from "../src/lib/farm-groups.mjs";

const read = (path) => JSON.parse(fs.readFileSync(path, "utf8"));
const manifest = read("content-sources/farm/faction-groups.json");
const catalog = read("src/content/farm/catalog-v2.generated.json");
const goals = read(
  "content-sources/farm/manual-faction-guide/faction_goals.json",
).goals;
const aliases = read("content-sources/farm/import/faction-goal-aliases.json");
const itemMappings = read("content-sources/farm/import/faction-item-mappings.json");
const empoweredUltraEvidence = read(
  "content-sources/farm/import/empowered-ultra-faction-evidence.json",
);
const legacyGroups = read("content-sources/farm/import/group-reconciliation-before.json").items;

test("manual guide chapters, aliases and Aegir define the selectable groups", () => {
  assert.deepEqual(
    manifest.groups.map((group) => group.id),
    [
      "aegir",
      "good",
      "evil",
      "chaos",
      "awe",
      "blacksmithing",
      "nation",
      "legion",
      "dragonkin",
      "elemental",
      "hollowborn",
      "debris-astravian",
      "alternative-hero",
    ],
  );
  assert.equal(resolveGroup("Aegir", manifest), "aegir");
  assert.equal(resolveGroup("museum", manifest), "awe");
  assert.equal(resolveGroup("forge", manifest), "blacksmithing");
  assert.equal(resolveGroup("Debris & Astravian", manifest), "debris-astravian");
  assert.ok(!manifest.groups.some((group) => group.id === "other"));
});

const collectionRecords=read("content-sources/farm/equipment-sets/canonical-records.json");
// These manifests enter the production generator after the original grouping pass.
const expansion=read("content-sources/farm/source-recovery/phase-02b2-equipment.json").items;
const enhancements=read("content-sources/farm/enhancements/enhancement-catalog.json").entries;
const ownerEquipment=read("src/content/ultra/thaluneth-equipment.json");
const expansionGroups=new Map([
  ["champion-drakath-insignia","chaos"],
  ["gramiel-the-graceful-s-insignia","hollowborn"],
]);
const laterGroups=new Map([
  ...expansion.map(entry=>[entry.id,entry.materialSlugs?.map(slug=>expansionGroups.get(slug)).find(Boolean) || null]),
  ...enhancements.map(entry=>[entry.id,entry.primaryGroupId]),
  ...ownerEquipment.items.map(entry=>[entry.farmId,"aegir"]),
]);
const productionLegacyItems=catalog.items.filter(item=>!laterGroups.has(item.id));
function replayLegacyGroups() {
  const checked=structuredClone(productionLegacyItems);
  assignFarmGroups(checked,goals,manifest,aliases,itemMappings,legacyGroups,empoweredUltraEvidence,collectionRecords);
  applyDirectUltraGroups(checked,new Map([
    ...read("content-sources/farm/review/pages.json"),
    ...read("content-sources/farm/quest-workflow-review.json").sources,
    ...read("content-sources/farm/equipment-sets/sources.json").sources,
  ].map(page=>[page.url,page])));
  return checked;
}

test("catalog primary groups match exact canonical names and retain guide line evidence", () => {
  const checked = replayLegacyGroups();
  assert.deepEqual(checked.filter((item,index)=>!isDeepStrictEqual(item,productionLegacyItems[index])).map(item=>item.id), []);
  for (const item of checked) {
    assert.equal(item.groupIds.length, item.primaryGroupId ? 1 : 0, item.id);
    assert.equal(item.groupIds[0] ?? null, item.primaryGroupId, item.id);
    if (item.primaryGroupId) {
      const evidence = item.groupEvidence.find(
        (entry) => entry.groupId === item.primaryGroupId,
      );
      assert.ok(evidence, item.id);
      if (evidence.sourceDocument === "aqwwiki-ultra-quest") {
        assert.equal(evidence.sourceUrl, item.acquisitionFactionEvidence.sourceUrl);
        assert.equal(evidence.sourceBoss, item.acquisitionFactionEvidence.sourceBoss);
        assert.equal(evidence.questName, item.acquisitionFactionEvidence.questName);
      } else if(evidence.sourceDocument === "aqwwiki-ultra-exchange") {
        assert.equal(evidence.sourceUrl,item.wikiUrl);
        assert.equal(evidence.sourceHash,createHash("sha256").update(fs.readFileSync(evidence.sourceFile)).digest("hex"));
        assert.ok(evidence.sourceBossId);assert.ok(evidence.insigniaQuantity>0);
      } else if(evidence.sourceDocument === "equipment-set-guide") {
        const source=collectionRecords.find(record=>record.id===item.id);
        assert.ok(source,item.id);
        const [start,end]=source.collectionEvidence.guideLines;
        assert.ok(evidence.sourceLine>=start&&evidence.sourceLine<=end,item.id);
        assert.equal(source.collectionEvidence.sourceChapter,evidence.sourceChapter);
        assert.ok(fs.readFileSync(evidence.sourceFile,"utf8").split(/\r?\n/)[evidence.sourceLine-1]);
      } else if(["user-task-v3.2","user-task-v3.3"].includes(evidence.sourceDocument)) {
        const directive=read(evidence.sourceFile).find(entry=>entry.itemId===item.id);
        assert.ok(directive,item.id);assert.equal(directive.identitySource,item.wikiUrl);
        assert.equal(directive.primaryGroupId,item.primaryGroupId);assert.equal(directive.authority,evidence.sourceDocument);
        assert.equal(evidence.sourceHash,createHash("sha256").update(fs.readFileSync(evidence.sourceFile)).digest("hex"));
      } else {
        assert.equal(evidence.sourceDocument, "manual-faction-guide");
        assert.ok(Number.isInteger(evidence.sourceLine));
        const goalEvidence = goals.some(
            (goal) =>
              goal.name === evidence.goalName &&
              goal.source_line === evidence.sourceLine &&
              goal.group_id === item.primaryGroupId,
          );
        if (evidence.matchKind === "reviewed-canonical-item") {
        assert.ok(itemMappings.some((mapping) =>
          mapping.itemId === item.id && mapping.sourceLine === evidence.sourceLine && mapping.primaryGroupId === item.primaryGroupId,
        ));
        } else assert.equal(goalEvidence, true, item.id);
      }
    }
  }
  const byId=new Map(catalog.items.map(item=>[item.id,item]));
  for(const [id,group] of laterGroups){
    const item=byId.get(id);
    assert.equal(item?.primaryGroupId,group,id);
    assert.deepEqual(item.groupIds,group ? [group] : [],id);
    assert.equal(Object.hasOwn(item,"legacyGroupId"),false,id);
  }
  for(const record of expansion.filter(record=>record.snapshotSha256)){
    const item=byId.get(record.id);
    for(const evidence of item.groupEvidence){
      assert.equal(evidence.sourceDocument,"aqwwiki-ultra-exchange",record.id);
      assert.equal(evidence.sourceHash,record.snapshotSha256,record.id);
      assert.equal(evidence.sourceUrl,item.wikiUrl,record.id);
      assert.equal(createHash("sha256").update(fs.readFileSync(evidence.sourceFile)).digest("hex"),record.snapshotSha256,record.id);
      assert.ok(item.acquisitionRoutes.some(route=>route.insigniaSources.some(source=>source.bossId===evidence.sourceBossId && source.name===evidence.insigniaName && source.quantity===evidence.insigniaQuantity)),record.id);
    }
  }
  for(const record of enhancements){
    const evidence=byId.get(record.id).groupEvidence[0];
    assert.equal(evidence.sourceDocument,"user-guide-enhancement-chapter",record.id);
    assert.equal(evidence.sourceHash,record.guideExcerptSha256,record.id);
    assert.equal(createHash("sha256").update(fs.readFileSync(evidence.sourceFile)).digest("hex"),record.guideExcerptSha256,record.id);
  }
  for(const record of ownerEquipment.items){
    const projectIdentity=byId.get(record.farmId).projectIdentity;
    assert.equal(projectIdentity.bossId,ownerEquipment.bossId,record.farmId);
    assert.equal(projectIdentity.routeId,record.routeId,record.farmId);
    assert.equal(createHash("sha256").update(fs.readFileSync(projectIdentity.sourceFile)).digest("hex"),projectIdentity.sourceHash,record.farmId);
  }
});

test("known chapter items stay separate, while ungrouped and referenced items stay unknown", () => {
  const group = (id) => catalog.items.find((item) => item.id === id);
  assert.equal(group("dragonblade-of-nulgath").primaryGroupId, "nation");
  assert.equal(group("legion-dragonblade-of-nulgath").primaryGroupId, "legion");
  for (const id of ["blade-of-awe", "armor-of-awe", "helm-of-awe", "cape-of-awe"])
    assert.equal(group(id).primaryGroupId, "awe", id);
  assert.equal(group("void-light-of-destiny").primaryGroupId, "nation");
  assert.equal(
    group("dual-hollowborn-shadows-of-fate").primaryGroupId,
    "hollowborn",
  );
  assert.equal(group("dragon-of-time-class").primaryGroupId, "dragonkin");
  assert.equal(group("frost-spiritreaver-class").primaryGroupId, "elemental");
  assert.equal(group("naval-commander-class").primaryGroupId, null);
  for (const item of catalog.items.filter((entry) =>
    entry.groupEvidence.some((evidence) => evidence.status === "ungrouped-source-chapter"),
  )) {
    assert.equal(item.primaryGroupId, null, item.id);
    assert.deepEqual(item.groupIds, [], item.id);
  }
});

test("reviewed catalog suffix aliases map only to their named guide goal", () => {
  const itemById = new Map(catalog.items.map((item) => [item.id, item]));
  for (const alias of aliases) {
    const item = itemById.get(alias.itemId);
    assert.ok(item, alias.itemId);
    const explicit = itemMappings.find((mapping) => mapping.itemId === item.id);
    if (explicit) {
      assert.equal(item.primaryGroupId, explicit.primaryGroupId, alias.itemId);
      assert.equal(item.groupEvidence[0].matchKind, "reviewed-canonical-item", alias.itemId);
      continue;
    }
    const evidence = item.groupEvidence[0];
    if(evidence.sourceDocument === "aqwwiki-ultra-exchange") {assert.ok(evidence.sourceBossId);continue;}
    assert.equal(evidence.goalName, alias.goalName, alias.itemId);
    assert.equal(evidence.matchKind, "reviewed-canonical-alias", alias.itemId);
    assert.equal(evidence.aliasReason, alias.reason, alias.itemId);
  }
});

test("aggregate guide targets do not create synthetic canonical identities", () => {
  for(const id of ["celestial-of-mysteries","archangel-of-mysteries"]){
    const item=catalog.items.find(item=>item.id===id),record=collectionRecords.find(record=>record.id===id);
    assert.ok(item&&record,id);assert.equal(item.category,"Armors");assert.equal(record.wikiUrl,item.wikiUrl);
    assert.ok(record.text.includes("Description:"));
  }
  assert.equal(catalog.items.some((item) => item.id === "headless-pumpkin-set"), false);
});

test("aggregate labels alone do not assign same-named canonical items", () => {
  const candidates = ["void-beetle-general", "void-beetle-warlord", "drakath-the-eternal"];
  const checked = structuredClone(catalog.items).filter((item) => candidates.includes(item.id));
  assignFarmGroups(checked, goals, manifest, aliases);
  for (const item of checked) {
    assert.equal(item.primaryGroupId, null, item.id);
    assert.deepEqual(item.groupEvidence, [], item.id);
  }
});

test("all-inventory and faction counts count unique canonical identities exactly once", () => {
  const counts = groupCounts([...catalog.items, ...catalog.items], manifest.groups);
  assert.equal(counts.find((entry) => entry.id === "all").count, catalog.items.length);
  assert.equal(
    counts.filter((entry) => manifest.groups.some((group) => group.id === entry.id))
      .reduce((total, entry) => total + entry.count, 0) +
      counts.find((entry) => entry.id === "unknown").count,
    catalog.items.length,
  );
  for (const item of catalog.items) {
    assert.equal(
      manifest.groups.filter((group) => matchesGroup(item, group.id)).length,
      item.primaryGroupId ? 1 : 0,
      item.id,
    );
  }
  const sources=[
    ...replayLegacyGroups().map(item=>[item.id,item.primaryGroupId]),
    ...laterGroups,
  ];
  assert.deepEqual(sources.map(([id])=>id).sort(),catalog.items.map(item=>item.id).sort());
  const expected=new Map();
  for(const [,id] of sources)expected.set(id || "unknown",(expected.get(id || "unknown") || 0)+1);
  for(const {id,count} of counts.filter(entry=>entry.id!=="all"))
    assert.equal(count,expected.get(id) || 0,id);
});

test("all filtered aggregate goals have an explicit expansion or a blocker", () => {
  const expansions = read("content-sources/farm/import/aggregate-item-expansions.json");
  const aggregateKinds = new Set(["set", "collection", "weapon-group", "class-family"]);
  const aggregateGoals = goals.filter((goal) => aggregateKinds.has(goal.record_kind));
  assert.equal(expansions.goals.length, aggregateGoals.length);
  assert.equal(expansions.goals.length, 54);
  const ids = new Set(aggregateGoals.map((goal) =>
    `${goal.group_id}:${goal.source_line}:${goal.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
  ));
  const catalogIds = new Set(catalog.items.map((item) => item.id));
  const seenChildren = new Set();
  for (const expansion of expansions.goals) {
    assert.ok(ids.has(expansion.goalId), expansion.goalId);
    assert.ok(["VERIFIED_COMPLETE", "PARTIAL", "AGGREGATE_PENDING"].includes(expansion.status));
    if (expansion.status !== "VERIFIED_COMPLETE") assert.ok(expansion.blocker, expansion.goalId);
    for (const child of expansion.canonicalChildren) {
      assert.ok(catalogIds.has(child.canonicalId), child.canonicalId);
      assert.equal(child.primaryGroup, expansion.groupId, child.canonicalId);
      assert.ok(!seenChildren.has(child.canonicalId), `duplicate aggregate child: ${child.canonicalId}`);
      seenChildren.add(child.canonicalId);
    }
    for (const output of expansion.unmatchedOutputs || []) {
      assert.ok(Number.isInteger(output.sourceLine), expansion.goalId);
      assert.ok(output.reason, `${expansion.goalId}: ${output.itemName}`);
    }
  }
  const warlock = expansions.goals.find((goal) => goal.goalId === "nation:3880:void-warlock");
  assert.deepEqual(
    warlock.canonicalChildren.map((child) => child.canonicalId).sort(),
    [
      "void-warlock",
      "void-warlock-cape",
      "void-warlock-helm",
      "void-warlock-hood",
      "void-warlock-horns",
      "void-warlock-tendrils-cape",
    ],
  );
  assert.equal(warlock.unmatchedOutputs.length, 6);
});

test("every catalog group assignment validates against manual guide provenance", () => {
  assert.deepEqual(validateFarmV2(catalog), []);
});

test("canonical reward mappings survive goal fallback and generation is idempotent", () => {
  const checked = replayLegacyGroups();
  assert.deepEqual(checked.filter((item,index)=>!isDeepStrictEqual(item,productionLegacyItems[index])).map(item=>item.id), []);
  for (const mapping of itemMappings) {
    const item = checked.find((entry) => entry.id === mapping.itemId);
    if (!item) {
      const exclusion = read("content-sources/farm/review/enrichment-audit.json").excluded.find(e => e.itemId === mapping.itemId);
      assert.ok(exclusion, mapping.itemId + ": missing mapping must have an explicit exclusion");
      assert.ok(exclusion.breadcrumbs.some(c => c.path === "/housing"));
      assert.ok(exclusion.sourceHash);
      continue;
    }
    const directive=read("content-sources/farm/refinement/v3-2-faction-overrides.json").find(entry=>entry.itemId===mapping.itemId);
    assert.equal(item.primaryGroupId, directive?.primaryGroupId || mapping.primaryGroupId, mapping.itemId);
    if(directive)assert.equal(item.groupEvidence[0].authority,"user-task-v3.2");
    else assert.equal(item.groupEvidence[0].sourceLine, mapping.sourceLine, mapping.itemId);
    if (mapping.parentGoalId)
      assert.ok(goals.some((goal) =>
        `${goal.group_id}:${goal.source_line}:${goal.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}` === mapping.parentGoalId,
      ), mapping.itemId);
  }
  assert.equal(checked.filter((item) => Object.hasOwn(item, "legacyGroupId")).length, 268 + collectionRecords.length + read("src/content/farm/guide-coverage-v4.json").length);
});

test("direct Ultra Empower rewards map by verified boss quest, never by Empowered name or prerequisite", () => {
  const byId = new Map(catalog.items.map((item) => [item.id, item]));
  assert.equal(empoweredUltraEvidence.length, 27);
  for (const entry of empoweredUltraEvidence) {
    const item = byId.get(entry.itemId);
    assert.ok(item, entry.itemId);
    assert.equal(item.name, entry.itemName);
    assert.equal(item.primaryGroupId, entry.primaryGroupId, entry.itemId);
    assert.equal(item.acquisitionFactionEvidence.sourceUrl, entry.sourceUrl);
    assert.equal(item.acquisitionFactionEvidence.questName, entry.questName);
    assert.equal(item.acquisitionFactionEvidence.questNpc, entry.questNpc);
    assert.equal(item.acquisitionFactionEvidence.sourceBoss, entry.sourceBoss);
    assert.equal(item.acquisitionFactionEvidence.sourceLine, entry.sourceLine);
    assert.equal(
      entry.primaryGroupId,
      entry.sourceBoss === "Ultra Nulgath" ? "nation" : "legion",
    );
  }
  assert.equal(
    empoweredUltraEvidence.filter((entry) => entry.primaryGroupId === "nation").length,
    15,
  );
  assert.equal(
    empoweredUltraEvidence.filter((entry) => entry.primaryGroupId === "legion").length,
    12,
  );
  assert.equal(byId.get("empowered-vordred-s-armor").primaryGroupId, "evil");
  assert.equal(byId.get("empowered-sole-bloodletter").primaryGroupId, "nation");
  assert.equal(byId.get("empowered-hollowborn-caladbolg").primaryGroupId, "hollowborn");
  assert.equal(
    empoweredUltraEvidence
      .filter((entry) => entry.sourceBoss === "Ultra Nulgath")
      .every((entry) => entry.insigniaName === "Nulgath Insignia"),
    true,
  );
  assert.equal(
    empoweredUltraEvidence
      .filter((entry) => entry.sourceBoss === "Ultra Dage")
      .every((entry) => entry.insigniaName === "Dage the Evil Insignia"),
    true,
  );
  // The historical pending-items CSV is not a production input. Assert against
  // the current canonical catalog and hash-pinned Wiki evidence instead.
  const empoweredCatalogItems = catalog.items.filter((item) =>
    item.id.startsWith("empowered-"),
  );
  const priorEmpoweredIds=read("artifacts/qa/batch-009/catalog-before.json").items
    .filter(item=>item.id.startsWith("empowered-")).map(item=>item.id);
  const expansionEmpoweredIds=expansion.filter(item=>item.id.startsWith("empowered-")).map(item=>item.id);
  assert.deepEqual(empoweredCatalogItems.map(item=>item.id).sort(),[...priorEmpoweredIds,...expansionEmpoweredIds].sort());
  assert.equal(
    new Set(empoweredCatalogItems.map((item) => item.id)).size,
    empoweredCatalogItems.length,
  );
  const soleBloodletter = byId.get("empowered-sole-bloodletter");
  assert.equal(soleBloodletter.primaryGroupId, "nation");
  assert.ok(
    soleBloodletter.groupEvidence.some(
      (entry) =>
        entry.sourceDocument === "aqwwiki-ultra-exchange" &&
        entry.status === "verified" &&
        entry.insigniaName === "Nulgath Insignia" &&
        entry.insigniaQuantity === 25,
    ),
  );
});
