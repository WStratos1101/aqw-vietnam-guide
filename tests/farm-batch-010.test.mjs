import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyBatch010FarmRecovery } from '../scripts/lib/farm-batch010-recovery.mjs';

const read = path => JSON.parse(readFileSync(path));
const source = read('content-sources/farm/source-recovery/batch-010.json');
const registry = read('src/content/farm/quest-workflows.generated.json');
const targetIds = new Set(source.records.map(record => record.id));
const { items: catalog } = read('src/content/farm/catalog-v2.generated.json');
const items = structuredClone(catalog.filter(item => targetIds.has(item.id)));
const registryBefore = JSON.stringify(registry);
applyBatch010FarmRecovery(items, registry, source);
const item = id => items.find(candidate => candidate.id === id);

test('exact item boost, conditional availability and merge applicability', () => {
  assert.equal(items.filter(item => item.boostReviewStatus === 'verified').length, 19);
  assert.equal(items.filter(item => item.availability === 'pseudo-rare').length, 5);
  assert.deepEqual(item('enchanted-kisshoten-naginata').boosts[0].targets, ['Dragon']);
  assert.deepEqual(item('fabled-doom-blade').boosts[0].targets, ['Human']);
  assert.equal(item('empowered-evolved-blood').boosts.find(b => b.kind === 'classPoints').percent, 25);
  assert.notEqual(item('evolved-leprechaun-merge').boostReviewStatus, 'none');
  for (const record of source.records.filter(r => r.mergeShop)) {
    const route = item(record.id).acquisitionRoutes.find(r => r.id === record.routeId);
    assert.equal(route.ingredientApplicability.questIngredients, 'not_applicable');
    assert.ok(route.directMaterials.length > 0);
  }
});

test('existing quest cost stays separate from owned gates and shared reward choices', () => {
  assert.equal(JSON.stringify(registry), registryBefore);
  for (const record of source.records.filter(r => r.questId)) {
    const route = item(record.id).acquisitionRoutes.find(r => r.id === record.routeId);
    const quest = registry.quests[record.questId];
    assert.deepEqual(route.directMaterials, quest.rows);
    assert.equal(route.directMaterials.filter(row => row.name === 'Nulgath Insignia').length, 1);
    assert.equal(route.directMaterials.find(row => row.name === 'Nulgath Insignia').quantity, 25);
    assert.equal(route.questGraph.filter(node => node.role === 'directAcquisition').length, 1);
    assert.equal(route.materialTotalsComplete, false);
  }
  const quest = registry.quests['nulgath-s-quests:empowered-prismatic-manslayers'];
  assert.equal(quest.rewardChoices.length, 2);
  assert.equal(quest.fixedRewards.length, 0);
});
