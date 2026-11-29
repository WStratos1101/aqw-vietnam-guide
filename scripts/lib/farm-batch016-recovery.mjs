import { readFileSync } from 'node:fs';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';
import { planAcquisitions } from '../../src/lib/farm-acquisition-plan.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const cite = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const rowId = row => row.itemId || row.wikiUrl?.slice(wiki.length) ||
  row.name.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const signature = rows => rows.map(row => `${row.name}:${row.quantity}`).sort().join('|');
const treeFor = rows => ({ kind: 'allOf', requirements: rows.map(row => ({
  kind: 'item', itemId: rowId(row), name: row.name, quantity: row.quantity, source: row.source,
})) });

function verifyItem(item, proof, date) {
  const html = readFileSync(proof.sourceFile, 'utf8');
  const title = html.match(/<title>([^<]+) - AQW<\/title>/)?.[1]
    .replace(/&#0*39;|&apos;/g, "'").replaceAll('&amp;', '&');
  const tagHtml = html.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
  const tags = [...tagHtml.matchAll(/>([\w-]+)<\/a>/g)].map(match => match[1]);
  if (item.wikiUrl !== proof.url || title !== item.name)
    throw new Error('Batch 016 item identity mismatch: ' + item.id);
  const rarity = proof.text.match(/^Rarity: (.+)$/m)?.[1];
  if (!rarity) throw new Error('Batch 016 rarity missing: ' + item.id);
  item.rarity = rarity;
  item.lastChecked = date;
  item.fieldEvidence = { ...item.fieldEvidence, rarity: proof.url, description: proof.url };
  if (tags.includes('freeplayer')) {
    item.membership = 'non-member';
    item.fieldEvidence.membership = proof.url;
  }
  if (tags.includes('seasonal')) {
    item.availability = 'seasonal';
    item.fieldEvidence.availability = proof.url;
  }
  const level = proof.text.match(/^Base Level: (\d+)$/m)?.[1];
  if (level) {
    item.level = Number(level);
    item.fieldEvidence.level = proof.url;
  }

  const equipped = proof.text.split('\n').find(line => /When equipped, this item (?:does|provides)/.test(line));
  const damage = equipped?.match(/(?:does) (\d+)% more damage to (.+?) monsters?\./i);
  const rewards = equipped?.match(/provides a (\d+)% bonus to Class Points and Rep/);
  if (damage || rewards) {
    const entries = [];
    if (damage) entries.push({ kind: 'damageToTagged', percent: Number(damage[1]),
      targets: damage[2].split(/\s*(?:,\s*(?:and\s+)?|\band\b)\s*/).filter(Boolean),
    });
    if (rewards) entries.push({ kind: 'classPoints', percent: Number(rewards[1]) },
      { kind: 'reputation', percent: Number(rewards[1]) });
    item.boosts = entries.map(entry => ({ ...entry, scope: 'equipped', source: proof.url, sourceHash: proof.sourceHash }));
    item.boostReviewStatus = 'verified';
    item.fieldEvidence.boosts = proof.url;
  } else if (item.boostReviewStatus === 'none') {
    item.boostReviewStatus = 'unverified';
    delete item.fieldEvidence.boosts;
  }
}

function checkedQuest(registry, page, questId, rewardUrl, rewardKind) {
  const task = registry.quests[questId];
  const panel = page.quests.find(quest => quest.name === task?.quest);
  if (!panel || page.url !== task.source || signature(panel.required) !== signature(task.rows) ||
      (rewardUrl && !panel[rewardKind].some(reward => reward.wikiUrl === rewardUrl)))
    throw new Error('Batch 016 quest mismatch: ' + questId);
  return task;
}

function setGuide(route, fields, sources, steps = []) {
  Object.assign(route, fields);
  route.sources = [...new Map([...route.sources, ...sources.map(cite)].map(source => [source.url, source])).values()];
  const path = route.guidePaths.find(guide => guide.id === 'verified-acquisition');
  const step = { id: 'acquisition-fact', title: route.location, text: route.description, sources };
  if (path) path.steps = [step, ...steps, ...path.steps.filter(old => old.id !== step.id)];
  else route.guidePaths.push({ id: 'batch-016-acquisition', title: 'Cách nhận', verificationStatus: 'verified',
    coverage: 'acquisition_only', steps: [step, ...steps] });
}

function setMaterials(route, rows, gaps = [], totals = rows) {
  route.directMaterials = rows;
  route.materialTree = treeFor(rows);
  route.materialTotalsComplete = !gaps.length;
  route.materialPlan = {
    status: gaps.length ? 'UNVERIFIED' : 'VERIFIED_PLAN', materials: totals, gaps, equivalentCosts: [],
  };
}

function linkQuest(route, task, role = 'directAcquisition') {
  route.questWorkflowIds = [...new Set([...route.questWorkflowIds, task.id])];
  route.questGraph = [...route.questGraph.filter(edge => edge.questId !== task.id),
    { questId: task.id, role, display: 'stepper', source: task.source }];
}

function recoverSailor(item, route, pirateRows, registry, recovery) {
  const task = checkedQuest(registry, recovery.quests.sailor, 'barnaby-s-quest:sailor-of-the-celestial-skies',
    item.wikiUrl, 'choiceRewards');
  if (signature(pirateRows) !== signature(task.rows)) throw new Error('Batch 016 Pirate material mismatch');
  setMaterials(route, pirateRows);
  route.farmTasks = route.farmTasks.map(entry => ({ ...entry,
    rows: item.id === 'celestial-pirate-commander' ? entry.rows : pirateRows,
    reward: item.name, numberOfRuns: 1, quantityScope: 'perTurn', rewardQuantity: 1,
  }));
  setGuide(route, { description: `Trong mùa Talk Like a Pirate Day, ở cấp 80 trở lên hãy gặp Barnaby tại /join pirates. Hoàn thành Sailor of the Celestial Skies một lượt và chọn ${item.name}.` },
    [task.source, recovery.links.lolosia, item.wikiUrl]);
}

function recoverChaosShop(item, route, registry, recovery) {
  const task = checkedQuest(registry, recovery.quests.chaos, 'hero-s-quests:chaos-avenger-class');
  const { chaosShop, championDrakath } = recovery.links;
  if (route.method !== 'Shop' || route.purchase?.amount !== 0)
    throw new Error('Batch 016 Chaos Avenger offer mismatch: ' + item.id);
  const location = 'Chaos Avenger Class - Champion Drakath (Location)';
  const npc = 'Hero (NPC)';
  const map = '/join championdrakath';
  const gate = 'Đạt cấp 80 và hoàn thành quest Chaos Avenger Class một lần để mở shop cho cả bộ.';
  setGuide(route, { location, npc, mapCommand: map,
    description: `${gate} Gặp Hero tại ${map} và nhận ${item.name} với giá 0 AC.`,
  }, [chaosShop, championDrakath, task.source, item.wikiUrl]);
  route.ingredientApplicability = { directMaterials: 'not_applicable', questIngredients: 'not_applicable',
    source: chaosShop, reason: 'Mua với giá 0 AC. Nguyên liệu thuộc quest mở shop một lần cho cả bộ.' };
  route.completionTasks = route.completionTasks.map(receipt => ({ ...receipt,
    source: chaosShop, npc, location, map, preconditions: [gate],
  }));
}

function recoverLegion(item, route, registry, recovery) {
  const task = checkedQuest(registry, recovery.quests.legion,
    'dage-the-evil-s-champion-quests:legion-exercise-number-4', item.wikiUrl, 'randomRewards');
  const rows = task.rows.map(row => ({ ...row, ...recovery.legionDrops[row.name], itemId: rowId(row) }));
  const map = '/join underworld';
  const npc = 'Dage the Evil (NPC)';
  const location = 'Underworld';
  Object.assign(task, { npc, map, rows, verificationStatus: 'verified' });
  linkQuest(route, task);
  setMaterials(route, rows, [{ itemId: item.id, reason: 'UNVERIFIED_YIELD' }]);
  setGuide(route, { location, npc, mapCommand: map, isolationStatus: 'VERIFIED_DIRECT',
    description: 'Mang Undead Champion (Armor) trong túi đồ, gặp Dage the Evil tại /join underworld và làm Legion Exercise Number 4. Corrupted Dragon Slayer là phần thưởng ngẫu nhiên. Số lượng trong bảng là cho một lượt, chưa xác định số lượt để nhận kiếm.',
  }, [task.source, recovery.links.underworld, item.wikiUrl, ...Object.values(recovery.legionDrops).map(drop => drop.source)]);
}

function recoverMysteries(item, route, registry, recovery) {
  const reward = checkedQuest(registry, recovery.quests.aranx, 'aranx-s-quests:luctus-in-perpetuum',
    item.wikiUrl, 'fixedRewards');
  const down = checkedQuest(registry, recovery.quests.aranx, 'aranx-s-quests:celestial-dianoia',
    wiki + 'infernal-down', 'fixedRewards');
  const downItem = down.fixedRewards.find(entry => entry.wikiUrl === wiki + 'infernal-down');
  if (reward.source !== recovery.links.aranx || downItem?.quantity !== 1 ||
      !reward.fixedRewards.some(entry => entry.wikiUrl === item.wikiUrl))
    throw new Error('Batch 016 Celestial Dianoia workflow mismatch');
  const rows = reward.rows.map(row => ({ ...row, itemId: rowId(row) }));
  const downRows = down.rows.map(row => ({ ...row, itemId: rowId(row) }));
  const definitions = {
    [reward.id]: { id: reward.id, status: 'verified', materialTree: treeFor(rows),
      rewards: [{ itemId: item.id, quantity: 1 }] },
    [down.id]: { id: down.id, status: 'verified', materialTree: treeFor(downRows),
      rewards: [{ itemId: 'infernal-down', quantity: 1 }] },
  };
  const plan = planAcquisitions([{ itemId: item.id, quantity: 1 }], definitions);
  const runs = plan.acquisitions.find(entry => entry.id === down.id)?.numberOfRuns;
  if (!plan.complete || runs !== 50) throw new Error('Batch 016 Infernal Down count mismatch');
  const sourceRows = new Map([...rows, ...downRows].map(row => [row.itemId, row]));
  setMaterials(route, rows, [{ reason: 'UNVERIFIED_SOURCE', itemId: 'filial-impiety' },
    ...reward.ownedItems.map(row => ({ reason: 'UNVERIFIED_SOURCE', itemId: rowId(row) })),
  ], plan.totals.map(row => ({ ...sourceRows.get(row.itemId), ...row })));
  route.materialPlan.equivalentCosts = [{ materialId: 'gold-voucher-500k', quantity: 35,
    currency: 'Gold', amount: 500000, total: 17500000 }];
  setGuide(route, { description: 'Gặp Aranx tại /join infernaldianoia. Sau Filial Impiety, ở cấp 90 và có đủ ba trang bị Archangel of Mysteries trong túi đồ, hoàn thành Luctus in Perpetuum để nhận cả giáp và pet. Ba trang bị chỉ dùng để mở quest.' },
    [reward.source, item.wikiUrl], [{
      id: down.id, title: down.quest,
      text: `Mỗi lượt trả Celestial Dianoia nhận Infernal Down ×1. Trả ${runs} lượt để lấy đủ 50. Tổng nguyên liệu quy đổi phần này thành Eudae Metanoia ×150, Avatar of Time's Hand ×50 và Nightstar ×50.`,
      sources: [down.source, downItem.wikiUrl],
    }]);
}

function recoverPaladin(item, route, registry, recovery) {
  const task = checkedQuest(registry, recovery.quests.summoning, 'lae-s-quests:the-post-summoning',
    item.wikiUrl, 'choiceRewards');
  const rows = task.rows.map(row => ({ ...row, itemId: rowId(row) }));
  setMaterials(route, rows, task.ownedItems.map(row => ({ reason: 'UNVERIFIED_SOURCE', itemId: rowId(row) })));
  setGuide(route, { description: 'Ở cấp 100, mang Lae’s Hardcore Contract và Hollowborn Shadow of Fate trong túi đồ. Gặp Lae tại /join hollowdeep, nộp Shadow Seal ×1 và Human Soul ×50, rồi chọn Classic Hollowborn Paladin Armor.' },
    [task.source, item.wikiUrl]);
}

function recoverCrystal(item, merge, registry, recovery) {
  const task = checkedQuest(registry, recovery.quests.juggernaut, 'nulgath-s-quests:juggernaut-items-of-nulgath',
    item.wikiUrl, 'choiceRewards');
  const { dropOff, nostalgia, dualCrystal, nulgathHouse, tercess } = recovery.links;
  if (merge.method !== 'Merge' || merge.directMaterials.length !== 1 ||
      merge.directMaterials[0].wikiUrl !== dualCrystal || merge.directMaterials[0].quantity !== 1)
    throw new Error('Batch 016 Crystal Phoenix exchange mismatch');

  const map = '/join nostalgiaquest';
  const location = 'Yulgar’s Dual Wield Drop Off - Nostalgia Quest';
  const npc = 'Yulgar (NPC)';
  const gate = 'Có Golden 8th Birthday Candle trong túi đồ để vào Nostalgia Quest.';
  setGuide(merge, { location, npc, mapCommand: map,
    description: `${gate} Gặp Yulgar và đổi Dual Crystal Phoenix Blade of Nulgath ×1 lấy lại bản đơn.`,
  }, [dropOff, nostalgia, item.wikiUrl, dualCrystal]);
  setMaterials(merge, merge.directMaterials.map(row => ({ ...row, source: dropOff })));
  merge.ingredientApplicability = { questIngredients: 'not_applicable', source: dropOff,
    reason: 'Đổi bản Dual có sẵn. Rèn bản Dual cần bản đơn và không giúp nhận kiếm lần đầu.' };
  merge.completionTasks = merge.completionTasks.map(receipt => ({ ...receipt,
    source: dropOff, location, npc, map, preconditions: [gate], rows: merge.materialTree.requirements,
  }));

  const questRoute = {
    id: 'juggernaut-items-of-nulgath', method: 'Quest', regionId: merge.regionId,
    questReward: task.quest, npc: task.npc, location: task.location, mapCommand: '/join tercessuinotlim',
    description: 'Ở cấp 30, hoàn thành Contract With the Abyss và có Unidentified 13 trong túi đồ. Gặp Nulgath ở Tercessuinotlim hoặc Enchanted Nulgath Nation House, làm Juggernaut Items of Nulgath rồi chọn Crystal Phoenix Blade of Nulgath. Tercessuinotlim yêu cầu hoàn thành Beyond the Portal.',
    steps: [], sources: [], guidePaths: [], questWorkflowIds: [], questGraph: [], isolationStatus: 'VERIFIED_DIRECT',
  };
  linkQuest(questRoute, task);
  setMaterials(questRoute, task.rows.map(row => ({ ...row, itemId: rowId(row) })),
    [{ reason: 'UNVERIFIED_SOURCE', itemId: 'the-contract-of-nulgath' }]);
  setGuide(questRoute, {}, [task.source, item.wikiUrl, nulgathHouse, tercess]);
  item.acquisitionRoutes.push(questRoute);
}

export function applyBatch016FarmRecovery(items, registry, recovery) {
  const snapshots = [...Object.values(recovery.items), ...Object.values(recovery.quests)];
  const pages = new Map(loadVerifiedFarmPages(snapshots.map(proof => ({
    url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256,
  }))).map(page => [page.url, page]));
  const sources = { ...recovery, quests: Object.fromEntries(Object.entries(recovery.quests)
    .map(([key, proof]) => [key, pages.get(proof.url)])) };
  const pirate = items.find(item => item.id === 'celestial-pirate-commander');
  const pirateRows = pirate.acquisitionRoutes.find(route => route.id === 'wiki-location').farmTasks[0].rows
    .map(({ itemId, name, quantity, wikiUrl, monster, map, maxStack, requiredQuest }) => ({
      itemId, name, quantity, wikiUrl, monster, map, maxStack, requiredQuest, source: recovery.quests.sailor.url,
    }));
  for (const [id, proof] of Object.entries(recovery.items)) {
    const item = items.find(entry => entry.id === id);
    const route = item?.acquisitionRoutes.find(entry => entry.id === 'wiki-location');
    if (!route) throw new Error('Batch 016 acquisition missing: ' + id);
    verifyItem(item, pages.get(proof.url), sources.checkedAt);
    switch (proof.route) {
      case 'sailor': recoverSailor(item, route, pirateRows, registry, sources); break;
      case 'chaos-shop': recoverChaosShop(item, route, registry, sources); break;
      case 'corrupted-dragon-slayer': recoverLegion(item, route, registry, sources); break;
      case 'celestial-of-mysteries': recoverMysteries(item, route, registry, sources); break;
      case 'classic-hollowborn-paladin-armor': recoverPaladin(item, route, registry, sources); break;
      case 'crystal-phoenix-blade-of-nulgath': recoverCrystal(item, route, registry, sources); break;
      default: throw new Error('Batch 016 acquisition type unknown: ' + proof.route);
    }
  }
}
