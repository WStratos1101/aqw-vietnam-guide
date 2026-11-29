import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const cite = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const recipe = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join('|');
const treeFor = rows => ({ kind: 'allOf', requirements: rows.map(row => ({
  ...row, kind: 'item', itemId: row.itemId || materialId(row.name),
})) });

function verifyStats(item, record) {
  const { path, sha256, url } = record.item;
  const bytes = readFileSync(path);
  if (createHash('sha256').update(bytes).digest('hex') !== sha256)
    throw new Error('Changed Batch 013 source: ' + path);
  const html = bytes.toString('utf8');
  const title = html.match(/<title>([^<]+) - AQW<\/title>/)?.[1]
    .replace(/&#0*39;|&apos;/g, "'").replaceAll('&amp;', '&');
  if (title !== item.name)
    throw new Error('Batch 013 title mismatch: ' + item.id);
  const text = html.split('id="page-content"')[1].split('id="page-info-break"')[0]
    .replace(/<[^>]*>/g, '').replace(/\s+/g, ' ');
  const tags = html.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
  const free = tags.includes('>freeplayer</a>');
  const legend = tags.includes('>legend</a>');
  if (free !== legend) {
    item.membership = free ? 'non-member' : 'member';
    item.fieldEvidence = { ...item.fieldEvidence, membership: url };
  }
  const boosts = [];
  if (record.damage) {
    const { percent, targets } = record.damage;
    const matches = text.matchAll(new RegExp(`${percent}% more damage to ([a-z, ]+?) (?:tagged )?monsters`, 'gi'));
    if (![...matches].some(([, match]) => match.toLowerCase().replace(/\band\b/g, '')
      .split(/[, ]+/).filter(Boolean).join(',') === targets.map(target => target.toLowerCase()).join(',')))
      throw new Error('Batch 013 damage proof mismatch: ' + item.id);
    boosts.push({ kind: 'damageToTagged', percent, targets });
  }
  if (record.gold) {
    if (!text.includes(`Gives ${record.gold}% more gold when equipped`))
      throw new Error('Batch 013 gold proof mismatch: ' + item.id);
    boosts.push({ kind: 'gold', percent: record.gold });
  }
  if (boosts.length) {
    item.boosts = boosts.map(boost => ({ ...boost, scope: 'equipped', source: url, sourceHash: sha256 }));
    item.boostReviewStatus = 'verified';
    item.fieldEvidence = { ...item.fieldEvidence, boosts: url };
  } else if (item.boostReviewStatus === 'none') {
    item.boostReviewStatus = 'unverified';
  }
  const level = text.match(/Base Level: (\d+)/);
  if (level) {
    item.level = Number(level[1]);
    item.fieldEvidence = { ...item.fieldEvidence, level: url };
  }
}

function resolveQuest(registry, pages, record, id) {
  const definition = record.newQuest;
  if (!definition) {
    const existing = registry.quests[id];
    const page = pages.get(existing?.source);
    const panel = page?.quests.find(candidate => candidate.name === existing.quest &&
      candidate.sectionIdentity === existing.sectionIdentity);
    if (!panel || page.sourceHash !== existing.sourceHash || recipe(panel.required) !== recipe(existing.rows) ||
        !panel[record.rewardKind].some(reward => reward.wikiUrl === record.item.url))
      throw new Error('Batch 013 quest proof mismatch: ' + id);
    return existing;
  }
  const page = pages.get(definition.source);
  const panel = page?.quests.find(candidate => candidate.name === definition.quest &&
    candidate.sectionIdentity === definition.sectionIdentity);
  if (!panel) throw new Error('Missing Batch 013 Raask panel');
  const html = readFileSync(page.sourceFile, 'utf8');
  const section = html.split(`id="${definition.panelId}"`)[1];
  const list = section?.match(/<strong>You may also receive at random:<\/strong><\/p>\s*<ul>([^]*?)<\/ul>/i)?.[1];
  const randomRewards = [...(list || '').matchAll(/<li><a href="([^"]+)">([^<]+)<\/a>/g)]
    .map(([, href, name]) => ({ name, quantity: 1, wikiUrl: new URL(href, definition.source).href }));
  if (panel.previousQuest !== definition.previousQuest ||
      panel.npc !== definition.npc || !panel.locationLinks.some(link => link.url === definition.mapSource) ||
      !randomRewards.some(reward => reward.wikiUrl === record.item.url) ||
      recipe(panel.required) !== recipe([{ name: definition.temporaryInput, quantity: 1 }]) ||
      panel.required[0].monsterWikiUrl !== definition.monsterSource)
    throw new Error('Batch 013 random reward proof mismatch: ' + id);
  const rows = panel.required.map(row => ({
    name: row.name, itemId: materialId(row.name), quantity: row.quantity, temporary: true,
    source: definition.monsterSource, map: definition.map, monster: definition.monster,
  }));
  const task = {
    id, quest: panel.name, location: definition.location, npc: definition.npc, map: definition.map,
    source: definition.source, sourceHash: page.sourceHash, sectionIdentity: panel.sectionIdentity,
    requirements: [`Must have completed ${definition.previousQuest}.`], rows,
    fixedRewards: panel.fixedRewards, randomRewards, rewardChoices: panel.choiceRewards,
    verificationStatus: 'verified', evidence: [{ url: definition.source, sourceHash: page.sourceHash },
      { url: definition.mapSource }, { url: definition.monsterSource }],
  };
  if (registry.quests[id] && JSON.stringify(registry.quests[id]) !== JSON.stringify(task))
    throw new Error('Conflicting Batch 013 Raask quest');
  registry.quests[id] = task;
  return task;
}

function applyMergeAccess(item, route, shop, access, pages) {
  if (!pages.get(shop)?.shopInventory.some(entry => entry.url === item.wikiUrl))
    throw new Error('Missing Batch 013 shop inventory proof: ' + item.id);
  for (const [slug, excerpt] of access.proof) {
    if (!pages.get(wiki + slug)?.text.includes(excerpt))
      throw new Error('Changed Batch 013 merge access proof: ' + slug);
  }
  const sources = [...new Set([shop, ...access.proof.map(([slug]) => wiki + slug), ...(access.references || [])])];
  route.sources = [...new Map([...route.sources, ...sources.map(cite)].map(row => [row.url, row])).values()];
  route.location = access.location || route.location;
  route.mapCommand = access.map || route.mapCommand;
  route.npc = access.npc;

  if (access.gold) {
    const gold = { kind: 'item', itemId: 'gold', name: 'Gold', quantity: access.gold, source: shop };
    route.directMaterials = [...route.directMaterials.filter(row => row.itemId !== gold.itemId), gold];
    route.materialTree = treeFor(route.directMaterials);
    if (route.materialPlan?.status === 'VERIFIED_PLAN') {
      route.materialPlan.materials = [
        ...route.materialPlan.materials.filter(row => row.itemId !== gold.itemId), gold,
      ];
    }
    item.fieldEvidence = { ...item.fieldEvidence, materials: shop };
  }
  if (access.seasonal) {
    item.availability = 'seasonal';
    item.fieldEvidence = { ...item.fieldEvidence, availability: shop };
  }
  route.completionTasks = route.completionTasks?.map(task => ({
    ...task, location: route.location, map: route.mapCommand, npc: route.npc, source: shop,
    shopAccess: access.instruction,
    preconditions: [...new Set([...(task.preconditions || []), ...(access.preconditions || [])])],
    ...(access.gold ? { rows: structuredClone(route.directMaterials) } : {}),
  }));
  const step = { id: 'shop-access', title: route.location, text: access.instruction, sources };
  const ultraGuide = route.guidePaths?.find(path => path.id === 'ultra-verified');
  if (ultraGuide) {
    ultraGuide.steps = [step, ...ultraGuide.steps.filter(existing => existing.id !== step.id)];
  } else {
    route.guidePaths = [{
      id: 'batch-013-merge', label: 'Cách nhận qua Merge', coverage: 'acquisition_only',
      verificationStatus: 'verified', steps: [step], ...(access.seasonal ? { availability: 'seasonal' } : {}),
    }];
  }
}

export function applyBatch013FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(record => record.id)).size !== 20)
    throw new Error('Batch 013 requires twenty unique identities');
  const pages = new Map(loadVerifiedFarmPages([...recovery.sources, ...recovery.records
    .filter(record => record.mergeShop).map(record => record.item)]
    .map(proof => ({ url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256 })))
    .map(page => [page.url, page]));

  for (const record of recovery.records) {
    const item = items.find(candidate => candidate.id === record.id);
    const route = item?.acquisitionRoutes.find(candidate => candidate.id === record.routeId);
    if (!route || item.wikiUrl !== record.item.url) throw new Error('Batch 013 identity mismatch: ' + record.id);
    verifyStats(item, record);
    if (record.mergeShop) {
      const page = pages.get(record.item.url), source = wiki + record.mergeShop;
      const access = recovery.mergeAccess?.[record.mergeShop];
      const itemRecipe = route.directMaterials?.filter(row => !(access?.gold && row.itemId === 'gold'));
      if (route.method !== 'Merge' || !route.directMaterials?.length ||
          !page.itemLinks.some(link => link.url === source) ||
          !page.mergeRecipes.some(({ tree }) => tree?.kind === 'allOf' &&
            recipe(tree.requirements) === recipe(itemRecipe)))
        throw new Error('Batch 013 merge proof mismatch: ' + record.id);
      route.sources = [...new Map([...route.sources, cite(source)].map(row => [row.url, row])).values()];
      if (!route.questWorkflowIds?.length) route.ingredientApplicability = {
        questIngredients: 'not_applicable', source: record.item.url, reason: 'Direct recipe belongs to a merge shop.',
      };
      if (access) applyMergeAccess(item, route, source, access, pages);
      else if (record.addDirectGuide) route.guidePaths = [{
        id: 'batch-013-merge', label: 'Cách nhận qua Merge', coverage: 'acquisition_only', verificationStatus: 'verified',
        steps: [{ id: 'merge', title: route.location, text: `Đổi ${item.name} bằng công thức của shop tại ${route.mapCommand}.`,
          sources: [record.item.url, source] }],
      }];
    }
    if (!record.quests) continue;
    if (route.method !== 'Quest') throw new Error('Unexpected Batch 013 quest route method');
    const costs = record.quests.map(id => resolveQuest(registry, pages, record, id));
    if (costs.length === 1) {
      const [quest] = costs;
      route.directMaterials = structuredClone(quest.rows);
      route.materialTree = treeFor(route.directMaterials);
      route.questWorkflowIds = [...new Set([...(route.questWorkflowIds || []), quest.id])];
      route.questFinishIds = [...new Set([...(route.questFinishIds || []), quest.id])];
      route.questGraph = [...(route.questGraph || []).filter(node => node.questId !== quest.id),
        { questId: quest.id, role: 'directAcquisition', display: 'stepper', source: quest.source }];
      route.sources = [...new Map([...route.sources, cite(quest.source)].map(row => [row.url, row])).values()];
      if (record.newQuest || record.map) {
        const location = record.newQuest || record;
        route.mapCommand = location.map;
        route.npc = location.npc;
      }
    } else {
      if (!costs.every(quest => route.questOptions?.some(option => option.questId === quest.id)))
        throw new Error('Batch 013 acquisition alternatives missing: ' + item.id);
      route.materialTree = { kind: 'anyOf', requirements: costs.map(quest => treeFor(quest.rows)) };
      // Keep the existing workflow IDs and story gates on each choice.
      route.questOptions = route.questOptions.map(option => {
        const quest = costs.find(candidate => candidate.id === option.questId);
        return quest ? { ...option, directMaterials: structuredClone(quest.rows) } : option;
      });
    }
    route.materialTotalsComplete = false;
  }
}
