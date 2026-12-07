import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { applyDirectUltraGroups } from "../scripts/lib/farm-public-workflows.mjs";
import { parseFarmReviewPage } from "../scripts/lib/farm-review-parser.mjs";
import { workflowTasks, voidHighlordMix, sumMaterials } from "../src/lib/farm-workflows.mjs";
import { groupCounts, matchesGroup, resolveGroup } from "../src/lib/farm-groups.mjs";

const read=path=>JSON.parse(fs.readFileSync(path,"utf8"));
const catalog=read("src/content/farm/catalog-v2.generated.json"), registry=read("src/content/farm/quest-workflows.generated.json");
const collectionRecords=read("content-sources/farm/equipment-sets/canonical-records.json");
const audit=read("content-sources/farm/review/public-workflow-audit.json");
const get=id=>catalog.items.find(item=>item.id===id);
const route=id=>get(id).acquisitionRoutes[0];
const quantities=rows=>Object.fromEntries(rows.map(row=>[row.name,row.quantity]));
const policy={"champion-drakath":"chaos","darkon-the-conductor":"debris-astravian","ultra-drago":"debris-astravian","gramiel-the-graceful":"hollowborn","ultra-speaker":"alternative-hero","ultra-nulgath":"nation","ultra-dage":"legion"};

test("BLoD mining keeps its unlock, daily limit and verified material acquisition gates",()=>{
  const ids=route("blinding-light-of-destiny").questWorkflowIds;
  const mining=ids.find(id=>registry.quests[id].quest==="Mine Crafting");
  assert.equal(registry.quests[mining].repeatability,"daily");
  assert.ok(registry.quests[mining].dependencies.some(id=>registry.quests[id].quest==="A Loyal Follower"));
  const ore=registry.quests[mining].rows.find(row=>row.name==="Raw Ore");
  assert.equal(ore.quantity,30);
  assert.equal(ore.map,"/join mountainpath");
  assert.equal(ore.requiredQuest,"Mine Crafting");
  const axeRow=registry.quests[mining].rows.find(row=>row.name==="Axe of the Prospector");
  assert.ok(axeRow.sourceDetails.some(source=>source.monster==="Ore Balboa"&&source.mapJoin==="/join mountainpath"));
  assert.ok(!axeRow.sourceDetails.some(source=>source.monster.includes("Ore Balboa")&&source.mapJoin!=="/join mountainpath"));
  const medal=registry.materials["bonegrinder-medal"].tasks;
  assert.ok(medal.some(task=>task.map==="/join doomwood"&&task.purchase.amount===15000));
  assert.ok(medal.every(task=>task.preconditions.some(gate=>gate.includes("Reinforced"))));
  const axe=registry.materials["axe-of-the-prospector"].tasks;
  for(const monster of ["Balboa (Monster)","Ore Balboa"])
    assert.ok(axe.some(task=>task.rows.some(row=>row.monster===monster&&row.map==="/join mountainpath")));
  assert.equal(route("blinding-light-of-destiny").materialTotalsComplete,false);
});

