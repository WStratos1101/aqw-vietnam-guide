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
  assert.equal(choir.maxHp, 300_000);
  assert.equal(encounter.encounterVersion, 12);
  assert.equal(balance.schemaVersion, '12');
  assert.equal(encounter.inspection.monsters.find(m => m.id === choir.monsterId).maxHp, choir.maxHp);
  for (const stats of [encounter.boss.stats, encounter.combat.stats]) {
    assert.equal(stats.find(s => s.key === 'core-hp').value, choir.maxHp);
  }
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
    'hp-to-max', 'stacks', 'temporary-effects', 'cooldowns', 'target', 'focus', 'nuke-timer',
  ]);
  assert.deepEqual(choir.protection, { bossIncomingDamageMultiplier: 0.5, bossTargetable: true, activeWhileChoirAlive: true });
  assert.deepEqual(choir.damageEligibility, {
    position: 'outside-zone', requiresBossFocus: false, requiresLivingTank: false, minimumActivePlayers: null,
  });
  assert.deepEqual(mechanics.rotations.independentControllers, ['boss', 'drowned-choir']);
  assert.equal(mechanics.rotations.bossPausesWhileChoirAlive, false);
  assert.equal(mechanics.rotations.choirNukePausesBoss, false);
  assert.equal(mechanics.rotations.allowMechanicOverlap, true);
  assert.deepEqual(mechanics.rotations.zoneMayOverlap, ['truth', 'listen', 'song']);
  assert.deepEqual(mechanics.rotations.choirNukeMayOverlap, ['hunter', 'catastrophe', 'finale', 'boss-special-casts']);
});

test('Zone checks once when its 4-second glow ends, including during Ones and The Call', () => {
  const { zone } = mechanics;
  assert.equal(zone.cooldownSeconds, 29);
  assert.equal(zone.glowDurationSeconds, 4);
  assert.equal(zone.checksPositionAndStatusAt, 'glow-end');
  assert.equal(zone.requiredLivingHeroesInside, 1);
  assert.deepEqual(zone.ineligibleEffects, ['Ones', 'The Call']);
  assert.equal(zone.occupantsMustHoldFocus, false);
  assert.equal(zone.defersForOtherMechanics, false);
  assert.equal(zone.extendsForOtherMechanics, false);
  assert.equal(zone.pausesCombat, false);
  assert.deepEqual(zone.success, {
    partyTideOfErosionRemoved: 2, holderEquationRemovedUpTo: 2, phase3MigrationDelta: -1, targets: 'living-heroes',
  });
  assert.deepEqual(zone.failure, { partyMaxHpDamagePercent: 35, phase3MigrationDelta: 1, targets: 'living-heroes' });
  assert.equal(zone.dialogue.en, 'Let one descend, while the others remain.');
  assert.ok(encounter.design.phases.every(phase => !('cycleSeconds' in phase)));
});

test('attacks grant unlimited stacks to Choir or separately to each Hero', () => {
  assert.equal(rendered.choirCombatSkills.length, 5);
  assert.equal(rendered.choirPassives.length, 3);
  assert.deepEqual(Object.values(choir.attacks).map(a => [a.damage.min, a.damage.max, a.targets, a.initialSeconds, a.cooldownSeconds]), [
    [400, 550, 1, 1, 3], [500, 700, 1, 2, 6], [550, 750, 1, 5, 7], [650, 900, 2, 3, 6],
  ]);
  assert.ok(Object.values(choir.attacks).every(a => a.damageType === 'Physical Damage' && a.focus === 'respected'));
  const slash = choir.attacks['nameless-slash'].effects;
  const equation = choir.attacks['hunters-equation'].effects;
  const covenant = choir.attacks['covenant-of-the-still-sea'].effects;
  const migration = choir.attacks['migration-of-the-firstborn'].effects;
  for (const effect of [slash['Tidal Momentum'], equation["Predator's Insight"], equation["Prey's Smell"],
    migration['Equation Break'], migration['Abyssal Wound']]) assert.equal(effect.stacks, 'unlimited');
  assert.deepEqual(slash['Tidal Momentum'].modifiers, { Haste: 1 });
  assert.deepEqual(equation["Predator's Insight"].modifiers, { 'Crit Chance': 2, 'Crit Damage': 1 });
  assert.equal(equation["Prey's Smell"].target, 'hit-player');
  assert.deepEqual(equation["Prey's Smell"].modifiers, { 'Damage Resistance': -2, 'Hit Chance': -1 });
  assert.equal(migration['Abyssal Wound'].target, 'hit-player');
  assert.equal(migration['Abyssal Wound'].localizedName, 'Vết thương vực sâu');
  assert.deepEqual(migration['Abyssal Wound'].modifiers, { Dodge: -1, 'All Out': -1 });
  assert.equal(migration.Erosion, undefined);
  assert.deepEqual(migration['Equation Break'].modifiers, { 'All Out': 1, Haste: 1, 'All In': -1 });
  assert.equal(migration['Equation Break'].maxStacksPerCast, 1);
  assert.equal(migration['Equation Break'].trigger, 'successful-activation');
  assert.equal(migration['Abyssal Precision (Crit Damage)'].requiresPreySmellStacks, 2);
  assert.equal(migration['Abyssal Precision (Hit Chance)'].requiresPreySmellStacks, 3);
  assert.equal(covenant['Life Steal'].inflictedDamagePercent, 15);
  assert.equal(choir.maxHp * covenant['Life Steal'].maxHealPercentOfOwnMaxHp / 100, 3000);
  for (const effect of [covenant['Abyssal Sanctuary'], covenant['Oath of Drowning'],
    migration['Abyssal Precision (Crit Damage)'], migration['Abyssal Precision (Hit Chance)']]) assert.equal(effect.stacks, 1);
});

