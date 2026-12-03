import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { applyBatch009FarmRecovery } from '../scripts/lib/farm-batch009-recovery.mjs';
import { mainWorkflowTasks, sumMaterials } from '../src/lib/farm-workflows.mjs';
import { validateFarmV2 } from '../src/lib/farm-v2.mjs';
const read = p => JSON.parse(fs.readFileSync(p));
const recovery = read('content-sources/farm/source-recovery/batch-009.json');
const before = read('artifacts/qa/batch-009/items-before.json');
const oldRegistry = read('artifacts/qa/batch-009/registry-before.json');
const items = structuredClone(before), registry = structuredClone(oldRegistry);
applyBatch009FarmRecovery(items, registry, recovery);
const item = id => items.find(i => i.id === id);
const route = id => item(id).acquisitionRoutes[0];

test('Batch 009 replays idempotently, rejects source drift and preserves AND versus OR', () => {
 const copy = structuredClone(items), reg = structuredClone(registry);
 applyBatch009FarmRecovery(copy, reg, recovery); assert.deepEqual(copy, items); assert.deepEqual(reg, registry);
 const bad = structuredClone(recovery); bad.sources[0].sha256 = 'changed';
 assert.throws(() => applyBatch009FarmRecovery([], {}, bad), /Changed Batch 009 source/);
 const changed = structuredClone(before); changed.find(i => i.id === 'crown-of-wrath').acquisitionRoutes[0].materialTree.kind = 'anyOf';
 assert.throws(() => applyBatch009FarmRecovery(changed, structuredClone(oldRegistry), recovery), /merge recipe mismatch/);
});
test('Chibi shares one canonical fixed-reward quest without consuming the two owned armors', () => {
 const r = route('chibi-vordred'), tasks = mainWorkflowTasks(r, registry);
 assert.equal(tasks.length, 1); assert.equal(tasks[0].id, 'vordred-s-quests:empower-vordred-s-armor');
 assert.ok(tasks[0].fixedRewards.some(x => x.name === 'Chibi Vordred'));
 assert.equal(tasks[0].ownedItems.length, 2); assert.deepEqual(sumMaterials(tasks), []);
 assert.equal(r.directMaterials[0].temporary, true);
});
test('Cursed DoomBlade consumes four reagents but only requires ownership of its base weapon', () => {
 const r = route('cursed-doomblade'), q = registry.quests[r.questWorkflowIds[0]];
 assert.deepEqual(q.rows.map(r => [r.name,r.quantity]), [['Ultimate Darkness Gem',50],['Darkness Shard',1],['Necrotic Orb',100],['Flaming Skull',50]]);
 assert.equal(q.ownedItems[0].name, "Sepulchure's Undead DoomBlade");
 assert.ok(!r.directMaterials.some(r => r.name === q.ownedItems[0].name));
});
test('Dark Lord keeps seasonal merge separate from the explicitly no-input owner quest', () => {
 const i = item('dark-lord'); assert.equal(i.acquisitionRoutes.length, 2);
 assert.equal(i.acquisitionRoutes[0].materialTree.requirements.length, 6);
 const r = i.acquisitionRoutes[1], q = registry.quests[r.questWorkflowIds[0]];
 assert.deepEqual(q.rows, []); assert.equal(q.explicitNoRequiredItems, true);
 assert.equal(r.materialTree, null); assert.equal(q.ownedItems[0].name, 'Darkside');
 assert.equal(q.fixedRewards.length, 5); assert.equal(r.ingredientApplicability.questIngredients, 'not_applicable');
});
test('DragonBlade keeps reverse exchange and both quest providers as three alternatives', () => {
 const i = item('dragonblade-of-nulgath'); assert.equal(i.acquisitionRoutes.length, 3);
 assert.equal(i.acquisitionRoutes[0].materialTree.requirements[0].itemId, 'dual-dragonblades-of-nulgath');
 for (const r of i.acquisitionRoutes.slice(1)) {
  assert.equal(r.directMaterials.length, 7); assert.equal(r.materialTotalsComplete, false);
  assert.equal(mainWorkflowTasks(r, registry)[0].fixedRewards.length, 2);
  assert.ok(!r.directMaterials.some(x => x.name === 'Dual DragonBlades of Nulgath'));
 }
});
test('DeathLord variants retain one reward choice and exact Voucher identities', () => {
 const ids = ['corpse-hijacker-of-nulgath','deathless-wings-of-nulgath','deathlord-blade-of-nulgath','deathlord-cloak-of-nulgath','deathlord-spines-of-nulgath','doomblade-of-genocide','dual-fiendlord-s-claymores'];
 for (const id of ids) {
  const r = route(id), tasks = mainWorkflowTasks(r, registry); assert.equal(tasks.length, 1);
  const accessory = item(id).boosts[0].percent === 20;
  assert.equal(tasks[0].rewardChoices.length, accessory ? 10 : 11);
  assert.equal(r.directMaterials.find(x => x.name.startsWith('Voucher')).wikiUrl, 'https://aqwwiki.wikidot.com/voucher-of-nulgath' + (accessory ? '' : '-non-mem'));
 }
 assert.equal(item('dual-fiendlord-s-claymores').availability, 'rare');
});
test('Dual Caladbolgs never turns a random one-percent reward into a guaranteed hundred runs', () => {
 const r = route('dual-caladbolgs'), q = mainWorkflowTasks(r, registry)[0];
 assert.ok(q.randomRewards.some(x => x.name === 'Dual Caladbolgs'));
 assert.ok(!q.fixedRewards.some(x => x.name === 'Dual Caladbolgs'));
 assert.equal(q.numberOfRuns, undefined); assert.equal(q.rewardQuantity, null);
 assert.deepEqual(sumMaterials([q]).map(x => [x.name,x.quantity]), [['Legion Token',5]]);
});
test('Empowered Bloodletter preserves owned base weapon and five weekly currency receipts', () => {
 assert.equal(item('empowered-bloodletter').availability, 'pseudo-rare');
 assert.equal(item('empowered-bloodletter').fieldEvidence.availability, 'https://aqwwiki.wikidot.com/empowered-bloodletter');
 const r = route('empowered-bloodletter'), mode = r.farmModes[0], main = mainWorkflowTasks(r, registry, mode.id);
 assert.equal(main.length, 1); assert.equal(main[0].quest, 'Empowered Bloodletter');
 assert.equal(main[0].ownedItems[0].name, 'Bloodletter of Nulgath');
 assert.equal(mode.questRuns['nulgath-s-quests:nulgath-the-archfiend'], 5);
 assert.equal(r.directMaterials.find(x => x.name === 'Nulgath Insignia').quantity, 25);
 assert.equal(r.directMaterials.length, 5); assert.equal(item('empowered-bloodletter').boosts[0].percent, 51);
 assert.equal(mode.materials.length, 5);
 assert.ok(!mode.materials.some(row => row.name.includes('Defeated')));
 assert.equal(mode.insignias[0].rows[0].temporary, true);
});
test('weekly receipt rows shared by the generator remain unchanged outside the selected route', () => {
 const copy = structuredClone(before), reg = structuredClone(oldRegistry);
 const rows = reg.quests['nulgath-s-quests:nulgath-the-archfiend'].rows;
 const untouched = structuredClone(rows);
 copy.find(i => i.id === 'empowered-bloodletter').acquisitionRoutes[0].farmModes[0].insignias[0].rows = rows;
 applyBatch009FarmRecovery(copy, reg, recovery);
 assert.deepEqual(rows, untouched);
 assert.deepEqual(reg.quests['nulgath-s-quests:nulgath-the-archfiend'], oldRegistry.quests['nulgath-s-quests:nulgath-the-archfiend']);
});
test('Class equipment boosts remain unknown; explicit armor level80 stays separate from quest95', () => {
 for (const id of ['chaos-avenger','chrono-assassin-merge','dark-lord','dragonslayer-general-class-merge','dragonsoul-shinobi-class']) assert.equal(item(id).boostReviewStatus, 'unverified');
 assert.equal(item('dark-dragon-slayer').level, 80); assert.equal(item('dark-dragon-slayer-s-halberd').level, 80);
 assert.equal(item('empowered-bloodletter').level, null);
 assert.equal(route('chaos-avenger').materialTree, null); assert.equal(route('chaos-avenger').purchase.amount, 0);
});
test('Batch 009 release preserves outside-target records, shared quests and twenty exact local images', () => {
 const beforeRelease=read('artifacts/qa/batch-009/catalog-before.json');
 const releasedPreview=read('artifacts/qa/batch-009/overlay-preview.json');
 const releasedRegistry=read('artifacts/qa/batch-009/registry-preview.json');
 const expected=structuredClone(beforeRelease);
 const expectedRegistry=structuredClone(oldRegistry);
 const historicalRecovery=structuredClone(recovery);
 // 3404a6c predates the subsequent strictly sourced Bloodletter availability review.
 const laterReview=historicalRecovery.records.find(record=>record.id==='empowered-bloodletter');
 const releasedBloodletter=releasedPreview.find(item=>item.id===laterReview.id);
 const currentBloodletter=item(laterReview.id);
 assert.equal(laterReview.availability,'pseudo-rare');
 assert.equal(currentBloodletter.fieldEvidence.availability,laterReview.wikiUrl);
 assert.equal(releasedBloodletter.availability,null);
 delete laterReview.availability;
 laterReview.unresolved=releasedBloodletter.batch009Review.unresolved;
 applyBatch009FarmRecovery(expected.items,expectedRegistry,historicalRecovery);

 const fingerprint=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
 // Fingerprints measured independently from the two generated files at 3404a6c.
 assert.equal(fingerprint(expected),'4fdfd7f5bef3a9dfd2c9c231ec3eae225916bd73e4eb9fc93d6bd622ce44a6ee');
 assert.equal(fingerprint(expectedRegistry.quests),'2dacf3f59727dbe6b5aab667d3b6163b52db84e70aae5b14d3a44339389ae7bd');
 assert.deepEqual(validateFarmV2(read('src/content/farm/catalog-v2.generated.json')),[]);
 assert.deepEqual(expected.items.map(item=>item.id),beforeRelease.items.map(item=>item.id));
 const changed=beforeRelease.items.filter((item,index)=>!isDeepStrictEqual(item,expected.items[index])).map(item=>item.id);
 assert.deepEqual(changed.sort(),recovery.records.map(record=>record.id).sort());
 for(const item of releasedPreview)assert.deepEqual(expected.items.find(row=>row.id===item.id),item,item.id);
 for(const [id,quest] of Object.entries(oldRegistry.quests))assert.deepEqual(expectedRegistry.quests[id],quest,id);
 assert.deepEqual(Object.keys(expectedRegistry.quests).filter(id=>!oldRegistry.quests[id]).sort(),[
  'ai-no-miko-s-quests:the-8-heads-of-orochi',
  'cysero-s-quests:upgrade-sepulchure-s-undead-blade',
  'darkside-orb-s-quest:darkside-gear',
 ]);
 assert.equal(fingerprint(releasedRegistry.quests),fingerprint(expectedRegistry.quests));
 const images=read('artifacts/qa/batch-009/images.json');
 assert.equal(images.length,20);
 for(const image of images){assert.ok(image.hashMatches,image.id);assert.ok(image.sourceImageLinkMatches,image.id);}
});
