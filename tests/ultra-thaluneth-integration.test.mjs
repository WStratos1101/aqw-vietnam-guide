import { LEGACY_THALUNETH_PATH, THALUNETH_PATH } from "../src/lib/thaluneth-identity.mjs";
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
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
const testDir = await fs.mkdtemp('.thaluneth-integration-');
const fixture = testDir + '/interactions.mjs';
after(() => fs.rm(testDir, {recursive: true, force: true}));
await fs.writeFile(fixture,compiled.outputFiles[0].text);
const {App,resolveRoute,installRouteViews,RouteDetail,ultraBosses,findBoss,UltraDirectory,UltraDetail,combatFor,inspectionFor,detailFor}=await import(pathToFileURL(fixture).href);
const j=JSON.parse(await fs.readFile('src/content/ultra/thaluneth-encounter.json','utf8'));
const host=document.createElement('div');document.body.append(host);const root=createRoot(host);
after(async()=>{await act(async()=>root.unmount());await window.happyDOM.abort();});
const click=async el=>{assert.ok(el);await act(async()=>el.dispatchEvent(new window.MouseEvent('click',{bubbles:true})));};

test('actual accessors use one canonical overlay and leave generated registries free of Thaluneth',async()=>{
 assert.equal(ultraBosses.filter(b=>/thaluneth/i.test(b.slug)).length,1);
 assert.deepEqual(findBoss('ultra-thaluneth'),j.boss);
 assert.deepEqual(combatFor('ultra-thaluneth'),j.combat);
 assert.deepEqual(inspectionFor('ultra-thaluneth').monsters, j.inspection.monsters.map(monster =>
  monster.id === 'drowned-choir' ? { ...monster, stackLimit: 'unlimited' } : monster));
 assert.equal(inspectionFor('ultra-thaluneth').activeSkills.filter(skill=>skill.monsterId==='drowned-choir').length,5);
 assert.deepEqual(detailFor('ultra-thaluneth'),j.detail);
 for(const name of ['combat','inspection','details','recovery'])assert.doesNotMatch(await fs.readFile(`src/content/ultra/${name}.json`,'utf8'),/ultra-thaluneth/);
});
test('all exposed layers preserve Ones and The Call Focus and transfer semantics',()=>{
 for(const [name,id] of [['Ones','truth'],['The Call','listen']]){
  assert.match(j.boss.mechanics.find(m=>m.id===id).description,/5 giây/);
  assert.match(j.combat.mechanics.find(m=>m.id===id).effect,/5 giây/);
  assert.match(j.inspection.activeSkills.find(s=>s.name===name).playerEffects.join(' '),/5 giây/);
  assert.match(j.detail.tauntGuide.find(g=>g.target===name).instruction,/5 giây/);
 }
 assert.match(j.combat.mechanics.find(m=>m.id==='truth').effect,/1:1/);
 assert.match(j.inspection.activeSkills.find(s=>s.name==='Ones').playerEffects.join(' '),/ngoài Zone/);
 for(const layer of [j.boss.mechanics.find(m=>m.id==='listen'),j.combat.mechanics.find(m=>m.id==='listen'),j.inspection.activeSkills.find(m=>m.name==='The Call'),j.detail.notes.find(m=>m.id==='call-exclusions')])
  assert.match(JSON.stringify(layer),/trạng thái pha/);
 assert.deepEqual(j.design.choirZoneProtocol.zonePlayerIneligibleEffects,['Ones','The Call']);
 assert.equal(j.design.choirZoneProtocol.zoneActiveDuringChoir,true);
 for(const team of j.boss.recommendedTeams){
  assert.equal(team.classes.length,4);
  assert.equal(team.classes.filter(c=>/ngoài Zone/.test(c.role)).length,3);
  assert.match(team.strategy.join(' '),/70%, 35%/);
  assert.match(team.strategy.join(' '),/Zone/);
 }
});
test('Weekly filter renders exactly one correctly named card and excludes it from Daily',async()=>{
 await act(async()=>root.render(createElement(UltraDirectory)));
 await click([...host.querySelectorAll('button')].find(b=>b.textContent.startsWith('Weekly')));
 const cards=host.querySelectorAll('a.ultra-boss-card[href="/ultra-boss/ultra-thaluneth"]');
 assert.equal(cards.length,1);assert.equal(cards[0].querySelector('h2').textContent,"Thalu’neth the Firstborn");
 assert.match(cards[0].textContent,/WEEKLY BOSS/);
 assert.equal(cards[0].querySelector('img').getAttribute('src'),'/art/ultra/thaluneth-the-firstborn.png');
 await click([...host.querySelectorAll('button')].find(b=>b.textContent.startsWith('Daily')));
 assert.equal(host.querySelectorAll('a[href="/ultra-boss/ultra-thaluneth"]').length,0);
});
test('detail shows full title, boss HP, join, durations, Drowned Choir split and quest exchange with registered artwork and without false wiki claims',async()=>{
 window.history.replaceState(null,'','/ultra-boss/ultra-thaluneth');
 await act(async()=>root.render(createElement(UltraDetail,{boss:findBoss('ultra-thaluneth')})));
 assert.equal(host.querySelector('h1').textContent.toLowerCase(),"Thalu’neth the Firstborn".toLowerCase());
 const text=host.textContent;
 for(const value of ['/join ultrathaluneth','8.000.000','Ones','The Call',"Thalu’neth the Firstborn"])
  assert.ok(text.includes(value),value);
 const bossArt='/art/ultra/thaluneth-the-firstborn.png';
 const choirArt='/art/ultra/drowned-choir.png';
 const statsArt=()=>host.querySelector('.enemy-status img')?.getAttribute('src');
 assert.equal(statsArt(),bossArt);
 assert.equal(host.querySelectorAll('img[src="'+choirArt+'"]').length,1);
 assert.equal(host.querySelector('.ultra-hero-art img')?.getAttribute('src'),bossArt);
 for (const name of ['Still Sea','Abyssal Chorus','Tidal Calamity']) {
  await click([...host.querySelectorAll('.ish9-phase-tabs button')].find(button=>button.textContent.includes(name)));
  const target=[...host.querySelectorAll('.monster-selector button')].find(button=>button.textContent.includes('Drowned Choir'));
  assert.deepEqual([...host.querySelectorAll('.monster-selector img')].map(img=>img.getAttribute('src')),[bossArt,choirArt]);
  await click(target);
  assert.equal(statsArt(),choirArt);
  assert.equal(target.getAttribute('aria-pressed'),'true');
  assert.match(host.querySelector('.enemy-status').textContent,/Drowned Choir.*300[.,]000.*25%/);
  assert.match(host.querySelector('.enemy-status').textContent,/Không giới hạn stack/);
  assert.match(host.textContent,/18 giây/);
  assert.equal(host.querySelectorAll(".enemy-status .attack-damage-row").length, 6);
  await click(host.querySelector('[data-panel=skills]'));
  const active = host.querySelector('[id$="-active-panel"]');
  assert.equal(active.querySelectorAll('.enemy-skill-entry').length,5);
  assert.match(active.textContent,/Extinction of the Nameless/);
  assert.match(active.textContent,/20% HP tối đa mỗi Hero/);
  assert.match(active.textContent,/18 giây/);
  assert.match(active.textContent,/Abyssal Wound · Vết thương vực sâu/);
  assert.match(active.textContent,/Không cộng dồn/);
  assert.doesNotMatch(active.textContent,/200[.,]000|tối đa [356] tầng|Erosion/);
  assert.doesNotMatch(active.textContent,/Shared Burden|Humanity|Corrupted Hunter|Evolution/);
  await click(host.querySelector('[id$="-passive-tab"]'));
  const passive = host.querySelector('[id$="-passive-panel"]');
  for (const skill of ['Fathomless Instinct','Corrupted Covenant','Hunter Song']) assert.ok(passive.textContent.includes(skill));
  await click([...host.querySelectorAll('.monster-selector button')][0]);
  assert.match(passive.textContent,/Boss Shield/);
  await click(host.querySelector('[data-panel=stats]'));
 }
 const strategy=host.querySelector('.thaluneth-strategy').textContent;
 assert.match(strategy,/Survival.*Chaos Avenger, ArchPaladin, Lord of Order và Legion Revenant/);
 assert.match(strategy,/Sacrifice.*Hero hồi sinh.*ít người xử lý cơ chế hơn/);
 assert.match(strategy,/Toàn bộ Hero tử trận|toàn bộ Hero tử trận/);
 assert.match(host.querySelector('.thaluneth-dialogue').textContent,/So long as one of you remains.*Let one descend/);
 assert.match(host.querySelector('.thaluneth-progression tbody tr:last-child').textContent,/144s482424881%/);
 assert.doesNotMatch(host.textContent,/Full Stack|đứng liên tục 4 giây|Dời cửa sổ kiểm tra|200[.,]000 HP/i);
 assert.match(j.boss.questRequirements.join(' '), /The peace before ×1.*Deep Insignia ×5/);
 assert.doesNotMatch(text,/Fan(?: Concept|[- ]made)|Hướng dẫn cộng đồng|do AQWVNC|tùy chỉnh/i);
 assert.equal(host.querySelectorAll('.ultra-hero-art .ultra-asset-placeholder').length,0);
 assert.equal(j.rewardExchange.npc,null);assert.equal(j.rewardExchange.resetTime,null);
 for(const a of host.querySelectorAll('a[href]'))assert.doesNotMatch(a.getAttribute('href'),/aqwwiki\.wikidot\.com\/[^/]*ishar/i);
});

test('actual App/router resolves the canonical detail and server renders its content instead of a 404',()=>{
 const path='/ultra-boss/ultra-thaluneth';
 assert.equal(resolveRoute(path,[],{}).is404,false);
 assert.equal(resolveRoute(LEGACY_THALUNETH_PATH,[],{}).path,THALUNETH_PATH);
 assert.equal(findBoss(LEGACY_THALUNETH_PATH.split('/').at(-1)),undefined);
 window.history.replaceState(null,'',path);
 installRouteViews({'ultra-detail':RouteDetail});
 const html=renderToString(createElement(App));
 const parsed=document.createElement('div');parsed.innerHTML=html;
 assert.equal(parsed.querySelector('h1').textContent,"Thalu’neth the Firstborn");
 assert.ok(parsed.textContent.includes('/join ultrathaluneth'));
 assert.ok(parsed.textContent.includes('8.000.000'));
 assert.doesNotMatch(parsed.textContent,/Lạc khỏi bản đồ/);
});
