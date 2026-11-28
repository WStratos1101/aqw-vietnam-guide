import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';

const prefix = 'https://aqwwiki.wikidot.com/';
const reference = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const recipeKey = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join('|');

function loadPages(proofs) {
  return loadVerifiedFarmPages(proofs.map(proof => ({
    url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256,
  })));
}

function checkedBody(proof, name) {
  const bytes = readFileSync(proof.path);
  if (createHash('sha256').update(bytes).digest('hex') !== proof.sha256)
    throw new Error('Changed Batch 012 source: ' + proof.path);
  const html = bytes.toString('utf8');
  const body = html.split('id="page-content"')[1]?.split('id="page-info-break"')[0];
  if (!body || !html.includes(`<title>${name.replaceAll('&', '&amp;')} - AQW</title>`))
    throw new Error('Wrong Batch 012 Wiki identity: ' + name);
  return body.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ');
}

function applyStats(item, record, text) {
  const { url, sha256: sourceHash } = record.item;
  const boosts = [];
  if (record.damage) {
    const { percent, targets } = record.damage;
    const matches = text.matchAll(new RegExp(`${percent}% more damage to ([a-z, ]+?) monsters`, 'gi'));
    const expected = targets.map(target => target.toLowerCase()).join(',');
    const exact = [...matches].some(([, names]) =>
      names.toLowerCase().replace(/\band\b/g, '').split(/[, ]+/).filter(Boolean).join(',') === expected);
    if (!exact)
      throw new Error('Unproven Batch 012 damage target: ' + record.id);
    boosts.push(targets[0] === 'All' ? { kind: 'damageToAll', percent }
      : { kind: 'damageToTagged', targets, percent });
  }
  if (record.indexedDamage) {
    const proof = record.indexedDamage;
    if (proof.itemPath !== new URL(url).pathname || proof.tab !== 'All Monsters' ||
        !text.includes(`damage boost ${proof.percent}%`))
      throw new Error('Batch 012 indexed boost does not match the item: ' + record.id);
    boosts.push({ kind: 'damageToAll', percent: proof.percent, targetSource: proof.url });
  }
  for (const bonus of record.bonuses || []) {
    const terms = { gold: 'gold', experience: '(?:exp|xp)', reputation: 'rep', classPoints: 'class points' };
    if (!new RegExp(`${bonus.percent}% (?:boost to |more |)?[^.()]*\\b${terms[bonus.kind]}\\b`, 'i').test(text))
      throw new Error('Unproven Batch 012 bonus: ' + record.id + '/' + bonus.kind);
    boosts.push(bonus);
  }
  if (boosts.length) {
    item.boosts = boosts.map(boost => ({ ...boost, scope: 'equipped', source: url, sourceHash }));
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

function questPanel(quest, pages) {
  const page = pages.get(quest?.source);
  const panel = page?.quests.find(candidate => candidate.name === quest.quest && candidate.sectionIdentity === quest.sectionIdentity);
  if (!panel || page.sourceHash !== quest.sourceHash || recipeKey(panel.required) !== recipeKey(quest.rows))
    throw new Error('Batch 012 quest recipe mismatch: ' + quest?.id);
  return panel;
}

export function applyBatch012FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(record => record.id)).size !== 20)
    throw new Error('Batch 012 requires twenty unique identities');
  const pages = new Map(loadPages([...recovery.sources, ...recovery.records
    .filter(record => record.mergeShop || record.quests).map(record => record.item)]).map(page => [page.url, page]));

  for (const record of recovery.records) {
    const item = items.find(candidate => candidate.id === record.id);
    const route = item?.acquisitionRoutes.find(candidate => candidate.id === record.routeId);
    const url = record.item.url;
    if (!route || item.wikiUrl !== url) throw new Error('Batch 012 identity mismatch: ' + record.id);
    applyStats(item, record, checkedBody(record.item, item.name));

    if (record.mergeShop) {
      const page = pages.get(url);
      const source = prefix + record.mergeShop;
      if (route.method !== 'Merge' || !page.itemLinks.some(link => link.url === source) ||
          !route.directMaterials?.length || !page.mergeRecipes.some(({ tree }) =>
            tree?.kind === 'allOf' && recipeKey(tree.requirements) === recipeKey(route.directMaterials)))
        throw new Error('Batch 012 merge proof mismatch: ' + record.id);
      route.ingredientApplicability = { questIngredients: 'not_applicable', source: url,
        reason: 'The direct acquisition is a shop merge. Its listed ingredients stay on the merge route.' };
      route.sources = [...new Map([...route.sources, reference(source)].map(row => [row.url, row])).values()];
      if (record.addDirectGuide) {
        route.guidePaths = [{ id: 'batch-012-merge', label: 'Cách nhận qua Merge', coverage: 'acquisition_only',
          verificationStatus: 'verified', steps: [{ id: 'merge', title: route.location,
            text: `Đổi ${item.name} bằng công thức của shop tại ${route.mapCommand}.`, sources: [url, source] }] }];
      }
    }

    if (record.shop) {
      const source = prefix + record.shop;
      const shop = pages.get(source);
      const entry = shop?.shopRows.find(row => row.url === url);
      const gate = registry.quests[record.gate];
      questPanel(gate, pages);
      const hasGate = entry?.requirements.some(requirement => requirement.includes(gate.quest)) ||
        shop?.text.includes(`'${gate.quest}' quest to access this shop`);
      if (route.method !== 'Shop' || !entry || entry.purchase.amount !== 0 ||
          entry.purchase.currency !== 'ACs' || !hasGate ||
          !route.questWorkflowIds.includes(record.gate))
        throw new Error('Batch 012 shop gate mismatch: ' + record.id);
      route.purchase = entry.purchase;
      route.ingredientApplicability = { directMaterials: 'not_applicable', source,
        reason: `Purchase costs 0 AC. ${gate.quest} is an unlock requirement with its own recipe.` };
      route.sources = [...new Map([...route.sources, reference(source)].map(row => [row.url, row])).values()];
      route.completionTasks = route.completionTasks.map(task => task.reward === item.name
        ? { ...task, purchase: entry.purchase, preconditions: [`Must complete ${gate.quest}.`] } : task);
    }

    if (record.quests) {
      const costs = record.quests.map(id => {
        const quest = registry.quests[id];
        const panel = questPanel(quest, pages);
        if (!panel[record.rewardKind].some(reward => reward.wikiUrl === url) || !route.questWorkflowIds.includes(id))
          throw new Error('Batch 012 reward proof mismatch: ' + id);
        const rows = structuredClone(quest.rows);
        return { id, name: quest.quest, rows, tree: { kind: 'allOf', requirements: rows.map(row => ({
          ...row, kind: 'item', itemId: row.itemId || materialId(row.name),
        })) } };
      });
      if (costs.length === 1) {
        route.directMaterials = costs[0].rows;
        route.materialTree = costs[0].tree;
        if (record.npc) {
          const questPage = pages.get(registry.quests[costs[0].id].source);
          if (!questPage.text.includes('Quests Begun From: ' + record.npc) ||
              !pages.get(url).locationLinks.some(link => link.url === prefix + record.map.split(' ').at(-1)))
            throw new Error('Batch 012 quest geography mismatch: ' + record.id);
          route.npc = record.npc;
          route.mapCommand = record.map;
        }
      } else {
        // The selected workflow reads a single option. A tree of all costs
        // provides the alternatives for consumers that do not select a quest.
        route.materialTree = { kind: 'anyOf', requirements: costs.map(cost => cost.tree) };
        route.questOptions = costs.map(cost => ({ name: cost.name, questId: cost.id,
          workflowIds: [cost.id], directMaterials: cost.rows }));
      }
      route.materialTotalsComplete = false;
    }
  }
}
