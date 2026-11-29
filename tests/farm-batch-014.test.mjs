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

test('final merge merchants and access gates come from the correct shop and map', () => {
  for (const [id, npc] of [['algie-s-bow', 'Re (NPC)'], ['ancient-shogun-helm', 'Dilligas'],
    ['ancient-shogun-back-arms', 'Dilligas'], ['archangel-of-mysteries', 'Arthelyn (NPC)'],
    ['archfiend-enchanted-orbs', 'Lae']]) {
    assert.equal(route(id).npc, npc);
    assert.equal(route(id).completionTasks[0].npc, npc);
  }
  const bow = route('algie-s-bow');
  assert.deepEqual(bow.completionTasks[0].preconditions, ['Hoàn thành Mahapadma.', 'Nhân vật cấp 80 trở lên.']);
  assert.equal(bow.directMaterials[0].quantity, bow.insigniaSources[0].rewardQuantity);
  assert.equal(bow.insigniaSources[0].repeatability, 'weekly');
  const armor = route('archangel-of-mysteries');
  assert.deepEqual(armor.completionTasks[0].preconditions, ['Hoàn thành Azalith the Disavowed.']);
  assert.ok(armor.questGraph.some(node => node.questId === 'aranx-s-quests:azalith-the-disavowed' && node.role === 'unlockCondition'));
});

test('nested Shogun Helm merges consume each intermediate once from zero inventory', () => {
  const helm = route('ancient-shogun-helm');
  assert.deepEqual(helm.directMaterials.filter(row => row.name.startsWith('Crypt')).map(row => [row.name, row.quantity]),
    [['Crypt Samurai Helmet', 1]]);
  const simplified = rows => Object.fromEntries(rows.map(({ name, quantity }) => [name, quantity]));
  assert.deepEqual(simplified(helm.materialPlan.materials), {
    'Diamond of Nulgath': 190, 'Tainted Gem': 120, 'Dark Crystal Shard': 50, 'Blood Gem of the Archfiend': 10,
  });
  assert.equal(helm.materialTotalsComplete, false);
  assert.deepEqual(mainWorkflowTasks(helm, registry), []);
});

test('Fresh Soul? is a distinct input and ten Lae turn-ins produce both required rewards', () => {
  const orbs = route('archfiend-enchanted-orbs');
  const [quest] = mainWorkflowTasks(orbs, registry);
  assert.equal(quest.quest, "Let's Make a Deal");
  assert.equal(quest.numberOfRuns, 10);
  assert.deepEqual(quest.fixedRewards.map(row => [row.name, row.quantity]), [['Fresh Soul', 10], ['Unidentified 36', 1]]);
  assert.equal(orbs.materialPlan.materials.find(row => row.itemId === 'fresh-soul-question').quantity, 100);
  assert.ok(!orbs.materialPlan.materials.some(row => ['Fresh Soul', 'Unidentified 36'].includes(row.name)));
  assert.ok(!orbs.materialPlan.gaps.some(gap => gap.reason === 'DEPENDENCY_CYCLE'));
  assert.equal(orbs.materialTotalsComplete, false);
  assert.equal(JSON.stringify(registry), frozen);
});

test('quest maps and item base levels remain distinct from character unlock requirements', () => {
  assert.equal(route('adept-of-awe').mapCommand, '/join museum');
  assert.equal(route('astral-mantle').mapCommand, '/join archmage');
  assert.equal(item('astral-mantle').level, null);
  assert.equal(item('archmage-class').rarity, null);
  const avatar = route('avatar-of-death-s-scythe');
  assert.equal(avatar.mapCommand, '/join lostruinswar');
  assert.deepEqual(avatar.directMaterials.map(row => [row.name, row.quantity, row.monster, row.map]),
    [['Energy of Death', 500, 'Underworld Hound (1)', '/join lostruinswar']]);
  assert.ok(items.every(entry => entry.membership === 'non-member' && entry.fieldEvidence.membership === entry.wikiUrl));
});
