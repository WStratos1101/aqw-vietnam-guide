import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { farmBoost } from '../src/lib/farm-details.mjs';
import { mainWorkflowTasks } from '../src/lib/farm-workflows.mjs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const { items } = read('src/content/farm/catalog-v2.generated.json');
const registry = read('src/content/farm/quest-workflows.generated.json');
const recovery = read('content-sources/farm/source-recovery/batch-016.json');
const item = id => items.find(entry => entry.id === id);
const route = id => item(id).acquisitionRoutes.find(entry => entry.id === 'wiki-location');
const amounts = rows => Object.fromEntries(rows.map(row => [row.itemId, row.quantity]));
const byRoute = type => Object.keys(recovery.items).filter(id => recovery.items[id].route === type);

test('seasonal rewards select one item and charge the eight materials once per item', () => {
  const ids = byRoute('sailor');
  assert.equal(ids.length, 9);
  for (const id of ids) {
    const entry = item(id);
    const [boost] = entry.boosts;
    assert.equal(boost.kind, 'damageToTagged');
    assert.equal(boost.percent, 30);
    assert.deepEqual(new Set(boost.targets), new Set(['Chaos', 'Dragon', 'Elemental', 'Human', 'Undead']));
    assert.equal(boost.sourceHash, recovery.items[id].sha256);
    assert.equal(entry.level, null);
    const acquisition = route(id);
    assert.equal(acquisition.materialTotalsComplete, true);
    assert.match(acquisition.description, /cấp 80/);
    assert.deepEqual(amounts(acquisition.materialPlan.materials), {
      'sapphire-orb': 5, 'rumors-of-the-celestial-commander': 5, 'starlit-journal-page-1-scraps': 10,
      'starlit-journal-page-2-scraps': 10, 'starlit-journal-page-3-scraps': 10,
      'starlit-journal-page-4-scraps': 10, 'map-of-the-celestial-seas': 1, 'coffer-of-the-stars': 1,
    });
    const [task] = mainWorkflowTasks(acquisition, registry);
    assert.equal(task.id, 'barnaby-s-quest:sailor-of-the-celestial-skies');
    assert.equal(task.rewardChoices.length, 12);
    assert.equal(acquisition.farmTasks[0].reward, entry.name);
    assert.ok(acquisition.directMaterials.every(row => row.monster && row.map));
  }
});

test('Celestial of Mysteries expands Infernal Down once and Paladin separates owned items', () => {
  const mysteries = item('celestial-of-mysteries');
  assert.equal(mysteries.level, 90);
  assert.deepEqual(mysteries.boosts.map(boost => [boost.kind, boost.percent]), [
    ['damageToTagged', 40], ['classPoints', 40], ['reputation', 40],
  ]);
  assert.match(farmBoost(mysteries).join(' '), /Elemental, Human/);
  const celestial = route(mysteries.id);
  assert.equal(amounts(celestial.directMaterials)['infernal-down'], 50);
  const totals = amounts(celestial.materialPlan.materials);
  assert.equal(totals['infernal-down'], undefined);
  assert.equal(totals['eudae-metanoia'], 150);
  assert.equal(totals['avatar-of-time-s-hand'], 50);
  assert.equal(totals.nightstar, 50);
  assert.equal(totals['gold-voucher-500k'], 35);
  assert.equal(celestial.materialPlan.equivalentCosts[0].total, 17500000);
  assert.equal(celestial.materialTotalsComplete, false);

  const paladin = item('classic-hollowborn-paladin-armor');
  assert.equal(paladin.level, 65);
  assert.deepEqual(paladin.boosts.map(boost => [boost.percent, boost.targets]), [[25, ['Human']]]);
  const summoning = route(paladin.id);
  assert.deepEqual(amounts(summoning.directMaterials), { 'shadow-seal': 1, 'human-soul': 50 });
  assert.match(summoning.description, /cấp 100/);
});

test('Chaos Avenger purchases and their one-time shared unlock are distinct', () => {
  const ids = byRoute('chaos-shop');
  assert.equal(ids.length, 7);
  for (const id of ids) {
    const shop = route(id);
    assert.equal(shop.method, 'Shop');
    assert.equal(shop.mapCommand, '/join championdrakath');
    assert.equal(shop.completionTasks[0].quest, null);
    assert.equal(shop.completionTasks[0].purchase.amount, 0);
    assert.equal(shop.ingredientApplicability.directMaterials, 'not_applicable');
    assert.equal(shop.directMaterials.length, 0);
    assert.deepEqual(shop.questGraph.map(({ questId, role }) => [questId, role]),
      [['hero-s-quests:chaos-avenger-class', 'unlockCondition']]);
    assert.equal(item(id).boostReviewStatus, 'unverified');
  }
});

test('Legion Exercise uses one attempt worth of ingredients and retains random reward semantics', () => {
  const id = 'corrupted-dragon-slayer';
  assert.equal(item(id).level, 30);
  const legion = route(id);
  assert.deepEqual(amounts(legion.directMaterials), { 'soul-scythe': 1, 'frostbit-skull': 15, 'potent-viper-s-blood': 1 });
  assert.equal(legion.materialTotalsComplete, false);
  assert.equal(legion.materialPlan.gaps[0].reason, 'UNVERIFIED_YIELD');
  const [task] = mainWorkflowTasks(legion, registry);
  assert.equal(task.location.includes('Underworld'), true);
  assert.equal(task.ownedItems[0].name, 'Undead Champion (Armor)');
  assert.ok(task.randomRewards.some(reward => reward.wikiUrl === item(id).wikiUrl));
  assert.equal(task.numberOfRuns, undefined);
});

test('Crystal Phoenix rewards use alternative routes with independent costs', () => {
  const id = 'crystal-phoenix-blade-of-nulgath';
  const [merge, quest] = item(id).acquisitionRoutes;
  assert.equal(merge.id, 'wiki-location');
  assert.equal(merge.method, 'Merge');
  assert.equal(merge.mapCommand, '/join nostalgiaquest');
  assert.deepEqual(amounts(merge.directMaterials), { 'dual-crystal-phoenix-blade-of-nulgath': 1 });
  assert.equal(merge.ingredientApplicability.questIngredients, 'not_applicable');
  assert.equal(mainWorkflowTasks(merge, registry).length, 0);
  assert.match(merge.completionTasks[0].preconditions[0], /Golden 8th Birthday Candle/);
  assert.equal(quest.method, 'Quest');
  assert.equal(quest.directMaterials.length, 7);
  const [task] = mainWorkflowTasks(quest, registry);
  assert.ok(task.rewardChoices.some(reward => reward.wikiUrl === item(id).wikiUrl));
  assert.match(quest.description, /Unidentified 13/);
  assert.ok(!quest.directMaterials.some(row => row.itemId === 'the-contract-of-nulgath'));
});