test("unsupported public Nostalgia routes stay removed while sourced exchanges and every identity survive",()=>{
  const coverageCount=read("src/content/farm/guide-coverage-v4.json").length;
  const enhancementCount=read("content-sources/farm/enhancements/enhancement-catalog.json").entries.length;
  const fanEquipmentCount=read("src/content/ultra/thaluneth-equipment.json").items.length;
  const expansionCount=read("content-sources/farm/source-recovery/phase-02b2-equipment.json").items.length;
  assert.equal(catalog.items.length,268+collectionRecords.length+coverageCount+enhancementCount+fanEquipmentCount+expansionCount);
  assert.equal(new Set(catalog.items.map(item=>item.id)).size,catalog.items.length);
  assert.equal(audit.removedRoutes.length,5);assert.equal(audit.cleanedRoutes.length,1);
  const directNostalgiaItems = new Set(["dual-blinding-light-of-destiny", "dual-necrotic-swords-of-doom"]);
  for(const item of catalog.items)if(!directNostalgiaItems.has(item.id))assert.doesNotMatch(JSON.stringify({brief:item.acquisitionBrief,details:item.wikiDetails}),/nostalgia/i);
  for(const item of catalog.items) for(const r of item.acquisitionRoutes){
    if(item.id==="burning-blade-of-abezeth"){
      assert.equal(r.materialTree?.kind,"anyOf");
      assert.ok(r.alternativeLocations?.some(option=>option.label==="Yulgar's Dual Wield Drop Off"&&option.mapCommand==="/join nostalgiaquest"));
      assert.ok(r.steps.some(step=>step.includes("/join nostalgiaquest")));
    }else if(item.id==="hollowborn-oblivion-blade"&&r.id==="yulgar-dual-wield-drop-off"){
      assert.equal(r.mapCommand,"/join nostalgiaquest");
      assert.ok(r.sources.some(source=>source.url==="https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off"));
      assert.deepEqual(r.directMaterials.map(row=>[row.itemId,row.quantity]),[["dual-hollowborn-oblivion-blade",1]]);
    }else if(item.id==="eternity-blade"&&r.id==="wiki-location"){
      assert.equal(r.mapCommand,"/join nostalgiaquest");
      assert.ok(r.sources.some(source=>source.url==="https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off"));
      assert.deepEqual(r.directMaterials.map(row=>[row.itemId,row.quantity]),[["dual-eternity-blade",1]]);
    }else if(item.id==="dual-necrotic-swords-of-doom"&&r.id==="yulgar-s-dual-wield-shop"){
      assert.equal(r.method,"Merge");
      assert.equal(r.mapCommand,"/join nostalgiaquest");
      assert.ok(r.sources.some(source=>source.url==="https://aqwwiki.wikidot.com/yulgar-s-dual-wield-shop"));
    }else if ([
      "blade-of-awe/reverse-dual-exchange",
      "blinding-light-of-destiny/reverse-dual-exchange",
      "necrotic-sword-of-doom/reverse-dual-exchange",
      "crystal-phoenix-blade-of-nulgath/wiki-location",
      "dragonblade-of-nulgath/wiki-location",
      "golden-blade-of-fate-sword/wiki-location",
    ].includes(item.id + "/" + r.id)) {
      assert.equal(r.method, "Merge");
      assert.equal(r.mapCommand, item.id === "dragonblade-of-nulgath" ? null : "/join nostalgiaquest");
      assert.ok(r.sources.some(source => source.url === item.wikiUrl ||
        source.url === "https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off"));
    }else assert.doesNotMatch(r.location||"",/nostalgia|dual wield drop off/i);
    const sourcedNostalgiaSteps = {
      "crystal-phoenix-blade-of-nulgath/wiki-location": "acquisition-fact",
      "golden-blade-of-fate-sword/wiki-location": "acquisition",
    };
    if (item.id !== "dual-blinding-light-of-destiny") {
      for (const path of r.guidePaths || []) for (const step of path.steps) {
        if (step.id !== sourcedNostalgiaSteps[item.id + "/" + r.id])
          assert.doesNotMatch(step.text, /nostalgia/i);
      }
    }
  }
  assert.deepEqual(get("dual-blinding-light-of-destiny").acquisitionRoutes.map(r=>r.id),["wiki-location"]);
  assert.equal(route("necrotic-sword-of-doom").materialTree.requirements.length,5);
  assert.deepEqual(get("hollowborn-oblivion-blade").acquisitionRoutes.map(r=>r.method),["Quest","Merge"]);
});

