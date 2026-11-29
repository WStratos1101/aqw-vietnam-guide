import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { planAcquisitions } from '../../src/lib/farm-acquisition-plan.mjs';
import { materialId, validateMaterials } from '../../src/lib/material-requirements.mjs';
import { loadVerifiedFarmPages, readFarmMergeOffers } from './farm-review-parser.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const cite = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const material = (name, quantity, source, extra) => ({
  kind: 'item', itemId: materialId(name), name, quantity, source, ...extra,
});
const tree = requirements => ({ kind: 'allOf', requirements });
const questNode = (quest, role = 'directAcquisition') => ({
  questId: quest.id, role, display: 'stepper', source: quest.source,
});
const requirementsMatch = (a, b) => {
  const keys = rows => rows.map(row => JSON.stringify([row.name, row.quantity])).sort().join('|');
  return keys(a) === keys(b);
};

function setGuide(route, { location, npc, mapCommand, description, sources, prerequisites = [] }) {
  Object.assign(route, { location, npc, mapCommand, description });
  route.sources = [...new Map([...route.sources, ...sources.map(cite)].map(ref => [ref.url, ref])).values()];
  route.prerequisites = [...new Map([...(route.prerequisites || []), ...prerequisites]
    .map(ref => [ref.value, ref])).values()];
  const guide = {
    id: 'verified-acquisition', title: 'Cách nhận', verificationStatus: 'verified',
    coverage: 'acquisition_only', steps: [{ id: 'acquisition', title: 'Cách nhận', text: description, sources }],
  };
  route.guidePaths = [guide, ...route.guidePaths.filter(path => path.id !== guide.id)];
  route.completionTasks = route.completionTasks?.map(task => ({ ...task, location, npc, map: mapCommand,
    source: sources[0], preconditions: [...new Set([...(task.preconditions || []), ...prerequisites.map(ref => ref.value)])],
  }));
}

function setMaterials(route, rows, complete) {
  route.directMaterials = rows;
  route.materialTree = tree(rows.map(row => ({ kind: 'item', ...row })));
  const errors = validateMaterials(route.materialTree);
  if (errors.length) throw Error('Invalid Batch 019 route ' + route.id + ': ' + errors.join(', '));
  route.materialTotalsComplete = complete;
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: rows[0].source };
}

function mergeApplicability(route, source) {
  route.ingredientApplicability = { questIngredients: 'not_applicable', source,
    reason: 'Nhận trực tiếp qua giao dịch Merge. Quest mở khóa hoặc cung cấp nguyên liệu thuộc bước riêng.' };
}

function recoverInquisitor(itemsById, source, registry, page) {
  const quest = registry.quests['gravelyn-s-quests:inquisitor-inquiry'];
  const panel = page.quests.find(part => part.sectionIdentity === quest?.sectionIdentity);
  const items = source.inquisitorItems.map(id => itemsById.get(id));
  if (quest?.sourceHash !== page.sourceHash || panel?.name !== 'Inquisitor Inquiry' ||
      !panel.text.includes('once a day') || !page.text.includes('Must be an Evil hero') ||
      !requirementsMatch(panel.required, [{ name: 'Inquisitor Contract', quantity: 7 }]) ||
      panel.randomChoiceRewards.length !== items.length ||
      !items.every(item => panel.randomChoiceRewards.some(reward => reward.wikiUrl === item.wikiUrl))) {
    throw Error('Inquisitor Inquiry evidence changed');
  }
  const gate = 'Phải theo phe Evil.';
  const mapCommand = '/join shadowfall';
  const monster = 'Inquisitor Captain (Level 14) hoặc Inquisitor Guard (Level 12)';
  const rows = [material('Inquisitor Contract', 7, page.url, {
    monster, map: '/join citadel', temporary: true,
    sourceDetails: ['inquisitor-captain', 'inquisitor-guard'].map((id, index) => ({
      kind: 'monster-drop', monster: monster.split(' hoặc ')[index], mapJoin: '/join citadel',
      evidence: [{ url: wiki + id }],
    })),
  })];
  Object.assign(quest, { npc: 'Gravelyn', repeatability: 'daily', requirements: [gate], preconditions: [gate],
    rows, randomChoiceRewards: panel.randomChoiceRewards, reward: 'Một phần thưởng ngẫu nhiên mỗi ngày',
  });
  for (const item of items) {
    const route = item.acquisitionRoutes.find(route => route.id === 'wiki-location');
    setGuide(route, { location: 'Shadowfall', npc: quest.npc, mapCommand, sources: [page.url, item.wikiUrl],
      prerequisites: [{ value: gate, source: page.url }],
      description: 'Nhận Inquisitor Inquiry từ Gravelyn ở /join shadowfall. Đánh Inquisitor Captain (Level 14) hoặc Inquisitor Guard (Level 12) ở /join citadel để nộp 7 Inquisitor Contract. Mỗi ngày trả quest một lần và nhận ngẫu nhiên một món. Giữ các món đã nhận trong túi theo hướng dẫn gốc.',
    });
    setMaterials(route, rows, false);
    route.materialPlan = { status: 'UNVERIFIED', materials: rows, equivalentCosts: [],
      gaps: [{ itemId: item.id, reason: 'RANDOM_REWARD' }] };
    route.questGraph = [questNode(quest)];
    route.storyPrerequisites = route.storyPrerequisites.filter(node => node.questId !== quest.id);
  }
}

