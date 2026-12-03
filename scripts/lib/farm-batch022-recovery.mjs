import { readFileSync } from 'node:fs';
import { materialId, validateMaterials } from '../../src/lib/material-requirements.mjs';
import { sumMaterials } from '../../src/lib/farm-workflows.mjs';
import { loadVerifiedFarmPages, readFarmMergeOffers } from './farm-review-parser.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const signature = rows => rows.map(({ name, quantity }) => JSON.stringify([name, quantity])).sort().join('|');
const treeFor = rows => ({ kind: 'allOf', requirements: rows.map(row => ({ ...row, kind: 'item' })) });

function cite(route, url) {
  if (!route.sources.some(source => source.url === url)) {
    route.sources.push({ url, label: 'AQW Wiki', sourceType: 'wiki' });
  }
}

function guide(route, description, source, steps) {
  route.description = description;
  cite(route, source);
  route.guidePaths = [{
    id: 'verified-acquisition', label: 'Cách nhận ngắn', coverage: 'acquisition_only',
    verificationStatus: 'verified', availability: 'unknown',
    steps: steps || [{ id: 'acquisition-fact', title: 'Cách nhận', text: description, sources: [source] }],
  }];
}

function recoverMerge(item, source, npc, expected, chain = []) {
  const route = item.acquisitionRoutes.find(route => route.id === 'wiki-location');
  if (route?.method !== 'Merge' || route.questFinishIds?.length ||
      !expected?.length || signature(expected) !== signature(route.directMaterials) ||
      (chain.length && !expected.some(row => row.name === chain.at(-1).item && row.quantity === 1))) {
    throw Error('Batch 022 Merge recipe mismatch: ' + item.id);
  }
  const direct = route.directMaterials.map(row => ({ ...row, source }));
  route.directMaterials = direct;
  route.materialTree = treeFor(direct);
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: source };
  route.ingredientApplicability = {
    questIngredients: 'not_applicable', source,
    reason: 'Bước nhận trực tiếp là giao dịch Merge. Quest kiếm nguyên liệu thuộc các bước riêng.',
  };
  route.npc = npc;
  const shop = chain.length ? 'Doom Merge (1)' : 'Light Merge';
  const stages = [...chain.map((stage, index) => ({
    name: stage.item,
    previous: chain[index - 1]?.item,
    rows: stage.inputs.map(([name, quantity, slug]) => ({ name, quantity, itemId: materialId(name), wikiUrl: wiki + slug, source })),
  })), { name: item.name, rows: direct, previous: chain.at(-1)?.item }];
  const steps = stages.map(({ name, previous, rows }, index) => {
    const inputs = [...(previous && index < chain.length ? [{ name: previous, quantity: 1 }] : []), ...rows];
    return { id: 'merge-' + (index + 1), title: 'Đổi ' + name,
      text: 'Nộp ' + inputs.map(row => row.name + ' ×' + row.quantity).join(', ') + '.', sources: [source] };
  });
  guide(route, 'Gặp ' + npc + ' ở /join necropolis, mở ' + shop + ' và đổi theo công thức từng bước.', source, steps);
  route.completionTasks = route.completionTasks.map(task => ({
    ...task, npc, shop, source, rows: direct,
  }));
  // Intermediate weapons are consumed by later stages. Count only the
  // materials that are not already produced by the selected shop chain.
  const materials = sumMaterials(stages.map(({ previous, rows }) => ({
    rows: rows.filter(row => row.name !== previous),
  })));
  route.materialTotalsComplete = false;
  route.materialPlan = {
    status: 'UNVERIFIED', materials, equivalentCosts: [],
    gaps: [{ itemId: item.id, reason: 'UPSTREAM_MATERIAL_SOURCES_NOT_SELECTED' }],
  };
}

function recoverLineage(item, registry, page) {
  const route = item.acquisitionRoutes.find(route => route.id === 'wiki-reviewed-quest');
  const quests = route.questFinishIds.map(id => registry.quests[id]);
  const panels = page.quests.filter(part =>
    part.randomRewards.some(reward => reward.wikiUrl === item.wikiUrl));
  if (quests.length !== 6 || panels.length !== quests.length) throw Error('Batch 022 Daily Exercise count changed');
  const maps = [
    '/join judgement hoặc /join revenant', '/join frozenlair', '/join sevencircleswar',
    '/join deimos', null, '/join ultradage',
  ];
  for (const [index, quest] of quests.entries()) {
    const panel = panels.find(part => part.sectionIdentity === quest.sectionIdentity);
    if (!panel || panel.name !== quest.quest || panel.repeatability !== 'daily' ||
        !panel.ownedItems.some(row => row.name === 'Legion Promotion') ||
        signature(panel.required) !== signature(quest.rows)) {
      throw Error('Batch 022 Daily Exercise evidence changed: ' + quest.id);
    }
    quest.npc = 'Dage the Evil';
    quest.rows = quest.rows.map(row => ({
      ...row, itemId: materialId(row.name), map: maps[index] || row.map,
    }));
  }
  route.npc = 'Dage the Evil';
  route.mapCommand = '/join underworld';
  route.questAlternatives = route.questAlternatives.map(option => ({ ...option, npc: route.npc }));
  route.questOptions = quests.map(quest => ({
    name: quest.quest, questId: quest.id, workflowIds: [quest.id], directMaterials: quest.rows,
  }));
  route.questGraph = quests.map(quest => ({
    questId: quest.id, role: 'directAcquisition', display: 'stepper', source: page.url,
  }));
  route.storyPrerequisites = [];
  route.prerequisites = [{ value: 'Giữ Legion Promotion trong túi.', source: page.url }];
  route.materialTree = { kind: 'anyOf', requiredChoices: 1, requirements: quests.map(quest => ({
    ...treeFor(quest.rows), questId: quest.id,
  })) };
  const errors = validateMaterials(route.materialTree);
  if (errors.length) throw Error(errors.join(', '));
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: page.url };
  route.isolationStatus = 'VERIFIED_DIRECT';
  route.materialTotalsComplete = false;
  guide(route, 'Gặp Dage the Evil ở /join underworld và chọn một trong sáu Daily Exercise. Mỗi quest có thể hoàn thành một lần mỗi ngày và có cơ hội nhận Lineage of Devastation. Quest 5 yêu cầu level 80.', page.url);
}

