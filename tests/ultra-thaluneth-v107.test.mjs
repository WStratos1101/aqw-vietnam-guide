import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import crypto from 'node:crypto';
import { build } from 'esbuild';
import { Window } from 'happy-dom';
import { act, createElement } from 'react';
const window = new Window({url:'http://localhost/ultra-boss/ultra-thaluneth'});
for (const key of ['window','document','HTMLElement','Node','Event','MouseEvent','localStorage','MutationObserver','ResizeObserver','IntersectionObserver','history','location']) globalThis[key]=key==='window'?window:window[key];
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
globalThis.matchMedia=window.matchMedia.bind(window);
const {createRoot}=await import('react-dom/client');
const testDir = await fs.mkdtemp('.thaluneth-regression-');
const out = testDir + '/runtime.mjs';
after(() => fs.rm(testDir, {recursive: true, force: true}));
await build({stdin:{contents:`export * from './src/features/ultra/thaluneth-equipment';export * from './src/features/ultra/thaluneth-skill-boundary';export * from './src/features/ultra/thaluneth-v10-balance';export * from './src/features/ultra/EquipmentMetadata';export {inspectionForThalunethV10} from './src/features/ultra/ThalunethV10Battle';export {UltraDetail} from './src/features/ultra/UltraBoss';export {findBoss,ultraBosses} from './src/content/ultra';`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,outfile:out,platform:'node',format:'esm',packages:'external',loader:{'.css':'empty'}});
const api=await import(pathToFileURL(out).href);
const recipes=[['Deep Insignia ×5','Nameless Sword Bag ×1'],['Endless Dream ×1','Hopeless Life ×1','Loneliness Soul ×1','Pure Love ×1']];
const routes=api.THALUNETH_EQUIPMENT_ROUTES;
const baseline=JSON.parse(await fs.readFile(new URL('./fixtures/thaluneth-v107-baseline.json',import.meta.url),'utf8'));
const host=document.createElement('div');document.body.append(host);let root=createRoot(host);
after(async()=>{await act(async()=>root.unmount());await window.happyDOM.abort();});
const render=()=>act(async()=>root.render(createElement(api.UltraDetail,{boss:api.findBoss('ultra-thaluneth')})));
const click=async el=>{assert.ok(el);await act(async()=>el.dispatchEvent(new window.MouseEvent('click',{bubbles:true})));};
const equipment=()=>host.querySelector('.ish-v7-equipment');
const checkboxes=()=>[...equipment().querySelectorAll('input[type=checkbox]')];
const select=async i=>click([...equipment().querySelectorAll('.equipment-thumbnail')].find(b=>b.getAttribute('aria-label')===routes[i].itemName));
const progress=(done,total)=>assert.match(equipment().querySelector('.ultra-route-heading').textContent,new RegExp(`Tiến độ: ${done} / ${total} mốc`));

test('one typed recipe generates exactly two/four independent sourced milestones with stable unique IDs',()=>{
 assert.equal(routes.length,2);
 for(const [i,r] of routes.entries()){
  assert.deepEqual(r.quests.map(q=>q.name),recipes[i]);
  assert.equal(new Set(r.quests.map(q=>q.id)).size,recipes[i].length);
  for(const q of r.quests){assert.deepEqual(q.dependencies,[]);assert.equal(q.repeatability,'once');assert.equal(q.source,api.THALUNETH_EQUIPMENT_SOURCE);assert.deepEqual(q.items,[q.name]);}
  assert.deepEqual(api.thalunethMaterialsFor('ultra-thaluneth',r.itemName).map(m=>`${m.name} ×${m.quantity}`),recipes[i]);
  assert.deepEqual(api.equipmentFor(r.itemName,'ultra-thaluneth').materialRequirements.map(m=>`${m.name} ×${m.quantity}`),recipes[i]);
  assert.equal(api.thalunethRouteWithProgression('darkon-the-conductor',r),r);
  assert.equal(api.thalunethMaterialsFor('other-thaluneth',r.itemName),null);
  assert.equal(api.equipmentFor(r.itemName),undefined);
 }
 assert.doesNotMatch(JSON.stringify(routes),/Insignia ×50|Receive Armor|Thử thách Thalu/);
});

test('actual detail: 0/2 → 1/2 → 2/2, independent uncheck, four armor milestones, materials and persisted remount',async()=>{
 window.localStorage.clear();await render();
 assert.equal(checkboxes().length,2);progress(0,2);
 assert.deepEqual([...equipment().querySelectorAll('.equipment-materials li')].map(li=>li.textContent.replace(/×/,' ×')),recipes[0]);
 assert.equal(equipment().querySelectorAll('.material-requirements').length,1);
 await click(checkboxes()[0]);progress(1,2);await click(checkboxes()[1]);progress(2,2);
 await click(checkboxes()[0]);progress(1,2);assert.deepEqual(checkboxes().map(c=>c.checked),[false,true]);
 await select(1);progress(0,4);assert.equal(checkboxes().length,4);
 assert.deepEqual([...equipment().querySelectorAll('.equipment-materials li')].map(li=>li.textContent.replace(/×/,' ×')),recipes[1]);
 for(let i=0;i<4;i++){await click(checkboxes()[i]);progress(i+1,4);}
 await click(checkboxes()[2]);progress(3,4);
 await select(0);progress(1,2);assert.deepEqual(checkboxes().map(c=>c.checked),[false,true]);
 assert.doesNotMatch(equipment().textContent,/Thử thách Thalu’neth the Firstborn|Thử thách liên quan · Chưa xác minh cách nhận trang bị|Insignia ×50/);
 const saved=window.localStorage.length;assert.ok(saved>=6);
 await act(async()=>root.unmount());root=createRoot(host);await render();progress(1,2);
 await select(1);progress(3,4);assert.deepEqual(checkboxes().map(c=>c.checked),[true,true,false,true]);
});

test('equipment tracker reads the checklist saved before the route migration',async()=>{
 window.localStorage.clear();
 const [sword]=routes;
 const [first]=sword.quests;
 window.localStorage.setItem(
  `aqw:ultra:ultra-isharmla:${sword.id}:${first.id}:permanent`,JSON.stringify([first.id]));
 await act(async()=>root.unmount());root=createRoot(host);
 await render();
 assert.equal(checkboxes()[0].checked,true);
 progress(1,2);
});

test('skill boundary normalizes null and validates enum, effects, phase and Focus without casts',()=>{
 const base={id:'truth',monsterId:'boss',name:'Ones',source:'editor',cooldown:null,damageFormat:'max-hp',phase:'Toàn trận',playerEffects:['5 giây'],bossEffects:[],focusBehavior:'ignored'};
 assert.equal(api.normalizeThalunethSkill(base).cooldown,undefined);
 assert.equal(api.normalizeThalunethSkill(base).focusBehavior,'ignored');
 for(const [key,value] of [['cooldown',42],['phase',5],['playerEffects',[false]],['bossEffects','bad'],['damageFormat','imaginary'],['focusBehavior','invalid']])assert.throws(()=>api.normalizeThalunethSkill({...base,[key]:value}));
 for(const phase of [0,1,2]){
  const inspection=api.inspectionForThalunethV10(phase);
  for(const skill of inspection.activeSkills)assert.ok(skill.cooldown===undefined||typeof skill.cooldown==='string');
  assert.equal(inspection.activeSkills.find(s=>s.id==='truth').focusBehavior,'ignored');
  assert.equal(inspection.activeSkills.find(s=>s.id==='listen').focusBehavior,'respected');
  assert.ok(inspection.passiveSkills.some(p=>p.name==='Equation'));
 }
});

test('generated registries retain pre-migration data outside the verified Phase 02A Ultra fields',async()=>{
 const reviewed=JSON.parse(await fs.readFile(new URL('./phase-02a-legacy-ultra.json',import.meta.url),'utf8'));
 for(const [file,expected] of Object.entries(baseline.preMigration.registryHashes)){
  let bytes=await fs.readFile(file);
  if (file.endsWith('/inspection.json')) {
   const data=JSON.parse(bytes);
   for (const {boss,id,values} of reviewed.inspection) {
    Object.assign(data[boss].activeSkills.find(row=>row.id===id),values);
   }
   bytes=JSON.stringify(data,null,2)+'\n';
  }
  if (file.endsWith('/recovery.json')) {
   const data=JSON.parse(bytes);
   const kasuko=data.bosses.find(row=>row.id==='kasuko');
   kasuko.questRequirements=[];
   kasuko.sources=kasuko.sources.filter(source=>source.id!=='quest-access');
   bytes=JSON.stringify(data,null,2)+'\n';
  }
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),expected,file);
 }
 assert.equal(api.ultraBosses.filter(b=>b.slug==='ultra-thaluneth').length,1);
});

