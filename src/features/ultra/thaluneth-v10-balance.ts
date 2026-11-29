import type { EncounterInspection, EncounterPassive, EncounterSkill } from "../../types/ultra";
import { normalizeThalunethSkill, thalunethDamageFormat } from "./thaluneth-skill-boundary";
import balance from "../../content/ultra/thaluneth-v10-balance.json";

import dossier from "../../content/ultra/thaluneth-presentation";
import { choirCombatSkills, choirPassives, evolutionSkill } from "./thaluneth-choir";

export type ThalunethPhase = 0 | 1 | 2;
export const THALUNETH_PHASE_DAMAGE_LABELS = dossier.design.phases.map(phase => phase.damageType);

type SkillSpec = {
  name: string | null;
  type: string;
  cooldown: string;
  activation: string;
  phaseDamage: string[];
  damageType?: string;
  phaseDamageTypes?: (string | null)[];
  phaseTypes?: string[];
  damageFormat: EncounterSkill["damageFormat"];
  targets: string;
  playerEffects: string[];
  bossEffects: string[];
};
const specs: Record<string, SkillSpec> = Object.fromEntries(
  Object.entries(balance.skills).map(([id, spec]) => [id, { ...spec, damageFormat: thalunethDamageFormat(spec.damageFormat) }]),
);
export const THALUNETH_V10_ALLOWED = [
  ["auto", "hunter", "truth", "listen", "zone", "song"],
  ["auto", "hunter", "truth", "listen", "zone", "song"],
  ["auto", "hunter", "truth", "listen", "zone", "song", "catastrophe", "finale"],
] as const;

export function renameThalunethAuras(value: string): string {
  return value
    .replace(/Hunter['’]s Mark/gi, "Equation")
    .replace(/\bWrath of the Firstborn\b/g, "Migration")
    .replace(/\bWrath\b/g, "Migration")
    .replace(/\s*\(tùy chỉnh\)/gi, "");
}

export function rebalanceThalunethSkill(original: EncounterSkill, phase: ThalunethPhase): EncounterSkill {
  const spec = specs[original.id];
  if (!spec) throw new Error(`Thalu’neth V10 missing skill config: ${original.id}`);
  return {
    ...original,
    name: renameThalunethAuras(spec.name || original.name),
    type: spec.phaseTypes?.[phase] ?? spec.type,
    activation: spec.activation,
    cooldown: spec.cooldown,
    damage: spec.phaseDamage[phase],
    damageFormat: spec.damageFormat,
    damageType: spec.phaseDamageTypes?.[phase] ?? spec.damageType,
    targets: spec.targets,
    playerEffects: spec.playerEffects.map(renameThalunethAuras),
    bossEffects: spec.bossEffects.map(renameThalunethAuras),
    phase: balance.phaseNames[phase],
    source: "editor-designed-v10.2",
  };
}

export function rebalanceThalunethPassive(original: EncounterPassive): EncounterPassive {
  if (original.id === "wrath") {
    return {
      ...original,
      name: "Migration",
      label: "Migration · 0–5 tầng",
      condition: "Chỉ Phase 3 · thay đổi theo Zone, Drowned Choir và Equation.",
      effect: "Mỗi stack Migration giảm 30% damage gây ra bởi người chơi và tăng damage nhận vào thêm 20% cho mỗi stack. Khi Migration đạt 5 stack, Thalu’neth niệm Extinction of Humanity trong 20 giây.",
      values: [
        "Bắt đầu: 0 tầng",
        "Ngưỡng kích hoạt: 5 stack",
        "Niệm: 20 giây",
        "-30% damage gây ra / stack",
        "+20% damage nhận vào / stack",
        "Đạt 5 tầng: xóa 5 tầng khi nuke bắt đầu",
        "Thalu’neth nhận thêm 100% sát thương khi niệm",
      ],
      source: "editor-designed-v10.2",
    };
  }
  return {
    ...original,
    name: original.name ? renameThalunethAuras(original.name) : original.name,
    label: renameThalunethAuras(original.label),
    condition: renameThalunethAuras(original.condition),
    effect: renameThalunethAuras(original.effect),
    values: original.values?.map(renameThalunethAuras),
  };
}

export const EQUATION_PASSIVE: EncounterPassive = {
  id: "v10-equation",
  monsterId: "boss",
  name: "Equation",
  label: "Debuff lên người chơi · 0–3 tầng",
  condition: "Hunter of the Sunless Tide đánh trúng người giữ Focus.",
  effect: "Mỗi tầng giảm 10% Defense, 7% outgoing damage và 5% hồi máu nhận vào; 18 giây, tối đa 3 tầng. Phase 3: quá tải 3 tầng tạo +1 Migration, tối đa một lần mỗi chu kỳ Equation 18 giây.",
  values: ["18 giây", "Tối đa 3 tầng", "-10% Defense / tầng", "-7% sát thương gây ra / tầng", "-5% hồi máu nhận vào / tầng"],
  source: "editor-designed-v10.2",
};

export const EXTINCTION_SKILL: EncounterSkill = {
  ...balance.additionalSkill,
  damageFormat: "fixed",
  focusBehavior: "ignored",
};

export const THALUNETH_V10_MIGRATION_RULES = balance.mechanics.migration;
export const THALUNETH_V10_EXTINCTION_RULES = balance.mechanics.extinction;

const { threshold, exponent } = dossier.design.bossShield;
const shieldThreshold = threshold.toLocaleString("vi-VN");
const shieldExponent = exponent.toLocaleString("vi-VN");
const bossShield: EncounterPassive = {
  id: "v10-boss-shield", monsterId: "boss", name: "Boss Shield", label: "Ngưỡng hấp thụ sát thương",
  condition: `Áp dụng khi một đòn vượt ${shieldThreshold} sát thương.`,
  effect: `Ngưỡng ${shieldThreshold}, hệ số lũy thừa ${shieldExponent}.`,
  values: [`Ngưỡng: ${shieldThreshold}`, `Hệ số lũy thừa: ${shieldExponent}`], source: "aqwvnc-spec",
};

export function inspectionForThalunethV10(phase: ThalunethPhase): EncounterInspection {
  const activeSkills = dossier.inspection.activeSkills
    .filter(skill => THALUNETH_V10_ALLOWED[phase].some(id => id === skill.id))
    .map(skill => rebalanceThalunethSkill(normalizeThalunethSkill(skill), phase));
  activeSkills.push({ ...evolutionSkill, phase: balance.phaseNames[phase] });
  if (phase === 2) activeSkills.push(EXTINCTION_SKILL);

  const passiveSkills = dossier.inspection.passiveSkills
    .filter(passive => passive.id !== "wrath" || phase === 2)
    .map(rebalanceThalunethPassive);
  return {
    ...dossier.inspection,
    monsters: dossier.inspection.monsters.map(monster => monster.id === balance.choir.monsterId ? {
      ...monster,
      level: balance.choir.level,
      maxHp: balance.choir.maxHp,
      baseDamageResistancePercent: balance.choir.baseDamageResistancePercent,
      damageType: balance.choir.primaryDamageType,
      specialDamageType: balance.choir.specialDamageType,
      stackLimit: "unlimited",
    } : monster),
    activeSkills: [...activeSkills, ...choirCombatSkills],
    passiveSkills: [bossShield, EQUATION_PASSIVE, ...passiveSkills, ...choirPassives],
  };
}
