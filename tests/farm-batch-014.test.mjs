import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyBatch014FarmRecovery } from '../scripts/lib/farm-batch014-recovery.mjs';
import { mainWorkflowTasks, sumMaterials } from '../src/lib/farm-workflows.mjs';

const read = file => JSON.parse(readFileSync(file));
const recovery = read('content-sources/farm/source-recovery/batch-014.json');
const registry = read('src/content/farm/quest-workflows.generated.json');
const frozen = JSON.stringify(registry);
const ids = new Set(recovery.records.map(record => record.id));
const items = read('src/content/farm/catalog-v2.generated.json').items.filter(item => ids.has(item.id));
applyBatch014FarmRecovery(items, registry, recovery);
const item = id => items.find(record => record.id === id);
const route = id => item(id).acquisitionRoutes[0];

test('Adept offers are 0 AC and the story stops at the exact Artifact Hunting gate', () => {
  for (const id of ['adept-of-awe', 'adept-of-awe-battle-armblades']) {
    const selected = route(id);
    assert.deepEqual(selected.purchase, { amount: 0, currency: 'ACs' });
    assert.deepEqual(selected.questFinishIds, ['trissa-s-quests:artifact-hunting']);
    assert.equal(selected.questWorkflowIds.length, 6);
    assert.ok(selected.questWorkflowIds.every(quest => !/have-in-store|awe-scention/.test(quest)));
    assert.equal(selected.ingredientApplicability.directMaterials, 'not_applicable');
    assert.equal(selected.materialTree, null);
    assert.ok(mainWorkflowTasks(selected, registry).some(task => task.quest === 'Artifact Hunting'));
  }
});

test('Lumina Elementi keeps Valiance and Elysium separate at one each', () => {
  const selected = route('astral-mantle');
  const boosts = rows => rows.filter(row => ['Valiance', 'Elysium'].includes(row.name))
    .map(row => [row.name, row.quantity]).sort();
  for (const rows of [selected.directMaterials, selected.materialTree.requirements, selected.materialPlan.materials])
    assert.deepEqual(boosts(rows), [['Elysium', 1], ['Valiance', 1]]);
  assert.equal(new Set(selected.materialTree.requirements.slice(0, 2).map(row => row.itemId)).size, 2);
  assert.equal(JSON.stringify(registry), frozen);
});

test('Arch DoomKnight co-rewards share one turn-in and the armor has its own boost value', () => {
  const armor = route('arch-doomknight');
  const helm = route('arch-doomknight-helm');
  const open = route('arch-doomknight-open-helm');
  const task = registry.quests[armor.questFinishIds[0]];
  assert.equal(task.fixedRewards.length, 3);
  assert.equal(helm.questFinishIds[0], task.id);
  assert.equal(open.questFinishIds[0], task.id);
  assert.deepEqual(sumMaterials([task, task, task]), sumMaterials([task]));
  assert.equal(item('arch-doomknight').boosts[0].percent, 30);
  assert.equal(item('arch-doomknight-helm').boosts[0].percent, 25);
  assert.deepEqual(item('algie-s-bow').boosts[0].targets, ['Human']);
  assert.equal(item('archfiend-doomlord').boosts.length, 5);
  assert.equal(item('archmage-class').boostReviewStatus, 'unverified');
});
