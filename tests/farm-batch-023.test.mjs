import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { validateMaterials } from '../src/lib/material-requirements.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const review = read('../content-sources/farm/source-recovery/batch-023.json');
const items = new Map(read('../src/content/farm/catalog-v2.generated.json').items.map(item => [item.id, item]));
const { quests } = read('../src/content/farm/quest-workflows.generated.json');
const cost = rows => Object.fromEntries(rows.map(({ name, quantity }) => [name, quantity]));

test('the ten direct merges have cited recipes and no synthetic reward quest', () => {
  const merges = Object.entries(review.items).filter(([, evidence]) => evidence.merge);
  assert.equal(merges.length, 10);
  for (const [id, { merge }] of merges) {
    const route = items.get(id).acquisitionRoutes.find(route => route.id === 'wiki-location');
    assert.equal(route.method, 'Merge', id);
    assert.equal(route.ingredientApplicability.questIngredients, 'not_applicable', id);
    assert.equal(route.ingredientApplicability.source, merge.source, id);
    assert.equal(route.questFinishIds?.length ?? 0, 0, id);
    assert.deepEqual(validateMaterials(route.materialTree), [], id);
    assert.deepEqual(cost(route.materialTree.requirements), cost(route.directMaterials), id);
  }
});

test('Dual Cleavers count the single Cleaver recipe once when starting from scratch', () => {
  const [single] = items.get('sin-of-the-warlord-cleaver').acquisitionRoutes;
  const [dual] = items.get('sin-of-the-warlord-cleavers').acquisitionRoutes;
  const totals = cost(single.directMaterials);
  assert.equal(cost(dual.directMaterials)['Sin of the Warlord Cleaver'], 1);
  for (const { name, quantity } of dual.directMaterials.filter(row => row.itemId !== 'sin-of-the-warlord-cleaver')) {
    totals[name] = (totals[name] ?? 0) + quantity;
  }
  assert.deepEqual(cost(dual.materialPlan.materials), totals);
  assert.equal(dual.materialTotalsComplete, false);
});

test('Reaper recipes retain three alternatives and separate the hammer gate', () => {
  const [route] = items.get('reaper-s-oath').acquisitionRoutes;
  assert.deepEqual(validateMaterials(route.materialTree), []);
  assert.equal(route.materialTree.kind, 'anyOf');
  assert.equal(route.materialTree.requiredChoices, 1);
  assert.equal(route.materialTree.requirements.length, 3);
  assert.equal(route.materialTotalsComplete, false);
  for (const option of route.materialTree.requirements) {
    const quest = quests[option.questId];
    assert.ok(quest.randomRewards.some(reward => reward.name === "Reaper's Oath"));
    assert.deepEqual(cost(option.requirements), cost(quest.rows));
    assert.equal(cost(option.requirements)['Soulforge Hammer'], undefined);
  }
});

test('Helm preserves the quest and three separate zero-AC shops', () => {
  const [quest, ...shops] = items.get('sepulchure-s-original-helm').acquisitionRoutes;
  assert.equal(quest.method, 'Quest');
  assert.equal(quest.directMaterials.length, 2);
  assert.ok(quest.prerequisites.some(gate => gate.value.includes('Royal ShadowScythe Blade')));
  assert.deepEqual(validateMaterials(quest.materialTree), []);
  assert.equal(shops.length, 3);
  for (const shop of shops) {
    assert.equal(shop.method, 'Shop');
    assert.deepEqual(shop.purchase, { amount: 0, currency: 'ACs' });
    assert.equal(shop.directMaterials?.length ?? 0, 0);
    assert.equal(shop.questFinishIds?.length ?? 0, 0);
  }
});

test('Radiant Goddess has the named Wiki quest, separate gates, and exact boost types', () => {
  const item = items.get('radiant-goddess-of-war');
  const [route] = item.acquisitionRoutes;
  assert.equal(item.availability, 'available');
  assert.equal(item.boostReviewStatus, 'verified');
  assert.deepEqual(item.boosts.map(boost => [boost.kind, boost.percent]), [
    ['damageToTagged', 50], ['classPoints', 50], ['reputation', 50], ['gold', 30],
  ]);
  assert.deepEqual(item.boosts[0].targets, ['Chaos', 'Dragon', 'Elemental', 'Human', 'Undead']);
  assert.equal(quests[route.questFinishIds[0]].quest, 'The Goddess of War');
  assert.deepEqual(cost(route.directMaterials), { 'Goddess Of War': 1, 'Malgor Insignia': 5 });
  assert.ok(route.prerequisites.some(gate => gate.value.includes('Your Hero')));
  assert.ok(route.prerequisites.some(gate => gate.value.includes('Awescended')));
});
