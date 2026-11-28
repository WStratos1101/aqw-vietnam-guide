import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyBatch012FarmRecovery } from '../scripts/lib/farm-batch012-recovery.mjs';
import { mainWorkflowTasks, sumMaterials } from '../src/lib/farm-workflows.mjs';

const read = file => JSON.parse(readFileSync(file));
const source = read('content-sources/farm/source-recovery/batch-012.json');
const registry = read('src/content/farm/quest-workflows.generated.json');
const frozenRegistry = JSON.stringify(registry);
const ids = new Set(source.records.map(record => record.id));
const items = read('src/content/farm/catalog-v2.generated.json').items.filter(item => ids.has(item.id));
applyBatch012FarmRecovery(items, registry, source);
const item = id => items.find(entry => entry.id === id);
const route = id => item(id).acquisitionRoutes[0];

test('shop price and unlocking quest are independently sourced', () => {
  for (const { id, gate } of source.records.filter(record => record.shop)) {
    assert.deepEqual(route(id).purchase, { amount: 0, currency: 'ACs' });
    assert.equal(route(id).ingredientApplicability.directMaterials, 'not_applicable');
    assert.ok(route(id).questWorkflowIds.includes(gate));
    assert.ok(registry.quests[gate].rows.length);
    assert.equal(route(id).materialTree, null);
  }
});

test('Hollowborn recipes are OR and Oversoul uses one choice reward', () => {
  const blade = route('hollowborn-oblivion-blade');
  assert.equal(blade.materialTree.kind, 'anyOf');
  assert.equal(blade.questOptions.length, 3);
  for (const option of blade.questOptions) {
    const tasks = mainWorkflowTasks(blade, registry, 'standard', option.questId);
    assert.equal(tasks.length, 1);
    assert.equal(tasks[0].id, option.questId);
    assert.equal(sumMaterials(tasks).find(row => row.name === 'Fresh Soul').quantity,
      option.questId.endsWith('summoning-and-stuff') ? 350 : 100);
  }
  const soul = route('soul-jacker-of-nulgath');
  assert.equal(soul.directMaterials.length, 7);
  assert.equal(soul.mapCommand, '/join fiendshard');
  assert.ok(registry.quests[soul.questFinishIds[0]].rewardChoices.some(row => row.name === 'Soul Jacker of Nulgath'));
  assert.equal(JSON.stringify(registry), frozenRegistry);
});

test('boosts retain exact equipment targets including the independently indexed Claws', () => {
  assert.deepEqual(item('infernal-archfiend').boosts[0].targets, ['Dragon', 'Human', 'Undead', 'Chaos', 'Elemental']);
  assert.equal(item('shadow-blade-of-despair').boosts[0].kind, 'experience');
  assert.equal(item('shadow-blade-of-despair').boosts[0].percent, 20);
  const claws = item('infernal-claws-runes');
  assert.equal(claws.boosts.length, 5);
  assert.equal(claws.boosts[0].percent, 15);
  assert.equal(claws.boosts[0].kind, 'damageToAll');
  assert.match(claws.boosts[0].targetSource, /boosted-items-sorted-by-boost/);
  assert.equal(claws.boostReviewStatus, 'verified');
  assert.equal(item('hollowborn-vindicator').boostReviewStatus, 'unverified');
  assert.ok(route('legion-soul-devourer').guidePaths.length);
  assert.equal(route('scythe-of-scourge').ingredientApplicability.questIngredients, 'not_applicable');
});
