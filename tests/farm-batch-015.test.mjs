import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const { records } = read('content-sources/farm/source-recovery/batch-015.json');
const { items } = read('src/content/farm/catalog-v2.generated.json');
const { quests } = read('src/content/farm/quest-workflows.generated.json');
const item = id => items.find(entry => entry.id === id);
const main = id => item(id).acquisitionRoutes.find(route => route.id === 'wiki-location');
const quantities = rows => Object.fromEntries(rows.map(row => [row.itemId, row.quantity]));

test('all five newly verified equipped boosts match their exact targets and source hashes', () => {
  const verified = records.filter(record => record.boost);
  assert.equal(verified.length, 5);
  for (const record of verified) {
    const target = item(record.id);
    assert.equal(target.boostReviewStatus, 'verified');
    assert.deepEqual(target.boosts.map(boost => boost.kind), record.boost.kinds);
    for (const boost of target.boosts) {
      assert.equal(boost.percent, record.boost.percent);
      assert.deepEqual(boost.targets, record.boost.targets);
      assert.equal(boost.scope, 'equipped');
      assert.equal(boost.source, record.url);
      assert.equal(boost.sourceHash, record.sha256);
    }
  }
  const none = records.filter(record => item(record.id).boostReviewStatus === 'none');
  assert.deepEqual(none.map(record => record.id), ['candy-corn-crusher']);
});

test('Light Merge totals retain the material identity and quantity at each weapon tier', () => {
  const bow = main('blinding-bow-of-destiny');
  assert.deepEqual(quantities(bow.materialPlan.materials), {
    'basic-weapon-kit': 1, 'sanctified-silver-of-destiny': 1, 'undead-energy': 17,
    'spirit-orb-misc': 13, 'loyal-spirit-orb': 4, 'brilliant-aura': 1,
    'advanced-weapon-kit': 1, 'ultimate-weapon-kit': 1,
  });
  assert.equal(quantities(main('blinding-blade-of-destiny').materialPlan.materials)['brilliant-aura'], 2);
  assert.equal(quantities(main('blinding-scythe-of-destiny').materialPlan.materials)['undead-energy'], 10);
  assert.equal(quantities(main('blinding-mace-of-destiny').materialPlan.materials)['bright-aura'], 2);
  assert.equal(bow.materialTotalsComplete, false);
  assert.deepEqual(bow.questWorkflowIds, []);
  assert.equal(bow.ingredientApplicability.questIngredients, 'not_applicable');
  assert.ok(bow.guidePaths[0].steps.some(step => step.title === 'Ultimate Weapon Kit Construction'));
});

test('all four gated Book of Lore purchases are separate from merge consumption', () => {
  for (const { id } of records.filter(record => record.id.startsWith('blinding-'))) {
    const [merge, shop] = item(id).acquisitionRoutes;
    assert.equal(merge.method, 'Merge');
    assert.equal(shop.id, 'book-of-lore');
    assert.equal(shop.method, 'Shop');
    assert.deepEqual(shop.purchase, { amount: 0, currency: 'ACs' });
    assert.match(shop.prerequisites[0].value, /Get Your Blinding Light of Destiny/);
    assert.equal(shop.ingredientApplicability.directMaterials, 'not_applicable');
    assert.equal(shop.materialTree, undefined);
    assert.equal(shop.directMaterials, undefined);
    assert.equal(shop.questWorkflowIds, undefined);
    assert.match(shop.completionTasks[0].shopAccess, /Get Your Blinding Light of Destiny/);
  }
});

test('direct exchange and nested material totals preserve the source conflict and alternatives', () => {
  const pvp = main('behemoth-blade-of-shadow');
  assert.equal(quantities(pvp.directMaterials)['combat-trophy'], 500);
  assert.deepEqual(quantities(pvp.materialPlan.materials), { 'combat-trophy': 600 });
  const bane = main('broadsword-of-bane');
  assert.equal(quantities(bane.directMaterials)['dark-spirit-orb'], 20);
  assert.equal(quantities(bane.materialPlan.materials)['corrupt-spirit-orb'], 6);
  assert.ok(bane.materialPlan.gaps.some(gap => gap.reason === 'SOURCE_CONFLICT'));
  assert.equal(bane.materialTotalsComplete, false);
  for (const id of ['blood-ranger-cape', 'blood-ranger-morph', 'blood-ranger-quiver']) {
    const route = main(id);
    assert.equal(route.mapCommand, '/join underworld');
    assert.equal(route.materialPlan.materials.length, 5);
    assert.equal(route.materialTotalsComplete, false);
  }
  const candy = main('candy-corn-crusher');
  assert.equal(quantities(candy.directMaterials)['gold-voucher-25k'], 4);
  assert.equal(quantities(candy.materialPlan.materials).gold, 100000);
  assert.equal(quantities(candy.materialPlan.materials)['gold-voucher-25k'], undefined);
  assert.equal(candy.materialPlan.materials.filter(row => row.monster).length, 4);
});

test('acquisition gates, base item level and choice rewards remain distinct', () => {
  const vordred = main('awakened-vordred');
  assert.equal(item('awakened-vordred').level, 60);
  assert.equal(vordred.mapCommand, '/join moreskulls');
  assert.ok(!JSON.stringify(vordred).includes('grimskull-noxus-quests:lich-class'));
  assert.match(vordred.completionTasks[0].preconditions.join(' '), /It Takes Two to Tango.*hoặc/);
  const awe = main('awethur-s-accoutrements');
  assert.deepEqual(awe.completionTasks[0].preconditions, ['Find the Runes!', 'Rank 6 Blade of Awe']);
  assert.equal(awe.ingredientApplicability.directMaterials, 'not_applicable');
  const pet = main('bright-paragon-pet');
  assert.deepEqual(pet.purchase, { amount: 2000, currency: 'ACs' });
  assert.equal(item('bright-paragon-pet').availability, 'rare');
  for (const id of ['celestial-commander-s-hat', 'celestial-commander-s-back-blade']) {
    const route = main(id);
    const quest = quests[route.questWorkflowIds[0]];
    assert.ok(quest.rewardChoices.some(reward => reward.wikiUrl === item(id).wikiUrl));
    assert.ok(quest.requirements.includes('Must be Level 80.'));
    assert.equal(item(id).level, null);
    assert.equal(route.materialPlan.materials.length, 8);
    assert.ok(route.materialPlan.materials.every(row => row.monster && row.map));
    assert.equal(route.materialPlan.materials.find(row => row.monster === 'Nightbane').map, '/join voidnightbane');
  }
});

test('all twenty local artwork files match their exact Wiki page and registry hash', () => {
  for (const record of records) {
    const asset = item(record.id).imageEvidence;
    assert.equal(asset.source, record.url);
    assert.equal(asset.usageStatus, 'approved');
    assert.equal(asset.verificationStatus, 'verified');
    assert.equal(createHash('sha256').update(readFileSync('public' + asset.path)).digest('hex'), asset.fileHash);
    assert.ok(readFileSync(record.path, 'utf8').includes(asset.originalImageUrl));
  }
});