test("Hollowborn Paladin dependency graph preserves contract, ownership gates, order and target boundaries",()=>{
  const ids=route("classic-hollowborn-paladin-armor").questWorkflowIds,names=ids.map(id=>registry.quests[id].quest);
  const expected=["Now We're Talking!","Let's Get You a Suit","I Got your Back (and your Top)","The Dark Sacrifice","The Post Summoning"];
  for(let i=1;i<expected.length;i++)assert.ok(names.indexOf(expected[i])>names.indexOf(expected[i-1]));
  assert.equal(names.at(-1),"The Post Summoning");
  for(const [name,level]of expected.map((name,index)=>[name,[65,75,85,95,100][index]]))
    assert.ok(registry.quests[ids[names.indexOf(name)]].preconditions.some(requirement=>requirement.includes(String(level))));
  const suit=registry.quests[ids[names.indexOf("Let's Get You a Suit")]];
  assert.ok(suit.ownedItems.some(item=>item.name==="Lae's Hardcore Contract"));
  assert.ok(!suit.rows.some(item=>item.name==="Lae's Hardcore Contract"));
  const producer=registry.materials["hollowborn-paladin"];
  assert.ok(producer.questIds.every(id=>registry.quests[id].quest!=="The Post Summoning"));
  assert.deepEqual(route("dual-hollowborn-shadows-of-fate").questWorkflowIds,ids);
});

test("Hollowborn ownership traverses Drakath shop unlock and BLoD without consuming owned equipment",()=>{
  const r=route("classic-hollowborn-paladin-armor"),names=r.questWorkflowIds.map(id=>registry.quests[id].quest);
  assert.ok(names.indexOf("The Blinding Light of Destiny")<names.indexOf("Build Drakath's Armor"));
  assert.ok(names.indexOf("Build Drakath's Armor")<names.indexOf("Ascended Drakath Gear"));
  const fairy=registry.quests[r.questWorkflowIds[names.indexOf("Ascended Drakath Gear")]];
  assert.ok(fairy.ownedItems.some(item=>item.name==="Original Drakath Armor"));
  assert.ok(!fairy.ownedItems.some(item=>item.name==="Chaorrupted Time-Travel Fairy"));
  assert.ok(!fairy.rows.some(item=>item.name==="Original Drakath Armor"));
  for(const id of r.questWorkflowIds)for(const dependency of registry.quests[id].dependencies || [])
    assert.ok(r.questWorkflowIds.indexOf(dependency)<r.questWorkflowIds.indexOf(id),id+" -> "+dependency);
});

test("direct Ultra group mapping uses exact Boss IDs and never follows indirect materials",()=>{
  for(const item of catalog.items){
    const sources=item.acquisitionRoutes.flatMap(r=>r.insigniaSources||[]).filter(source=>source.scope==="direct"&&policy[source.bossId]);
    const groups=[...new Set(sources.map(source=>policy[source.bossId]))];
    if(groups.length===1)assert.equal(item.primaryGroupId,groups[0],item.id);
    assert.ok(item.groupIds.length<=1);
  }
  for(const [bossId,group]of Object.entries(policy)){
    const item={id:"fixture",name:"Fixture",wikiUrl:"https://aqwwiki.wikidot.com/fixture",primaryGroupId:null,groupIds:[],acquisitionRoutes:[{insigniaSources:[{scope:"direct",bossId,name:"Insignia",quantity:5,status:"verified-snapshot"}]}]};
    applyDirectUltraGroups([item],new Map([[item.wikiUrl,{sourceHash:"a".repeat(64)}]]));
    assert.equal(item.primaryGroupId,group,bossId);assert.deepEqual(item.groupIds,[group]);
  }
  const indirect=[{id:"fixture",primaryGroupId:null,groupIds:[],acquisitionRoutes:[{insigniaSources:[{scope:"prerequisite",bossId:"ultra-speaker",status:"verified-snapshot"}]}]}];
  applyDirectUltraGroups(indirect,new Map());assert.equal(indirect[0].primaryGroupId,null);
  const conflict=[{id:"fixture",primaryGroupId:null,groupIds:[],acquisitionRoutes:[{insigniaSources:["ultra-speaker","ultra-nulgath"].map(bossId=>({bossId,scope:"direct",status:"verified-snapshot"}))}]}];
  const report={factionChanges:[],conflicts:[]};applyDirectUltraGroups(conflict,new Map(),report);
  assert.equal(conflict[0].primaryGroupId,null);assert.equal(report.conflicts.length,1);
});