export function applyBatch022FarmRecovery(items, registry, review) {
  const byId = new Map(items.map(item => [item.id, item]));
  const pages = new Map(loadVerifiedFarmPages([...Object.values(review.items), review.lightMerge,
    review.lineageQuests, review.letItBurn]).map(page => [page.url, page]));
  for (const [id, evidence] of Object.entries(review.items)) {
    const item = byId.get(id);
    const page = pages.get(evidence.url);
    if (item?.wikiUrl !== page.url) throw Error('Batch 022 item identity mismatch: ' + id);

    item.fieldEvidence = { ...item.fieldEvidence };
    item.lastChecked = review.reviewedAt;
    const raw = readFileSync(page.sourceFile, 'utf8');
    const tags = raw.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
    const membership = tags.includes('>legend</a>') ? 'member'
      : tags.includes('>freeplayer</a>') ? 'non-member' : null;
    const level = page.text.match(/^Base Level: (\d+)$/m)?.[1];
    const rarity = page.text.match(/^Rarity: (.+ Rarity)$/m)?.[1];
    for (const [field, value] of Object.entries({ membership, level: level && Number(level), rarity })) {
      if (!value) continue;
      item[field] = value;
      item.fieldEvidence[field] = page.url;
      item.unknownFields = (item.unknownFields || []).filter(unknown => unknown !== field);
    }
    if (evidence.boosts) {
      if (!page.text.includes(evidence.boostExcerpt)) throw Error('Batch 022 boost source changed: ' + id);
      item.boosts = evidence.boosts.map(boost => ({
        ...boost, source: page.url, sourceHash: page.sourceHash, scope: 'equipped',
      }));
      item.boostReviewStatus = 'verified';
      item.fieldEvidence.boosts = page.url;
    } else if (item.boostReviewStatus === 'none') {
      item.boostReviewStatus = 'unverified';
      delete item.fieldEvidence.boosts;
    }
  }

  const mace = byId.get('mace-of-destiny');
  const light = review.lightMerge;
  const offers = readFarmMergeOffers(readFileSync(light.sourceFile, 'utf8'), light.url, new Set([mace.wikiUrl]));
  recoverMerge(mace, light.url, 'Artix', offers.get(mace.wikiUrl)?.materials);
  if (mace.boostReviewStatus === 'none') {
    mace.boostReviewStatus = 'unverified';
    delete mace.fieldEvidence?.boosts;
  }
  for (const [id, chain] of Object.entries(review.doomMerge.chains)) {
    const item = byId.get(id);
    const page = pages.get(item.wikiUrl);
    if (!page.location?.includes('Doom Merge (1)')) throw Error('Batch 022 shop identity mismatch: ' + id);
    recoverMerge(item, review.doomMerge.url, 'Vayle', page.mergeRecipes[0]?.tree.requirements, chain);
  }

  recoverLineage(byId.get('lineage-of-devastation'), registry, pages.get(review.lineageQuests.url));

  const spawn = byId.get('legion-undead-spawn');
  const route = spawn.acquisitionRoutes[0];
  const burn = registry.quests[route.questFinishIds[0]];
  const panel = pages.get(review.letItBurn.url).quests.find(part => part.sectionIdentity === burn.sectionIdentity);
  if (!panel?.choiceRewards.some(row => row.wikiUrl === spawn.wikiUrl) ||
      signature(panel.required) !== signature(route.directMaterials)) {
    throw Error('Batch 022 Let it Burn source changed');
  }
  route.prerequisites = burn.preconditions.map(value => ({ value, source: burn.source }));
  route.materialTotalsComplete = false;
  route.materialPlan = { ...route.materialPlan, status: 'UNVERIFIED',
    gaps: [{ itemId: 'legion-bonfire', reason: 'OWNED_PREREQUISITES_NOT_EXPANDED' }],
  };
  guide(route, 'Từ level 65, giữ Legion Bonfire trong túi để làm Let it Burn. Nộp Grrberus’ Flame ×1 và Soul Sand ×3, rồi chọn Legion Undead Spawn khi trả quest.', burn.source);
}
