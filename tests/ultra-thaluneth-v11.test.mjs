import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';

const read = path => JSON.parse(readFileSync(path, 'utf8'));
const encounter = read('src/content/ultra/thaluneth-encounter.json');
const balance = read('src/content/ultra/thaluneth-v10-balance.json');
const { choir, mechanics } = balance;
const bundle = await build({
  entryPoints: ['src/features/ultra/thaluneth-choir.ts'],
  bundle: true, write: false, platform: 'node', format: 'esm',
});
const rendered = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));

test('three monotonic HP gates resolve after complete attack events', () => {
  assert.equal(encounter.design.bossMaxHp, 8_000_000);
  assert.equal(encounter.design.playerCount, 4);
  assert.deepEqual(encounter.design.bossShield, { threshold: 150_000, exponent: 0.1 });
  assert.deepEqual(encounter.design.phases.map(p => [p.startHp, p.endHp]), [
    [8_000_000, 5_600_000], [5_600_000, 2_800_000], [2_800_000, 0],
  ]);
  assert.deepEqual(mechanics.transition.gates.map(g => [g.bossHpAtOrBelow, g.success]), [
    [5_600_000, 'phase-2'], [2_800_000, 'phase-3'], [0, 'encounter-complete'],
  ]);
  assert.deepEqual(mechanics.transition.order, [
    'resolve-all-damage-in-event', 'resolve-choir-death-and-remove-owned-effects',
    'evaluate-current-phase-hp-gate', 'arm-evolution-if-choir-alive',
    'otherwise-advance-one-phase-or-complete', 'activate-choir-once-after-successful-transition',
  ]);
  assert.equal(mechanics.transition.irreversible, true);
  assert.equal(mechanics.transition.advancesAtMostOnePhasePerEvent, true);
  assert.equal(mechanics.transition.newlyActivatedChoirAffectedByCompletedEvent, false);
});

test('one Choir per phase, with independent rotation and positioning-only damage eligibility', () => {
  assert.equal(choir.level, 100);
  assert.equal(choir.maxHp, 200_000);
  assert.equal(choir.baseDamageResistancePercent, 25);
  assert.equal(choir.passives['corrupted-covenant'].usesBaseDamageResistance, true);
  assert.equal(choir.passives['corrupted-covenant'].modifiers, undefined);
  assert.deepEqual(choir.lifecycle.activationPhases, [1, 2, 3]);
  assert.equal(choir.lifecycle.startsActive, true);
  assert.equal(choir.lifecycle.requiresSuccessfulTransition, true);
  assert.equal(choir.lifecycle.maxActive, 1);
  assert.equal(choir.lifecycle.maxActivationsPerPhase, 1);
  assert.equal(choir.lifecycle.maxActivationsPerEncounter, 3);
  assert.equal(choir.lifecycle.respawnsWithinPhase, false);
  assert.deepEqual(choir.lifecycle.resetOnActivation, [
    'hp-to-max', 'stacks', 'temporary-effects', 'cooldowns', 'target', 'focus', 'full-stack-timer', 'nuke-timer',
  ]);
  assert.deepEqual(choir.protection, { bossIncomingDamageMultiplier: 0.5, bossTargetable: true, activeWhileChoirAlive: true });
  assert.deepEqual(choir.damageEligibility, {
    position: 'outside-zone', requiresBossFocus: false, requiresLivingTank: false, minimumActivePlayers: null,
  });
  assert.deepEqual(mechanics.rotations.independentControllers, ['boss', 'drowned-choir']);
  assert.equal(mechanics.rotations.bossPausesWhileChoirAlive, false);
  assert.equal(mechanics.rotations.choirNukePausesBoss, false);
  assert.equal(mechanics.zone.cooldownSeconds, 29);
  assert.equal(mechanics.zone.requiredEligiblePlayers, 1);
  assert.equal(mechanics.zone.continuousOccupancySeconds, 4);
  assert.equal(mechanics.zone.deferWindowUntilClearOfPartyWideOnes, true);
  assert.equal(mechanics.zone.pausesCombat, false);
});

test('attack specification produces the 13/14/15 second stack caps', () => {
  assert.equal(rendered.choirCombatSkills.length, 5);
  assert.equal(rendered.choirPassives.length, 3);
  assert.deepEqual(Object.values(choir.attacks).map(a => [a.damage.min, a.damage.max, a.targets]), [
    [400, 550, 1], [500, 700, 1], [550, 750, 1], [650, 900, 2],
  ]);
  assert.ok(Object.values(choir.attacks).every(a => a.damageType === 'Physical Damage' && a.focus === 'respected'));
  assert.deepEqual(rendered.choirBaseline.map(a => a.second), [1, 2, 3, 4, 5, 7, 8, 9, 10, 12, 13, 14, 15]);
  assert.deepEqual(rendered.choirFullStack.map(a => [a.name, a.stacks, a.second]), [
    ['Tidal Momentum', 5, 13], ["Predator's Insight", 3, 14], ['Equation Break', 3, 15],
  ]);
  const equation = choir.attacks['hunters-equation'].effects;
  const migration = choir.attacks['migration-of-the-firstborn'].effects;
  assert.equal(equation["Prey's Smell"].target, 'hit-player');
  assert.equal(migration.Erosion.target, 'hit-player');
  assert.equal(migration['Equation Break'].maxStacksPerCast, 1);
  assert.equal(migration['Abyssal Precision (Crit Damage)'].requiresPreySmellStacks, 2);
  assert.equal(migration['Abyssal Precision (Hit Chance)'].requiresPreySmellStacks, 3);
  for (const value of ['+33% Damage Resistance', '+8% Haste', '+20% Hit Chance', '+11% Crit Chance',
    '+23% Crit Damage', '+3% All Out', '-3% All In']) assert.ok(rendered.choirFullPower.self.includes(value), value);
  assert.equal(rendered.choirFullPower.players, '-6% Damage Resistance, -3% Hit Chance, -7% All Out, -3% Dodge');
});