function recoverGoldenBlade(item, facts, registry, sourceHash) {
  const source = wiki + facts.questSource;
  const trade = item.acquisitionRoutes.find(route => route.id === 'wiki-location');
  const tradeSource = wiki + facts.mergeSource;
  const mapSource = wiki + facts.mergeMap;
  const candle = 'Giữ Golden 8th Birthday Candle trong túi để vào Nostalgia Quest.';
  setGuide(trade, { location: "Yulgar's Dual Wield Drop Off", npc: 'Yulgar', mapCommand: '/join nostalgiaquest',
    description: 'Tại /join nostalgiaquest, đổi 1 Dual Golden Blade of Fate đang có lấy bản Sword.',
    sources: [tradeSource, mapSource, item.wikiUrl], prerequisites: [{ value: candle, source: mapSource }],
  });
  mergeApplicability(trade, tradeSource);
  const recipes = trade.directMaterials.map(row => ({ ...row, source: tradeSource }));
  if (!requirementsMatch(recipes, [{ name: 'Dual Golden Blade of Fate', quantity: 1 }])) {
    throw Error('Golden Blade reverse exchange changed');
  }
  setMaterials(trade, recipes, false);
  // The reverse exchange only works with the dual form already in hand.
  // Expanding the forward transaction here would create a recipe cycle.
  trade.materialPlan = { status: 'UNVERIFIED', materials: recipes, equivalentCosts: [],
    gaps: [{ itemId: recipes[0].itemId, reason: 'OWNED_ALTERNATE_FORM' }] };

  const npc = 'Mysterious Stranger';
  const questIds = facts.quests.map(([name]) => facts.questSource + ':' + materialId(name));
  const tasks = facts.quests.map(([name, itemName, quantity, map, monster, itemSlug, note], index) => {
    const id = questIds[index];
    const previous = questIds[index - 1];
    const final = index === questIds.length - 1;
    const requirements = previous ? ['Hoàn thành ' + facts.quests[index - 1][0] + '.'] : [];
    const fixedRewards = final ? [{ name: item.name, wikiUrl: item.wikiUrl, quantity: 1 }] : [];
    const acceptanceMaps = final ? ['/join yulgar'] : ['/join shadowfall', '/join yulgar', '/join ' + map];
    if (name === "If you can't stand the heat...") acceptanceMaps.push('/join oaklore');
    if (name === 'All Things Green and Small...') acceptanceMaps.push('/join bonecastle2', '/join bonecastle3');
    if (registry.quests[id]) throw Error('Duplicate Mysterious Stranger quest: ' + id);
    const task = {
      id, quest: name, npc, location: final ? "Yulgar's Inn" : 'Shadowfall / Yulgar’s Inn',
      map: final ? '/join yulgar' : '/join shadowfall', acceptanceMaps, source, sourceHash,
      sectionIdentity: 'quest:' + id.split(':').at(-1), requirements, preconditions: requirements,
      rows: [material(itemName, quantity, itemSlug ? wiki + itemSlug : source, {
        map: '/join ' + map, ...(monster ? { monster } : {}), ...(note ? { note } : {}),
        ...(itemSlug ? { wikiUrl: wiki + itemSlug } : {}),
      })],
      reward: final ? item.name + ' ×1' : '', fixedRewards, randomRewards: [], rewardChoices: [],
      repeatability: final ? 'Mỗi phiên đăng nhập'
        : ['The Stench of Defeat', 'The Depths of Despair'].includes(name) ? 'Một lần' : null,
      dependencies: previous ? [previous] : [],
    };
    registry.quests[id] = task;
    return task;
  });
  const final = tasks.at(-1);
  const route = {
    id: 'mysterious-stranger-quest', method: 'Quest', questReward: final.quest,
    sources: [], guidePaths: [], steps: [], questWorkflowIds: questIds,
    questFinishIds: [final.id], questGraph: tasks.map(task => questNode(task, task === final ? 'directAcquisition' : 'mainFarm')),
  };
  setGuide(route, { location: final.location, npc, mapCommand: '/join yulgar',
    description: 'Làm chuỗi quest Mysterious Stranger. Sau Doom... Or Redemption?, lên gác Yulgar’s Inn ở /join yulgar, nói chuyện với Mysterious Stranger và trả The Mysterious Reward.',
    sources: [source, item.wikiUrl],
  });
  const chainMaterials = tasks.flatMap(task => task.rows);
  setMaterials(route, final.rows, true);
  route.materialPlan = { status: 'VERIFIED_PLAN', materials: chainMaterials, equivalentCosts: [], gaps: [] };
  item.acquisitionRoutes.unshift(route);
}

