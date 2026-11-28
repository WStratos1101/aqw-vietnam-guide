import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyBatch013FarmRecovery } from '../scripts/lib/farm-batch013-recovery.mjs';
import { mainWorkflowTasks, sumMaterials } from '../src/lib/farm-workflows.mjs';

const read = path => JSON.parse(readFileSync(path));
const source = read('content-sources/farm/source-recovery/batch-013.json');
const registry = read('src/content/farm/quest-workflows.generated.json');
const existingQuests = structuredClone(registry.quests);
const ids = new Set(source.records.map(record => record.id));
const items = read('src/content/farm/catalog-v2.generated.json').items.filter(item => ids.has(item.id));
applyBatch013FarmRecovery(items, registry, source);
const item = id => items.find(entry => entry.id === id);
const route = id => item(id).acquisitionRoutes[0];

test('Raask quest uses a temporary kill input and random reward with unknown odds', () => {
  const battleMage = route('void-battlemage');
  const tasks = mainWorkflowTasks(battleMage, registry);
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].id, 'raask-s-quests:the-flame-dragon');
  assert.equal(tasks[0].map, '/join lairattack');
  assert.deepEqual(tasks[0].requirements, ['Must have completed The Dragon Defender.']);
  assert.equal(tasks[0].rows[0].temporary, true);
  assert.deepEqual(sumMaterials(tasks), []);
  assert.equal(tasks[0].fixedRewards.length, 0);
  const armor = tasks[0].randomRewards.find(row => row.name === 'Void BattleMage');
  assert.ok(armor);
  assert.equal(armor.dropRate, undefined);
  for (const [id, quest] of Object.entries(existingQuests)) assert.deepEqual(registry.quests[id], quest, id);
});

test('Sacrifice payment uses one branch and Oversoul rewards stay choices', () => {
  const light = route('void-light-of-destiny');
  assert.equal(light.materialTree.kind, 'anyOf');
  assert.equal(light.questOptions.length, 2);
  for (const option of light.questOptions) {
    assert.equal(option.directMaterials.find(m => m.name === 'Void Aura').quantity, 6);
    assert.equal(option.directMaterials.length, 7);
    assert.ok(!option.directMaterials.some(m => /Light of Destiny/.test(m.name)));
  }
  for (const id of ['undeathly-soulreaper-of-nulgath', 'void-soul-of-nulgath']) {
    const selected = route(id);
    assert.equal(selected.mapCommand, '/join fiendshard');
    assert.ok(registry.quests[selected.questFinishIds[0]].rewardChoices.some(reward => reward.wikiUrl === item(id).wikiUrl));
    assert.equal(selected.materialTotalsComplete, false);
  }
});

test('compiled War recipes preserve one base blade and the exact boost targets', () => {
  for (const [type, target] of [['courage', 'Undead'], ['speed', 'Human']]) {
    const single = `war-blade-of-${type}`;
    const dual = `war-blades-of-${type}`;
    assert.deepEqual(item(dual).boosts[0].targets, [target]);
    assert.equal(route(single).directMaterials.find(m => m.name === 'Malgor Insignia').quantity, 7);
    assert.equal(route(dual).directMaterials.length, 2);
    assert.equal(route(dual).directMaterials.find(m => m.name === item(single).name).quantity, 1);
    assert.equal(route(dual).directMaterials.find(m => m.name === 'Elemental Core').quantity, 3);
  }
  assert.equal(item('stare-of-greed').boosts[0].kind, 'gold');
  assert.equal(item('stonecrusher-merge').boostReviewStatus, 'unverified');
  assert.equal(route('undead-spawn-minion').ingredientApplicability.questIngredients, 'not_applicable');
});