test("Alternative Hero and Khác filters count unique identities without asserting unknown factions",()=>{
  const manifest=read("content-sources/farm/faction-groups.json");
  assert.equal(resolveGroup("Alternative Hero",manifest),"alternative-hero");
  assert.equal(groupCounts([...catalog.items,...catalog.items],catalog.groups).find(group=>group.id==="alternative-hero").count,21);
  assert.equal(groupCounts(catalog.items,catalog.groups).find(group=>group.id==="unknown").name,"Khác");
  assert.ok(catalog.items.filter(item=>matchesGroup(item,"unknown")).every(item=>item.primaryGroupId===null&&item.groupStatus==="unknown"));
});

test("VHL traditional and Insignia totals include both Crystals without double counting branches",()=>{
  const r=route("void-highlord-class"),standard=r.farmModes.find(mode=>mode.id==="standard"),ultra=r.farmModes.find(mode=>mode.id==="insignia");
  const normal=quantities(standard.materials),insignia=quantities(ultra.materials);
  assert.equal(normal["Elders' Blood"],17);assert.equal(normal["Gem of Nulgath"],450);assert.equal(normal["Tainted Gem"],1700);
  assert.equal(normal["Nulgath Insignia"],undefined);assert.equal(insignia["Nulgath Insignia"],40);assert.equal(insignia["Elders' Blood"],2);
  assert.equal(insignia["Black Knight Orb"],undefined);assert.equal(ultra.insignia.questCompletions,8);
  assert.equal(workflowTasks(r,registry,"standard")[0].numberOfRuns,15);
  assert.equal(workflowTasks(r,registry,"insignia")[0].quest,"Nulgath, the Archfiend");
  assert.deepEqual(voidHighlordMix(3),{dailyRuns:3,exchanges:6,insignia:30,weeklyCompletions:6,roentgenium:15,excess:0});
  assert.throws(()=>voidHighlordMix(16));assert.throws(()=>voidHighlordMix(-1));
});

test("LR Insignia branch keeps LF1–3 unlock runs and the ×2 Wreath exchange",()=>{
  const r=route("legion-revenant-class"),mode=r.farmModes.find(mode=>mode.id==="insignia"),q=workflowTasks(r,registry,"insignia");
  for(const name of [1,2,3].map(n=>"Legion Fealty "+n))assert.equal(q.find(task=>task.quest===name).numberOfRuns,1);
  assert.equal(quantities(mode.materials)["Dage the Evil Insignia"],31);assert.equal(quantities(mode.materials)["Legion Token"],5550);
  assert.equal(mode.insignia.questCompletions,7);
  assert.equal(quantities(mode.materials)["Dage's Favor"],300);
  assert.equal(quantities(mode.materials)["Obsidian Rock"],undefined);
  assert.equal(quantities(mode.materials)["Dage the Dark Lord Defeated"],7);
  assert.ok(q.findIndex(task=>task.quest==="Training With Dage")<q.findIndex(task=>task.quest==="Dage, Lord of the Undead Legion"));
  assert.deepEqual(mode.finishingTasks.map(task=>task.numberOfRuns),[19,9,3]);
  assert.equal(mode.finishingTasks.at(-1).rewardQuantity,2);
  assert.equal(registry.quests[mode.finishingBeforeQuestId].quest,"Legion Fealty 4");
  assert.ok(q.find(task=>task.quest==="Legion Fealty 1").preconditions.some(text=>/except Love Caster/.test(text)));
});

test("single Insignia-only items have no invented standard farm mode",()=>{
  assert.deepEqual(route("sin-of-the-abyss").farmModes.map(mode=>mode.id),["insignia"]);
  assert.equal(route("celestial-pirate-commander").farmModes,undefined);
});