function recoverGoddess(itemsById, pages, registry) {
  const ids = ['goddess-of-war', 'goddess-of-war-blades', 'goddess-of-war-cloak', 'goddess-of-war-prestige-cloak'];
  const partIds = ['courage', 'power', 'speed', 'strength', 'wisdom'].map(name => 'war-blade-of-' + name);
  const shop = pages.get('ultra-speaker-merge');
  const map = pages.get('ultra-speaker');
  const weekly = registry.quests['vohu-s-quests:malgor-the-first-speaker'];
  if (!map.text.includes("Must have completed the 'Your Hero' quest") ||
      !map.text.includes('level 90 and above') || weekly?.repeatability !== 'weekly' ||
      weekly.fixedRewards[0]?.name !== 'Malgor Insignia' || weekly.fixedRewards[0].quantity !== 5) {
    throw Error('Ultra Speaker access or weekly reward changed');
  }
  const offers = readFarmMergeOffers(readFileSync(shop.sourceFile, 'utf8'), shop.url,
    new Set([...ids, ...partIds, 'dragon-s-tear'].map(id => wiki + id)));
  const definitions = Object.fromEntries([...offers].map(([url, offer]) => {
    const id = url.split('/').at(-1);
    return [id, { id, status: 'verified', materialTree: tree(offer.materials),
      rewards: [{ itemId: id, quantity: 1 }] }];
  }));
  const gate = { value: 'Level 90 trở lên và đã hoàn thành Your Hero.', source: map.url };
  for (const id of ids) {
    const item = itemsById.get(id);
    const route = item.acquisitionRoutes.find(route => route.id === 'ultra-route-' + id);
    const offer = offers.get(item.wikiUrl);
    if (!offer || !requirementsMatch(offer.materials, route.directMaterials)) {
      throw Error('Ultra Speaker Merge recipe mismatch: ' + id);
    }
    const plan = planAcquisitions([{ itemId: id, quantity: 1 }], definitions);
    if (!plan.complete) throw Error('Incomplete Ultra Speaker shop graph: ' + id);
    const insignia = plan.totals.find(row => row.itemId === 'malgor-insignia').quantity;
    const weeklyRuns = Math.ceil(insignia / weekly.fixedRewards[0].quantity);
    item.availability = 'available';
    item.fieldEvidence.availability = shop.url;
    item.unknownFields = (item.unknownFields || []).filter(field => field !== 'availability');
    setGuide(route, { location: shop.text.includes('Location: Vohu - Ultra Speaker') ? 'Ultra Speaker Merge - Ultra Speaker' : 'Ultra Speaker Merge',
      npc: weekly.npc, mapCommand: '/join ultraspeaker', sources: [shop.url, map.url, weekly.source, item.wikiUrl],
      prerequisites: [gate],
      description: 'Đổi tại Ultra Speaker Merge của Vohu ở /join ultraspeaker. Công thức từ đầu cần ' +
        insignia + ' Malgor Insignia (' + weeklyRuns + ' lượt quest tuần nếu chưa có Insignia).',
    });
    mergeApplicability(route, shop.url);
    const heroId = 'tara-s-quests:your-hero';
    route.questFinishIds = route.questFinishIds.filter(questId => questId !== heroId);
    route.questGraph = route.questGraph.map(node => node.questId === heroId
      ? { ...node, role: 'unlockCondition', display: 'condition' } : node);
    const turnIn = weekly.rows[0];
    route.materialPlan = { ...route.materialPlan, materials: route.materialPlan.materials.flatMap(row => {
      if (row.name === turnIn.name) return [{ ...row, quantity: weeklyRuns }];
      return row.name === "Dragon's Tear" ? [] : [row];
    }) };
    route.fieldEvidence = { ...route.fieldEvidence, directMaterials: shop.url, weeklyInsignia: weekly.source };
    route.farmTasks = route.farmTasks.map(task => task.id === 'weekly' ? { ...task, numberOfRuns: weeklyRuns } : task);
    route.questGraph = route.questGraph.map(node => node.questId === weekly.id ? { ...node, numberOfRuns: weeklyRuns } : node);
  }
}

