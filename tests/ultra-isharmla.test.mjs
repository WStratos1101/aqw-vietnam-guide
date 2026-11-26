import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const j=JSON.parse(fs.readFileSync('src/content/ultra/isharmla-encounter.json','utf8'));
test('identity weekly map 10M HP',()=>{
 assert.equal(j.boss.slug,'ultra-isharmla');
 assert.equal(j.boss.name,"Ultra Ishar'mla");
 assert.equal(j.boss.subtitle,"Ishar'mla The Firstborn");
 assert.equal(j.boss.challengeCategory,'weekly');
 assert.equal(j.boss.location,'ultraIsharmla');
 assert.equal(j.boss.joinCommand,'/join ultraIsharmla');
 assert.equal(j.boss.stats.find(s=>s.key==='hp').value,10_000_000);
 assert.equal(j.inspection.monsters.find(m=>m.id==='boss').maxHp,10_000_000);
});
test('boss drops only a misc, quest pays exactly five Insigina',()=>{
 assert.equal(j.drops.length,1);
 const drop=j.drops[0];
 assert.equal(drop.name,'The peace before');assert.equal(drop.category,'Misc');assert.equal(drop.method,'boss-drop');
 assert.equal(drop.quantity,1);
 const q=j.rewardExchange;
 assert.equal(q.frequency,'weekly');
 assert.deepEqual(q.requiredItems.map(x=>[x.name,x.quantity]),[['The peace before',1]]);
 assert.deepEqual(q.rewards.map(x=>[x.name,x.quantity]),[['Seaborn Insigina',5]]);
 assert.equal(j.boss.equipmentRoutes.length,1);
 const route=j.boss.equipmentRoutes[0];
 assert.equal(route.itemName,'Seaborn Insigina');
 assert.equal(route.quests.length,1); assert.equal(route.quests[0].repeatability,'weekly');
 assert.equal(route.quests[0].reward,'Seaborn Insigina ×5');
 assert(!j.drops.some(x=>x.name==='Seaborn Insigina'));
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
 assert(call);assert.equal(call.durationSeconds,5);assert.equal(call.focusable,true);
 assert.equal(call.transfer.alliedBuffsTo,'boss');assert.equal(call.transfer.bossDebuffsTo,'party');
 assert.equal(call.transfer.mode,'transfer-not-copy');
 const attack=j.inspection.activeSkills.find(x=>x.name==='The Call');
 assert.equal(attack.focusBehavior,'respected');
 assert(!attack.playerEffects.some(x=>/stun|choáng/i.test(x)));
});
test('mechanics phases stats consistent',()=>{
 assert.equal(j.boss.mechanics.length,10);assert.equal(j.inspection.activeSkills.length,9);
 assert.equal(j.design.phases.length,3);
 const ids=new Set(j.boss.mechanics.map(x=>x.id));assert.equal(ids.size,10);
 for(const phase of j.design.phases){assert(phase.startHpPercent>phase.endHpPercent);for(const id of phase.mechanics)assert(ids.has(id),id);}
 const sourceIds=new Set(j.boss.sources.map(x=>x.id));
 for(const x of [...j.boss.stats,...j.boss.mechanics,...j.boss.recommendedTeams,...j.boss.equipmentRoutes])assert(sourceIds.has(x.source));
 assert.equal(j.combat.mechanics.length,j.boss.mechanics.length);
 assert.equal(j.asset.id,j.boss.images.portrait);
});
test('no stale translated effect names or direct insignia drop',()=>{
 const text=JSON.stringify(j);
 for(const old of ['Xói Mòn','Lõi Hải Sinh','Abyssal Truth','Echo of We Many','Truth of the Drowned','Listen to the Deep'])assert(!text.includes(old),old);
 assert(!text.includes('Boss Drop · Tỷ lệ và số lượng')); 
});
test('no fan-concept labels or retired entity name in public view',()=>{
 const text=JSON.stringify({boss:j.boss,detail:j.detail,combat:j.combat,inspection:j.inspection,asset:j.asset});
 assert(!/fan.concept|fan.made|phi chính thức|ultra.isharmyla/i.test(text));
});

test('5-second debuff duration across canonical stats, mechanics, and attacks',()=>{
  const data=JSON.stringify(j);
  assert(!data.includes('25 giây'), 'stale 25-second duration');
  for(const [id,key] of [['ones','ones-duration'],['the-call','the-call-duration']]){
    assert.equal(j.design.debuffs.find(x=>x.id===id).durationSeconds,5);
    assert.equal(j.combat.stats.find(x=>x.key===key).value,5);
  }
  assert.equal(j.inspection.activeSkills.find(x=>x.name==='Ones').focusBehavior,'ignored');
  assert.equal(j.inspection.activeSkills.find(x=>x.name==='The Call').focusBehavior,'respected');
});
test('Heart always spawns outside Zone; exactly one zone tank and 3 outside Heart breakers',()=>{
  const p=j.design.heartZoneProtocol;
  assert.deepEqual(p.triggerHpPercent,[70,35]);
  assert.equal(p.heartSpawnPosition,'outside-zone');
  assert.equal(p.zonePlayerCount,1);
  assert.equal(p.outsidePlayerCount,3);
  assert.equal(p.zonePlayerMustTauntBoss,true);
  assert.equal(p.heartDamageEligiblePosition,'outside-zone');
  assert.equal(p.heartDamageFromInsideZone,false);
  assert.equal(p.heartHp,300_000);
  assert.equal(p.heartTimeoutSeconds,18);
  assert.equal(p.positions.find(x=>x.position==='inside-zone').target,"Ishar'mla The Firstborn");
  assert.equal(p.positions.find(x=>x.position==='outside-zone').target,'Heart of the Seaborn');
  for(const phase of j.design.phases.filter(x=>x.order>1)){assert(phase.tactics.includes('ngoài Zone'));assert(phase.tactics.includes('Taunt'));}
});
test('Ones-to-Heart exception and Weekly reward remain intact',()=>{
  assert(j.design.exceptions.some(x=>x.includes('Heart')&&x.includes('Ones')));
  assert.equal(j.drops[0].name,'The peace before');
  assert.equal(j.drops.length,1);
  assert.deepEqual(j.rewardExchange.rewards,[{id:'seaborn-insigina',name:'Seaborn Insigina',quantity:5,method:'quest-reward'}]);
});

test('Zone and Heart retain their specified failure penalties without a new damage penalty',()=>{
 const failures=new Map(j.design.failConditions.map(rule=>[rule.id,rule]));
 assert.equal(failures.get('zone-failure').result,'35% HP tối đa toàn đội, boss +1 Wrath');
 assert.equal(failures.get('heart-failure').result,'55% HP tối đa toàn đội, boss +2 Wrath');
 assert.match(failures.get('heart-zone-positioning').result,/không có hình phạt sát thương mới/);
 assert.equal(j.design.heartZoneProtocol.zoneActiveDuringHeart,true);
 assert.match(j.design.heartZoneProtocol.tauntSwap,/luôn giữ đúng một người trong Zone/);
});
test('unverified game assets, drop rates, NPC and reset times remain unset',()=>{
 assert.equal(j.asset.usageStatus,'pending');assert.equal(j.asset.localPath,undefined);
 assert.equal(j.drops[0].dropChance,null);
 assert.equal(j.rewardExchange.npc,null);assert.equal(j.rewardExchange.resetTime,null);
 assert(!j.boss.sources.some(source=>/aqwwiki\.wikidot\.com\/.*ishar/i.test(source.url)));
});
