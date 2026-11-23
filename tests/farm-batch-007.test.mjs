import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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
test('generated catalog validates, preserves all outside-target records, and contains the canonical overlay',()=>{
 const catalog=read('src/content/farm/catalog-v2.generated.json');assert.deepEqual(validateFarmV2(catalog),[]);
 const old=read('artifacts/qa/batch-007/catalog-before.json'), ids=new Set(recovery.records.map(r=>r.id));
 assert.deepEqual(catalog.items.filter(i=>!ids.has(i.id)),old.items.filter(i=>!ids.has(i.id)));
 for(const i of preview)assert.deepEqual(catalog.items.find(x=>x.id===i.id),i);
});

test('generated shared quest records stay intact; only seven target material purchase gates change',()=>{
 const actual=read('src/content/farm/quest-workflows.generated.json');
 assert.deepEqual(actual.quests,registry.quests);
 const changed=Object.keys(registry.materials).filter(id=>JSON.stringify(actual.materials[id])!==JSON.stringify(registry.materials[id]));
 const expected=recovery.records.filter(r=>r.routes.some(p=>p.shopGate)).map(r=>r.id);
 assert.deepEqual(changed.sort(),expected.sort());
 const catalog=read('src/content/farm/catalog-v2.generated.json');
 for(const id of changed){
  const tasks=actual.materials[id].tasks, route=catalog.items.find(i=>i.id===id).acquisitionRoutes[0];
  for(const t of route.completionTasks) assert.ok(tasks.some(q=>q.id===t.id && JSON.stringify(q.preconditions)===JSON.stringify(t.preconditions)));
 }
});
