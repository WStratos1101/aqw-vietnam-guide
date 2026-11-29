import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { mainWorkflowTasks } from '../src/lib/farm-workflows.mjs';
import { validateMaterials } from '../src/lib/material-requirements.mjs';

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const { items } = read('../src/content/farm/catalog-v2.generated.json');
const registry = read('../src/content/farm/quest-workflows.generated.json');
const source = read('../content-sources/farm/source-recovery/batch-019.json');
const item = id => items.find(item => item.id === id);
const route = id => item(id).acquisitionRoutes[0];
const quantities = rows => Object.fromEntries(rows.map(row => [row.name, row.quantity]));

test('Batch 019 records the six supported boosts and leaves unsupported negatives open', () => {
  for (const [id, boost] of Object.entries(source.boosts)) {
    const current = item(id);
    assert.equal(current.boostReviewStatus, 'verified', id);
    assert.deepEqual(current.boosts, boost.values.map(value => ({
      ...value, source: current.wikiUrl, sourceHash: source.sources[id].sourceHash, scope: 'equipped',
    })));
  }
  for (const id of [...source.inquisitorItems, 'golden-blade-of-fate-sword', 'gemstone-of-nulgath']) {
    assert.notEqual(item(id).boostReviewStatus, 'none', id);
  }
});

test('Inquisitor Inquiry spends seven contracts per attempt and pays out one of twelve items', () => {
  for (const id of source.inquisitorItems) {
    const acquisition = route(id);
    const [quest] = mainWorkflowTasks(acquisition, registry);
    assert.equal(mainWorkflowTasks(acquisition, registry).length, 1);
    assert.equal(quest.repeatability, 'daily');
    assert.deepEqual(quantities(quest.rows), { 'Inquisitor Contract': 7 });
    assert.equal(quest.rows[0].map, '/join citadel');
    assert.equal(quest.fixedRewards.length, 0);
    assert.equal(quest.randomChoiceRewards.length, 12);
    assert.ok(quest.randomChoiceRewards.some(reward => reward.wikiUrl === item(id).wikiUrl));
    assert.equal(acquisition.materialTotalsComplete, false);
    assert.deepEqual(validateMaterials(acquisition.materialTree), []);
  }
});

test('Golden Blade has an eleven-quest route and a separate reverse exchange without recursion', () => {
  const [questRoute, mergeRoute] = item('golden-blade-of-fate-sword').acquisitionRoutes;
  const quests = mainWorkflowTasks(questRoute, registry);
  assert.equal(quests.length, 11);
  assert.deepEqual(quests.map(quest => quest.dependencies), quests.map((_, index) =>
    index === 0 ? [] : [quests[index - 1].id]));
  assert.equal(quests[7].repeatability, 'Một lần');
  assert.equal(quests.at(-1).repeatability, 'Mỗi phiên đăng nhập');
  assert.equal(quests.at(-1).fixedRewards[0].wikiUrl, item('golden-blade-of-fate-sword').wikiUrl);
  assert.equal(mergeRoute.ingredientApplicability.questIngredients, 'not_applicable');
  assert.deepEqual(quantities(mergeRoute.directMaterials), { 'Dual Golden Blade of Fate': 1 });
  assert.deepEqual(validateMaterials(mergeRoute.materialTree), []);
  assert.equal(mergeRoute.materialPlan.gaps[0].reason, 'OWNED_ALTERNATE_FORM');
});

test('Merge routes preserve direct prices and keep prerequisite quests out of the payment', () => {
  const gem = route('gemstone-of-nulgath');
  assert.deepEqual(quantities(gem.directMaterials), { 'Dwobo Coin': 100, Gold: 50000 });
  assert.equal(gem.ingredientApplicability.questIngredients, 'not_applicable');
  assert.equal(gem.materialTotalsComplete, false);
  assert.deepEqual(validateMaterials(gem.materialTree), []);
  const paladin = route('gold-exalted-paladin');
  assert.deepEqual(quantities(paladin.directMaterials), { 'Ancient Alloy': 16, 'Silver Exalted Paladin': 1 });
  assert.ok(mainWorkflowTasks(paladin, registry).some(quest => quest.id === 'jill-ette-s-quests:ancient-alloys'));
  for (const id of ['goddess-of-war', 'goddess-of-war-blades', 'goddess-of-war-cloak', 'goddess-of-war-prestige-cloak']) {
    const acquisition = route(id);
    const weekly = acquisition.questGraph.find(node => node.questId === 'vohu-s-quests:malgor-the-first-speaker');
    const materials = quantities(acquisition.materialPlan.materials);
    assert.equal(materials['The First Speaker Silenced'], weekly.numberOfRuns);
    assert.equal(materials["Dragon's Tear"], undefined);
    assert.equal(acquisition.questGraph.find(node => node.questId === 'tara-s-quests:your-hero').role, 'unlockCondition');
  }
});
