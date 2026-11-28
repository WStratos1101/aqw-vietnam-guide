import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import{contrast,classColors}from'../src/lib/entity-colors.mjs';import{comboFlow,acquisitionSummary}from'../src/lib/class-presentation.mjs';
const read=p=>JSON.parse(fs.readFileSync(p)),bosses=read('src/content/presentation/bosses.json'),classes=read('src/content/classes/catalog.json');
test('Every Boss has explicit official/encounter names and distinct accessible identity accents',()=>{
 assert.equal(Object.keys(bosses).length,18);assert.deepEqual(bosses["ultra-thaluneth"],{officialName:"Thalu’neth the Firstborn",ultraName:"Ultra Thalu’neth",dark:"#7399D8",light:"#183664",darkSecondary:"#527BB8",lightSecondary:"#244A76"});assert.equal(bosses['ultra-nulgath'].officialName.toUpperCase(),'NULGATH THE ARCHFIEND');assert.equal(bosses['ultra-nulgath'].ultraName,'Ultra Nulgath');assert.equal(bosses['ultra-drago'].officialName,'King Draco');assert.equal(bosses['ultra-drago'].canonicalSourceName,'King Drago');assert.equal(bosses['ultra-drago'].ultraName,'Ultra Drago');
 for(const b of Object.values(bosses)){assert.ok(b.officialName&&b.ultraName);assert.ok(contrast(b.dark,'#130d1d')>=4.5);assert.ok(contrast(b.light,'#f4f4f0')>=4.5);}
 assert.equal(new Set(['champion-drakath','ultra-speaker','ultra-dage','ultra-nulgath','ultra-drago'].map(id=>bosses[id].dark)).size,5);
});
test('All Class summaries derive from real methods and all tiers use the requested scale',()=>{const acq=read('src/content/classes/acquisition.json');for(const c of classes){assert.ok(['Newbie','Midgame','Lategame','Endgame'].includes(c.difficulty),c.id);assert.equal(c.difficultyStatus,'editorial');assert.equal(c.acquisitionSummary,acquisitionSummary(acq.classes[c.id]));assert.ok(!c.acquisitionSummary.includes('Shop / quest theo trang Class Wiki'));const t=classColors(c);assert.ok(contrast(t.dark,'#130d1d')>=4.5);assert.ok(contrast(t.light,'#f4f4f0')>=4.5);}});
test('VHL visual flow keeps source alternatives and distinct offensive/defensive/max-DPS sequences',()=>{const c=classes.find(c=>c.id.startsWith('void-highlord'));const b=read('public'+c.bodyUrl);const combo=b.combos[0],flows=comboFlow(combo);const seq=flows.flatMap(f=>f.sequences).map(s=>s.join('-'));assert.ok(seq.includes('4-5-3'));assert.ok(seq.includes('5-4-3'));assert.ok(seq.includes('5-3-2'));assert.ok(seq.includes('4-5-3-2-4-3-2-4-3-2'));assert.deepEqual(flows.map(f=>f.sourceText),[combo.explanation,...combo.notes].filter(Boolean));});
test('Debris art remains in the VHL grouped identity without substituting skills or icons',()=>{const c=classes.find(c=>c.id.startsWith('void-highlord'));const a=read('src/content/classes/art-variants.json').filter(a=>a.classId===c.id);const d=a.filter(a=>/Debris Highlord/.test(a.variantName));assert.equal(d.length,2);for(const art of d){assert.equal(art.variantType,'class_skin');assert.equal(art.linkedClassId,'debris-highlord-class');assert.equal(art.skillSetId,c.id);assert.equal(art.iconSetId,c.id);assert.ok(fs.existsSync('public'+art.imagePath));}});


test('every Codex profile has its own short RPG archetype',()=>{
 const profiles=[...classes,read('src/content/classes/aegir-concept.json')];
 const styles=read('src/content/classes/rpg-playstyles.json');
 assert.deepEqual(Object.keys(styles).sort(),profiles.map(profile=>profile.id).sort());
 assert.equal(new Set(Object.values(styles)).size,profiles.length);
 for(const [id,text] of Object.entries(styles)) {
  assert.ok(text.split(/\s+/).length>=8&&text.split(/\s+/).length<=18,id);
  assert.doesNotMatch(text,/\d|\b(?:DPS|AoE|HP|MP|CC|DoT)\b/);
 }
});
