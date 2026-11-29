import { readFileSync } from 'node:fs';
import { materialId } from '../../src/lib/material-requirements.mjs';
import { planAcquisitions } from '../../src/lib/farm-acquisition-plan.mjs';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';

const luminaId = 'warlic-s-quests:lumina-elementi';
const voucherId = 'gold-voucher-25k';
const wiki = 'https://aqwwiki.wikidot.com/';
const signature = rows => rows.map(row => [row.name, row.quantity].join(':')).sort().join('|');
const treeFor = rows => ({ kind: 'allOf', requirements: rows.map(row => ({ ...row, kind: 'item' })) });

function verifyItemFields(item, page, record, checkedAt) {
  const html = readFileSync(page.sourceFile, 'utf8');
  const title = html.match(/<title>([^<]+) - AQW<\/title>/)?.[1]
    .replace(/&#0*39;|&apos;/g, "'").replaceAll('&amp;', '&');
  if (item.wikiUrl !== page.url || title !== item.name) {
    throw new Error('Batch 017 item identity mismatch: ' + item.id);
  }
  const evidence = item.fieldEvidence = { ...item.fieldEvidence };
  item.lastChecked = checkedAt;
  evidence.description = page.url;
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
    item.boosts = record.boosts.map(boost => ({
      ...boost, scope: 'equipped', source: page.url, sourceHash: page.sourceHash,
    }));
    item.boostReviewStatus = 'verified';
    evidence.boosts = page.url;
  } else if (item.boostReviewStatus === 'none') {
    item.boostReviewStatus = 'unverified';
    delete evidence.boosts;
  }
  if (item.id === 'doomtech-doomknight') {
    item.availability = 'seasonal';
    evidence.availability = wiki + 'doom-pirate';
  }
}

function applyRouteEvidence(route, fact, item, page) {
  const { location, npc, mapCommand, guide, sources, gates = [] } = fact;
  const source = sources[0];
  if (route.method !== fact.method) throw new Error('Batch 017 route method mismatch: ' + item.id);
  Object.assign(route, { location, npc, mapCommand, description: guide });
  route.sources = [...new Map([...route.sources, ...sources.map(url => ({
    url, label: 'AQW Wiki', sourceType: 'wiki',
  }))].map(entry => [entry.url, entry])).values()];
  if (gates.length) route.prerequisites = [...(route.prerequisites || []),
    ...gates.map(value => ({ value, source }))];
  const guidePath = route.guidePaths.find(path => path.id === 'verified-acquisition');
  const step = { id: 'batch-017-acquisition', title: 'Cách nhận', text: guide, sources };
  if (guidePath) {
    const obsolete = item.id === 'cyber-void-light-of-destiny' ? /^(Cách nhận |Chọn item)/ : /^Cách nhận /;
    guidePath.steps = [step, ...guidePath.steps.filter(old => !obsolete.test(old.title))];
  } else {
    route.guidePaths.push({ id: step.id, title: 'Cách nhận', verificationStatus: 'verified',
      coverage: 'acquisition_only', steps: [step] });
  }
  if (route.method !== 'Merge') return;
  const recipe = page.mergeRecipes.find(entry => entry.status === 'explicit-list')?.tree;
  if (!recipe || signature(recipe.requirements) !== signature(route.directMaterials)) {
    throw new Error('Batch 017 merge recipe mismatch: ' + item.id);
  }
  route.ingredientApplicability = {
    questIngredients: 'not_applicable', source,
    reason: 'Bước nhận trực tiếp là giao dịch Merge. Quest phụ thuộc chỉ dùng để mở shop hoặc lấy nguyên liệu.',
  };
  route.completionTasks = route.completionTasks.map(task => ({
    ...task, npc, location, map: mapCommand, source, preconditions: [...new Set([...task.preconditions, ...gates])],
  }));
}