test('non-Thaluneth metadata lookup preserves every existing entity and aliases',async()=>{
 // Compare the pre-repair accessor's resolved result, including intentional
 // aliases such as ELoN -> canonical name, rather than assuming name == entity key.
 for(const [name,expected] of Object.entries(baseline.metadataLookupHashes)){
  const value=api.equipmentFor(name,'darkon-the-conductor');
  assert.equal(crypto.createHash('sha256').update(JSON.stringify(value)??'undefined').digest('hex'),expected,name);
 }
});

test('resolved non-Thaluneth recovery routes are unchanged, including Darkon',async()=>{
 const bosses=JSON.parse(await fs.readFile('src/content/ultra/bosses.json','utf8'));
 const recovery=JSON.parse(await fs.readFile('src/content/ultra/recovery.json','utf8'));
 for(const boss of [...bosses,...recovery.bosses]){
  const overrides=recovery.routeOverrides[boss.slug]||[];
  const expected=[...overrides,...boss.equipmentRoutes.filter(r=>!overrides.some(o=>o.itemName===r.itemName))];
  assert.deepEqual(api.findBoss(boss.slug).equipmentRoutes,expected,boss.slug);
 }
});

test('production prerender uses the real two-step equipment tracker after full build',async()=>{
 const html=await fs.readFile('dist/ultra-boss/ultra-thaluneth/index.html','utf8');
 assert.doesNotMatch(html,/Thử thách Thalu’neth the Firstborn|Thử thách liên quan · Chưa xác minh cách nhận trang bị/);
 const fragment=html.slice(html.indexOf('class="ish-v7-equipment"'),html.indexOf('class="ish-v7-equipment"')+15000);
 assert.equal((fragment.match(/type="checkbox"/g)||[]).length,2);
 for(const name of ['Deep Insignia','Nameless Sword Bag'])assert.ok(fragment.includes(name),name);
 assert.match(fragment,/0<!-- --> \/ <!-- -->2|0 \/ 2/);
});


