import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const assets = JSON.parse(fs.readFileSync('src/content/ultra/assets.json','utf8'));
const j=JSON.parse(fs.readFileSync('src/content/ultra/thaluneth-encounter.json','utf8'));
test('identity weekly map 8M HP',()=>{
 assert.equal(j.boss.slug,'ultra-thaluneth');
 assert.equal(j.boss.id,j.boss.slug);
 assert.equal(j.boss.name,'Ultra Thalu’neth');
 assert.equal(j.boss.subtitle,'Thalu’neth the Firstborn');
 assert.equal(j.boss.joinCommand,'/join ultrathaluneth');
 assert.equal(j.inspection.monsters.filter(monster=>monster.id==='drowned-choir').length,1);
 assert.equal(j.inspection.monsters.find(monster=>monster.id==='drowned-choir').canonicalName,'Drowned Choir');
 assert.equal(j.boss.name,"Ultra Thalu’neth");
 assert.equal(j.boss.subtitle,"Thalu’neth the Firstborn");
 assert.equal(j.boss.challengeCategory,'weekly');
 assert.equal(j.boss.location,'ultrathaluneth');
 assert.equal(j.boss.joinCommand,'/join ultrathaluneth');
 assert.equal(j.boss.stats.find(s=>s.key==='hp').value,8_000_000);
 assert.equal(j.inspection.monsters.find(m=>m.id==='boss').maxHp,8_000_000);
});
test('boss drops only a misc, quest pays exactly five Deep Insignia',()=>{
 assert.equal(j.drops.length,1);
 const drop=j.drops[0];
 assert.equal(drop.name,'The peace before');assert.equal(drop.category,'Misc');assert.equal(drop.method,'boss-drop');
 assert.equal(drop.quantity,1);
 const q=j.rewardExchange;
 assert.equal(q.frequency,'weekly');
 assert.deepEqual(q.requiredItems.map(x=>[x.name,x.quantity]),[['The peace before',1]]);
 assert.deepEqual(q.rewards.map(x=>[x.name,x.quantity]),[['Deep Insignia',5]]);
 assert.equal(j.boss.equipmentRoutes.length,1);
 const route=j.boss.equipmentRoutes[0];
 assert.equal(route.itemName,'Deep Insignia');
 assert.equal(route.quests.length,1); assert.equal(route.quests[0].repeatability,'weekly');
 assert.equal(route.quests[0].reward,'Deep Insignia ×5');
 assert(!j.drops.some(x=>x.name==='Deep Insignia'));
});
test('Ones is non-focusable, converts damage to healing for boss',()=>{
 const one=j.design.debuffs.find(x=>x.name==='Ones');
 assert(one);assert.equal(one.durationSeconds,5);assert.equal(one.focusable,false);
 assert.equal(one.conversion.to,'boss-healing');assert.equal(one.conversion.ratio,1);
 const attack=j.inspection.activeSkills.find(x=>x.name==='Ones');
 assert.equal(attack.focusBehavior,'ignored');
 assert(attack.playerEffects.join(' ').includes('hồi máu'));
});
test('The Call is focusable and transfers buffs and debuffs in opposite directions',()=>{
 const call=j.design.debuffs.find(x=>x.name==='The Call');
 assert(call);assert.equal(call.durationSeconds,8);assert.equal(call.transferDurationSeconds,5);assert.equal(call.focusable,true);
 assert.equal(call.transfer.alliedBuffsTo,'boss');assert.equal(call.transfer.bossDebuffsTo,'party');
 assert.equal(call.transfer.mode,'transfer-not-copy');
 const attack=j.inspection.activeSkills.find(x=>x.name==='The Call');
 assert.equal(attack.focusBehavior,'respected');
 assert(!attack.playerEffects.some(x=>/(?<!Không gây )Stun|choáng/i.test(x)));
});
test('mechanics phases stats consistent',()=>{
 assert.equal(j.boss.mechanics.length,13);assert.equal(j.inspection.activeSkills.length,8);
 assert.equal(j.design.phases.length,3);
 const ids=new Set(j.boss.mechanics.map(x=>x.id));assert.equal(ids.size,13);
 for(const phase of j.design.phases){assert(phase.startHpPercent>phase.endHpPercent);for(const id of phase.mechanics)assert(ids.has(id),id);}
 const sourceIds=new Set(j.boss.sources.map(x=>x.id));
 for(const x of [...j.boss.stats,...j.boss.mechanics,...j.boss.recommendedTeams,...j.boss.equipmentRoutes])assert(sourceIds.has(x.source));
 assert.equal(j.combat.mechanics.length,j.boss.mechanics.length);
 assert.equal(j.inspection.monsters.find(monster=>monster.id==='boss').imageAssetId,j.boss.images.portrait);
});
test('no stale translated effect names or direct insignia drop',()=>{
 const text=JSON.stringify(j);
 for(const old of ['Xói Mòn','Lõi Hải Sinh','Abyssal Truth','Echo of We Many','Truth of the Drowned','Listen to the Deep'])assert(!text.includes(old),old);
 assert(!text.includes('Boss Drop · Tỷ lệ và số lượng')); 
});
test('no fan-concept labels or retired entity name in public view',()=>{
 const text=JSON.stringify({boss:j.boss,detail:j.detail,combat:j.combat,inspection:j.inspection,assets:assets.filter(asset=>asset.id.startsWith('ultra-thaluneth-'))});
 assert(!/fan.concept|fan.made|phi chính thức|ishar[’'-]?mla|heart of the seaborn/i.test(text));
});

test('Ones and The Call durations agree across canonical stats and attacks',()=>{
  const data=JSON.stringify(j);
  assert(!data.includes('25 giây'), 'stale 25-second duration');
  for(const [id,key,duration] of [['ones','ones-duration',5],['the-call','the-call-duration',8]]){
    assert.equal(j.design.debuffs.find(x=>x.id===id).durationSeconds,duration);
    assert.equal(j.combat.stats.find(x=>x.key===key).value,duration);
  }
  assert.equal(j.inspection.activeSkills.find(x=>x.name==='Ones').focusBehavior,'ignored');
  assert.equal(j.inspection.activeSkills.find(x=>x.name==='The Call').focusBehavior,'respected');
});
test('Drowned Choir always spawns outside Zone with a recommended one-inside/three-outside formation',()=>{
  const p=j.design.choirZoneProtocol;
  assert.deepEqual(p.triggerHpPercent,[100,70,35]);
  assert.equal(p.choirSpawnPosition,'outside-zone');
  assert.equal(p.zonePlayerCount,1);
  assert.equal(p.outsidePlayerCount,3);
  assert.equal(p.zonePlayerMustTauntBoss,false);
  assert.equal(p.choirDamageEligiblePosition,'outside-zone');
  assert.equal(p.choirDamageFromInsideZone,false);
  assert.equal(p.choirHp,300_000);
  assert.equal(p.choirFirstNukeSeconds,18);
  assert.equal(p.positions.find(x=>x.position==='inside-zone').target,"Thalu’neth the Firstborn");
  assert.equal(p.positions.find(x=>x.position==='outside-zone').target,'Drowned Choir');
  for(const phase of j.design.phases) assert.ok(phase.mechanics.includes('drowned-choir'));
});
test('Ones-to-Choir exception and Weekly reward remain intact',()=>{
  assert.match(j.inspection.activeSkills.find(x=>x.id==='truth').playerEffects.join(' '),/có thể tấn công Drowned Choir/);
  assert.equal(j.drops[0].name,'The peace before');
  assert.equal(j.drops.length,1);
  assert.deepEqual(j.rewardExchange.rewards,[{id:'seaborn-insigina',name:'Deep Insignia',quantity:5,method:'quest-reward'}]);
});

test('Zone and Drowned Choir retain their specified failure penalties without a new damage penalty',()=>{
 const failures=new Map(j.design.failConditions.map(rule=>[rule.id,rule]));
 assert.match(failures.get('zone-failure').result,/35%.*Pha 3 tăng 1 Migration/);
 assert.match(failures.get('drowned-choir-failure').result,/20%.*1.000.000 HP/);
 assert.match(failures.get('evolution').result,/5 giây.*100.000.000.*1 HP/);
 assert.equal(j.design.choirZoneProtocol.zoneActiveDuringChoir,true);
 assert.equal(j.design.choirZoneProtocol.normalAttackCyclePausedDuringChoir,false);
});
test('supplied PNGs are registered independently with original dimensions',()=>{
 for (const [monsterId, assetId, localPath, width, height] of [
  ['boss','ultra-thaluneth-portrait','/art/ultra/thaluneth-the-firstborn.png',2620,1088],
  ['drowned-choir','ultra-thaluneth-drowned-choir','/art/ultra/drowned-choir.png',1200,784],
 ]) {
  const monster=j.inspection.monsters.find(monster=>monster.id===monsterId);
  const entries=assets.filter(asset=>asset.id===assetId);
  assert.equal(entries.length,1);
  const [asset]=entries;
  assert.equal(monster.imageAssetId,assetId);
  assert.equal(asset.name,monster.canonicalName);
  assert.equal(asset.usageStatus,'approved');
  assert.equal(asset.localPath,localPath);
  const png=fs.readFileSync('public'+asset.localPath);
  assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[width,height]);
  assert.deepEqual([asset.width,asset.height],[width,height]);
 }
});
test('unverified drop rates, NPC and reset times remain unset',()=>{
 assert.equal(j.drops[0].dropChance,null);
 assert.equal(j.rewardExchange.npc,null);assert.equal(j.rewardExchange.resetTime,null);
 assert(!j.boss.sources.some(source=>/aqwwiki\.wikidot\.com\/.*thaluneth/i.test(source.url)));
});
