// Exact-identity recovery. Direct recipes and unlock/source quests remain
// separate; partial leaf research never becomes a guaranteed total.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { parseFarmReviewPage } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';

const signature = rows => rows.map(r => `${materialId(r.name)}:${r.quantity}`).sort().join('|');
const leaves = n => !n ? [] : n.kind === 'item' ? [n] : (n.requirements || []).flatMap(leaves);
const tree = rows => ({ kind: 'allOf', requirements: rows.map(r => ({
  kind: 'item', itemId: r.itemId || materialId(r.name), name: r.name,
  quantity: r.quantity, source: r.source, ...(r.temporary ? { temporary: true } : {}),
})) });
const source = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });

export function applyBatch008FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(r => r.id)).size !== 20)
    throw Error('Batch 008 requires twenty unique identities');
  const proofs = new Map(recovery.sources.map(proof => {
    const bytes = fs.readFileSync(proof.path);
    if (createHash('sha256').update(bytes).digest('hex') !== proof.sha256)
      throw Error('Changed Batch 008 source: ' + proof.path);
    const page = proof.format === 'reviewed-web-facts'
      ? JSON.parse(bytes).pages.find(p => p.url === proof.url)
      : parseFarmReviewPage(bytes.toString(), proof.url);
    if (!page) throw Error('Missing Batch 008 proof page: ' + proof.url);
    return [proof.url, { ...proof, page }];
  }));
  const register = task => {
    const proof = proofs.get(task.source);
    const panel = proof?.page.quests?.find(q => (q.name || q.quest) === task.quest);
    if (!panel || signature(panel.required) !== signature(task.rows))
      throw Error('Batch 008 quest recipe mismatch: ' + task.id);
    for (const kind of ['fixedRewards', 'randomRewards', 'rewardChoices'])
      if (signature(panel[kind] || []) !== signature(task[kind] || []))
        throw Error('Batch 008 reward semantics mismatch: ' + task.id + '/' + kind);
    const value = { ...structuredClone(task), verificationStatus: 'verified',
      sectionIdentity: panel.sectionIdentity, sourceHash: proof.sha256,
      evidence: [{ url: task.source, sourceFile: proof.path, sourceHash: proof.sha256 }],
      rows: task.rows.map(r => ({ ...r, itemId: r.itemId || materialId(r.name), source: r.source || task.source })) };
    if (registry.quests[task.id] && JSON.stringify(registry.quests[task.id]) !== JSON.stringify(value))
      throw Error('Conflicting Batch 008 quest: ' + task.id);
    registry.quests[task.id] = value;
    return value;
  };
  for (const record of recovery.records) {
    const item = items.find(i => i.id === record.id), proof = proofs.get(record.wikiUrl);
    if (!item || item.wikiUrl !== record.wikiUrl || !proof)
      throw Error('Batch 008 identity mismatch: ' + record.id);
    item.fieldEvidence = { ...item.fieldEvidence };
    if (record.boosts) {
      for (const b of record.boosts) if (!proof.page.text.includes(b.percent + '%'))
        throw Error('Batch 008 boost absent: ' + record.id);
      item.boosts = record.boosts.map(b => ({ ...b, scope: 'equipped', source: record.wikiUrl, sourceHash: proof.sha256 }));
      item.boostReviewStatus = 'verified'; item.fieldEvidence.boosts = record.wikiUrl;
    } else if (record.boostReviewStatus === 'unverified' && !item.boosts?.length) item.boostReviewStatus = 'unverified';
    if (record.baseLevel != null) {
      if (!proof.page.text.includes('Base Level: ' + record.baseLevel)) throw Error('Batch 008 base level absent: ' + record.id);
      item.level = record.baseLevel; item.fieldEvidence.level = record.wikiUrl;
    }
    item.batch008Review = { checkedAt: recovery.checkedAt, source: item.wikiUrl,
      sourceFile: proof.path, sourceHash: proof.sha256, status: 'PARTIAL',
      liveItemStatus: record.liveItemStatus || 'READ', unresolved: record.unresolved };
    for (const addition of record.addRoutes || []) {
      if (item.acquisitionRoutes.some(r => r.id === addition.id)) continue;
      const { unlockTasks, ...route } = structuredClone(addition);
      item.acquisitionRoutes.push(route);
    }
    const patches = [...record.routes, ...(record.addRoutes || []).map(r => ({ id: r.id, unlockTasks: r.unlockTasks }))];
    for (const patch of patches) {
      const route = item.acquisitionRoutes.find(r => r.id === patch.id);
      if (!route) throw Error('Missing Batch 008 route: ' + record.id + '/' + patch.id);
      if (patch.verifyRecipe && !proof.page.mergeRecipes.some(recipe =>
        signature(leaves(recipe.tree)) === signature(leaves(route.materialTree)) ))
        throw Error('Batch 008 merge recipe mismatch: ' + record.id);
      if (patch.shopGate) {
        const shop = proofs.get(patch.shopSource);
        if (!shop?.page.text.includes(patch.shopGate) || !shop.page.text.includes(item.name))
          throw Error('Batch 008 purchase gate mismatch: ' + record.id);
        const stop = (route.questWorkflowIds || []).findIndex(id => registry.quests[id]?.quest === patch.shopGate);
        if (stop < 0) throw Error('Missing Batch 008 unlock quest: ' + record.id);
        const allowed = new Set(route.questWorkflowIds.slice(0, stop + 1));
        route.questWorkflowIds = [...allowed];
        route.questGraph = (route.questGraph || []).filter(q => allowed.has(q.questId));
        route.storyPrerequisites = (route.storyPrerequisites || []).filter(q => !q.questId || allowed.has(q.questId));
        route.questFinishIds = (route.questFinishIds || []).filter(id => allowed.has(id));
        for (const task of route.completionTasks || []) if (task.title === item.name && task.purchase?.amount === 0)
          task.preconditions = ["Must have completed the '" + patch.shopGate + "' quest"];
      }
      if (patch.acquire) {
        const task = register(patch.acquire);
        if (route.questWorkflowIds?.some(id => id !== task.id)) throw Error('Existing Batch 008 acquisition needs reconciliation');
        route.questReward = task.quest; route.npc = task.npc; route.location = task.location;
        route.mapCommand = task.map; route.directMaterials = task.rows; route.materialTree = tree(task.rows);
        route.questWorkflowIds = [task.id]; route.questGraph = [{ questId: task.id, role: 'directAcquisition', display: 'stepper', source: task.source }];
        route.materialTotalsComplete = false;
        // This verifies the per-turn recipe, not all access conditions or runs.
        route.isolationStatus = 'UNVERIFIED';
      }
      if (patch.existingQuestRecipe) {
        const task = registry.quests[patch.existingQuestRecipe], qp = task && proofs.get(task.source);
        const panel = qp?.page.quests.find(q => q.name === task.quest && q.sectionIdentity === task.sectionIdentity);
        if (!panel || signature(panel.required) !== signature(task.rows) || !task.rewardChoices.some(r => r.wikiUrl === item.wikiUrl))
          throw Error('Batch 008 choice recipe mismatch: ' + record.id);
        route.directMaterials = structuredClone(task.rows); route.materialTree = tree(task.rows);
        route.materialTotalsComplete = false;
        route.questGraph = route.questGraph.map(q => ({ ...q, role: q.questId === task.id ? 'directAcquisition' : 'unlockCondition', display: q.questId === task.id ? 'stepper' : 'condition' }));
        route.npc = 'Oversoul Spirit'; route.location = 'Fiendshard';
      }
      for (const [kind, tasks] of [['materialSource', patch.materialTasks], ['unlockCondition', patch.unlockTasks]]) {
        for (const definition of tasks || []) {
          const task = register(definition);
          route.questWorkflowIds = [...new Set([...(route.questWorkflowIds || []), task.id])];
          route.questGraph ||= [];
          if (!route.questGraph.some(q => q.questId === task.id)) route.questGraph.push({ questId: task.id, role: kind, display: 'condition', source: task.source });
          for (const reward of task.fixedRewards || []) {
            const id = materialId(reward.name), profile = registry.materials[id] || { name: reward.name, method: 'Quest', tasks: [] };
            profile.questIds = [...new Set([...(profile.questIds || []), task.id])]; registry.materials[id] = profile;
          }
        }
      }
      for (const key of ['steps', 'description', 'purchase', 'ingredientApplicability']) if (patch[key] != null) route[key] = structuredClone(patch[key]);
      route.sources = [...new Map([...(route.sources || []), ...[record.wikiUrl, patch.shopSource, ...(patch.sources || [])].filter(Boolean).map(source)].map(s => [s.url, s])).values()];
    }
  }
}