test('preserved boss attacks keep their old damage ranges and approved damage types',()=>{
 const routine = new Set(['auto','hunter','listen','song']);
 const specials = new Set(['catastrophe','finale']);
 for (const [phase, damageType] of ['Physical Damage','Magical Damage','Magical Damage'].entries()) {
  const {activeSkills} = api.inspectionForThalunethV10(phase);
  for (const attack of activeSkills.filter(skill=>skill.monsterId==='boss')) {
   if (!routine.has(attack.id) && !specials.has(attack.id)) continue;
   const previous = baseline.skills[phase].find(skill=>skill.id===attack.id);
   assert.equal(attack.damage,previous.damage);
   assert.equal(attack.damageType,routine.has(attack.id)?damageType:'True Damage');
   assert.equal(attack.cooldown,attack.id==='finale'?'12 giây':previous.cooldown);
  }
 }
 const previous = baseline.constants.THALUNETH_V10_MIGRATION_RULES;
 const current = api.THALUNETH_V10_MIGRATION_RULES;
 assert.equal(current.maxStacks,previous.maxStacks);
 assert.deepEqual(current.playerPenaltyPerStack,previous.playerPenaltyPerStack);
 const extinction = api.THALUNETH_V10_EXTINCTION_RULES;
 for (const field of ['damage','castSeconds','alwaysHits','dotTotalDamage','dotDurationSeconds',
   'dotTickIntervalSeconds','dotTickDamage','consumeMigrationStacksOnCast','bossIncomingDamageIncreasePercent']) {
  assert.equal(extinction[field],baseline.constants.THALUNETH_V10_EXTINCTION_RULES[field],field);
 }
});
