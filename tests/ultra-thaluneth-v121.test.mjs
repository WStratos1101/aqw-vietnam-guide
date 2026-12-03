import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { build } from 'esbuild';

const compiled = await build({
  stdin: {contents: "export * from './src/content/ultra/thaluneth-strategy'; export * from './src/features/ultra/thaluneth-tactics';", resolveDir:process.cwd(), loader:'ts'},
  bundle:true, write:false, platform:'node', format:'esm',
});
const { fighters, strategies, planFor, checkZone, choirDps, verifiedRotation, mechanics, choir, focusFor, clock } =
  await import('data:text/javascript;base64,' + Buffer.from(compiled.outputFiles[0].text).toString('base64'));

test('five distinct teams have current Class Codex combos and legal variants', () => {
  const signatures = [];
  for (const [strategy, {teams}] of Object.entries(strategies)) {
    assert.equal(teams.length, strategy === "survival" ? 3 : 2);
    for (const team of teams) {
      const variants = team.slots.reduce((groups, slot) => groups.flatMap(group => slot.map(id => [...group,id])), [[]]);
      signatures.push(team.slots.map(slot => slot[0]).join());
      for (const ids of variants) {
        assert.equal(new Set(ids).size, 4);
        assert.equal(ids.includes("hunter"), team.id === "nameless-hunter");
        for (const phase of [0,1,2]) {
          const { rows, zoneOrder, focusOrder } = planFor(strategy, ids, phase);
          assert.equal(new Set(zoneOrder).size, 3);
          assert.equal(new Set(focusOrder).size, 3);
          assert.equal(rows.every(row => row.action.length===4), true);
          assert.equal(rows.some(row => row.event.includes('Catastrophe')), phase===2);
          assert.equal(rows.some(row => row.event==='Extinction of Humanity'), phase===2);
        }
      }
    }
  }
  assert.equal(new Set(signatures).size, 5);
  const catalog = JSON.parse(fs.readFileSync('src/content/classes/catalog.json', 'utf8'));
  const portraits = JSON.parse(fs.readFileSync('src/content/classes/portraits.json', 'utf8'));
  for (const hero of Object.values(fighters)) {
    if (hero.slug === "aegirs-unnamed-hunter") continue; // The dedicated ANH test checks project artwork and rotation.
    const profile = catalog.find(profile => profile.slug === hero.slug);
    const portrait = portraits.find(portrait => portrait.id === profile?.image);
    assert.ok(portrait && fs.existsSync('public' + portrait.imagePath), hero.name);
    const body = JSON.parse(fs.readFileSync('public/content/classes/' + hero.slug + '.json', 'utf8'));
    for (const id of new Set([hero.combo,hero.lateCombo])) {
      const rotation = verifiedRotation(body,id);
      assert.ok(rotation, hero.name);
      assert.ok(rotation.steps.every(skill => skill.verificationStatus === 'verified' && skill.iconAsset?.verificationStatus === 'verified'));
      const unverified = body.skills.map(skill => skill.id === rotation.steps[0].id ?
        { ...skill, verificationStatus: 'unverified' } : skill);
      assert.equal(verifiedRotation({ ...body, skills: unverified }, id), undefined);
    }
  }
});

test('variant and phase plans carry real mechanics with no invented first boss activation', () => {
  const base = planFor('survival',['avenger','paladin','order','revenant'],0);
  const alt = planFor('survival',['avenger','light','stone','void'],2);
  assert.notEqual(base.ally(2),alt.ally(2));
  assert.deepEqual(base.focusOrder.map(i => base.team[i].name),['Chaos Avenger','ArchPaladin','Lord of Order']);
  assert.deepEqual([focusFor('avenger').duration,focusFor('avenger').cooldown],[4,15]);
  assert.deepEqual([focusFor('paladin').duration,focusFor('paladin').cooldown],[6,20]);
  assert.ok(clock.hunter * 3 > clock.equation);
  assert.match(base.rows[1].timing,/^8 giây hồi chiêu$/);
  assert.match(alt.rows[6].timing,/^C\+18s, rồi mỗi 18s$/);
});

test('Zone cases and simplified choir break-even check use the V12 data', () => {
  assert.equal(mechanics.zone.glowDurationSeconds,4);
  assert.equal(mechanics.zone.cooldownSeconds,29);
  assert.equal(mechanics.zone.checksPositionAndStatusAt,'glow-end');
  const hero = (inside,status) => ({inside,status});
  assert.equal(checkZone([hero(true,'clean'),hero(true,'dead')]),true);
  assert.equal(checkZone([hero(false,'clean')]),false);
  assert.equal(checkZone([hero(true,'clean'),hero(true,'ones')]),false);
  assert.equal(checkZone([hero(true,'ones')]),false);
  assert.equal(checkZone([hero(true,'call')]),false);
  assert.equal(choir.maxHp,300000);
  assert.deepEqual(choirDps,[
    {resistance:25,damage:400000,dps:22222},
    {resistance:33,damage:447761,dps:24876},
  ]);
  assert.equal(choir.nuke.bossSupport.healHp,1000000);
});
