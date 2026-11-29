import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { planAcquisitions } from '../../src/lib/farm-acquisition-plan.mjs';
import { materialId, validateMaterials } from '../../src/lib/material-requirements.mjs';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const cite = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const treeFor = rows => ({ kind: 'allOf', requirements: rows.map(row => ({
  ...row, itemId: row.itemId || materialId(row.name), kind: 'item',
})) });
const signature = rows => rows.map(row => [row.name, row.quantity].join(':')).sort().join('|');

function addSources(route, urls) {
  route.sources = [...new Map([...route.sources, ...urls.map(cite)].map(row => [row.url, row])).values()];
}

function itemEvidence(item, record, page, checkedAt) {
  const html = readFileSync(page.sourceFile, 'utf8');
  const title = html.match(/<title>([^<]+) - AQW<\/title>/)?.[1]
    .replace(/&#0*39;|&apos;/g, "'").replaceAll('&amp;', '&');
  if (item.wikiUrl !== page.url || item.name !== title) throw Error('Batch 018 item identity mismatch: ' + item.id);
  item.lastChecked = checkedAt;
  const evidence = item.fieldEvidence = { ...item.fieldEvidence };
  const rarity = page.text.match(/^Rarity: (.+)$/m)?.[1];
  if (rarity) {
    item.rarity = rarity;
    evidence.rarity = page.url;
  }
  const tags = html.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
  if (tags.includes('>legend</a>') || tags.includes('>freeplayer</a>')) {
    item.membership = tags.includes('>legend</a>') ? 'member' : 'non-member';
    evidence.membership = page.url;
  }
  const level = page.text.match(/^Base Level: (\d+)$/m)?.[1];
  if (level) {
    item.level = Number(level);
    evidence.level = page.url;
  }
  if (record.boosts) {
    item.boosts = record.boosts.map(({ needle, ...boost }) => {
      if (!page.text.includes(needle)) throw Error('Batch 018 boost evidence changed: ' + item.id);
      return { ...boost, scope: 'equipped', source: page.url, sourceHash: page.sourceHash };
    });
    item.boostReviewStatus = 'verified';
    evidence.boosts = page.url;
  } else if (item.boostReviewStatus === 'none') {
    item.boostReviewStatus = 'unverified';
    delete evidence.boosts;
  }
  if (item.id === 'ebony-dragonblade-of-nulgath') {
    if (!page.text.includes('November 1st to December 31st each year')) throw Error('Ebony season changed');
    item.availability = 'seasonal';
    evidence.availability = page.url;
  }
}

function applyRouteFact(item, route, fact, page) {
  const { location, npc, mapCommand, guide, sources, prerequisites } = fact;
  const [source] = sources;
  Object.assign(route, { location, npc, mapCommand, description: guide });
  addSources(route, sources);
  if (prerequisites.length) route.prerequisites = [...(route.prerequisites || []),
    ...prerequisites.map(value => ({ value, source }))];
  const step = { id: 'batch-018-acquisition', title: 'Cách nhận', text: guide, sources };
  const current = route.guidePaths.find(path => path.id === 'verified-acquisition');
  if (current) current.steps = [step, ...current.steps.filter(old => old.title !== 'Cách nhận ' + item.name)];
  else route.guidePaths.push({ id: step.id, title: step.title, verificationStatus: 'verified',
    coverage: 'acquisition_only', steps: [step] });
  if (route.method === 'Merge') {
    const recipe = page.mergeRecipes.find(entry => entry.status === 'explicit-list')?.tree;
    if (!recipe || signature(recipe.requirements) !== signature(route.directMaterials)) {
      throw Error('Batch 018 merge recipe mismatch: ' + item.id);
    }
    route.ingredientApplicability = { questIngredients: 'not_applicable', source,
      reason: 'Bước nhận item là giao dịch Merge. Quest có thể mở shop hoặc cung cấp nguyên liệu.' };
  }
  if (route.completionTasks?.length) route.completionTasks = route.completionTasks.map(task => ({
    ...task, location, npc, map: mapCommand, source,
    preconditions: [...new Set([...(task.preconditions || []), ...prerequisites])],
  }));
}

function reviewedQuest(registry, page, questId, item) {
  const quest = registry.quests[questId];
  const panel = page?.quests.find(candidate => candidate.sectionIdentity === quest?.sectionIdentity);
  if (!panel || quest.source !== page.url || quest.quest !== panel.name ||
      signature(quest.rows) !== signature(panel.required) ||
      ![...panel.fixedRewards, ...panel.choiceRewards, ...panel.randomRewards, ...panel.randomChoiceRewards]
        .some(row => row.wikiUrl === item.wikiUrl)) {
    throw Error('Batch 018 quest evidence mismatch: ' + questId);
  }
  return quest;
}

function applyQuestOptions(route, quests) {
  // Some options have equal consumables and distinct ownership gates.
  const branches = quests.map(quest => ({ ...treeFor(quest.rows), questId: quest.id }));
  route.materialTree = { kind: 'anyOf', requiredChoices: 1, requirements: branches };
  if (validateMaterials(route.materialTree).length) throw Error('Invalid Batch 018 quest alternatives');
  route.questOptions = quests.map(quest => ({
    ...route.questOptions?.find(option => option.questId === quest.id),
    name: quest.quest, questId: quest.id, workflowIds: [quest.id],
    directMaterials: structuredClone(quest.rows),
  }));
  route.questFinishIds = quests.map(quest => quest.id);
  route.questGraph = quests.map(quest => ({
    questId: quest.id, role: 'directAcquisition', display: 'stepper', source: quest.source,
  }));
  route.materialTotalsComplete = false;
}

function applyOrbAlternatives(item, route, registry, page) {
  const quests = route.questOptions.map(option => reviewedQuest(registry, page, option.questId, item));
  if (quests.length !== 3 || new Set(quests.map(quest => quest.id)).size !== 3) {
    throw Error('Batch 018 expected three Orb quests: ' + item.id);
  }
  applyQuestOptions(route, quests);
  // Each option keeps its own costs. Unselected and nested sources stay open.
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: page.url };
}

