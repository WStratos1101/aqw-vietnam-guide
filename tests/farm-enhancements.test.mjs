import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { farmBoost, farmBoostState } from "../src/lib/farm-details.mjs";
import { matchesFarmSubtype } from "../src/lib/farm-details.mjs";
import { validateFarmV2 } from "../src/lib/farm-v2.mjs";

const catalog = JSON.parse(
  fs.readFileSync("src/content/farm/catalog-v2.generated.json", "utf8"),
);
const source = JSON.parse(
  fs.readFileSync(
    "content-sources/farm/enhancements/enhancement-catalog.json",
    "utf8",
  ),
);
const byId = new Map(catalog.items.map((item) => [item.id, item]));

test("27 canonical Enhancement identities have exact slot and faction coverage", () => {
  assert.equal(source.entries.length, 27);
  assert.equal(new Set(source.entries.map((entry) => entry.id)).size, 27);
  assert.equal(new Set(source.entries.map((entry) => `${entry.family}:${entry.slot}:${entry.name}`)).size, 27);
  assert.equal(source.entries.filter((entry) => entry.family === "Awe").length, 5);
  assert.equal(source.entries.filter((entry) => entry.family === "Forge").length, 22);
  assert.deepEqual(
    Object.fromEntries(
      ["Weapon", "Helm", "Cape"].map((slot) => [
        slot,
        source.entries.filter((entry) => entry.slot === slot).length,
      ]),
    ),
    { Weapon: 15, Helm: 6, Cape: 6 },
  );
  for (const entry of source.entries) {
    const item = byId.get(entry.id);
    assert.ok(item, `${entry.id} generated`);
    assert.equal(item.entityType, "enhancement");
    assert.equal(item.category, "Enhancements");
    assert.equal(item.subtype, entry.slot);
    assert.equal(item.primaryGroupId, entry.family === "Awe" ? "awe" : "blacksmithing");
    assert.deepEqual(item.groupIds, [item.primaryGroupId]);
    assert.equal(item.enhancementIdentity.identityKey, `${entry.family.toLowerCase()}:${entry.slot.toLowerCase()}:${entry.name.toLowerCase()}`);
    assert.ok(item.sources.some((record) => record.url === item.enhancement.sourceUrl));
    assert.ok(item.acquisitionRoutes[0].enhancementUnlock);
  }
  assert.equal(catalog.items.filter((item) => item.entityType === "enhancement").length, 27);
});

test("Enhancement sources, effects, unlock evidence and stat tables are retained by rebuild output", () => {
  for (const entry of source.entries) {
    const item = byId.get(entry.id);
    const unlock = item.acquisitionRoutes[0].enhancementUnlock;
    const bytes = fs.readFileSync(unlock.guideExcerpt);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), unlock.guideExcerptSha256, entry.id);
    assert.equal(unlock.source, entry.wikiQuestUrl);
    assert.deepEqual(unlock.prerequisites, entry.acquisition.req, entry.id);
    assert.ok(item.enhancement.effectDetailsVi.length || item.enhancement.traitKind === "none");
    assert.equal(item.image, null, "no unverified Enhancement artwork is invented");
    if (entry.family === "Forge") assert.ok(item.enhancement.stats.length > 0, `${entry.id} stats`);
    if (entry.family === "Awe") {
      assert.deepEqual(Object.keys(item.enhancement.statPatterns).sort(), ["Fighter", "Healer", "Hybrid", "Lucky", "Thief", "Wizard"]);
      for (const rows of Object.values(item.enhancement.statPatterns)) assert.equal(rows.length, 11);
    }
    if (entry.acquisition.material.length) {
      assert.equal(item.acquisitionRoutes[0].materialTree.kind, "allOf");
      assert.equal(item.acquisitionRoutes[0].materialTree.requirements.length, entry.acquisition.material.length);
      for (const material of item.acquisitionRoutes[0].materialTree.requirements) {
        assert.ok(material.source.startsWith("https://aqwwiki.wikidot.com/"));
        assert.ok(material.sourceDetails?.length);
        assert.equal(material.sourceDetails[0].unlockRequirements, undefined);
      }
    }
  }
});

test("Enhancement boost fields are explicitly not applicable; physical equipment keeps Boost behavior", () => {
  const enhancements = catalog.items.filter((item) => item.entityType === "enhancement");
  assert.ok(enhancements.every((item) => item.boostReviewStatus === "not_applicable"));
  assert.ok(enhancements.every((item) => farmBoostState(item) === "not_applicable" && farmBoost(item).length === 0));
  const aweBlade = byId.get("blade-of-awe");
  assert.ok(aweBlade);
  assert.notEqual(aweBlade.boostReviewStatus, "not_applicable");
  assert.ok(farmBoost(aweBlade).length > 0);
});

test("Enhancement slot subtype filters work without changing the physical weapon subtype filter", () => {
  const weapon = byId.get("enh-forge-weapon-valiance");
  const helm = byId.get("enh-forge-helm-vim");
  const physical = byId.get("blade-of-awe");
  assert.equal(matchesFarmSubtype(weapon, "Enhancements", "Weapon"), true);
  assert.equal(matchesFarmSubtype(weapon, "Enhancements", "Helm"), false);
  assert.equal(matchesFarmSubtype(helm, "Enhancements", "Helm"), true);
  assert.equal(matchesFarmSubtype(physical, "Weapons", "Sword"), true);
});

test("shared exact Wiki shop URLs are allowed only for same-family, same-slot Enhancements", () => {
  assert.deepEqual(validateFarmV2(catalog), []);
  const physical = catalog.items.filter((item) => item.entityType !== "enhancement");
  const duplicatePhysical = structuredClone(catalog);
  const first = duplicatePhysical.items.find((item) => item.entityType !== "enhancement");
  const second = duplicatePhysical.items.find((item) => item.id !== first.id && item.entityType !== "enhancement");
  second.wikiUrl = first.wikiUrl;
  assert.ok(validateFarmV2(duplicatePhysical).some((error) => error.includes("Duplicate canonical URL")));
  assert.ok(physical.length > 0);
});
