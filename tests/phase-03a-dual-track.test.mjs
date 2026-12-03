import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { isComingSoon } from "../src/lib/site-feature-access.mjs";

const read = path => JSON.parse(fs.readFileSync(path, "utf8"));

test("canon Lore overlays open local routes and carry verified chronology and quest sources", () => {
  const lore = read("content-sources/lore/phase-03a-canon.json");
  const catalog = read("src/content/imported/catalog.json");
  const timeline = lore.sections.find(s => s.route.endsWith("/story-chronology-map"));
  const facts = new Map(lore.facts.map(fact => [fact.id, fact]));
  const dates = timeline.factIds.map(id => facts.get(id).releaseDate);
  assert.deepEqual(dates, [...dates].sort());
  for (const section of lore.sections) {
    assert.equal(isComingSoon(section.route), false);
    const profile = catalog.find(row => `/${row.category}/${row.slug}` === section.route);
    const body = read("public" + profile.bodyUrl);
    assert.equal(body.sections.filter(row => row.id === section.sectionId).length, 1);
    const blocks = body.sections.find(row => row.id === section.sectionId).blocks;
    assert.deepEqual(blocks.map(block => block.id), section.factIds.map(id => "canon-" + id));
    assert.ok(blocks.every(block => block.runs.some(run => run.href?.startsWith("https://"))));
  }
});

test("canon Class kits have exact slots, passive ranks and variant-specific acquisition", () => {
  const source = read("content-sources/class-recovery/phase-03a.json");
  const catalog = read("src/content/classes/catalog.json");
  const enhancements = read("src/content/enhancements/source.json").records;
  assert.equal(new Set(catalog.map(row => row.id)).size, catalog.length);
  for (const profile of source.profiles) {
    assert.ok(enhancements.some(row => row.name === profile.name));
    const record = catalog.find(row => row.id === profile.id);
    const body = read("public" + record.bodyUrl);
    assert.deepEqual(body.skills.filter(skill => !skill.passive).map(skill => skill.skillNumber), [1,2,3,4,5]);
    assert.equal(body.skills.filter(skill => skill.passive).length, 3);
    for (const skill of body.skills) {
      const expected = profile.skills.find(row => row.id === skill.id);
      assert.equal(skill.rankRequired, expected.rank);
      assert.equal(skill.cooldownSeconds, expected.cooldown);
      assert.equal(skill.manaCost, expected.manaCost);
      assert.deepEqual(skill.effects, expected.effects);
      assert.equal(skill.iconAsset, undefined);
    }
    assert.equal(body.acquisition.methods.length, profile.methods.length);
    for (const method of body.acquisition.methods) {
      const expected = profile.methods.find(row => row.id === method.id);
      assert.equal(method.source, expected.itemUrl);
      assert.equal(method.variantName, expected.variantName);
      assert.deepEqual(method.prerequisites, expected.prerequisites);
      assert.equal(method.evidence.linkedSource, expected.source);
    }
  }
});