function applyEbonyAlternatives(item, route, registry, pages) {
  const slugs = ['nulgath-s-quests', 'sword-of-nulgath-s-quests'];
  const quests = slugs.map(slug => {
    const page = pages.get(wiki + slug);
    const quest = reviewedQuest(registry, page, slug + ':demanding-items-of-nulgath', item);
    const panel = page.quests.find(panel => panel.sectionIdentity === quest.sectionIdentity);
    if (!/one of these mighty blades|only pick one/i.test(panel.text)) {
      throw Error('Batch 018 Ebony reward selection evidence changed');
    }
    return quest;
  });
  // The panels label the list Items, while the prose specifies a choice.
  for (const [index, quest] of quests.entries()) {
    quest.rewardChoices = quest.fixedRewards;
    quest.fixedRewards = [];
    quest.reward = 'Chọn một: ' + quest.rewardChoices.map(row => row.name).join(' / ');
    if (index === 1) quest.npc = 'Sword of Nulgath';
  }
  applyQuestOptions(route, quests);
  route.questOptions = route.questOptions.map((option, index) => ({
    ...option, name: option.name + ' · ' + quests[index].npc,
  }));
  const options = new Set(quests.map(quest => quest.id));
  route.storyPrerequisites = route.storyPrerequisites.filter(node => !options.has(node.questId));
  route.questWorkflowIds = [...new Set([...route.questWorkflowIds, ...options])];
  // Both providers have the same per-turn cost. The registry shows the chosen
  // provider rather than showing a duplicate copy of its turn-in as a task.
  route.farmTasks = route.farmTasks.filter(task => task.id !== 'reviewed-acquire');
}

function addEternityQuest(item, registry, evidence) {
  const facts = readFileSync(evidence.path);
  if (createHash('sha256').update(facts).digest('hex') !== evidence.sha256) throw Error('Eternity Quest source hash mismatch');
  const { source, mapSource, mobs, quest: name, npc, location, map, section, minimumLevel,
    turnInName, quantity, rewardUrl } = JSON.parse(facts);
  if (source !== evidence.url || item.wikiUrl !== rewardUrl) throw Error('Eternity Quest source identity mismatch');
  const routeId = 'zoshi-quest';
  const id = 'zoshi-s-quests:find-the-eternity-blade';
  if (registry.quests[id] || item.acquisitionRoutes.some(route => route.id === routeId)) {
    throw Error('Eternity Blade quest already exists');
  }
  const gate = 'Level ' + minimumLevel + ' trở lên.';
  const row = { itemId: 'quest-item:eternity-blade', name: turnInName + ' (vật phẩm nộp quest)',
    quantity, monster: mobs.join(', '), source };
  registry.quests[id] = { id, quest: name, npc, location, map,
    source, sourceHash: evidence.sha256, sectionIdentity: section,
    evidence: [{ url: source, sourceFile: evidence.path, sourceHash: evidence.sha256, kind: 'wiki-reader-facts' }],
    preconditions: [gate], requirements: [gate], rows: [row], reward: item.name + ' ×1',
    fixedRewards: [{ name: item.name, quantity: 1, wikiUrl: item.wikiUrl }],
    rewardChoices: [], randomRewards: [], repeatability: null, dependencies: [] };
  item.acquisitionRoutes.push({
    id: routeId, method: 'Quest', questReward: name, location, npc, mapCommand: map,
    description: 'Nhận quest từ Zoshi ở /join towerofdoom. Kiếm vật phẩm nộp quest từ một trong các boss Tháp Doom.',
    sources: [source, mapSource, item.wikiUrl].map(cite), steps: [], guidePaths: [{
      id: routeId, title: name, verificationStatus: 'verified', coverage: 'acquisition_only',
      steps: [{ id: 'zoshi-turn-in', title: name,
        text: 'Từ Level 30, nhận quest ở tầng 1. Đánh một trong 10 boss để kiếm vật phẩm nộp, rồi quay lại Zoshi.',
        sources: [source, mapSource] }],
    }], prerequisites: [{ value: gate, source }],
    questWorkflowIds: [id], questFinishIds: [id],
    questGraph: [{ questId: id, role: 'directAcquisition', display: 'stepper', source }],
    directMaterials: [row], materialTree: treeFor([row]), materialTotalsComplete: true,
    materialPlan: { status: 'VERIFIED_PLAN', materials: [row], gaps: [] },
  });
}

