import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { farmBrowserPayload } from "../scripts/lib/farm-browser-payload.mjs";

const read = file => JSON.parse(fs.readFileSync("src/content/farm/" + file));

test("Farm browser projection retains acquisition, source links and exact protected records", () => {
  const file = "catalog-v2.generated.json";
  const original = read(file);
  const runtime = farmBrowserPayload(file, original);
  assert.deepEqual(runtime.items.map(item => item.id), original.items.map(item => item.id));
  for (const [index, item] of original.items.entries()) {
    const browserItem = runtime.items[index];
    if (item.projectIdentity) {
      assert.deepEqual(browserItem, item);
      continue;
    }
    for (const key of ["acquisitionRoutes", "sources", "image", "previewImage", "setIds",
      "enhancementUnlock", "effects", "boosts", "availability", "acquisitionBrief", "regions", "groupIds",
      "classHref", "prerequisites", "membership", "rarity"]) {
      assert.deepEqual(browserItem[key], item[key], `${item.id} ${key}`);
    }
    assert.equal(browserItem.fieldEvidence, undefined);
    assert.equal(browserItem.groupEvidence, undefined);
  }
  assert.ok(original.items.some(item => item.fieldEvidence));
  assert.ok(Buffer.byteLength(JSON.stringify(runtime)) < Buffer.byteLength(JSON.stringify(original)));
});
test("Farm set projection keeps public membership, order, and source URLs", () => {
  const file = "equipment-sets.generated.json";
  const original = read(file);
  const runtime = farmBrowserPayload(file, original);
  assert.deepEqual(runtime.sets, original.sets.map(({ evidence, ...set }) => set));
  assert.ok(original.sets.some(set => set.evidence));
});
