import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { build } from 'esbuild';
import { Window } from 'happy-dom';
import { act, createElement } from 'react';
const window = new Window({url:'http://localhost/ultra-boss/ultra-thaluneth'});
for (const key of ['window','document','HTMLElement','Node','Event','MouseEvent','localStorage','MutationObserver','ResizeObserver','IntersectionObserver','history','location']) globalThis[key]=key==='window'?window:window[key];
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
globalThis.matchMedia=window.matchMedia.bind(window);
const {createRoot}=await import('react-dom/client');
const out='artifacts/qa/thaluneth-v107/runtime.mjs';
await fs.mkdir('artifacts/qa/thaluneth-v107',{recursive:true});
await build({stdin:{contents:`export * from './src/features/ultra/thaluneth-equipment';export * from './src/features/ultra/thaluneth-skill-boundary';export * from './src/features/ultra/thaluneth-v10-balance';export * from './src/features/ultra/EquipmentMetadata';export {inspectionForThalunethV10} from './src/features/ultra/ThalunethV10Battle';export {UltraDetail} from './src/features/ultra/UltraBoss';export {findBoss,ultraBosses} from './src/content/ultra';`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,outfile:out,platform:'node',format:'esm',packages:'external',loader:{'.css':'empty'}});
const api=await import('../'+out);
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

// Fingerprint every numeric and boolean combat value at its structural path.
function encounterCombatFingerprint(data) {
 const ignored = /(?:^|\.)sources$|^(?:asset|boss\.(?:description|relatedGuides)|detail\.story\w+|design\.(?:attribution|inspirationSources))(?:\.|$)|\.telegraph$/;
 const renames = {
  heartZoneProtocol: 'choirZoneProtocol', heartSpawnPosition: 'choirSpawnPosition',
  heartDamageEligiblePosition: 'choirDamageEligiblePosition', heartDamageFromInsideZone: 'choirDamageFromInsideZone',
  heartTimeoutSeconds: 'choirTimeoutSeconds', heartHp: 'choirHp',
  zoneActiveDuringHeart: 'zoneActiveDuringChoir', normalAttackCyclePausedDuringHeart: 'normalAttackCyclePausedDuringChoir',
  heart: 'drowned-choir',
 };
 const visit = (value, path) => {
  if (ignored.test(path)) return [];
  if (typeof value === 'number' || typeof value === 'boolean') return [[path,value]];
  if (typeof value === 'string') {
   const preserved = path === "skills.finale.cooldown" && value === "12 giây" ? "6 giây" : value;
   const quantities = preserved.match(/[+-]?\d+(?:[.,]\d+)*(?:%|s\b)?/g);
   return quantities ? [[path,quantities]] : [];
  }
  if (!value) return [];
  return Object.entries(value).flatMap(([key, item]) =>
   visit(item, path ? path + '.' + (renames[key] ?? key) : renames[key] ?? key));
 };
 return crypto.createHash('sha256').update(JSON.stringify(visit(data,''))).digest('hex');
}

test('generated registries and every numeric encounter balance value match the pre-migration snapshot',async()=>{
 for(const [file,expected] of Object.entries(baseline.preMigration.registryHashes)){
  assert.equal(crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex'),expected,file);
 }
 for(const [file,expected] of Object.entries(baseline.preMigration.combatFingerprints)){
  const data=JSON.parse(await fs.readFile(file,'utf8'));
  assert.equal(encounterCombatFingerprint(data),expected,file);
 }
 const encounter=JSON.parse(await fs.readFile('src/content/ultra/thaluneth-encounter.json','utf8'));
 assert.equal(encounter.inspection.monsters.find(m=>m.id==='boss').level,100);
 assert.equal(encounter.inspection.monsters.find(m=>m.id==='drowned-choir').level,null);
 const balance=JSON.parse(await fs.readFile('src/content/ultra/thaluneth-v10-balance.json','utf8'));
 assert.ok(balance.mechanics.migration);assert.ok(balance.mechanics.extinction);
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


test('Equation, Migration, Extinction and every phase balance output match the original implementation',async()=>{
 const encounter=JSON.parse(await fs.readFile('src/content/ultra/thaluneth-encounter.json','utf8'));
 for(const [key,value] of Object.entries(baseline.constants))assert.deepEqual(api[key],value,key);
 const routine = new Set(['auto','hunter','listen','song']);
 const specials = new Set(['catastrophe','finale']);
 for (const [phase, damageType] of ['Physical Damage', 'Magical Damage', 'Magical Damage'].entries()) {
  const expected = baseline.skills[phase].map(skill => {
   if (routine.has(skill.id)) return {
    ...skill,
    type: skill.type.replace(/^(Physical|Magic)(?= \/|$)/, damageType.replace(' Damage','')),
    damageType,
   };
   if (specials.has(skill.id)) return {
    ...skill,
    damageType: phase === 2 ? 'True Damage' : undefined,
    cooldown: skill.id === 'finale' ? '12 giây' : skill.cooldown,
   };
   return skill;
  });
  const actual = encounter.inspection.activeSkills.map(skill => api.rebalanceThalunethSkill(skill, phase));
  assert.deepEqual(actual, expected);
  const active = api.inspectionForThalunethV10(phase).activeSkills;
  assert.equal(active.filter(skill => skill.damageType === 'True Damage').length, phase === 2 ? 3 : 0);
 }
 assert.deepEqual(encounter.inspection.passiveSkills.map(passive=>api.rebalanceThalunethPassive(passive)),baseline.passives);
});