function restoreLumina(route, panel) {
  const source = panel.sourceUrl;
  const direct = panel.required.map(row => ({
    ...row, kind: 'item', itemId: materialId(row.name), source,
  }));
  const enhancements = direct.filter(row => ['Valiance', 'Elysium'].includes(row.name));
  const materials = route.materialPlan.materials;
  if (enhancements.length !== 2 || !materials.some(row => row.name === 'Elysium' && row.quantity === 2)) {
    throw new Error('Batch 017 Lumina recipe unexpectedly changed');
  }
  route.directMaterials = direct;
  route.materialTree = treeFor(direct);
  route.materialPlan.materials = [...enhancements,
    ...materials.filter(row => !enhancements.some(enhancement => enhancement.name === row.name))];
  route.farmTasks = route.farmTasks.map(task => task.quest === panel.name ?
    { ...task, rows: direct, npc: route.npc, map: route.mapCommand } : task);
}

function applyMaterialEvidence(item, route, fact, recovered, lumina) {
  if (route.questFinishIds?.includes(luminaId)) restoreLumina(route, lumina);
  if (item.id === 'darkon-s-debris-2-reconstructed') {
    const sourceRows = new Map([...route.directMaterials, ...recovered.directMaterials]
      .map(row => [row.itemId, row]));
    const result = planAcquisitions([{ itemId: item.id, quantity: 1 }], {
      reconstruct: {
        id: 'reconstruct', status: 'verified', materialTree: treeFor(route.directMaterials),
        rewards: [{ itemId: item.id, quantity: 1 }],
      },
      recover: {
        id: 'recover', status: 'verified', materialTree: treeFor(recovered.directMaterials),
        rewards: [{ itemId: 'darkon-s-debris-2-recovered', quantity: 1 }],
      },
    });
    if (!result.complete || result.totals.find(row => row.itemId === voucherId)?.quantity !== 2) {
      throw new Error('Batch 017 Darkon dependency mismatch');
    }
    route.materialPlan.materials = result.totals.map(row => ({ ...sourceRows.get(row.itemId), ...row }));
    // The selected weekly mode already expands Insignia into boss completions.
    // Keep each mode's units distinct from the input recipe.
    for (const mode of route.farmModes || []) {
      mode.materials = [
        ...route.materialPlan.materials.filter(row => row.itemId !== 'darkon-insignia'),
        ...mode.materials.filter(row => row.name === 'Darkon the Conductor Defeated'),
      ];
    }
  }
  if (fact.voucherQuantity) {
    const equivalent = { materialId: voucherId, quantity: fact.voucherQuantity,
      currency: 'Gold', amount: 25000, total: 25000 * fact.voucherQuantity };
    route.materialPlan.equivalentCosts = [equivalent];
    const score = route.materialPlan.materials.find(row => row.itemId === 'unfinished-musical-score');
    if (score) Object.assign(score, { monster: 'Encore Darkon', map: '/join theworld',
      source: wiki + 'unfinished-musical-score' });
  }

  if (fact.gaps) {
    const gaps = [...(route.materialPlan.gaps || []), ...fact.gaps.map(itemId => ({
      itemId, reason: 'UNVERIFIED_SOURCE',
    }))];
    Object.assign(route.materialPlan, { status: 'UNVERIFIED', gaps });
    route.materialTotalsComplete = false;
  } else if (['darkon-s-debris-1', 'darkon-s-debris-2-recovered'].includes(item.id)) {
    route.materialTotalsComplete = true;
  }
}

export function applyBatch017FarmRecovery(items, registry, recovery) {
  const records = Object.entries(recovery.items);
  const definitions = [...records.map(([, proof]) => proof), recovery.questSources.lumina];
  const pages = loadVerifiedFarmPages(definitions.map(proof => ({
    url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256,
  })));
  const byUrl = new Map(pages.map(page => [page.url, page]));
  const lumina = byUrl.get(recovery.questSources.lumina.url).quests.find(quest => quest.name === 'Lumina Elementi');
  if (!lumina || signature(lumina.required) !== signature(registry.quests[luminaId].rows)) {
    throw new Error('Batch 017 Lumina quest identity or requirements mismatch');
  }
  const itemsById = new Map(items.map(item => [item.id, item]));
  const recovered = itemsById.get('darkon-s-debris-2-recovered').acquisitionRoutes[0];
  for (const [id, record] of records) {
    const item = itemsById.get(id);
    const page = byUrl.get(record.url);
    verifyItemFields(item, page, record, recovery.checkedAt);
    for (const route of item.acquisitionRoutes) {
      applyRouteEvidence(route, record.route, item, page);
      applyMaterialEvidence(item, route, record.route, recovered, lumina);
    }
  }
}
