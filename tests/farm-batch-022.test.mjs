import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { mainWorkflowTasks, finalReceiptTasks, sumMaterials } from '../src/lib/farm-workflows.mjs';
import { validateMaterials } from '../src/lib/material-requirements.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const items = new Map(read('../src/content/farm/catalog-v2.generated.json').items.map(item => [item.id, item]));
const registry = read('../src/content/farm/quest-workflows.generated.json');

test('equipped boosts preserve each bonus type, target and provenance', () => {
  const expected = {
    'legion-undead-spawn': [['damageToAll', 15]],
    'lesser-hollowborn-caladbolg': [['damageToAll', 45]],
    'locks-of-the-doomlord': [['damageToAll', 15], ['classPoints', 25], ['experience', 25], ['gold', 25], ['reputation', 25]],
    'malgor-s-shadowflame-blade': [['damageToAll', 51]],
    'miraculous-orb-of-divination': [['classPoints', 25], ['experience', 25], ['gold', 25], ['reputation', 25]],
    'mystical-devotee-of-mana': [['damageToTagged', 40, 'Elemental']],
    'necrotic-blade-of-the-underworld': [['damageToAll', 51], ['gold', 25]],
  };
  for (const [id, values] of Object.entries(expected)) {
    const item = items.get(id);
    assert.equal(item.boostReviewStatus, 'verified', id);
    assert.deepEqual(item.boosts.map(row => [row.kind, row.percent, ...(row.targets || [])]), values, id);
    for (const boost of item.boosts) {
      assert.equal(boost.scope, 'equipped', id);
      assert.equal(boost.source, item.wikiUrl, id);
      assert.match(boost.sourceHash, /^[a-f0-9]{64}$/);
    }
  }
});

test('Mace and four Necrotic weapons have cited shop receipts and no invented quests', () => {
  const expected = {
    'mace-of-destiny': ['Undead Energy', 7],
    'necrotic-bow-of-the-shadow': ['Dark Spirit Orb', 13],
    'necrotic-broadsword-of-bane': ['Corrupt Spirit Orb', 2],
    'necrotic-daggers-of-destruction': ['Dark Spirit Orb', 50],
    'necrotic-scythe-of-scourge': ['Dark Spirit Orb', 160],
  };
  for (const [id, [material, quantity]] of Object.entries(expected)) {
    const route = items.get(id).acquisitionRoutes[0];
    assert.equal(route.method, 'Merge');
    assert.equal(route.ingredientApplicability.questIngredients, 'not_applicable');
    assert.equal(route.ingredientApplicability.source, route.completionTasks[0].source);
    assert.deepEqual(mainWorkflowTasks(route, registry), []);
    assert.deepEqual(finalReceiptTasks(route, registry), []);
    assert.deepEqual(validateMaterials(route.materialTree), []);
    assert.equal(route.materialPlan.materials.find(row => row.name === material)?.quantity, quantity);
    assert.equal(route.materialPlan.materials.some(row => row.name.startsWith('Shadow')), false);
    assert.equal(route.materialTotalsComplete, false);
  }
});

test('Lineage Daily Exercise selection counts exactly one turn-in and keeps Legion Promotion as an owned gate', () => {
  const route = items.get('lineage-of-devastation').acquisitionRoutes[0];
  assert.equal(route.materialTree.kind, 'anyOf');
  assert.equal(route.materialTree.requiredChoices, 1);
  assert.deepEqual(validateMaterials(route.materialTree), []);
  assert.equal(route.questOptions.length, 6);
  assert.equal(new Set(route.questOptions.flatMap(option => option.workflowIds)).size, 6);
  assert.deepEqual(finalReceiptTasks(route, registry), []);
  for (const option of route.questOptions) {
    const tasks = mainWorkflowTasks(route, registry, undefined, option.questId);
    assert.deepEqual(tasks.map(task => task.id), [option.questId]);
    assert.equal(tasks[0].repeatability, 'daily');
    assert.equal(tasks[0].ownedItems[0].name, 'Legion Promotion');
    assert.equal(tasks[0].randomRewards[0].name, 'Lineage of Devastation');
    assert.deepEqual(sumMaterials(tasks).map(row => [row.name, row.quantity]),
      option.directMaterials.map(row => [row.name, 1]));
  }
});

test('Let it Burn permits selecting Legion Undead Spawn and leaves the Bonfire outside consumables', () => {
  const route = items.get('legion-undead-spawn').acquisitionRoutes[0];
  const [task] = mainWorkflowTasks(route, registry);
  assert.equal(task.rewardChoices.find(row => row.name === 'Legion Undead Spawn')?.quantity, 1);
  assert.equal(route.materialPlan.materials.some(row => row.name === 'Legion Bonfire'), false);
  assert.equal(route.materialPlan.gaps[0].itemId, 'legion-bonfire');
});
