import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { applyBatch007FarmRecovery } from '../scripts/lib/farm-batch007-recovery.mjs';
import { mainWorkflowTasks } from '../src/lib/farm-workflows.mjs';
import { validateFarmV2 } from '../src/lib/farm-v2.mjs';
const read=p=>JSON.parse(fs.readFileSync(p));
const recovery=read('content-sources/farm/source-recovery/batch-007.json');
const before=read('artifacts/qa/batch-007/items-before.json');
const registry=read('artifacts/qa/batch-007/registry-before.json');
const overlay=()=>{const items=structuredClone(before);applyBatch007FarmRecovery(items,structuredClone(registry),recovery);return items;};
const preview=overlay(), item=id=>preview.find(i=>i.id===id);

test('Batch 007 rejects source drift and replays deterministically without changing the shared registry',()=>{
 assert.equal(recovery.records.length,20);assert.deepEqual(overlay(),preview);
 const copy=structuredClone(registry);applyBatch007FarmRecovery(structuredClone(before),copy,recovery);assert.deepEqual(copy,registry);
 const broken=structuredClone(recovery);broken.sources[0].sha256='invalid';assert.throws(()=>applyBatch007FarmRecovery([],{},broken),/Changed Batch 007 source/);
});
test('DeathLord variants preserve one reward choice and one turn-in, with the exact Voucher identity',()=>{
 for(const i of preview.filter(i=>i.acquisitionRoutes[0].method==='Quest')){
  const route=i.acquisitionRoutes[0],q=registry.quests[route.questWorkflowIds.at(-1)];
  assert.deepEqual(route.directMaterials,q.rows);assert.equal(route.materialTree.requirements.length,q.rows.length);
  assert.equal(route.materialTotalsComplete,false);assert.equal(route.questGraph.filter(n=>n.display==='stepper').length,1);
  assert.ok(q.rewardChoices.some(r=>r.wikiUrl===i.wikiUrl));
  const helm=i.id.startsWith('archfiend-deathlord-');
  assert.equal(q.rewardChoices.length,helm?10:11);
  assert.equal(route.directMaterials.find(r=>r.name.startsWith('Voucher')).wikiUrl,'https://aqwwiki.wikidot.com/voucher-of-nulgath'+(helm?'':'-non-mem'));
 }
});
test('Awe purchase gates exclude subsequent tiers while keeping all global quests',()=>{
 for(const i of preview.filter(i=>i.id.startsWith('archmaster-')||i.id==='apprentice-of-awe-scarf')){
  const r=i.acquisitionRoutes[0],scarf=i.id==='apprentice-of-awe-scarf';
  assert.equal(r.questWorkflowIds.length,scarf?1:7);assert.equal(i.level,scarf?25:75);
  assert.equal(r.materialTree,null);assert.equal(r.ingredientApplicability.purchase,'not_applicable');
  assert.equal(r.completionTasks[0].preconditions.length,1);assert.ok(registry.quests['trissa-s-quests:awe-scention']);
 }
});
test('boosts distinguish armor, weapons, helms, and class skills without a fabricated none claim',()=>{
 assert.equal(item('archfiend-deathlord').boosts[0].percent,30);
 for(const id of ['archfiend-annihilator-of-death','archfiendish-spear-of-death'])assert.equal(item(id).boosts[0].percent,40);
 for(const i of preview.filter(i=>i.id.startsWith('archfiend-deathlord-'))){assert.equal(i.boosts[0].percent,20);assert.equal(i.boosts[0].targets.length,5);}
 for(const id of ['archpaladin-0-ac','arcana-invoker','archfiend-0-ac'])assert.equal(item(id).boostReviewStatus,'unverified');
 assert.equal(item('archmaster-of-awe-battle-armblades').boosts[0].kind,'damageToAll');
 assert.equal(item('archmaster-of-awe').boosts[0].kind,'damageToTagged');
});
test('Batch 007 release preserves outside-target records and contains the canonical overlay',()=>{
 const beforeRelease=read('artifacts/qa/batch-007/catalog-before.json');
 // The next batch retained the complete released catalog and quest registry.
 const released=read('artifacts/qa/batch-008/catalog-before.json');
 assert.deepEqual(validateFarmV2(released),[]);
 assert.deepEqual(validateFarmV2(read('src/content/farm/catalog-v2.generated.json')),[]);
 assert.deepEqual(released.items.map(i=>i.id),beforeRelease.items.map(i=>i.id));
 const changed = beforeRelease.items.filter((item,index)=>!isDeepStrictEqual(item,released.items[index])).map(item=>item.id);
 assert.deepEqual(changed.sort(),recovery.records.map(record=>record.id).sort());
 for(const item of preview)assert.deepEqual(released.items.find(row=>row.id===item.id),item);
});

test('Batch 007 release preserves shared quests and updates only seven material purchase gates',()=>{
 const releasedRegistry=read('artifacts/qa/batch-008/registry-before.json');
 const questIds=[...new Set([...Object.keys(releasedRegistry.quests),...Object.keys(registry.quests)])];
 assert.deepEqual(questIds.filter(id=>!isDeepStrictEqual(releasedRegistry.quests[id],registry.quests[id])),[]);
 const materialIds=[...new Set([...Object.keys(releasedRegistry.materials),...Object.keys(registry.materials)])];
 const changed=materialIds.filter(id=>!isDeepStrictEqual(releasedRegistry.materials[id],registry.materials[id]));
 const expected=recovery.records.filter(record=>record.routes.some(route=>route.shopGate)).map(record=>record.id);
 assert.equal(expected.length,7);
 assert.deepEqual(changed.sort(),expected.sort());
 const released=read('artifacts/qa/batch-008/catalog-before.json');
 for(const id of changed){
  const tasks=releasedRegistry.materials[id].tasks;
  const record=recovery.records.find(row=>row.id===id);
  for(const patch of record.routes.filter(route=>route.shopGate)){
   const route=released.items.find(item=>item.id===id).acquisitionRoutes.find(row=>row.id===patch.id);
   assert.ok(route.completionTasks.length,id);
   for(const task of route.completionTasks)
    assert.ok(tasks.some(row=>row.id===task.id&&isDeepStrictEqual(row.preconditions,task.preconditions)),id);
  }
 }
});
