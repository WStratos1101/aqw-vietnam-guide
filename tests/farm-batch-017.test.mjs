import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { farmBoost } from '../src/lib/farm-details.mjs';
import { mainWorkflowTasks } from '../src/lib/farm-workflows.mjs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const { items } = read('src/content/farm/catalog-v2.generated.json');
const registry = read('src/content/farm/quest-workflows.generated.json');
const item = id => items.find(entry => entry.id === id);
const route = id => item(id).acquisitionRoutes[0];
const amounts = rows => Object.fromEntries(rows.map(row => [row.itemId, row.quantity]));

test('distinct equipped boosts use the item note and leave unsupported negative claims open', () => {
  assert.deepEqual(item('drakath-the-eternal').boosts.map(({ percent, targets }) => [percent, targets]), [[40, ['Chaos']]]);
  assert.deepEqual(item('drakath-the-eternal-s-visor').boosts.map(({ percent, targets }) => [percent, targets]), [[30, ['Chaos']]]);
  assert.deepEqual(item('dual-everlasting-blades-of-chaos').boosts.map(({ percent, targets }) => [percent, targets]), [[60, ['Chaos']]]);
  assert.deepEqual(item('divine-veil').boosts.map(({ kind, percent }) => [kind, percent]), [
    ['classPoints', 50], ['reputation', 50], ['gold', 30],
  ]);
  assert.match(farmBoost(item('divine-mantle'))[0], /30%.*Dragon.*Chaos/);
  assert.deepEqual(farmBoost(item('doom-metal-necro')), ['Chưa xác minh']);
  assert.equal(item('doom-metal-necro').level, 60);
  assert.equal(item('dragon-of-time-class').level, 75);
  assert.equal(item('daggers-of-destruction').membership, 'member');
});

test('Lumina preserves fixed co-rewards and distinct Forge enhancements sharing one Wiki URL', () => {
  for (const id of ['divine-veil', 'divine-mantle', 'divine-veil-and-locks']) {
    const acquisition = route(id);
    assert.equal(acquisition.mapCommand, '/join archmage');
    assert.equal(amounts(acquisition.directMaterials).valiance, 1);
    assert.equal(amounts(acquisition.directMaterials).elysium, 1);
    assert.equal(amounts(acquisition.materialPlan.materials).valiance, 1);
    assert.equal(amounts(acquisition.materialPlan.materials).elysium, 1);
    assert.equal(acquisition.farmTasks[0].rows.length, 7);
    assert.equal(acquisition.materialTotalsComplete, false);
    const reward = mainWorkflowTasks(acquisition, registry).find(q => q.quest === 'Lumina Elementi');
    assert.equal(reward.fixedRewards.length, 8);
    assert.deepEqual(reward.rewardChoices, []);
  }
});

test('merge receipts retain the authentic recipes without making up a direct acquisition quest', () => {
  const ids = ['cyber-crystal-phoenix-blade', 'daggers-of-destruction', 'darkon-s-debris-1',
    'darkon-s-debris-2-recovered', 'doomtech-doomknight', 'dragonlord-of-evil'];
  for (const id of ids) {
    const acquisition = route(id);
    assert.equal(acquisition.method, 'Merge');
    assert.equal(acquisition.ingredientApplicability.questIngredients, 'not_applicable');
    assert.ok(acquisition.directMaterials.length);
    assert.ok(acquisition.mapCommand);
    assert.equal(acquisition.completionTasks.length, 1);
    assert.equal(acquisition.completionTasks[0].quest, null);
  }
  assert.equal(item('doomtech-doomknight').availability, 'seasonal');
  assert.equal(route('darkon-s-debris-1').materialPlan.equivalentCosts[0].total, 75000);
});

test('nested Darkon merge expands the Recovered weapon once and keeps weekly counts separate', () => {
  const acquisition = route('darkon-s-debris-2-reconstructed');
  assert.equal(acquisition.npc, 'La (NPC)');
  assert.equal(amounts(acquisition.directMaterials)['darkon-s-debris-2-recovered'], 1);
  const totals = amounts(acquisition.materialPlan.materials);
  assert.equal(totals['darkon-s-debris-2-recovered'], undefined);
  assert.equal(totals['gold-voucher-25k'], 2);
  assert.equal(totals['unfinished-musical-score'], 22);
  assert.equal(totals['darkon-insignia'], 20);
  const mode = acquisition.farmModes.find(mode => mode.id === 'insignia');
  assert.equal(amounts(mode.materials)['darkon-insignia'], undefined);
  assert.equal(mode.materials.find(row => row.name === 'Darkon the Conductor Defeated').quantity, 4);
});

test('quest acquisition distinguishes shared fixed rewards from one selected reward', () => {
  const cyber = route('cyber-void-light-of-destiny');
  const drakath = route('drakath-the-eternal');
  const demands = route('doomblade-of-destruction');
  const quest = id => registry.quests[id];
  assert.equal(quest(cyber.questFinishIds[0]).fixedRewards.length, 4);
  assert.equal(quest(cyber.questFinishIds[0]).ownedItems.length, 5);
  assert.match(cyber.description, /cả bốn/);
  assert.equal(quest(drakath.questFinishIds[0]).fixedRewards.length, 5);
  assert.equal(quest(drakath.questFinishIds[0]).ownedItems.length, 2);
  assert.equal(quest(demands.questFinishIds[0]).rewardChoices.length, 4);
  assert.match(demands.description, /hai lượt/);
});
