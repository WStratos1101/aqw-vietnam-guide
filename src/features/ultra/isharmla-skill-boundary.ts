import type { EncounterSkill } from '../../types/ultra';

// The editor overlay permits null for unavailable fields. Consumers receive the
// shared encounter type, with absent values normalized exactly once here.
export type IsharmlaSkill = EncounterSkill & { focusBehavior?: 'ignored' | 'respected' };
export function isharmlaDamageFormat(value: unknown): EncounterSkill['damageFormat'] {
  if (value == null) return undefined;
  switch (value) {
    case 'fixed': return 'fixed';
    case 'range': return 'range';
    case 'current-hp': return 'current-hp';
    case 'max-hp': return 'max-hp';
    case 'before-crit': return 'before-crit';
    case 'conditional': return 'conditional';
    default: throw new Error(`Invalid Ishar'mla damageFormat: ${String(value)}`);
  }
}
function text(value: unknown, field: string): string {
  if (typeof value !== 'string') throw new Error(`Invalid Ishar'mla ${field}`);
  return value;
}
function optionalText(value: unknown, field: string): string | undefined {
  return value == null ? undefined : text(value, field);
}
function effects(value: unknown, field: string): string[] | undefined {
  if (value == null) return undefined;
  if (!Array.isArray(value)) throw new Error(`Invalid Ishar'mla ${field}`);
  return value.map(v => text(v, field));
}
function phaseEffects(value: unknown): EncounterSkill['phaseEffects'] {
  if (value == null) return undefined;
  if (!Array.isArray(value)) throw new Error("Invalid Ishar'mla phaseEffects");
  return value.map(entry => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw new Error("Invalid Ishar'mla phaseEffects entry");
    const fields: Record<string, unknown> = Object.fromEntries(Object.entries(entry));
    const playerEffects = effects(fields.playerEffects, 'phaseEffects.playerEffects');
    if (!playerEffects) throw new Error("Missing Ishar'mla phaseEffects.playerEffects");
    return { phase: text(fields.phase, 'phaseEffects.phase'), playerEffects };
  });
}
export function normalizeIsharmlaSkill(input: unknown): IsharmlaSkill {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid Ishar\'mla skill');
  const v: Record<string, unknown> = Object.fromEntries(Object.entries(input));
  const focus = v.focusBehavior;
  if (focus != null && focus !== 'ignored' && focus !== 'respected') throw new Error('Invalid Ishar\'mla focusBehavior');
  return {
    id: text(v.id, 'id'), monsterId: text(v.monsterId, 'monsterId'), name: text(v.name, 'name'), source: text(v.source, 'source'),
    type: optionalText(v.type, 'type'), activation: optionalText(v.activation, 'activation'),
    cooldown: optionalText(v.cooldown, 'cooldown'), damage: optionalText(v.damage, 'damage'),
    damageFormat: isharmlaDamageFormat(v.damageFormat), damageType: optionalText(v.damageType, 'damageType'),
    targets: optionalText(v.targets, 'targets'), phase: optionalText(v.phase, 'phase'),
    playerEffects: effects(v.playerEffects, 'playerEffects'), bossEffects: effects(v.bossEffects, 'bossEffects'),
    nextSkillId: optionalText(v.nextSkillId, 'nextSkillId'), focusBehavior: focus ?? undefined,
    phaseEffects: phaseEffects(v.phaseEffects),
  };
}
