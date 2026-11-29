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

test('Hollowborn blade exchange stays separate from the three Lae quest options', () => {
  const blade = item('hollowborn-oblivion-blade');
  assert.equal(blade.acquisitionRoutes.length, 2);
  const exchange = blade.acquisitionRoutes.find(entry => entry.id === 'yulgar-dual-wield-drop-off');
  assert.equal(exchange.mapCommand, '/join nostalgiaquest');
  assert.equal(exchange.method, 'Merge');
  assert.deepEqual(exchange.directMaterials.map(row => [row.itemId, row.quantity]),
    [['dual-hollowborn-oblivion-blade', 1]]);
  assert.deepEqual(exchange.prerequisites.map(row => row.value), ['Golden 8th Birthday Candle']);
  assert.equal(exchange.ingredientApplicability.questIngredients, 'not_applicable');
  assert.equal(exchange.questWorkflowIds, undefined);
});

test('Vindicator counts one Condensed Grace a week across both quest choices', () => {
  const vindicator = route('hollowborn-vindicator');
  assert.equal(item('hollowborn-vindicator').level, 80);
  assert.equal(vindicator.mapCommand, '/join ultragramielhub');
  assert.equal(vindicator.directMaterials[0].quantity, 4);
  assert.equal(vindicator.farmTime.requiredRuns, 4);
  assert.equal(vindicator.farmTime.minimumResets, 3);
  assert.match(vindicator.guidePaths[0].steps[0].text, /Chọn Trial of the Vessel hoặc Echoes of a Forgotten Fate/);
  assert.match(vindicator.completionTasks[0].preconditions[1], /Chọn Trial of the Vessel hoặc Echoes of a Forgotten Fate/);
  assert.deepEqual(vindicator.guidePaths[0].steps.slice(1, 3).map(step => step.title),
    ['Trial of the Vessel', 'Echoes of a Forgotten Fate']);
  assert.match(vindicator.guidePaths[0].steps[2].text, /Gramiel the Graceful's Insignia ×5/);
});

test('Infernal merge uses Fire Avatar while the daily insignia source uses the gated Ultra map', () => {
  for (const id of ['infernal-claws-runes', 'infernal-flame-horns']) {
    const merge = route(id);
    assert.equal(item(id).availability, 'available');
    assert.equal(merge.mapCommand, '/join fireavatar');
    assert.equal(merge.completionTasks[0].map, '/join fireavatar');
    assert.ok(merge.farmTasks.every(task => task.map === '/join fireavatar'));
    assert.equal(merge.insigniaSources[0].map, '/join ultratyndarius');
    assert.equal(merge.insigniaSources[0].rewardQuantity, 2);
    assert.match(merge.guidePaths[0].steps[0].text, /cấp 61.*Avatar of Fire/);
  }
});

test('reviewed class merge guides keep the shop costs separate from material sources', () => {
  const legendary = route('legendary-elemental-warrior');
  assert.equal(legendary.mapCommand, '/join curio');
  assert.equal(legendary.directMaterials.length, 8);
  assert.ok(legendary.directMaterials.every(row => row.quantity === 1 && row.itemId.endsWith('-orb')));
  assert.match(legendary.guidePaths[0].steps[0].text, /34\.000\.000 Gold/);

  const shinobi = route('shadow-dragon-shinobi-class-merge');
  assert.equal(shinobi.mapCommand, '/join blackfridaywar');
  assert.equal(item('shadow-dragon-shinobi-class-merge').rarity, 'Seasonal Rarity');
  assert.deepEqual(mainWorkflowTasks(shinobi, registry), []);
  assert.deepEqual(sumMaterials(shinobi.completionTasks).map(row => [row.name, row.quantity]),
    [['Dragon Shinobi Token', 300]]);
  assert.match(shinobi.guidePaths[0].steps[0].text, /10 lượt/);
  assert.match(shinobi.guidePaths[0].steps[1].text, /30 lượt/);

  const general = route('shadowscythe-general-class-merge');
  assert.equal(item('shadowscythe-general-class-merge').level, 50);
  assert.deepEqual(mainWorkflowTasks(general, registry), []);
  assert.deepEqual(sumMaterials(general.completionTasks).map(row => [row.name, row.quantity]),
    [['Shadow Shield', 100]]);
  assert.match(general.guidePaths[0].steps[0].text, /2 Shadow Shield.*4 Shield/);
  assert.match(general.guidePaths[0].steps[1].text, /3%/);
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
