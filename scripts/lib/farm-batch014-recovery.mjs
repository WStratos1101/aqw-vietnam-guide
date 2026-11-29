import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { loadVerifiedFarmPages, readFarmMergeOffers } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';
import { planAcquisitions } from '../../src/lib/farm-acquisition-plan.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const cite = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const signature = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join('|');
const addSource = (route, url) => {
  if (!route.sources.some(source => source.url === url)) route.sources = [...route.sources, cite(url)];
};
const treeFor = rows => ({ kind: 'allOf', requirements: rows.map(row =>
  ({ ...row, kind: 'item', itemId: row.itemId || materialId(row.name) })) });

function setAccessStep(route, title, instruction, sources, extraSteps = []) {
  for (const source of sources) addSource(route, source);
  const guide = route.guidePaths.find(path => path.id === 'verified-acquisition');
  if (!guide) throw new Error('Missing Batch 014 acquisition guide: ' + title);
  const steps = [{ id: 'acquisition-fact', title, text: instruction, sources }, ...extraSteps];
  const replacedIds = new Set(steps.map(step => step.id));
  guide.steps = [...steps, ...guide.steps.filter(step => !replacedIds.has(step.id))];
}

function verifyItem(item, record) {
  const { path, sha256, url } = record.item;
  const bytes = readFileSync(path);
  if (createHash('sha256').update(bytes).digest('hex') !== sha256)
    throw new Error('Changed Batch 014 source: ' + path);
  const html = bytes.toString('utf8');
  const name = html.match(/<title>([^<]+) - AQW<\/title>/)?.[1]
    .replace(/&#0*39;|&apos;/g, "'").replaceAll('&amp;', '&');
  if (name !== item.name) throw new Error('Batch 014 item title mismatch: ' + item.id);
  const text = html.split('id="page-content"')[1].split('id="page-info-break"')[0]
    .replace(/<[^>]*>/g, '').replace(/\s+/g, ' ');
  const tags = html.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
  const free = tags.includes('>freeplayer</a>');
  const legend = tags.includes('>legend</a>');
  if (free !== legend) {
    item.membership = free ? 'non-member' : 'member';
    item.fieldEvidence = { ...item.fieldEvidence, membership: url };
  }
  if (record.damage) {
    const { percent, targets, phrase } = record.damage;
    if (!text.toLowerCase().includes(`${percent}% more damage to ${phrase.toLowerCase()}`))
      throw new Error('Batch 014 damage proof mismatch: ' + item.id);
    const boosts = [targets.length ? { kind: 'damageToTagged', percent, targets } : { kind: 'damageToAll', percent }];
    if (record.resourceBoost) {
      const bonus = record.resourceBoost;
      if (!text.includes(`gives ${bonus}% more class points, XP, gold, and rep when equipped`))
        throw new Error('Batch 014 resource bonus proof mismatch: ' + item.id);
      boosts.push(...['gold', 'experience', 'reputation', 'classPoints'].map(kind => ({ kind, percent: bonus })));
    }
    item.boosts = boosts.map(boost => ({ ...boost, scope: 'equipped', source: url, sourceHash: sha256 }));
    item.boostReviewStatus = 'verified';
    item.fieldEvidence = { ...item.fieldEvidence, boosts: url };
  } else if (item.boostReviewStatus === 'none') {
    item.boostReviewStatus = 'unverified';
  }
  const baseLevel = text.match(/Base Level: (\d+)/);
  if (baseLevel) {
    item.level = Number(baseLevel[1]);
    item.fieldEvidence = { ...item.fieldEvidence, level: url };
  }
}

function verifyQuest(registry, pages, id, itemUrl) {
  const quest = registry.quests[id];
  const page = pages.get(quest?.source);
  const panel = page?.quests.find(candidate => candidate.name === quest.quest &&
    candidate.sectionIdentity === quest.sectionIdentity);
  if (!panel || quest.sourceHash !== page.sourceHash || signature(panel.required) !== signature(quest.rows) ||
      (itemUrl && !panel.fixedRewards.some(reward => reward.wikiUrl === itemUrl)))
    throw new Error('Batch 014 quest proof mismatch: ' + id);
  return { quest, panel, page };
}

function verifyTrissa(route, record, registry, pages) {
  const source = wiki + 'trissa-s-shop';
  const offer = pages.get(source)?.shopRows.find(row => row.url === record.item.url);
  const { quest, panel, page } = verifyQuest(registry, pages, record.shopGate);
  if (route.method !== 'Shop' || !offer || offer.purchase.amount !== 0 ||
      offer.purchase.currency !== 'ACs' || offer.requirements.length !== 1 ||
      !offer.requirements[0].includes(quest.quest))
    throw new Error('Batch 014 Trissa shop proof mismatch: ' + record.id);
  // Follow only the preceding quest links of this exact shop gate.
  const opened = new Set([record.shopGate]);
  let current = panel;
  while (current.requirements.some(requirement => /completed the previous quest/i.test(requirement))) {
    current = page.quests.find(candidate => candidate.name === current.previousQuest);
    const id = route.questWorkflowIds.find(id => registry.quests[id]?.quest === current?.name);
    if (!id || opened.has(id)) throw new Error('Batch 014 Trissa prerequisite could not be resolved');
    opened.add(id);
  }
  route.purchase = offer.purchase;
  route.mapCommand = '/join museum';
  route.questWorkflowIds = route.questWorkflowIds.filter(id => opened.has(id));
  route.questFinishIds = [record.shopGate];
  route.questGraph = route.questGraph.filter(node => opened.has(node.questId));
  route.storyPrerequisites = route.storyPrerequisites?.filter(node => opened.has(node.questId));
  route.completionTasks = route.completionTasks.map(task => ({ ...task, map: route.mapCommand,
    source, preconditions: offer.requirements }));
  route.ingredientApplicability = { directMaterials: 'not_applicable', source,
    reason: 'The shop price is 0 AC. Artifact Hunting and its chain unlock the shop offer.' };
  addSource(route, source);
  addSource(route, quest.source);
  setAccessStep(route, route.location, 'Hoàn thành Artifact Hunting, sau đó đến Trissa tại /join museum để nhận món với giá 0 AC.',
    [source, quest.source, wiki + 'museum']);
}

function applyMergeAccess(item, route, record, access, registry, pages) {
  const source = wiki + record.mergeShop;
  const map = pages.get(wiki + access.map);
  if (!map?.joinCommands.includes(route.mapCommand) || !map.itemLinks.some(link => link.url === source) ||
      !map.itemLinks.some(link => link.name === access.npc || link.name === `${access.npc} (NPC)`))
    throw new Error('Batch 014 merge location mismatch: ' + item.id);
  for (const [slug, excerpt] of access.proof) {
    if (!pages.get(wiki + slug)?.text.includes(excerpt)) throw new Error('Changed Batch 014 shop access: ' + slug);
  }
  const shop = pages.get(source);
  const nested = (record.nestedMerges || []).map(slug => wiki + slug);
  const offers = shop && readFarmMergeOffers(readFileSync(shop.sourceFile, 'utf8'), source, new Set([item.wikiUrl, ...nested]));
  if (offers && (!offers.has(item.wikiUrl) || signature(offers.get(item.wikiUrl).materials) !== signature(route.directMaterials)))
    throw new Error('Batch 014 item and shop recipes differ: ' + item.id);

  const sources = [source, map.url];
  if (access.quest) {
    const { quest, panel } = verifyQuest(registry, pages, access.quest);
    if (access.reward) {
      const material = route.directMaterials.find(row => row.wikiUrl === wiki + access.reward);
      if (!route.insigniaSources.some(receipt => receipt.quest === quest.quest && receipt.source === quest.source) ||
          panel.repeatability !== 'weekly' || !material ||
          !panel.fixedRewards.some(reward => reward.wikiUrl === material.wikiUrl && reward.quantity === material.quantity))
        throw new Error('Batch 014 weekly reward mismatch: ' + quest.id);
    } else if (!route.questGraph.some(node => node.questId === quest.id && node.role === 'unlockCondition')) {
      throw new Error('Missing Batch 014 shop gate: ' + quest.id);
    }
    sources.push(quest.source);
  }
  route.npc = access.npc;
  route.completionTasks = route.completionTasks.map(task => ({ ...task, npc: access.npc, source,
    shopAccess: access.instruction, preconditions: [...new Set([...task.preconditions, ...(access.preconditions || [])])] }));

  const steps = nested.map(url => {
    const offer = offers.get(url);
    if (!offer) throw new Error('Missing Batch 014 nested merge: ' + url);
    return { id: materialId(offer.name), title: offer.name,
      text: offer.materials.map(row => `${row.name} ×${row.quantity}`).join(', '), sources: [source, url] };
  });
  if (steps.length) {
    const definitions = Object.fromEntries([...offers.values()].map(offer => {
      const id = materialId(offer.name);
      return [id, { id, status: 'verified', rewards: [{ itemId: id, quantity: 1 }], materialTree: treeFor(offer.materials) }];
    }));
    const result = planAcquisitions([{ itemId: item.id, quantity: 1 }], definitions);
    if (!result.complete) throw new Error('Unresolved Batch 014 nested merge graph: ' + item.id);
    const materials = new Map([...offers.values()].flatMap(offer => offer.materials).map(row => [row.itemId, row]));
    const totals = result.totals.map(row => ({ ...materials.get(row.itemId), ...row }));
    route.materialPlan = { ...route.materialPlan, materials: totals };
    steps.push({ id: 'merge-total', title: 'Tổng nguyên liệu từ kho trống',
      text: totals.map(row => `${row.name} ×${row.quantity}`).join(', '), sources: [source] });
  }
  setAccessStep(route, route.location, access.instruction, sources, steps);
}

function applyFreshSoulPlan(route, record, registry, pages) {
  const settings = record.coRewardQuest;
  const { quest, panel } = verifyQuest(registry, pages, settings.id);
  const [input] = panel.required;
  if (panel.required.length !== 1 || input.name !== settings.inputName ||
      !panel.text.includes(settings.inputMap.replace('/join ', '/')) || !panel.requirements.includes('Must be Level 50.'))
    throw new Error('Batch 014 distinct Fresh Soul input changed');
  const rewards = settings.rewards.map(id => {
    const wikiUrl = wiki + id;
    const material = route.directMaterials.find(row => row.wikiUrl === wikiUrl);
    const reward = panel.fixedRewards.find(row => row.wikiUrl === wikiUrl);
    if (!material || !reward || reward.quantity < 1) throw new Error('Batch 014 co-reward missing: ' + id);
    return { material, reward };
  });
  const runs = Math.max(...rewards.map(({ material, reward }) => Math.ceil(material.quantity / reward.quantity)));
  const rewardUrls = new Set(rewards.map(({ reward }) => reward.wikiUrl));
  const alternativeUrl = wiki + 'unidentified-25';
  const alternative = pages.get(alternativeUrl);
  if (!alternative.mergeRecipes.some(({ tree }) => tree?.requirements.some(row => row.wikiUrl === wiki + 'unmoulded-fiend-essence')) ||
      !alternative.questAlternatives.some(entry => entry.quest === 'The Assistant' && entry.npc === 'Swindle Bilk'))
    throw new Error('Batch 014 Unidentified 25 sources changed');
  const material = { ...input, itemId: settings.inputId, quantity: input.quantity * runs,
    map: settings.inputMap, source: quest.source };
  const gaps = route.materialPlan.gaps.filter(gap => !rewardUrls.has(gap.itemId) && gap.itemId !== alternativeUrl);
  route.materialPlan = { ...route.materialPlan,
    materials: [material, ...route.directMaterials.filter(row => !rewardUrls.has(row.wikiUrl))],
    gaps: [...gaps, { itemId: alternativeUrl, reason: 'UNSELECTED_ROUTE' }] };
  if (!route.questWorkflowIds.includes(quest.id)) route.questWorkflowIds = [...route.questWorkflowIds, quest.id];
  if (!route.questGraph.some(node => node.questId === quest.id)) route.questGraph = [...route.questGraph,
    { questId: quest.id, role: 'mainFarm', display: 'stepper', source: quest.source }];
  route.farmModes = [{ id: 'standard', label: 'Farm từ kho trống', questIds: route.questWorkflowIds,
    questRuns: { [quest.id]: runs }, materials: route.materialPlan.materials, finishingTasks: route.completionTasks }];
  const guide = route.guidePaths.find(path => path.id === 'verified-acquisition');
  const step = { id: 'fresh-soul', title: quest.quest,
    text: `Từ kho trống, gặp Lae ở cấp 50 trở lên và thu ${input.quantity} Fresh Soul? mỗi lượt tại ${settings.inputMap}. ${runs} lượt cho đủ Fresh Soul và đồng thời trả Unidentified 36.`,
    sources: [quest.source, wiki + 'fresh-soul'] };
  const options = { id: 'unidentified-25', title: 'Unidentified 25',
    text: 'Đổi Unmoulded Fiend Essence ×1 ở Swindle’s Ripoff Emporium, hoặc nhận ngẫu nhiên từ The Assistant.',
    sources: [alternativeUrl, wiki + 'swindle-s-ripoff-emporium', wiki + 'swindle-bilk-s-quests'] };
  guide.steps = [step, options, ...guide.steps.filter(existing => existing.id !== step.id && existing.id !== options.id)];
  addSource(route, quest.source);
  addSource(route, alternativeUrl);
}

export function applyBatch014FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(record => record.id)).size !== 20)
    throw new Error('Batch 014 requires twenty unique identities');
  const pages = new Map(loadVerifiedFarmPages([...recovery.sources, ...recovery.records
    .filter(record => record.mergeShop).map(record => record.item)]
    .map(proof => ({ url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256 })))
    .map(page => [page.url, page]));

  for (const record of recovery.records) {
    const item = items.find(entry => entry.id === record.id);
    const route = item?.acquisitionRoutes.find(entry => entry.id === record.routeId);
    if (!route || item.wikiUrl !== record.item.url) throw new Error('Batch 014 identity mismatch: ' + record.id);
    verifyItem(item, record);
    if (record.shopGate) verifyTrissa(route, record, registry, pages);
    if (record.mergeShop) {
      const page = pages.get(item.wikiUrl), source = wiki + record.mergeShop;
      if (route.method !== 'Merge' || !route.directMaterials?.length ||
          !page.itemLinks.some(link => link.url === source) ||
          !page.mergeRecipes.some(({ tree }) => tree?.kind === 'allOf' &&
            signature(tree.requirements) === signature(route.directMaterials)))
        throw new Error('Batch 014 merge proof mismatch: ' + record.id);
      if (!route.questWorkflowIds?.length) route.ingredientApplicability = {
        questIngredients: 'not_applicable', source: item.wikiUrl, reason: 'Direct acquisition is a listed shop merge.',
      };
      addSource(route, source);
      applyMergeAccess(item, route, record, recovery.mergeAccess[record.mergeShop], registry, pages);
      if (record.coRewardQuest) applyFreshSoulPlan(route, record, registry, pages);
    }
    if (!record.questId) continue;
    const { quest, panel } = verifyQuest(registry, pages, record.questId, item.wikiUrl);
    if (route.method !== 'Quest' || !route.questWorkflowIds.includes(quest.id))
      throw new Error('Batch 014 quest route mismatch: ' + item.id);
    route.directMaterials = structuredClone(quest.rows);
    if (record.questAccess) {
      const access = record.questAccess;
      const location = wiki + access.source;
      if (!panel.requirements.includes(access.requirement) || !panel.locationLinks.some(link => link.url === location))
        throw new Error('Batch 014 quest access mismatch: ' + item.id);
      route.mapCommand = access.map;
      route.location ||= panel.locationNames.find(name => materialId(name) === access.source);
      setAccessStep(route, route.location, access.instruction, [quest.source, location,
        ...(access.references || []).map(reference => wiki + reference)]);
      if (access.source === 'lost-ruins-war') {
        const map = pages.get(location);
        if (!map.joinCommands.includes(access.map) || !map.itemLinks.some(link => link.url === wiki + 'underworld-hound-1') ||
            route.directMaterials.length !== 1 || route.directMaterials[0].wikiUrl !== wiki + 'energy-of-death')
          throw new Error('Batch 014 Energy of Death source mismatch');
        const sourceDetails = { monster: 'Underworld Hound (1)', monsterWikiUrl: wiki + 'underworld-hound-1', map: access.map };
        Object.assign(route.directMaterials[0], sourceDetails);
        route.materialPlan = { ...route.materialPlan,
          materials: route.materialPlan.materials.map(row => row.wikiUrl === wiki + 'energy-of-death' ? { ...row, ...sourceDetails } : row) };
      }
    }
    route.materialTree = treeFor(route.directMaterials);
    route.materialTotalsComplete = false;
    addSource(route, quest.source);
    if (record.distinctEnhancements) {
      const names = new Set(record.distinctEnhancements);
      const enhancements = route.materialTree.requirements.filter(row => names.has(row.name));
      const sharedLink = enhancements[0]?.wikiUrl;
      if (enhancements.length !== names.size || !sharedLink ||
          enhancements.some(row => row.quantity !== 1 || row.wikiUrl !== sharedLink))
        throw new Error('Batch 014 duplicate-link enhancement proof mismatch');
      const grouped = route.materialPlan?.materials.filter(row => row.itemId === sharedLink);
      if (grouped?.length === 1 && grouped[0].quantity === enhancements.length && names.has(grouped[0].name)) {
        const replacements = enhancements.map(({ kind, ...row }) => row);
        route.materialPlan = { ...route.materialPlan, materials: route.materialPlan.materials.flatMap(row =>
          row === grouped[0] ? replacements : [row]) };
      } else if (!route.materialPlan?.materials ||
                 !enhancements.every(row => route.materialPlan.materials.some(cost =>
                   cost.itemId === row.itemId && cost.quantity === row.quantity))) {
        throw new Error('Batch 014 shared-link plan has a new unresolved cost');
      }
    }
  }
}
