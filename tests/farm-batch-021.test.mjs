import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { mainWorkflowTasks } from '../src/lib/farm-workflows.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const catalog = read('../src/content/farm/catalog-v2.generated.json');
const registry = read('../src/content/farm/quest-workflows.generated.json');
const review = read('../content-sources/farm/source-recovery/batch-021.json');
const item = id => catalog.items.find(entry => entry.id === id);
const route = id => item(id).acquisitionRoutes[0];

test('verified boosts keep the equipped scope and exact variants', () => {
  const ids = Object.keys(review.items).filter(id => review.items[id].boosts);
  assert.equal(ids.length, 12);
  assert.deepEqual(item('infernal-flame-khopesh').boosts[0].targets, ['Elemental']);
  assert.equal(item('infernal-flame-pyromancer').boosts[0].kind, 'damageToAll');
  for (const id of ids) {
    const evidence = review.items[id];
    assert.equal(item(id).boostReviewStatus, 'verified');
    assert.deepEqual(item(id).boosts, evidence.boosts.map(boost => ({
      ...boost, source: evidence.url, sourceHash: evidence.sourceHash, scope: 'equipped',
    })));
  }
  for (const id of ['infernal-flame-hood', 'legion-forge-visor', 'kathool-adept']) {
    assert.equal(item(id).boostReviewStatus, 'unverified');
  }
});

test('FireAvatar flow exposes daily Insignia and Favor counts with separate Merge costs', () => {
  for (const [id, [insignia, favor]] of Object.entries(review.fireAvatarShop.costs)) {
    const current = route(id);
    assert.equal(item(id).availability, 'available');
    assert.equal(current.method, 'Merge');
    assert.equal(current.ingredientApplicability.questIngredients, 'not_applicable');
    assert.deepEqual(current.directMaterials.map(row => row.quantity), [insignia, favor]);
    const mode = current.farmModes.find(mode => mode.id === 'insignia');
    assert.deepEqual(mode.materials.map(row => [row.name, row.quantity]), [
      ['Ultra Avatar Tyndarius Defeated', insignia / 2],
      ['Onslaught Defeated', favor * 6], ['Elemental Defeated', favor * 6],
    ]);
    assert.deepEqual(mainWorkflowTasks(current, registry, 'insignia').map(task => [task.quest, task.numberOfRuns]), [
      ['Ultra Avatar Tyndarius', insignia / 2], ["Avatar's Rage", favor],
    ]);
  }
});

test('Legion Forge Visor uses one choice within three turns of Let it Burn', () => {
  const visor = route('legion-forge-visor');
  assert.equal(visor.method, 'Merge');
  assert.equal(visor.ingredientApplicability.questIngredients, 'not_applicable');
  assert.deepEqual(visor.questWorkflowIds, []);
  assert.deepEqual(visor.directMaterials.map(row => [row.name, row.quantity]), [
    ['Legion Undead Visor', 1], ['Soul Essence', 3],
  ]);
  assert.deepEqual(visor.materialPlan.materials.map(row => [row.name, row.quantity]), [
    ["Grrberus' Flame", 3], ['Soul Sand', 9],
  ]);
  assert.equal(visor.materialTotalsComplete, false);
  assert.match(visor.prerequisites.at(-1).value, /Legion Bonfire/);
  assert.equal(route('legion-dragonblade-of-nulgath').questFinishIds.length, 0);
});

test('Kathool keeps the source OR gate and King’s Echo keeps the shop unlock', () => {
  const kathool = route('kathool-adept');
  const call = registry.quests[kathool.questFinishIds[0]];
  assert.deepEqual(call.dependencies, []);
  assert.deepEqual(call.dependencyChoices[0].questNames, ['Bottom Feeder', 'Top of the Food Chain']);
  assert.equal(kathool.materialTotalsComplete, false);
  const king = route('king-s-echo');
  assert.equal(king.method, 'Shop');
  assert.equal(item('king-s-echo').level, 80);
  assert.ok(king.prerequisites.some(gate => gate.value.includes('Echo of the King')));
});

test('Lae variants record when they are selected rewards', () => {
  for (const id of ['hollowborn-omega-blades', 'hollowborn-omega-sword', 'hollowborn-omega-swords',
    'hollowborn-wings-of-chaos', 'idle-hollowborn-envoy-of-chaos']) {
    const record = route(id);
    assert.match(record.description, /^Gặp Lae .* Chọn /);
    assert.ok(registry.quests[record.questFinishIds[0]].rewardChoices.some(reward => reward.wikiUrl === item(id).wikiUrl));
  }
  assert.match(route('hollowborn-shadow-of-fate').description, /Nhận Hollowborn Shadow of Fate/);
});
