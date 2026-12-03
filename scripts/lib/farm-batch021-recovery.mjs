import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { loadVerifiedFarmPages, readFarmMergeOffers } from './farm-review-parser.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const costs = rows => rows.map(({ name, quantity }) => JSON.stringify([name, quantity])).sort().join('|');

function updateGuide(route, description, source, prerequisites = []) {
  route.description = description;
  route.prerequisites = [...(route.prerequisites || []), ...prerequisites.map(value => ({ value, source }))];
  if (!route.sources.some(entry => entry.url === source)) {
    route.sources.push({ url: source, label: 'AQW Wiki', sourceType: 'wiki' });
  }
  const guide = route.guidePaths[0];
  guide.steps = [{ id: 'acquisition', title: 'Cách nhận', text: description, sources: [source] }];
}

function citeMerge(route, source) {
  route.ingredientApplicability = {
    questIngredients: 'not_applicable', source,
    reason: 'Nhận vật phẩm bằng giao dịch Merge. Quest trong tuyến chỉ dùng để mở khóa hoặc kiếm nguyên liệu.',
  };
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: source };
  route.directMaterials = route.directMaterials.map(row => ({ ...row, source }));
  route.materialTree = { ...route.materialTree, requirements: route.materialTree.requirements.map(row => ({ ...row, source })) };
}