test("every shared Quest has real Wiki panel evidence and recipe source hashes remain valid",()=>{
  const pages=[...read("content-sources/farm/review/pages.json"),...read("content-sources/farm/quest-workflow-review.json").sources,...read("content-sources/farm/equipment-sets/sources.json").sources];
  const valid=new Set(pages.map(page=>page.url));
  const batchSources=[
    ...read("content-sources/farm/source-recovery/batch-006.json").sources,
    ...read("content-sources/farm/source-recovery/batch-008.json").sources,
    ...read("content-sources/farm/source-recovery/batch-009.json").sources,
    ...read("content-sources/farm/source-recovery/batch-011.json").pages.map(
      ({url,sourceFile,sourceHash})=>({url,path:sourceFile,sha256:sourceHash}),
    ),
    ...read("content-sources/farm/source-recovery/batch-013.json").sources,
    ...["02b1", "02b2"].flatMap(phase => read(`content-sources/farm/source-recovery/phase-${phase}-prerequisites.json`)).map(
      ({destination:{url,sourceFile,sourceHash}})=>({url,path:sourceFile,sha256:sourceHash}),
    ),
    ...["content-sources/farm/source-recovery/phase-02b2-equipment.json"].map(path => ({
      url: "https://aqwwiki.wikidot.com/cysero-s-quests", path,
      sha256: createHash("sha256").update(fs.readFileSync(path)).digest("hex"),
    })),
    read("content-sources/farm/source-recovery/batch-018.json").eternityQuest,
    ...read("content-sources/farm/source-recovery/shop-unlock-sources.json").sources.map(
      ({ url, sourceFile, sourceHash }) => ({ url, path: sourceFile, sha256: sourceHash }),
    ),
  ];
  const bladeFactsPath="content-sources/farm/source-recovery/batch-019.json";
  const bladeFacts=read(bladeFactsPath).reader.goldenBlade;
  const bladeUrl="https://aqwwiki.wikidot.com/"+bladeFacts.questSource;
  const bladeHash=createHash("sha256").update(fs.readFileSync(bladeFactsPath)).digest("hex");
  const parsedPages=new Map();
  for(const task of Object.values(registry.quests)) {
    assert.ok(task.quest);
    if(valid.has(task.source))continue;
    if(task.source===bladeUrl){
      const facts=bladeFacts.quests.filter(([name])=>name===task.quest);
      assert.equal(facts.length,1,task.id);
      assert.equal(task.sourceHash,bladeHash,task.id);
      const [,itemName,quantity]=facts[0];
      assert.deepEqual(quantities(task.rows),{[itemName]:quantity});
      continue;
    }
    // The recovery sources also retain explicitly labelled reader facts where no raw
    // HTML was available. Never present these as an archived HTML panel.
    const proof=batchSources.find(proof=>proof.url===task.source&&proof.sha256===task.sourceHash);
    assert.ok(proof, task.id + ": unregistered source");
    assert.equal(createHash("sha256").update(fs.readFileSync(proof.path)).digest("hex"),proof.sha256);
    assert.equal(task.sourceHash,proof.sha256);
    if(proof.path.endsWith(".html")){
      if(!parsedPages.has(proof.path))parsedPages.set(proof.path,parseFarmReviewPage(fs.readFileSync(proof.path,"utf8"),proof.url));
      assert.equal(parsedPages.get(proof.path).quests.filter(
        panel=>panel.name===task.quest&&panel.sectionIdentity===task.sectionIdentity,
      ).length,1,task.id);
    }else{
      assert.ok(task.evidence.some(e=>e.url===task.source&&e.sourceFile===proof.path&&e.sourceHash===proof.sha256));
    }
  }
  const zular=registry.quests["crulon-s-quests:armor-of-zular"];
  const zularSource=batchSources.find(proof=>proof.url===zular.source&&proof.sha256===zular.sourceHash);
  assert.equal(zular.source,"https://aqwwiki.wikidot.com/crulon-s-quests");
  assert.equal(zularSource.format,"reviewed-web-facts");
  assert.equal(zular.sectionIdentity,"Djinn Gate/Armor of Zular");
  const zularPanels=read(zularSource.path).pages.find(page=>page.url===zular.source).quests.filter(
    panel=>panel.sectionIdentity===zular.sectionIdentity&&panel.name===zular.quest,
  );
  assert.equal(zularPanels.length,1);
  assert.deepEqual(quantities(zular.rows),quantities(zularPanels[0].required));
  assert.deepEqual(quantities(zular.fixedRewards),quantities(zularPanels[0].fixedRewards));
  for(const change of audit.factionChanges){
    const evidence=get(change.itemId).groupEvidence[0];
    assert.equal(createHash("sha256").update(fs.readFileSync(evidence.sourceFile)).digest("hex"),evidence.sourceHash);
  }
});

