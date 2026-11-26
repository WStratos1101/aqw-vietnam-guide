import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { build } from 'esbuild';
import { Window } from 'happy-dom';
import { act, createElement } from 'react';
import { renderToString } from 'react-dom/server';
const window = new Window({url:'http://localhost/ultra-boss'});
for(const key of ['window','document','HTMLElement','HTMLDetailsElement','Node','Event','MouseEvent','localStorage','MutationObserver','ResizeObserver','IntersectionObserver','history','location'])
 globalThis[key]=key==='window'?window:window[key];
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
globalThis.matchMedia=window.matchMedia.bind(window);
const {createRoot}=await import('react-dom/client');
const compiled=await build({stdin:{contents:`export {App} from './src/App'; export {resolveRoute} from './src/lib/routes'; export {installRouteViews} from './src/features/route-views'; export {Detail as RouteDetail} from './src/features/ultra/route'; export {ultraBosses,findBoss} from './src/content/ultra'; export {UltraDirectory,UltraDetail} from './src/features/ultra/UltraBoss'; export {combatFor} from './src/features/ultra/CombatCodex'; export {inspectionFor} from './src/features/ultra/EnemyInspection'; export {detailFor} from './src/features/ultra/BossTactics';`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,write:false,platform:'node',format:'esm',packages:'external',loader:{'.css':'empty'}});
await fs.mkdir('artifacts/qa/isharmla-v4',{recursive:true});
await fs.writeFile('artifacts/qa/isharmla-v4/interactions.mjs',compiled.outputFiles[0].text);
const {App,resolveRoute,installRouteViews,RouteDetail,ultraBosses,findBoss,UltraDirectory,UltraDetail,combatFor,inspectionFor,detailFor}=await import('../artifacts/qa/isharmla-v4/interactions.mjs');
const j=JSON.parse(await fs.readFile('src/content/ultra/isharmla-encounter.json','utf8'));
const host=document.createElement('div');document.body.append(host);const root=createRoot(host);
after(async()=>{await act(async()=>root.unmount());await window.happyDOM.abort();});
const click=async el=>{assert.ok(el);await act(async()=>el.dispatchEvent(new window.MouseEvent('click',{bubbles:true})));};

test('actual accessors use one canonical overlay and leave generated registries free of Isharmla',async()=>{
 assert.equal(ultraBosses.filter(b=>/ishar.?mla/i.test(b.slug)).length,1);
 assert.deepEqual(findBoss('ultra-isharmla'),j.boss);
 assert.deepEqual(combatFor('ultra-isharmla'),j.combat);
 assert.deepEqual(inspectionFor('ultra-isharmla'),j.inspection);
 assert.deepEqual(detailFor('ultra-isharmla'),j.detail);
 for(const name of ['combat','inspection','details','recovery'])assert.doesNotMatch(await fs.readFile(`src/content/ultra/${name}.json`,'utf8'),/ultra-isharmla/);
});
test('all exposed layers keep five-second effects and the qualified Focus/transfer semantics',()=>{
 for(const [name,id] of [['Ones','truth'],['The Call','listen']]){
  assert.match(j.boss.mechanics.find(m=>m.id===id).description,/5 giây/);
  assert.match(j.combat.mechanics.find(m=>m.id===id).effect,/5 giây/);
  assert.match(j.inspection.activeSkills.find(s=>s.name===name).playerEffects.join(' '),/5 giây/);
  assert.match(j.detail.tauntGuide.find(g=>g.target===name).instruction,/5 giây/);
 }
 assert.match(j.combat.mechanics.find(m=>m.id==='truth').notes.join(' '),/1:1/);
 assert.match(j.inspection.activeSkills.find(s=>s.name==='Ones').playerEffects.join(' '),/ngoài Zone/);
 for(const layer of [j.boss.mechanics.find(m=>m.id==='listen'),j.combat.mechanics.find(m=>m.id==='listen'),j.inspection.activeSkills.find(m=>m.name==='The Call'),j.detail.notes.find(m=>m.id==='call-exclusions')])
  assert.match(JSON.stringify(layer),/phase flags/);
 assert.deepEqual(j.design.heartZoneProtocol.zonePlayerMustRemainCleanOf,['Ones','The Call']);
 assert.equal(j.design.heartZoneProtocol.zoneActiveDuringHeart,true);
 for(const team of j.boss.recommendedTeams){
  assert.equal(team.classes.length,4);
  assert.equal(team.classes.filter(c=>/ngoài Zone/.test(c.role)).length,3);
  assert.match(team.strategy.join(' '),/70%\/35%/);
  assert.match(team.strategy.join(' '),/đổi vị trí và Taunt/);
 }
});
test('Weekly filter renders exactly one correctly named card and excludes it from Daily',async()=>{
 await act(async()=>root.render(createElement(UltraDirectory)));
 await click([...host.querySelectorAll('button')].find(b=>b.textContent.startsWith('Weekly')));
 const cards=host.querySelectorAll('a.ultra-boss-card[href="/ultra-boss/ultra-isharmla"]');
 assert.equal(cards.length,1);assert.equal(cards[0].querySelector('h2').textContent,"Ultra Ishar'mla");
 assert.match(cards[0].textContent,/WEEKLY BOSS/);
 await click([...host.querySelectorAll('button')].find(b=>b.textContent.startsWith('Daily')));
 assert.equal(host.querySelectorAll('a[href="/ultra-boss/ultra-isharmla"]').length,0);
});
test('detail shows full title, boss HP, join, durations, Heart split and quest exchange without false artwork or wiki claims',async()=>{
 window.history.replaceState(null,'','/ultra-boss/ultra-isharmla');
 await act(async()=>root.render(createElement(UltraDetail,{boss:findBoss('ultra-isharmla')})));
 assert.equal(host.querySelector('h1').textContent.toLowerCase(),"Ishar'mla The Firstborn".toLowerCase());
 const text=host.textContent;
 for(const value of ['/join ultraIsharmla','10.000.000','Ones — 5 giây','The Call — 5 giây','1 người — Trong Zone','3 người — Ngoài Zone','The peace before ×1','Seaborn Insigina ×5',"Ishar'mla, The Firstborn"])
  assert.ok(text.includes(value),value);
 assert.doesNotMatch(text,/Fan Concept/i);
 assert.ok(host.querySelector('.ultra-hero-art .ultra-asset-placeholder'));
 assert.equal(host.querySelectorAll('.ultra-hero-art img').length,0);
 assert.equal(j.rewardExchange.npc,null);assert.equal(j.rewardExchange.resetTime,null);
 assert.equal(j.asset.usageStatus,'pending');
 for(const a of host.querySelectorAll('a[href]'))assert.doesNotMatch(a.getAttribute('href'),/aqwwiki\.wikidot\.com\/[^/]*ishar/i);
});

test('actual App/router resolves the canonical detail and server renders its content instead of a 404',()=>{
 const path='/ultra-boss/ultra-isharmla';
 assert.equal(resolveRoute(path,[],{}).is404,false);
 window.history.replaceState(null,'',path);
 installRouteViews({'ultra-detail':RouteDetail});
 const html=renderToString(createElement(App));
 const parsed=document.createElement('div');parsed.innerHTML=html;
 assert.equal(parsed.querySelector('h1').textContent.toLowerCase(),"ishar'mla the firstborn");
 assert.ok(parsed.textContent.includes('/join ultraIsharmla'));
 assert.ok(parsed.textContent.includes('10.000.000'));
 assert.doesNotMatch(parsed.textContent,/Lạc khỏi bản đồ/);
});
