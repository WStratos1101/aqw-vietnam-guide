import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { planAcquisitions } from '../src/lib/farm-acquisition-plan.mjs';
import { validateMaterials } from '../src/lib/material-requirements.mjs';
import { mainWorkflowTasks } from '../src/lib/farm-workflows.mjs';

const read = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const { items } = read('../src/content/farm/catalog-v2.generated.json');
const registry = read('../src/content/farm/quest-workflows.generated.json');
const source = read('../content-sources/farm/source-recovery/batch-018.json');
const item = id => items.find(item => item.id === id);
const route = id => item(id).acquisitionRoutes[0];
const totals = rows => Object.fromEntries(rows.map(row => [row.itemId, row.quantity]));

test('Batch 018 verifies equipped boosts using the specific item snapshots', () => {
  for (const [id, record] of Object.entries(source.items)) {
    const current = item(id);
    if (!record.boosts) {
      assert.notEqual(current.boostReviewStatus, 'none', id);
      continue;
    }
    assert.equal(current.boostReviewStatus, 'verified', id);
    assert.deepEqual(current.boosts, record.boosts.map(({ needle, ...boost }) => ({
      ...boost, scope: 'equipped', source: record.url, sourceHash: record.sha256,
    })), id);
  }
  assert.deepEqual(item('evolved-primal-orb').boosts.map(boost => boost.kind).sort(),
    ['classPoints', 'experience', 'gold', 'reputation']);
  assert.equal(item('ebony-dragonblade-of-nulgath').availability, 'seasonal');
});

test('Orb turn-ins require one recipe and keep the owned pet and coin outside the consumables', () => {
  for (const family of ['blood', 'hex', 'shadow']) {
    const id = `evolved-${family}-of-nulgath`;
    const data = route(id);
    assert.deepEqual(validateMaterials(data.materialTree), []);
    assert.equal(data.materialTree.requiredChoices, 1);
    assert.equal(data.materialTree.requirements.length, 3);
    assert.equal(data.directMaterials?.length ?? 0, 0);
    const definition = { id, status: 'verified', materialTree: data.materialTree,
      rewards: [{ itemId: id, quantity: 1 }] };
    assert.equal(planAcquisitions([{ itemId: id, quantity: 1 }], { [id]: definition }).gaps[0].reason, 'UNSELECTED_OR');
    for (const [index, option] of data.questOptions.entries()) {
      const quest = registry.quests[option.questId];
      assert.deepEqual(mainWorkflowTasks(data, registry, undefined, option.questId).map(task => task.id), [quest.id]);
      assert.equal(quest.fixedRewards[0].wikiUrl, item(id).wikiUrl);
      assert.equal(quest.ownedItems.length, 3);
      assert.ok(quest.ownedItems.some(row => row.name.toLowerCase() === `evolved ${family} orb`));
      assert.ok(quest.ownedItems.some(row => row.name === 'Platinum Coin of Nulgath: 2500'));
      const selected = planAcquisitions([{ itemId: id, quantity: 1 }], { [id]: definition },
        { choices: { [id]: [index] } });
      assert.deepEqual(totals(selected.totals), totals(option.directMaterials));
    }
  }
});

test('seven Merge checks have applicability evidence and no invented quest', () => {
  for (const id of ['dual-fatal-keraunos', 'dual-legion-soul-devourers', 'dual-skullbreaker-s-reaver',
    'eternity-blade', 'evolved-blood-orb', 'evolved-shadow-orb', 'fatal-keraunos']) {
    const data = route(id);
    assert.equal(data.method, 'Merge');
    assert.equal(data.ingredientApplicability.questIngredients, 'not_applicable');
    assert.ok(data.sources.some(row => row.url === data.ingredientApplicability.source));
    assert.deepEqual(data.questWorkflowIds, []);
    assert.ok(data.directMaterials.length);
  }
});

test('Eternity quest rewards the equipment from a separate boss turn-in', () => {
  const data = item('eternity-blade').acquisitionRoutes;
  assert.deepEqual(data.map(row => row.id), ['wiki-location', 'zoshi-quest']);
  const [quest] = mainWorkflowTasks(data[1], registry);
  assert.equal(quest.npc, 'Zoshi');
  assert.equal(quest.rows[0].quantity, 1);
  assert.notEqual(quest.rows[0].itemId, 'eternity-blade');
  assert.equal(quest.rows[0].monster.split(', ').length, 10);
  assert.equal(quest.fixedRewards[0].wikiUrl, item('eternity-blade').wikiUrl);
});

test('merge chains aggregate intermediate equipment once and preserve the directly payable recipe', () => {
  assert.deepEqual(totals(route('fatal-keraunos').materialPlan.materials),
    { 'dage-s-favor': 1500, 'obsidian-rock': 333, 'solidified-soul': 333 });
  assert.deepEqual(totals(route('dual-fatal-keraunos').materialPlan.materials),
    { 'dage-s-favor': 2000, 'obsidian-rock': 444, 'solidified-soul': 444 });
  assert.equal(totals(route('dual-fatal-keraunos').directMaterials)['fatal-keraunos'], 1);
  assert.deepEqual(totals(route('dual-skullbreaker-s-reaver').materialPlan.materials), { 'especially-unbroken-skull': 40 });
  for (const [id, ezrajal, warden, engineer] of [
    ['exalted-apotheosis', 24, 24, 16],
    ['dual-exalted-apotheosis', 38, 38, 30],
  ]) {
    const data = route(id);
    assert.deepEqual(totals(data.materialPlan.materials), {
      'ezrajal-insignia': ezrajal, 'warden-insignia': warden, 'engineer-insignia': engineer,
      'exalted-node': 600, 'exalted-relic-piece': 10, 'exalted-artillery-shard': 10, 'exalted-forgemetal': 10,
    });
    assert.deepEqual(data.farmModes[0].questRuns, { 'sir-cole-s-quests:ultra-ezrajal': ezrajal,
      'sir-cole-s-quests:ultra-warden': warden, 'sir-cole-s-quests:ultra-engineer': engineer });
  }
});

test('Ebony has two independent providers and only one sword per turn-in', () => {
  const data = route('ebony-dragonblade-of-nulgath');
  assert.equal(data.questOptions.length, 2);
  assert.equal(data.farmTasks.some(task => task.id === 'reviewed-acquire'), false);
  assert.deepEqual(validateMaterials(data.materialTree), []);
  for (const option of data.questOptions) {
    const [quest] = mainWorkflowTasks(data, registry, undefined, option.questId);
    assert.equal(quest.rows.length, 7);
    assert.equal(quest.fixedRewards.length, 0);
    assert.equal(quest.rewardChoices.length, 2);
    assert.ok(quest.rewardChoices.some(row => row.wikiUrl === item('ebony-dragonblade-of-nulgath').wikiUrl));
  }
});
