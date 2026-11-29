import balance from "../../content/ultra/thaluneth-v10-balance.json";
import type { EncounterPassive, EncounterSkill } from "../../types/ultra";

export const choir = balance.choir;
const source = "aqwvnc-spec";
const persists = "Tồn tại cho đến khi Drowned Choir bị tiêu diệt.";
const playerPersists = "Tồn tại đến khi Drowned Choir hoặc Hero mang hiệu ứng tử trận.";
const conditional = "Theo điều kiện kích hoạt";
const number = new Intl.NumberFormat("vi-VN");
const signed = (value: number) => (value > 0 ? "+" : "") + number.format(value) + "%";

function modifiers(values: Record<string, number>): string {
  return Object.entries(values).map(([stat, value]) => `${signed(value)} ${stat}`).join(", ");
}

type ChoirEffect =
  | { target: string; inflictedDamagePercent: number; maxHealPercentOfOwnMaxHp: number }
  | {
      target: string;
      stacks: number | string;
      modifiers: Record<string, number>;
      trigger: string;
      maxStacksPerCast?: number;
      requiresPreySmellStacks?: number;
      localizedName?: string;
    };

function describeEffect(name: string, effect: ChoirEffect): string {
  if ("inflictedDamagePercent" in effect) {
    const maxHeal = choir.maxHp * effect.maxHealPercentOfOwnMaxHp / 100;
    return `${name} (SELF): hồi ${effect.inflictedDamagePercent}% sát thương thực gây ra, tối đa ${number.format(maxHeal)} HP (${effect.maxHealPercentOfOwnMaxHp}% HP tối đa) mỗi lần dùng.`;
  }
  const target = effect.target === "self" ? "SELF" : "ENEMY";
  const trigger = effect.requiresPreySmellStacks
    ? `Khi đánh trúng người có ít nhất ${effect.requiresPreySmellStacks} tầng Prey's Smell.`
    : effect.trigger === "activation" ? "Khi dùng kỹ năng."
    : effect.trigger === "successful-activation" ? "Khi kỹ năng đánh trúng ít nhất một mục tiêu. Chỉ nhận 1 tầng mỗi lần dùng."
    : "Khi đánh trúng.";
  const values = modifiers(effect.modifiers);
  const stacking = effect.stacks === "unlimited"
    ? `+1 tầng${target === "ENEMY" ? " riêng trên mỗi Hero trúng đòn" : ""}. Mỗi tầng: ${values}. Không giới hạn stack.`
    : `${values}. Không cộng dồn.`;
  const title = effect.localizedName ? `${name} · ${effect.localizedName}` : name;
  return `${title} (${target}): ${trigger} ${stacking} ${target === "ENEMY" ? playerPersists : persists}`;
}

const ordinary: EncounterSkill[] = Object.entries(choir.attacks).map(([id, skill]) => {
  const effects = Object.entries(skill.effects) as [string, ChoirEffect][];
  return {
    id, monsterId: choir.monsterId, source, name: skill.name, type: skill.damageType,
    damageType: skill.damageType, damageFormat: "range",
    damage: `${number.format(skill.damage.min)}–${number.format(skill.damage.max)}`,
    activation: `Lần đầu ở giây ${skill.initialSeconds} kể từ khi Choir kích hoạt.`,
    cooldown: `${skill.cooldownSeconds} giây`, targets: `${skill.targets} người chơi`,
    focusBehavior: "respected",
    playerEffects: effects.filter(([, effect]) => effect.target === "hit-player").map(([name, effect]) => describeEffect(name, effect)),
    bossEffects: effects.filter(([, effect]) => effect.target === "self").map(([name, effect]) => describeEffect(name, effect)),
  };
});