test('Power Progression exceeds old stack caps and uses the latest Tidal Momentum snapshot once', () => {
  const rows = rendered.choirPowerProgression.map(row =>
    [row.second, row.tidalMomentum, row.predatorsInsight, row.equationBreak, row.nukes, row.damageResistance]);
  assert.deepEqual(rows, [
    [0, 0, 0, 0, 0, 25], [5, 2, 1, 1, 0, 33], [15, 5, 3, 3, 0, 33], [18, 6, 3, 3, 1, 39],
    [36, 12, 6, 6, 2, 45], [54, 18, 9, 9, 3, 51], [72, 24, 12, 12, 4, 57],
    [90, 30, 15, 15, 5, 63], [108, 36, 18, 18, 6, 69], [126, 42, 21, 21, 7, 75],
    [144, 48, 24, 24, 8, 81],
  ]);
  assert.deepEqual(rendered.choirDotExamples.map(e => e.damage), [300, 600, 900]);
});

test('Choir and Hero death clean up only effects owned by the relevant scope', () => {
  assert.deepEqual(choir.effects, {
    lifetime: 'choir-instance', stackDecay: false, refreshRequired: false, nukeConsumesStacks: false,
    removeOwnedEffectsOnDeathFrom: ['self', 'boss', 'affected-players'], transferable: false,
    preserveUnrelatedEffects: true, reverseCompletedDamageOrHealing: false,
    playerDebuffsAlsoClearOnHeroDeath: true, preserveMigration: true,
  });
  const { heroDeath } = mechanics;
  assert.equal(heroDeath.clear, 'encounter-debuffs-on-dead-hero-only');
  assert.equal(heroDeath.directMonsterBenefits, false);
  assert.equal(heroDeath.resetAtLivingHeroes, 0);
  assert.deepEqual(heroDeath.preserves, ['boss-hp', 'choir-hp', 'phase', 'migration', 'monster-buffs', 'choir-stacks',
    'other-hero-debuffs', 'timers', 'cooldowns', 'pending-special-casts']);
  assert.deepEqual(heroDeath.respawn, {
    rejoin: true, limit: null, restoresClearedDebuffs: false, affectedByMigration: true,
  });
  assert.deepEqual(heroDeath.reset, ['boss-hp-to-max', 'phase-1', 'migration', 'timers', 'all-combat-state', 'initial-choir']);
  assert.equal(mechanics.phase3TimeLimitSeconds, 150);
  assert.doesNotMatch(JSON.stringify(choir), /Shared Burden|Corrupted Hunter|Humanity|hpConsumption|Boss Shield/i);
});

test('Choir Nuke keeps a fixed 18-second recurrence and replaces snapshots while Choir lives', () => {
  const { nuke } = choir;
  assert.equal(nuke.triggerSecondsAfterActivation, 18);
  assert.equal(nuke.cooldownSeconds, 18);
  assert.equal(nuke.maxActivationsPerPhase, 'unlimited');
  assert.equal(nuke.requiresAlive, true);
  assert.equal(nuke.affectedByHaste, false);
  assert.equal(nuke.controller, 'drowned-choir');
  assert.equal(nuke.targets, 'all-living-heroes');
  for (const flag of ['alwaysHits', 'cannotMiss', 'cannotDodge', 'cannotCrit', 'ignoresFocus', 'ignoresTaunt',
    'ignoresDamageModifiers', 'snapshotReplacesPreviousBonuses']) assert.equal(nuke[flag], true, flag);
  assert.deepEqual(nuke.damage, { type: 'True Damage', targetMaxHpPercent: 20, fixed: true });
  assert.equal(nuke.stackRead, 'snapshot-at-activation');
  assert.equal(nuke.consumesStacks, false);
  assert.deepEqual(nuke.predatorInsight.perStack, { 'Crit Damage': 1, 'Crit Chance': 0.5, 'Hit Chance': 0.5 });
  assert.equal(nuke.tidalMomentum.damageResistancePercentPerStack, 1);
  assert.deepEqual(nuke.dot, {
    type: 'Damage over Time', trueDamage: false, tickSeconds: 2, damagePerCombinedStack: 50,
    effects: ["Prey's Smell", 'Abyssal Wound'], target: 'each-affected-player', updateMode: 'replace-per-hero',
    clearsOn: ['choir-death', 'affected-hero-death'],
  });
  assert.deepEqual(nuke.bossSupport, {
    target: 'boss', healHp: 1_000_000, capHealingAtMaxHp: true, scalesWithStacks: false,
    modifiers: { 'Hit Chance': 5, 'Crit Chance': 5 }, stacks: false, clearsOn: 'choir-death',
  });
  assert.deepEqual(nuke.migration, { phase: 3, delta: 1, everyActivation: true });
  assert.deepEqual(choir.timelyClear, { phase: 3, beforeSeconds: 18, migrationDelta: -1, requiresNoNukeCast: true });
  assert.equal(nuke.repeats, true);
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