function aggregateRecipes(item, route, recipes, source) {
  const rows = new Map();
  const definitions = {};
  for (const [name, materials] of Object.entries(recipes)) {
    const id = name === item.name ? item.id : materialId(name);
    const tree = treeFor(materials);
    for (const row of tree.requirements) rows.set(row.itemId, row);
    definitions[id] = { id, status: 'verified', materialTree: tree, rewards: [{ itemId: id, quantity: 1 }] };
  }
  const result = planAcquisitions([{ itemId: item.id, quantity: 1 }], definitions);
  if (!result.complete) throw Error('Batch 018 merge plan incomplete: ' + item.id);
  const materials = result.totals.map(row => ({ ...rows.get(row.itemId), ...row }));
  route.materialPlan = { ...route.materialPlan, status: result.status, materials, gaps: result.gaps };
  route.materialTotalsComplete = true;
  route.fieldEvidence = { ...route.fieldEvidence, materialPlan: source };
  return materials;
}

function restoreExaltia(item, route, itemsById, evidence, page) {
  const source = wiki + 'exaltia-merge';
  const recipes = Object.fromEntries(Object.entries(evidence).map(([name, ingredients]) => [
    name, ingredients.map(([name, quantity]) => ({ name, quantity, source })),
  ]));
  const base = itemsById.get('exalted-apotheosis');
  recipes[base.name] = base.acquisitionRoutes[0].directMaterials;
  recipes[item.name] = route.directMaterials;
  const materials = aggregateRecipes(item, route, recipes, source);
  const mode = route.farmModes.find(mode => mode.id === 'insignia');
  for (const insignia of mode.insignias) {
    const material = materials.find(row => row.itemId === insignia.materialId);
    const panel = page.quests.find(candidate => candidate.name === insignia.quest);
    if (!material || panel?.repeatability !== 'daily' ||
        !panel.fixedRewards.some(reward => reward.name === material.name && reward.quantity === 1)) {
      throw Error('Batch 018 Exaltia daily reward changed: ' + insignia.materialId);
    }
    const questId = page.url.split('/').at(-1) + ':' + materialId(panel.name);
    Object.assign(insignia, { quantity: material.quantity, questCompletions: material.quantity });
    mode.questRuns[questId] = material.quantity;
  }
  const bossCosts = mode.materials.filter(row => /^Ultra .* Defeated$/.test(row.name)).map(row => {
    const [, name] = row.name.match(/^Ultra (.*) Defeated$/);
    const id = materialId(name + ' Insignia');
    return { ...row, quantity: materials.find(material => material.itemId === id).quantity };
  });
  mode.materials = [...materials.filter(row => !row.name.endsWith('Insignia')), ...bossCosts];
}

export function applyBatch018FarmRecovery(items, registry, recovery) {
  const records = Object.entries(recovery.items);
  const definitions = [...records.map(([, proof]) => proof), ...Object.values(recovery.questSources)];
  const pages = new Map(loadVerifiedFarmPages(definitions.map(proof => ({
    url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256,
  }))).map(page => [page.url, page]));
  const itemsById = new Map(items.map(item => [item.id, item]));
  for (const [id, record] of records) {
    const item = itemsById.get(id);
    const page = pages.get(record.url);
    itemEvidence(item, record, page, recovery.checkedAt);
    const route = item.acquisitionRoutes[0];
    applyRouteFact(item, route, record.route, page);
    if (record.questId) {
      const quest = reviewedQuest(registry, pages.get(wiki + record.questId.split(':')[0]), record.questId, item);
      route.fieldEvidence = { ...route.fieldEvidence, directMaterials: quest.source };
    }
    if (id === 'ebony-dragonblade-of-nulgath') applyEbonyAlternatives(item, route, registry, pages);
    if (record.alternatives) applyOrbAlternatives(item, route, registry, pages.get(wiki + record.alternatives));
    if (id === 'eternity-blade') addEternityQuest(item, registry, recovery.eternityQuest);
    if (id.endsWith('exalted-apotheosis')) {
      restoreExaltia(item, route, itemsById, recovery.exaltiaRecipes, pages.get(wiki + 'sir-cole-s-quests'));
    }
    if (id.endsWith('fatal-keraunos')) {
      const base = itemsById.get('fatal-keraunos');
      const source = wiki + 'soulforge';
      aggregateRecipes(item, route, { [base.name]: base.acquisitionRoutes[0].directMaterials,
        [item.name]: route.directMaterials }, source);
    }
    if (id === 'dual-skullbreaker-s-reaver') {
      const source = wiki + 'skullbreaker-knight-shop';
      aggregateRecipes(item, route, { [item.name]: route.directMaterials,
        "Skullbreaker's Reaver": [{ name: 'Especially Unbroken Skull', quantity: 20, source }] }, source);
    }
  }
}