export function applyBatch021FarmRecovery(items, registry, review) {
  const byId = new Map(items.map(item => [item.id, item]));
  const pages = new Map(loadVerifiedFarmPages(Object.values(review.items)
    .filter(entry => entry.sourceFile.endsWith('.html'))).map(page => [page.url, page]));
  for (const [id, evidence] of Object.entries(review.items)) {
    const item = byId.get(id);
    if (item?.wikiUrl !== evidence.url) throw Error('Batch 021 item identity mismatch: ' + id);
    const page = pages.get(item.wikiUrl);
    const raw = readFileSync(evidence.sourceFile);
    if (!page && createHash('sha256').update(raw).digest('hex') !== evidence.sourceHash) {
      throw Error('Batch 021 snapshot changed: ' + id);
    }
    const tags = raw.toString().match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
    const membership = tags.includes('>legend</a>') ? 'member'
      : tags.includes('>freeplayer</a>') ? 'non-member' : null;
    const level = page?.text.match(/^Base Level: (\d+)$/m)?.[1];
    item.fieldEvidence = { ...item.fieldEvidence };
    item.lastChecked = review.reviewedAt;
    for (const [field, value] of Object.entries({ membership, level: level && Number(level) })) {
      if (!value) continue;
      item[field] = value;
      item.fieldEvidence[field] = evidence.url;
      item.unknownFields = (item.unknownFields || []).filter(unknown => unknown !== field);
    }
    if (evidence.boosts) {
      if (!page?.text.includes(evidence.boostText)) throw Error('Batch 021 boost source changed: ' + id);
      item.boosts = evidence.boosts.map(boost => ({
        ...boost, source: evidence.url, sourceHash: evidence.sourceHash, scope: 'equipped',
      }));
      item.boostReviewStatus = 'verified';
      item.fieldEvidence.boosts = evidence.url;
    } else if (item.boostReviewStatus === 'none') {
      item.boostReviewStatus = 'unverified';
      delete item.fieldEvidence.boosts;
    }
  }

  const getRoute = id => byId.get(id).acquisitionRoutes[0];
  const laeUrl = wiki + 'lae-s-quests';
  const [lae, kathoolPage] = loadVerifiedFarmPages(review.questPages);
  for (const [id, item] of byId) {
    if (!review.items[id] || !/^(hollowborn-|idle-hollowborn-)/.test(id)) continue;
    const route = getRoute(id);
    const task = registry.quests[route.questFinishIds[0]];
    const panel = lae.quests.find(entry => entry.sectionIdentity === task.sectionIdentity);
    const chosen = panel?.choiceRewards.some(reward => reward.wikiUrl === item.wikiUrl);
    if (!panel || costs(panel.required) !== costs(route.directMaterials) ||
        (!chosen && !panel.fixedRewards.some(reward => reward.wikiUrl === item.wikiUrl))) {
      throw Error('Lae quest panel changed: ' + id);
    }
    const rewardStep = chosen ? 'Chọn ' + item.name + ' khi trả quest.' : 'Nhận ' + item.name + ' khi trả quest.';
    const gates = panel.ownedItems.map(row => 'Giữ ' + row.name + ' trong túi.');
    if (panel.previousQuest) gates.push('Hoàn thành ' + panel.previousQuest + '.');
    updateGuide(route, 'Gặp Lae ở /join hollowdeep và làm ' + panel.name + '. ' + rewardStep, laeUrl, gates);
  }

  const kathoolUrl = wiki + 'the-depths-of-your-madness-quests';
  const [bottom, top, call] = kathoolPage.quests;
  const kathool = getRoute('kathool-adept');
  const callTask = registry.quests[kathool.questFinishIds[0]];
  const requirement = 'Must have completed either of the previous quests.';
  if (call.name !== 'Call of Kathool' || callTask.quest !== call.name ||
      !callTask.preconditions.includes(requirement) ||
      costs(call.required) !== costs(kathool.directMaterials)) {
    throw Error('Call of Kathool source changed');
  }
  callTask.dependencies = [];
  callTask.dependencyChoices = [{ requirement, questNames: [bottom.name, top.name] }];
  const alternative = 'Hoàn thành Bottom Feeder hoặc Top of the Food Chain.';
  callTask.preconditions = callTask.preconditions.map(condition => condition === requirement ? alternative : condition);
  const topId = 'the-depths-of-your-madness-quests:top-of-the-food-chain';
  kathool.questWorkflowIds = kathool.questWorkflowIds.filter(id => id !== topId);
  kathool.questGraph = kathool.questGraph.filter(node => node.questId !== topId);
  kathool.storyPrerequisites = kathool.storyPrerequisites.map(step =>
    step.questId === topId ? { ...step, name: alternative } : step);
  updateGuide(kathool,
    'Tại /join callofkathool, hoàn thành Bottom Feeder hoặc Top of the Food Chain rồi làm Call of Kathool. Nộp Kathoo’s Morsel Consumed ×1 từ Mad Morsel.',
    kathoolUrl, ['Level 80 và đã hoàn thành Bottom Feeder hoặc Top of the Food Chain.']);
  kathool.materialTotalsComplete = false;
  kathool.materialPlan = { ...kathool.materialPlan, status: 'UNVERIFIED',
    gaps: [{ itemId: 'kathool-adept', reason: 'UNSELECTED_PREREQUISITE_ROUTE' }],
  };

  const fire = review.fireAvatarShop;
  const rage = registry.quests['galanoth-s-quests:avatar-s-rage'];
  const daily = registry.quests['galanoth-s-quests:ultra-avatar-tyndarius'];
  if (rage.fixedRewards[0]?.name !== "Fire Avatar's Favor" || rage.fixedRewards[0].quantity !== 1 ||
      daily.fixedRewards[0]?.name !== 'Avatar Tyndarius Insignia' ||
      daily.fixedRewards[0].quantity !== 2 || daily.repeatability !== 'daily') {
    throw Error('FireAvatar ingredient quests changed');
  }
  for (const [id, [insignia, favor]] of Object.entries(fire.costs)) {
    const item = byId.get(id);
    const route = getRoute(id);
    if (route.method !== 'Merge' || route.directMaterials.length !== 2 ||
        route.directMaterials.find(row => row.name === 'Avatar Tyndarius Insignia')?.quantity !== insignia ||
        route.directMaterials.find(row => row.name === "Fire Avatar's Favor")?.quantity !== favor) {
      throw Error('FireAvatar recipe mismatch: ' + id);
    }
    item.availability = 'available';
    item.fieldEvidence.availability = fire.url;
    item.unknownFields = (item.unknownFields || []).filter(field => field !== 'availability');
    const runs = Math.ceil(insignia / daily.fixedRewards[0].quantity);
    Object.assign(route, { location: 'FireAvatar Merge - Fire Avatar / Ultra Avatar Tyndarius', npc: 'Galanoth', mapCommand: '/join fireavatar' });
    updateGuide(route,
      "Đổi tại FireAvatar Merge của Galanoth ở /join fireavatar hoặc /join ultratyndarius. Từ 0 nguyên liệu, làm Ultra Avatar Tyndarius " +
      runs + " lượt Daily để lấy Insignia và Avatar's Rage " + favor + " lượt để lấy Fire Avatar's Favor.",
      fire.url, ["Hoàn thành Avatar of Fire để mở các quest kiếm nguyên liệu."]);
    citeMerge(route, fire.url);
    route.questFinishIds = (route.questFinishIds || []).filter(id => id !== 'galanoth-s-quests:avatar-of-fire');
    const farmInputs = [[daily, runs], [rage, favor]].flatMap(([quest, turns]) =>
      quest.rows.map(row => ({ ...row, quantity: row.quantity * turns })));
    if (costs(route.materialPlan.materials) !== costs(farmInputs)) {
      throw Error('FireAvatar farm input count mismatch: ' + id);
    }
    for (const mode of route.farmModes || []) {
      if (!mode.questIds.includes(daily.id)) continue;
      mode.questIds = [...new Set([...mode.questIds, rage.id])];
      mode.questRuns = { ...mode.questRuns, [daily.id]: runs, [rage.id]: favor };
      mode.materials = route.materialPlan.materials;
    }
    route.questGraph = route.questGraph.filter(node => ![daily.id, rage.id].includes(node.questId));
    route.questGraph.push(...[daily, rage].map(quest => ({
      questId: quest.id, role: 'mainFarm', display: 'stepper', source: quest.source,
    })));
  }

  const visor = getRoute('legion-forge-visor');
  const visorUrl = byId.get('legion-forge-visor').wikiUrl;
  const vulcar = wiki + 'vulcar-s-merge';
  const offers = readFarmMergeOffers(readFileSync('content-sources/farm/equipment-sets/wiki/vulcar-s-merge.html', 'utf8'),
    vulcar, new Set([visorUrl]));
  const burn = registry.quests['legion-bonfire-s-quest:let-it-burn'];
  const essence = visor.directMaterials.find(row => row.name === 'Soul Essence');
  const fixed = burn.fixedRewards.find(row => row.name === 'Soul Essence');
  const choice = burn.rewardChoices.find(row => row.name === 'Legion Undead Visor');
  if (visor.method !== 'Merge' || !offers.has(visorUrl) ||
      costs(offers.get(visorUrl).materials) !== costs(visor.directMaterials) || fixed?.quantity !== 1 || choice?.quantity !== 1) {
    throw Error('Legion Forge Visor source changed');
  }
  const burnRuns = Math.ceil(essence.quantity / fixed.quantity);
  Object.assign(visor, { npc: 'Vulcar', mapCommand: '/join underworld' });
  updateGuide(visor,
    'Đổi tại Vulcar’s Merge ở /join underworld. Nếu chưa có nguyên liệu, làm Let it Burn ' + burnRuns +
    ' lượt và chọn Legion Undead Visor ở một lượt. Soul Essence nhận cùng lượt được tính vào công thức.',
    vulcar);
  visor.prerequisites = [...(visor.prerequisites || []),
    { value: 'Để làm Let it Burn cần level 65 và có Legion Bonfire trong túi.', source: burn.source }];
  citeMerge(visor, vulcar);
  visor.completionTasks = visor.completionTasks.map(task => ({ ...task, source: vulcar,
    rows: visor.directMaterials, shopAccess: visor.description,
    preconditions: visor.prerequisites.map(gate => gate.value),
  }));
  visor.materialTotalsComplete = false;
  visor.materialPlan = { ...visor.materialPlan, status: 'UNVERIFIED',
    materials: burn.rows.map(row => ({ ...row, quantity: row.quantity * burnRuns })),
    gaps: [{ itemId: 'legion-bonfire', reason: 'OWNED_PREREQUISITES_NOT_EXPANDED' }],
  };

  const blade = getRoute('legion-dragonblade-of-nulgath');
  const bladeShop = wiki + 'undead-legion-merge';
  const bladeOffers = readFarmMergeOffers(readFileSync('content-sources/class-acquisition/undead-legion-merge.html', 'utf8'),
    bladeShop, new Set([byId.get('legion-dragonblade-of-nulgath').wikiUrl]));
  if (blade.method !== 'Merge' || costs([...bladeOffers.values()][0]?.materials || []) !== costs(blade.directMaterials)) {
    throw Error('Legion DragonBlade of Nulgath source changed');
  }
  citeMerge(blade, bladeShop);
  blade.questFinishIds = (blade.questFinishIds || []).filter(id =>
    !blade.questGraph.some(node => node.questId === id && node.role === 'unlockCondition'));
  Object.assign(blade, { location: 'Undead Legion Merge - Underworld', mapCommand: '/join underworld', npc: 'Dage the Evil' });

  const naval = getRoute('legendary-naval-commander');
  const navalShop = wiki + 'tlapd-yarrr-ly-shop';
  const navalPage = readFileSync('content-sources/class-acquisition/tlapd-yarrr-ly-shop.html', 'utf8');
  if (!navalPage.split('</tr>').some(row =>
    row.includes('href="/legendary-naval-commander"') && row.includes('0 AC'))) {
    throw Error('Legendary Naval Commander shop price changed');
  }
  Object.assign(naval, { location: "TLaPD YARRR’LY Shop - Lolosia", mapCommand: '/join pirates' });
  updateGuide(naval,
    'Trong mùa Talk Like a Pirate Day, tài khoản Membership có thể nhận class với 0 AC tại TLaPD YARRR’LY Shop ở Lolosia.',
    navalShop, ['Yêu cầu Membership và shop theo mùa.']);
  naval.completionTasks = naval.completionTasks.map(task => task.shop?.startsWith('TLaPD')
    ? { ...task, source: navalShop, preconditions: ['Yêu cầu Membership và shop theo mùa.'] }
    : { ...task, preconditions: [...task.preconditions, 'Shop Quibble đã đóng.'] });

  const infinity = getRoute('infinity-titan-class');
  const bonus = wiki + 'infinity-titan-upgrade-bonus';
  const packGate = 'Đã chọn gói Infinity Titan Upgrade Bonus đủ điều kiện.';
  updateGuide(infinity,
    'Chọn gói Infinity Titan Upgrade Bonus đủ điều kiện, rồi nhận class với 0 AC trong Book of Lore.',
    bonus, [packGate]);
  infinity.completionTasks = infinity.completionTasks.map(task => ({
    ...task, source: bonus, shop: 'Book of Lore', preconditions: [packGate],
  }));
  updateGuide(getRoute('king-s-echo'),
    'Hoàn thành Echo of the King rồi nhận class với 0 AC tại Alteon’s Gear của Queen Victoria Alteon ở Termina Temple.',
    wiki + 'alteon-s-gear', ['Hoàn thành Echo of the King.']);
}
