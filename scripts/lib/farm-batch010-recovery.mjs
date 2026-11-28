import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';

function readProof(proof) {
  const bytes = readFileSync(proof.path);
  if (createHash('sha256').update(bytes).digest('hex') !== proof.sha256)
    throw new Error('Changed Batch 010 source: ' + proof.path);
  return bytes.toString('utf8');
}

function boostFacts(html) {
  const body = html.split('id="page-content"')[1]?.split('id="page-info-break"')[0] ?? '';
  const text = body.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
  const damage = text.match(/(?:does|deals) (\d+)% more damage to (all|dragon|human) monsters/i);
  const rewards = text.match(/gives (\d+)% more gold\/exp\/rep\/cp when equipped/i);
  const boosts = [];
  if (damage) {
    const target = damage[2].toLowerCase();
    boosts.push(target === 'all' ? { kind: 'damageToAll', percent: Number(damage[1]) }
      : { kind: 'damageToTagged', percent: Number(damage[1]), targets: [target === 'dragon' ? 'Dragon' : 'Human'] });
  }
  if (rewards) for (const kind of ['gold', 'experience', 'reputation', 'classPoints'])
    boosts.push({ kind, percent: Number(rewards[1]) });
  return { body, boosts };
}

const signature = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join('|');
const loadPages = proofs => loadVerifiedFarmPages(proofs.map(proof => ({
  url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256,
})));

export function applyBatch010FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(record => record.id)).size !== 20)
    throw new Error('Batch 010 requires twenty unique identities');
  const questPages = new Map(loadPages(recovery.quests).map(page => [page.url, page]));
  const mergePages = new Map(loadPages(recovery.records.filter(record => record.mergeShop)
    .map(record => record.item)).map(page => [page.url, page]));

  for (const record of recovery.records) {
    const item = items.find(candidate => candidate.id === record.id);
    const route = item?.acquisitionRoutes.find(candidate => candidate.id === record.routeId);
    const proof = record.item;
    const html = readProof(proof);
    const { body, boosts } = boostFacts(html);
    if (!route || item.wikiUrl !== proof.url || !body || !html.includes(`<title>${item.name} - AQW</title>`))
      throw new Error('Batch 010 item identity mismatch: ' + record.id);

    if (boosts.length) {
      item.boosts = boosts.map(boost => ({ ...boost, scope: 'equipped', source: proof.url, sourceHash: proof.sha256 }));
      item.boostReviewStatus = 'verified';
      item.fieldEvidence = { ...item.fieldEvidence, boosts: proof.url };
    } else if (item.boostReviewStatus === 'none') {
      // Skill effects and silence about equipped bonuses do not prove absence.
      item.boostReviewStatus = 'unverified';
    }
    if (/<img[^>]*\/image-tags\/pseudolarge\.png"[^>]*title="[^"]*no longer accessible\/purchasable/i.test(body)) {
      item.availability = 'pseudo-rare';
      item.fieldEvidence = { ...item.fieldEvidence, availability: proof.url };
    }
    const level = body.match(/<strong>Base Level:<\/strong>\s*(\d+)/);
    if (level) {
      item.level = Number(level[1]);
      item.fieldEvidence = { ...item.fieldEvidence, level: proof.url };
    }
    if (record.mergeShop) {
      if (route.method !== 'Merge' || !body.includes(`href="/${record.mergeShop}"`) ||
          !route.directMaterials?.length || !mergePages.get(proof.url)?.mergeRecipes.some(recipe =>
            recipe.tree?.kind === 'allOf' &&
            signature(recipe.tree.requirements) === signature(route.directMaterials)))
        throw new Error('Batch 010 merge proof mismatch: ' + record.id);
      route.ingredientApplicability = { questIngredients: 'not_applicable', source: proof.url,
        reason: 'The selected acquisition is a shop merge with a listed recipe.' };
      continue;
    }

    const quest = registry.quests[record.questId];
    const page = questPages.get(quest?.source);
    const panel = page?.quests.find(candidate => candidate.name === quest.quest && candidate.sectionIdentity === quest.sectionIdentity);
    if (route.method !== 'Quest' || !panel || page.sourceHash !== quest.sourceHash ||
        !route.questWorkflowIds.includes(record.questId) || !body.includes(quest.quest) ||
        signature(panel.required) !== signature(quest.rows) ||
        ![...panel.fixedRewards, ...panel.choiceRewards].some(reward => reward.wikiUrl === proof.url))
      throw new Error('Batch 010 quest proof mismatch: ' + record.id);

    // The existing recipe tree already contains these inputs. Keep it intact
    // and expose only this turn-in; owned gear and lower quests stay separate.
    if (route.materialTree?.kind !== 'allOf' || signature(route.materialTree.requirements) !== signature(quest.rows))
      throw new Error('Batch 010 route tree differs from direct quest recipe: ' + record.id);
    route.directMaterials = structuredClone(quest.rows);
    route.questGraph = route.questGraph.map(node => node.questId === record.questId
      ? { ...node, role: 'directAcquisition', display: 'stepper' } : node);
    route.materialTotalsComplete = false;
  }
}