export function applyBatch019FarmRecovery(items, registry, source) {
  const pageList = loadVerifiedFarmPages(Object.values(source.sources));
  const pages = new Map(pageList.map(page => [page.url.split('/').at(-1), page]));
  const itemsById = new Map(items.map(item => [item.id, item]));
  const sourceFile = 'content-sources/farm/source-recovery/batch-019.json';
  const sourceHash = createHash('sha256').update(readFileSync(sourceFile)).digest('hex');
  for (const page of pageList) {
    const item = itemsById.get(page.url.split('/').at(-1));
    if (!item) continue;
    const raw = readFileSync(page.sourceFile, 'utf8');
    const title = raw.match(/<title>([^<]+) - AQW<\/title>/)?.[1].replace(/&#0*39;|&apos;/g, "'");
    if (item.name !== title || item.wikiUrl !== page.url) throw Error('Batch 019 item mismatch: ' + item.id);
    const tags = raw.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
    const membership = tags.includes('>legend</a>') ? 'member' : tags.includes('>freeplayer</a>') ? 'non-member' : null;
    const rarity = page.text.match(/^Rarity: (.+)$/m)?.[1];
    item.fieldEvidence = { ...item.fieldEvidence };
    item.lastChecked = source.reviewedAt;
    if (membership) {
      item.membership = membership;
      item.fieldEvidence.membership = page.url;
    }
    if (rarity) {
      item.rarity = rarity;
      item.fieldEvidence.rarity = page.url;
    }
    const boost = source.boosts[item.id];
    if (boost) {
      if (!page.text.includes(boost.text)) throw Error('Batch 019 boost evidence changed: ' + item.id);
      item.boosts = boost.values.map(value => ({ ...value, source: page.url, sourceHash: page.sourceHash, scope: 'equipped' }));
      item.boostReviewStatus = 'verified';
      item.fieldEvidence.boosts = page.url;
    } else if (item.boostReviewStatus === 'none') {
      item.boostReviewStatus = 'unverified';
      delete item.fieldEvidence.boosts;
    }
  }
  recoverInquisitor(itemsById, source, registry, pages.get('gravelyn-s-quests'));
  recoverGoddess(itemsById, pages, registry);
  recoverGoldenBlade(itemsById.get('golden-blade-of-fate-sword'), source.reader.goldenBlade, registry, sourceHash);

  const fortitude = itemsById.get('fortitude-hubris').acquisitionRoutes[0];
  const dual = registry.quests['inanitas-quests:dual-wielding'];
  const dualPanel = pages.get('inanitas-quests').quests.find(panel => panel.sectionIdentity === dual?.sectionIdentity);
  if (!dualPanel || !requirementsMatch(dualPanel.required, fortitude.directMaterials)) {
    throw Error('Dual Wielding turn-in changed');
  }
  setGuide(fortitude, { location: 'Dragonrune Hall', npc: 'Inanitas', mapCommand: '/join dragonrune',
    sources: [dual.source, wiki + 'dragonrune-hall-location', wiki + 'skytower-aegis'],
    description: 'Làm chuỗi quest của Inanitas ở /join dragonrune. Với Dual Wielding, bấm tay trái Inanitas ở /join skytower để gọi hai Aspect, rồi nộp cùng Fortitude và Hubris.',
  });

  const gemstone = itemsById.get('gemstone-of-nulgath').acquisitionRoutes[0];
  const gem = source.reader.gemstone;
  const shop = wiki + gem.shop;
  const coin = pages.get('gemstone-of-nulgath').mergeRecipes[0].tree.requirements[0];
  setGuide(gemstone, { location: "Dwobo's Shop - Crash Ruins", npc: 'Dwobo', mapCommand: '/join crashruins',
    sources: [shop, wiki + gem.npc, wiki + gem.map, wiki + 'gemstone-of-nulgath'],
    prerequisites: [{ value: 'Membership để lấy pet.', source: wiki + 'gemstone-of-nulgath' },
      { value: 'Hoàn thành chuỗi quest của Valencia để mở quest kiếm coin của Dwobo.', source: wiki + gem.npc }],
    description: 'Gặp Dwobo ở /join crashruins. Sau chuỗi quest của Valencia, làm More Dwobo Coins, rồi đổi 100 Dwobo Coin và 50.000 Gold tại Dwobo’s Shop.',
  });
  mergeApplicability(gemstone, shop);
  const rows = [{ ...coin, source: shop }, material('Gold', gem.gold, shop)];
  setMaterials(gemstone, rows, false);
  gemstone.materialPlan = { ...gemstone.materialPlan, status: 'UNVERIFIED', materials: rows,
    gaps: [{ itemId: coin.itemId, reason: 'COIN_QUEST_QUANTITIES_UNVERIFIED' }] };
  gemstone.completionTasks = gemstone.completionTasks.map(task => ({ ...task, rows }));

  const paladin = itemsById.get('gold-exalted-paladin').acquisitionRoutes[0];
  const paladinSource = pages.get('paladin-treasurehunter').url;
  const alloy = registry.quests['jill-ette-s-quests:ancient-alloys'];
  const alloyPanel = pages.get('jill-ette-s-quests').quests.find(panel => panel.sectionIdentity === alloy?.sectionIdentity);
  if (!alloyPanel || !requirementsMatch(alloyPanel.required, alloy.rows) ||
      alloyPanel.fixedRewards[0]?.name !== 'Ancient Alloy' || alloyPanel.fixedRewards[0].quantity !== 1) {
    throw Error('Ancient Alloys evidence changed');
  }
  setGuide(paladin, { location: 'Paladin TreasureHunter - Lightguard Keep', npc: alloy.npc, mapCommand: alloy.map,
    sources: [paladinSource, wiki + 'gold-exalted-paladin', alloy.source],
    prerequisites: [{ value: 'Rank 5 TreasureHunter.', source: wiki + 'gold-exalted-paladin' }],
    description: 'Lấy Silver Exalted Paladin từ The Final Scroll. Sau đó làm Ancient Alloys để kiếm 16 Ancient Alloy. Với Rank 5 TreasureHunter, đổi tại shop của Jill’Ette ở /join lightguard.',
  });
  mergeApplicability(paladin, paladinSource);
  paladin.questWorkflowIds = [...new Set([...paladin.questWorkflowIds, alloy.id])];
  paladin.questGraph.push(questNode(alloy, 'mainFarm'));
}