const nuke = choir.nuke;
export const choirCombatSkills: EncounterSkill[] = [...ordinary, {
  id: nuke.id, monsterId: choir.monsterId, source, name: nuke.name, type: "Recurring Nuke",
  damageType: nuke.damage.type, damageFormat: "max-hp",
  damage: `${nuke.damage.targetMaxHpPercent}% HP tối đa mỗi Hero`,
  activation: `Lần đầu ở giây ${nuke.triggerSecondsAfterActivation} kể từ khi Choir kích hoạt. Lặp lại khi Choir còn sống, với bộ đếm độc lập và có chu kỳ cố định bất kể Haste.`,
  cooldown: `${nuke.cooldownSeconds} giây`, targets: "Tất cả Hero còn sống", focusBehavior: "ignored",
  playerEffects: [
    "Luôn trúng, không thể né, không chí mạng và bỏ qua Focus/Taunt. Sát thương trực tiếp cố định theo HP tối đa, bất kể Migration, stack hoặc hệ số sát thương khác.",
    `${nuke.dot.effects.join(" + ")} (ENEMY): chốt số tầng riêng của từng Hero khi Nuke kích hoạt. DoT gây ${nuke.dot.damagePerCombinedStack} sát thương × tổng số tầng mỗi ${nuke.dot.tickSeconds} giây. Không giới hạn stack. Mỗi Nuke cập nhật DoT đang có trên Hero đó. Loại sát thương: DoT. ${playerPersists}`,
  ],
  bossEffects: [
    "Giữ nguyên mọi tầng. Mỗi Nuke thay bonus cũ bằng giá trị tính từ số tầng hiện tại.",
    `Predator's Insight (SELF): mỗi tầng hiện có cộng thêm ${modifiers(nuke.predatorInsight.perStack)}. Không giới hạn stack. ${persists}`,
    `Tidal Momentum (SELF): +${nuke.tidalMomentum.damageResistancePercentPerStack}% Damage Resistance mỗi tầng hiện có. Không giới hạn stack. ${persists}`,
    `Hỗ trợ Thalu’neth (ALLY): hồi ngay ${number.format(nuke.bossSupport.healHp)} HP, tối đa bằng HP tối đa của boss. Lượng hồi cố định và pha hiện tại được giữ nguyên. Boss nhận ${modifiers(nuke.bossSupport.modifiers)}. Không cộng dồn. ${persists}`,
    `Pha ${nuke.migration.phase}: +${nuke.migration.delta} Migration mỗi Nuke.`,
  ],
}];

export const choirPassives: EncounterPassive[] = Object.entries(choir.passives).map(([id, passive]) => ({
  id, monsterId: choir.monsterId, source, name: passive.name, label: "SELF",
  condition: "Luôn có khi Drowned Choir còn sống.",
  effect: "modifiers" in passive ? modifiers(passive.modifiers)
    : `+${choir.baseDamageResistancePercent}% Damage Resistance cơ bản. Tính một lần.`,
}));

const evolution = balance.mechanics.evolution;
export const evolutionSkill: EncounterSkill = {
  id: "evolution", monsterId: "boss", source, name: evolution.name, type: evolution.type,
  activation: `Chạm ngưỡng HP của pha hiện tại khi Drowned Choir còn sống sau đòn đánh. Niệm ${evolution.castSeconds} giây.`,
  cooldown: conditional, damage: number.format(evolution.damage), damageFormat: "fixed",
  damageType: evolution.damageType, targets: "Tất cả Hero còn sống", focusBehavior: "ignored",
  playerEffects: ["Luôn trúng, không thể né, không chí mạng, bỏ qua Focus/Taunt và không thể ngắt niệm.", evolution.message],
  bossEffects: [
    "Khóa chuyển pha và triệu hồi mới. Boss dừng vòng tấn công thường trong lúc niệm.",
    `Pha cuối: khóa boss ở ${evolution.finalPhaseHpLock} HP. Hạ Choir hoặc hồi máu sau khi bắt đầu niệm đều không hủy đòn.`,
    "Chỉ một đòn niệm đặc biệt của boss được duy trì tại một thời điểm. Evolution được ưu tiên.",
  ],
};

function activationsAt(second: number, initialSeconds: number, cooldownSeconds: number): number {
  return Math.max(0, 1 + Math.floor((second - initialSeconds) / cooldownSeconds));
}

export const choirPowerProgression = choir.progressionSampleSeconds.map(second => {
  const slash = choir.attacks["nameless-slash"];
  const equation = choir.attacks["hunters-equation"];
  const migration = choir.attacks["migration-of-the-firstborn"];
  const covenant = choir.attacks["covenant-of-the-still-sea"];
  const nukes = activationsAt(second, nuke.triggerSecondsAfterActivation, nuke.cooldownSeconds);
  const lastNuke = nuke.triggerSecondsAfterActivation + (nukes - 1) * nuke.cooldownSeconds;
  const tidalSnapshot = nukes > 0 ? activationsAt(lastNuke, slash.initialSeconds, slash.cooldownSeconds) : 0;
  const sanctuary = second >= covenant.initialSeconds ? covenant.effects["Abyssal Sanctuary"].modifiers["Damage Resistance"] : 0;
  return {
    second,
    tidalMomentum: activationsAt(second, slash.initialSeconds, slash.cooldownSeconds),
    predatorsInsight: activationsAt(second, equation.initialSeconds, equation.cooldownSeconds),
    equationBreak: activationsAt(second, migration.initialSeconds, migration.cooldownSeconds),
    nukes,
    damageResistance: choir.baseDamageResistancePercent + sanctuary + tidalSnapshot * nuke.tidalMomentum.damageResistancePercentPerStack,
  };
});

export const choirDotExamples = [3, 6, 9].map(stacksPerEffect => ({
  stacksPerEffect,
  damage: stacksPerEffect * nuke.dot.effects.length * nuke.dot.damagePerCombinedStack,
}));