test('effects stay with their Choir instance and expire on its death', () => {
  assert.deepEqual(choir.effects, {
    lifetime: 'choir-instance', stackDecay: false, refreshRequired: false, nukeConsumesStacks: false,
    removeOwnedEffectsOnDeathFrom: ['self', 'boss', 'affected-players'],
    transferable: false, preserveUnrelatedEffects: true, reverseCompletedDamageOrHealing: false,
  });
  const combat = JSON.stringify(rendered.choirCombatSkills);
  assert.match(combat, /Tồn tại cho đến khi Drowned Choir bị tiêu diệt/);
  assert.match(combat, /Không cộng dồn/);
  assert.doesNotMatch(JSON.stringify(choir), /Shared Burden|Corrupted Hunter|Humanity|hpConsumption|Boss Shield/i);
  assert.doesNotMatch(JSON.stringify([encounter, balance]), /55%|80%|42 giây|300\.000 HP/);
});

test('18-second fixed Choir Nuke snapshots stacks, heals once and keeps combat running', () => {
  const { nuke } = choir;
  assert.equal(choir.objectiveSeconds, 18);
  assert.equal(nuke.triggerSecondsAfterActivation, 18);
  assert.equal(nuke.maxActivationsPerPhase, 1);
  assert.equal(nuke.requiresAlive, true);
  assert.equal(nuke.controller, 'drowned-choir');
  assert.equal(nuke.targets, 'all-active-players');
  for (const flag of ['alwaysHits', 'cannotDodge', 'cannotCrit', 'ignoresFocus', 'ignoresTaunt']) assert.equal(nuke[flag], true);
  assert.deepEqual(nuke.damage, { type: 'True Damage', targetMaxHpPercent: 20, fixed: true });
  assert.equal(nuke.stackRead, 'snapshot-at-activation');
  assert.equal(nuke.consumesStacks, false);
  assert.equal(nuke.dot.trueDamage, false);
  assert.equal(nuke.dot.tickSeconds, 2);
  assert.equal(nuke.dot.damagePerCombinedStack * nuke.dot.maxCombinedStacks, 300);
  assert.deepEqual(nuke.equationBreak, {
    target: 'boss', healHp: 1_000_000, capHealingAtMaxHp: true, scalesWithStacks: false,
    modifiers: { 'Hit Chance': 5, 'Crit Chance': 5 },
  });
  assert.deepEqual(nuke.migration, { phase: 3, delta: 1 });
  assert.deepEqual(choir.timelyClear, { phase: 3, beforeSeconds: 18, migrationDelta: -1 });
  assert.equal(nuke.repeats, false);
  assert.equal(nuke.despawnsChoir, false);
  assert.equal(nuke.pausesBossRotation, false);
});

test('Evolution locks progress, survives Choir death and excludes Extinction of Humanity', () => {
  const evolution = mechanics.evolution;
  assert.equal(evolution.controller, 'boss');
  assert.equal(evolution.trigger, 'reach-current-hp-gate-with-choir-alive');
  assert.equal(evolution.castSeconds, 5);
  assert.equal(evolution.damage, 100_000_000);
  assert.equal(evolution.damageType, 'True Damage');
  assert.equal(evolution.finalPhaseHpLock, 1);
  assert.equal(evolution.lockPendingTransition, true);
  assert.equal(evolution.blockExtraSummons, true);
  assert.equal(evolution.maxCastsPerEncounter, 1);
  assert.equal(evolution.pausesBossOrdinaryRotation, true);
  for (const field of ['interruptible', 'cancelledByChoirDeath', 'cancelledByHealing', 'healingClearsHpLock', 'appliesExtinctionDot']) {
    assert.equal(evolution[field], false, field);
  }
  assert.equal(evolution.vulnerabilityPercent, 0);
  assert.equal(evolution.exclusiveWith, 'extinction-of-humanity');
  assert.equal(mechanics.extinction.exclusiveWith, 'evolution');
  assert.equal(mechanics.transition.cannotCompleteWhileEvolutionArmed, true);
  assert.equal(mechanics.extinction.castSeconds, 20);
  assert.equal(mechanics.extinction.consumeMigrationStacksOnCast, 5);
  assert.equal(mechanics.extinction.bossIncomingDamageIncreasePercent, 100);
});
