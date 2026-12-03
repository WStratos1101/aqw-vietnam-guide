import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { planAcquisitions } from '../src/lib/farm-acquisition-plan.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const catalog = read('../src/content/farm/catalog-v2.generated.json');
const registry = read('../src/content/farm/quest-workflows.generated.json');
const getItem = id => catalog.items.find(item => item.id === id);
const getRoute = id => getItem(id).acquisitionRoutes[0];
const costs = rows => rows.map(row => [row.name, row.quantity]);

test('Image of Dage uses one direct turn-in for both reward forms', () => {
  const ids = ['hateful-goliath', 'hateful-goliaths'];
  const questId = 'dage-the-evil-s-quests:image-of-dage';
  const quest = registry.quests[questId];
  assert.equal(quest.ownedItems.length, 4);
  assert.deepEqual(quest.dependencies, []);
  for (const id of ids) {
    const route = getRoute(id);
    assert.deepEqual(route.questWorkflowIds, [questId]);
    assert.equal(route.questGraph[0].role, 'directAcquisition');
    assert.equal(route.prerequisites.length, 4);
    assert.equal(route.materialTotalsComplete, false);
    assert.deepEqual(costs(route.directMaterials), [
      ["Thanatos' Soul", 1], ["Laken's Soul", 1], ["Envy's Soul", 1],
      ["Wilhelm's Soul", 1], ["Underfiend's Soul", 1],
    ]);
  }
  const plan = planAcquisitions(ids.map(itemId => ({ itemId, quantity: 1 })), {
    [questId]: { id: questId, status: 'verified', materialTree: getRoute(ids[0]).materialTree,
      rewards: quest.fixedRewards.map(reward => ({ itemId: reward.wikiUrl.split('/').at(-1), quantity: reward.quantity })),
    },
  });
  assert.equal(plan.complete, true);
  assert.equal(plan.acquisitions[0].numberOfRuns, 1);
  assert.equal(plan.totals.length, 5);
  assert.ok(plan.totals.every(row => row.quantity === 1));
});

test('seasonal Merge recipes preserve per-variant quantities and omit direct quests', () => {
  for (const [id, size, last] of [
    ['headless-pumpkin-cape', 6, 35], ['headless-pumpkin-s-head', 6, 35], ['higure', 9, 222],
  ]) {
    const route = getRoute(id);
    assert.equal(route.method, 'Merge');
    assert.equal(route.ingredientApplicability.questIngredients, 'not_applicable');
    assert.equal(route.questFinishIds.length, 0);
    assert.equal(route.directMaterials.length, size);
    assert.equal(route.directMaterials.at(-1).quantity, last);
  }
  assert.equal(getRoute('headless-pumpkin-cape').directMaterials[2].quantity, 20);
  assert.equal(getRoute('headless-pumpkin-s-head').directMaterials[2].quantity, 25);
  assert.equal(getItem('higure').level, 80);
});

test('Hollowborn boosts are variant-specific and sourced', () => {
  const review = read('../content-sources/farm/source-recovery/batch-020.json');
  assert.equal(Object.keys(review.boosts).length, 14);
  for (const id of Object.keys(review.boosts)) {
    const item = getItem(id);
    assert.equal(item.boostReviewStatus, 'verified', id);
    assert.ok(item.boosts.every(row => row.source === item.wikiUrl && row.scope === 'equipped'), id);
  }
  assert.deepEqual(getItem('hollowborn-blade-of-chaos-cape').boosts.map(row => [row.kind, row.percent]), [['gold', 25]]);
  assert.equal(getItem('hollowborn-blade-of-chaos').boosts.find(row => row.kind === 'damageToTagged').percent, 75);
  assert.equal(getItem('headless-pumpkin-cape').boostReviewStatus, 'unverified');
});

test('the Hollowborn Caladbolg route separates random reward, per-turn costs and owned gear', () => {
  const item = getItem('hollowborn-caladbolg');
  const route = item.acquisitionRoutes[0];
  assert.equal(item.level, 95);
  assert.deepEqual(costs(route.directMaterials), [['Legion Token', 5], ['Hollow Soul (Misc)', 1]]);
  assert.equal(route.prerequisites.length, 2);
  assert.equal(route.materialPlan.gaps[0].reason, 'RANDOM_REWARD');
  assert.equal(route.materialTotalsComplete, false);
});

test('Heroic Naval Commander preserves the seasonal purchase without asserting rarity', () => {
  const item = getItem('heroic-naval-commander');
  const route = item.acquisitionRoutes[0];
  assert.equal(item.membership, 'non-member');
  assert.equal(item.rarity, null);
  assert.equal(route.method, 'Shop');
  assert.deepEqual(route.purchase, { amount: 2000, currency: 'ACs' });
  assert.equal(route.mapCommand, '/join pirates');
});
