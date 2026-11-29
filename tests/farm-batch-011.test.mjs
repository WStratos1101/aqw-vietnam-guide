import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { farmBoostState, guidePaths } from '../src/lib/farm-details.mjs';
import { mainWorkflowTasks } from '../src/lib/farm-workflows.mjs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const { items } = read('src/content/farm/catalog-v2.generated.json');
const registry = read('src/content/farm/quest-workflows.generated.json');
const recovery = read('content-sources/farm/source-recovery/batch-011.json');
const item = id => items.find(entry => entry.id === id);
const route = id => item(id).acquisitionRoutes[0];
const rows = list => list.map(({ name, quantity }) => [name, quantity]);

test('the catalog exposes equipped boosts with exact scopes, and keeps unknown boosts open', () => {
  for (const record of recovery.records) {
    const entry = item(record.id);
    if (record.boosts) {
      assert.equal(entry.boostReviewStatus, 'verified', record.id);
      assert.deepEqual(entry.boosts, record.boosts.map(boost => ({
        ...boost, scope: 'equipped', source: record.url, sourceHash: record.snapshot.sourceHash,
      })));
    } else {
      assert.equal(farmBoostState(entry), 'unverified', record.id);
    }
  }
  assert.equal(item('greatblade-of-the-entwined-eclipse').level, 95);
  assert.ok(item('hollowborn-alignment-aspects').descriptionVi.includes('Xing và Xang'));
});

test('merge recipes retain inputs once and declare quest ingredients inapplicable', () => {
  for (const record of recovery.records.filter(record => record.method === 'Merge')) {
    const entry = route(record.id);
    assert.equal(entry.ingredientApplicability.questIngredients, 'not_applicable');
    assert.deepEqual(entry.questWorkflowIds, []);
    assert.deepEqual(rows(entry.materialTree.requirements), rows(entry.directMaterials));
  }
  const pumpkin = route('headless-pumpkin-blades');
  assert.equal(pumpkin.directMaterials.find(row => row.name === 'Headless Pumpkin Blade').quantity, 1);
  assert.equal(pumpkin.directMaterials.find(row => row.name === 'Overgourd Seed').quantity, 15);
  assert.equal(guidePaths(route('golden-hanzo-void'))[0].id, 'nulgath-diamond-shop');
});

test('quest graph uses only direct turn-in inputs and preserves reward types and owned gates', () => {
  for (const record of recovery.records.filter(record => record.method === 'Quest')) {
    const entry = route(record.id);
    const quest = registry.quests[record.questId];
    assert.equal(mainWorkflowTasks(entry, registry).filter(task => task.id === quest.id).length, 1);
    assert.equal(entry.questGraph.filter(node => node.role === 'directAcquisition').length, 1);
    assert.deepEqual(rows(entry.materialTree.requirements), rows(quest.rows));
    assert.deepEqual(rows(entry.directMaterials), rows(quest.rows));
    assert.equal(quest[record.rewardKind].find(reward => reward.wikiUrl === record.url).quantity, 1);
    assert.equal(entry.materialTotalsComplete, false);
  }
  const frost = registry.quests[route('frost-spiritreaver-s-cloak').questWorkflowIds[0]];
  assert.deepEqual(rows(frost.rows), [['Ice Needle', 30], ['Northern Crown', 1], ['Ice Diamond', 3]]);
  assert.deepEqual(rows(frost.fixedRewards), [['Ice-Ninth', 1]]);
  assert.equal(frost.rewardChoices.length, 3);
  assert.equal(frost.ownedItems.length, 2);
  assert.deepEqual(rows(route('fiend-of-light').directMaterials), [['Crystallized Memory', 10]]);
  assert.equal(item('fiendlord-s-claymore').availability, 'rare');
  assert.match(route('fiendlord-s-claymore').description, /14\/07\/2020/);
  assert.equal(route('hollowborn-alignment-aspects').directMaterials.find(row => row.name === 'Trace of Chaos').quantity, 13);
});