test("resolved story prerequisites bind exact NPC panels and never enter repeatable costs",()=>{
  const quests=registry.quests;
  const war=quests["galanoth-s-quests:the-goddess-of-war"];
  const speaker=quests["vohu-s-quests:the-goddess-of-war"];
  const elite="varga-s-quests:elite-it-to-beat-it";
  const nigh="drakath-s-quests:nigh-invincible";
  assert.equal(quests[elite].location,"War Training");
  assert.equal(quests[nigh].location,"Deadlines");
  assert.ok(war.dependencies.includes(elite));
  assert.ok(!speaker.dependencies.includes(elite));
  const world=Object.values(quests).filter(task=>task.source==="https://aqwwiki.wikidot.com/tara-s-quests"&&task.location==="World's Core"&&task.preconditions?.some(text=>text.includes("Nigh Invincible")));
  assert.ok(world.length);
  for(const task of [...world,war]){
    const expected=task===war?elite:nigh;
    assert.ok(task.dependencies.includes(expected),task.id);
    assert.ok(!task.unresolvedDependencies.some(entry=>entry.name===quests[expected].quest),task.id);
  }
  for(const item of catalog.items)for(const route of item.acquisitionRoutes){
    const stepIds=[...(route.questWorkflowIds||[]),...(route.questFinishIds||[]),...(route.farmModes||[]).flatMap(mode=>mode.questIds)];
    assert.ok(!stepIds.includes(elite)&&!stepIds.includes(nigh),item.id);
  }
});

for(const batch of audit.batches)test(`public workflow batch ${batch.batch} validates 20–30 distinct pending/partial identities`,()=>{
  assert.ok(batch.items.length>=20&&batch.items.length<=30);
  assert.equal(new Set(batch.items.map(item=>item.id)).size,batch.items.length);
  assert.ok(batch.items.every(item=>!["celestial-pirate-commander","polly-roger"].includes(item.id)));
  for(const row of batch.items)assert.ok(get(row.id));
});

test("material totals exclude owned gear and zero runs, preserve unknown quantities and include repeated consumables",()=>{
  const rows=sumMaterials([{numberOfRuns:3,rows:[{name:"Token",quantity:2},{name:"Owned gear",quantity:1,usage:"owned"},{name:"Unknown",quantity:null}]},{numberOfRuns:0,rows:[{name:"Skipped",quantity:100}]},{rows:[{name:"Token",quantity:5},{name:"Unknown",quantity:2}]}]);
  assert.deepEqual(quantities(rows),{Token:11,Unknown:null});
  assert.equal(route("blinding-light-of-destiny").materialTotalsComplete,false);
  assert.equal(route("void-highlord-class").materialTotalsComplete,true);
});

test("every verified direct Insignia exchange includes its actual Quest in the selected workflow",()=>{
  for(const item of catalog.items)for(const r of item.acquisitionRoutes){
    const mode=r.farmModes?.find(mode=>mode.id==="insignia");
    for(const source of (r.insigniaSources || []).filter(source=>source.scope==="direct"&&source.status!=="PENDING_SOURCE")){
      const quest=workflowTasks(r,registry,"insignia").find(task=>task.quest===source.quest&&task.source===source.sourcePage);
      assert.ok(quest,item.id+": "+source.quest);
      const direct = r.directMaterials?.find(row=>row.itemId===source.materialId);
      if (direct) assert.equal(direct.quantity,source.quantity,item.id);
      const plan = mode?.insignias?.find(row=>row.materialId===source.materialId);
      const quantity = plan?.quantity ?? source.quantity;
      assert.ok(quantity>=source.quantity,item.id);
      assert.equal(quest.numberOfRuns,Math.ceil(quantity/source.rewardQuantity),item.id);
    }
  }
});
