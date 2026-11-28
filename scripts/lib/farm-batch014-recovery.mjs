import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const cite = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const signature = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join('|');
const addSource = (route, url) => {
  if (!route.sources.some(source => source.url === url)) route.sources = [...route.sources, cite(url)];
};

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
  route.questWorkflowIds = route.questWorkflowIds.filter(id => opened.has(id));
  route.questFinishIds = [record.shopGate];
  route.questGraph = route.questGraph.filter(node => opened.has(node.questId));
  route.storyPrerequisites = route.storyPrerequisites?.filter(node => opened.has(node.questId));
  route.completionTasks = route.completionTasks.map(task => ({ ...task, preconditions: offer.requirements }));
  route.ingredientApplicability = { directMaterials: 'not_applicable', source,
    reason: 'The shop price is 0 AC. Artifact Hunting and its chain unlock the shop offer.' };
  addSource(route, source);
  addSource(route, quest.source);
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
    }
    if (!record.questId) continue;
    const { quest } = verifyQuest(registry, pages, record.questId, item.wikiUrl);
    if (route.method !== 'Quest' || !route.questWorkflowIds.includes(quest.id))
      throw new Error('Batch 014 quest route mismatch: ' + item.id);
    route.directMaterials = structuredClone(quest.rows);
    route.materialTree = { kind: 'allOf', requirements: route.directMaterials.map(row =>
      ({ ...row, kind: 'item', itemId: row.itemId || materialId(row.name) })) };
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
