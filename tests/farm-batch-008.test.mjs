import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { applyBatch008FarmRecovery } from '../scripts/lib/farm-batch008-recovery.mjs';
import { validateFarmV2, routesFor } from '../src/lib/farm-v2.mjs';
const read = p => JSON.parse(fs.readFileSync(p));
const recovery = read('content-sources/farm/source-recovery/batch-008.json');
const before = read('artifacts/qa/batch-008/items-before.json');
const oldRegistry = read('artifacts/qa/batch-008/registry-before.json');
const items = structuredClone(before), registry = structuredClone(oldRegistry);
applyBatch008FarmRecovery(items, registry, recovery);
const item = id => items.find(i => i.id === id);
const route = id => item(id).acquisitionRoutes[0];

test('Batch 008 is deterministic, idempotent and rejects changed source bytes', () => {
 const copy = structuredClone(items), reg = structuredClone(registry);
 applyBatch008FarmRecovery(copy, reg, recovery);
 assert.deepEqual(copy, items); assert.deepEqual(reg, registry);
 const bad = structuredClone(recovery); bad.sources[0].sha256 = 'changed';
 assert.throws(() => applyBatch008FarmRecovery([], {}, bad), /Changed Batch 008 source/);
});
test('Caladbolg keeps random reward, consumed turn cost and owned conditions distinct', () => {
 const r = route('caladbolg'), q = registry.quests[r.questWorkflowIds[0]];
 assert.deepEqual(r.directMaterials.map(x => [x.name, x.quantity]), [['Legion Token', 5], ['Soul Shard', 1]]);
 assert.equal(q.rows[1].temporary, true);
 assert.equal(q.ownedItems[0].name, 'Legion Titan'); assert.equal(q.ownedItems[0].usage, 'owned');
 assert.ok(q.randomRewards.some(x => x.name === 'Caladbolg'));
 assert.ok(!q.fixedRewards.some(x => x.name === 'Caladbolg'));
 assert.equal(q.rewardQuantity, null); assert.equal(q.numberOfRuns, undefined);
 assert.equal(r.materialTotalsComplete, false);
});
test('Zular consumes one hundred Essence; Bright Knight daily quests are material sources', () => {
 assert.equal(route('armor-of-zular').directMaterials[0].quantity, 100);
 const r = route('bright-knight-armor');
 assert.equal(r.questWorkflowIds.length, 2);
 assert.ok(r.questGraph.every(q => q.role === 'materialSource' && q.display === 'condition'));
 assert.deepEqual(r.questWorkflowIds.map(id => registry.quests[id].repeatability), ['daily', 'daily']);
 assert.ok(r.materialTree.requirements.some(x => x.quantity === 1000000));
 assert.ok(r.steps.some(s => s.includes('không cộng thành 100 ngày')));
});
test('Blade of Awe alternatives do not combine recipes or inherit Museum geography', () => {
 const i = item('blade-of-awe'); assert.equal(i.acquisitionRoutes.length, 3);
 assert.equal(i.acquisitionRoutes[0].materialTree.requirements.length, 5);
 assert.equal(i.acquisitionRoutes[1].purchase.amount, 0);
 assert.equal(i.acquisitionRoutes[1].materialTree, null);
 assert.equal(i.acquisitionRoutes[2].materialTree.requirements[0].itemId, 'dual-blades-of-awe');
 assert.equal(i.acquisitionRoutes[2].regionId, null);
 assert.ok(!routesFor(i, 'greenguard-forest').some(r => r.id === 'reverse-dual-exchange'));
 assert.equal(new Set(i.acquisitionRoutes.flatMap(r => r.questWorkflowIds || [])).size, 5);
});
test('equipped boost targets stay exact; quest level is not equipment base level', () => {
 assert.equal(item('blood-ranger').boosts[0].percent, 40);
 assert.equal(item('blood-ranger-bow').boosts[0].percent, 50);
 assert.deepEqual(item('blood-ranger').boosts[0].targets, ['Dragon']);
 assert.deepEqual(item('chaorrupter-unlocked-free-player').boosts[0].targets, ['Chaos', 'Drakath']);
 assert.equal(item('awescended').level, 98);
 assert.deepEqual(item('awescended').boosts.map(b => b.kind).sort(), ['classPoints','gold','reputation']);
 assert.equal(item('awescended-omni-armblades').boosts[0].percent, 40);
 assert.deepEqual(item('celestial-abyss-blade').boosts[0].targets, ['Elemental']);
 for (const id of ['caladbolg','bright-knight-armor','blaze-binder-merge','armor-of-zular']) assert.equal(item(id).boostReviewStatus, 'unverified');
});
test('Champion Ender receives one chosen reward with non-member Voucher and one turn recipe', () => {
 const r = route('champion-ender-of-nulgath'), q = registry.quests['oversoul-spirit-s-quests:it-calls-to-you'];
 assert.deepEqual(r.directMaterials, q.rows);
 assert.ok(q.rewardChoices.some(x => x.wikiUrl === item('champion-ender-of-nulgath').wikiUrl));
 assert.equal(q.rewardChoices.length, 11);
 assert.equal(r.questGraph.filter(n => n.display === 'stepper').length, 1);
 assert.equal(r.directMaterials.find(x => x.name.startsWith('Voucher')).wikiUrl, 'https://aqwwiki.wikidot.com/voucher-of-nulgath-non-mem');
});
test('Batch 008 release preserves every outside-target item and original shared quest', () => {
 const beforeRelease=read('artifacts/qa/batch-008/catalog-before.json');
 const released=read('artifacts/qa/batch-009/catalog-before.json');
 const releasedRegistry=read('artifacts/qa/batch-009/registry-before.json');
 const expected=structuredClone(beforeRelease);
 const expectedRegistry=structuredClone(oldRegistry);
 applyBatch008FarmRecovery(expected.items,expectedRegistry,recovery);
 assert.deepEqual(validateFarmV2(released),[]);
 assert.deepEqual(validateFarmV2(read('src/content/farm/catalog-v2.generated.json')),[]);
 assert.deepEqual(released.items.map(item=>item.id),beforeRelease.items.map(item=>item.id));
 const changed=beforeRelease.items.filter((item,index)=>!isDeepStrictEqual(item,released.items[index])).map(item=>item.id);
 assert.deepEqual(changed.sort(),recovery.records.map(record=>record.id).sort());
 assert.deepEqual(released.items.filter((item,index)=>!isDeepStrictEqual(item,expected.items[index])).map(item=>item.id),[]);
 for(const item of items)assert.deepEqual(released.items.find(row=>row.id===item.id),item);
 for(const [id,quest] of Object.entries(oldRegistry.quests))assert.deepEqual(releasedRegistry.quests[id],quest,id);
 assert.deepEqual(Object.keys(releasedRegistry.quests).filter(id=>!oldRegistry.quests[id]).sort(),[
  'altar-of-caladbolg-s-quest:pay-homage-to-caladbolg',
  'crulon-s-quests:armor-of-zular',
  'lady-celestia-s-quests:seal-of-darkness',
  'lady-celestia-s-quests:seal-of-light',
  'valencia-s-quests:find-the-blade',
  'valencia-s-quests:find-the-handle',
  'valencia-s-quests:find-the-hilt',
  'valencia-s-quests:find-the-runes',
  'valencia-s-quests:find-the-stonewrit',
  'virgil-s-quests:circles-of-fate',
 ]);
 for(const [id,quest] of Object.entries(expectedRegistry.quests))assert.deepEqual(releasedRegistry.quests[id],quest,id);
});
test('all twenty existing images have exact-page provenance and matching bytes', () => {
 const images = read('artifacts/qa/batch-008/images.json'); assert.equal(images.length, 20);
 for (const image of images) { assert.ok(image.hashMatches, image.id); assert.ok(image.sourceImageLinkMatches, image.id); }
});
