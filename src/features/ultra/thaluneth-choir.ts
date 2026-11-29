import balance from "../../content/ultra/thaluneth-v10-balance.json";
import type { EncounterPassive, EncounterSkill } from "../../types/ultra";

export const choir = balance.choir;
const source = "aqwvnc-spec";
const persists = "Tồn tại cho đến khi Drowned Choir bị tiêu diệt.";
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
      stacks: number;
      modifiers: Record<string, number>;
      trigger: string;
      maxStacksPerCast?: number;
      requiresPreySmellStacks?: number;
    };

function describeEffect(name: string, effect: ChoirEffect): string {
  if ("inflictedDamagePercent" in effect) {
    return `${name} (SELF): hồi ${effect.inflictedDamagePercent}% sát thương thực gây ra, tối đa ${effect.maxHealPercentOfOwnMaxHp}% HP tối đa mỗi lần dùng.`;
  }
  const target = effect.target === "self" ? "SELF" : "ENEMY";
  const trigger = effect.requiresPreySmellStacks
    ? `Khi đánh trúng người có ít nhất ${effect.requiresPreySmellStacks} tầng Prey's Smell.`
    : effect.trigger === "activation" ? "Khi dùng kỹ năng."
    : effect.trigger === "successful-activation" ? "Khi kỹ năng đánh trúng ít nhất một mục tiêu. Chỉ nhận 1 tầng mỗi lần dùng."
    : "Khi đánh trúng.";
  const values = modifiers(effect.modifiers);
  const cap = effect.stacks === 1 ? `${values}. Không cộng dồn.`
    : `+1 tầng, tối đa ${effect.stacks} tầng${target === "ENEMY" ? " trên mỗi người trúng" : ""}. Mỗi tầng: ${values}.`;
  return `${name} (${target}): ${trigger} ${cap} ${persists}`;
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
  id: nuke.id, monsterId: choir.monsterId, source, name: nuke.name, type: "Conditional Nuke",
  damageType: nuke.damage.type, damageFormat: "max-hp",
  damage: `${nuke.damage.targetMaxHpPercent}% HP tối đa mỗi người`,
  activation: `Đúng giây ${nuke.triggerSecondsAfterActivation} kể từ khi Choir kích hoạt, nếu còn sống. Tối đa một lần mỗi pha.`,
  cooldown: conditional, targets: "Tất cả người chơi còn hoạt động", focusBehavior: "ignored",
  playerEffects: [
    "Luôn trúng, không thể né, không chí mạng và bỏ qua Taunt. Sát thương trực tiếp cố định theo HP tối đa của từng mục tiêu.",
    `Erosion + Prey's Smell (ENEMY): chốt số tầng riêng của từng người khi nuke kích hoạt. DoT gây ${nuke.dot.damagePerCombinedStack} sát thương × tổng số tầng mỗi ${nuke.dot.tickSeconds} giây, tối đa ${nuke.dot.maxCombinedStacks} tầng và ${nuke.dot.damagePerCombinedStack * nuke.dot.maxCombinedStacks} sát thương mỗi nhịp. Loại sát thương: DoT. ${persists}`,
    "Pha 3: +1 Migration một lần.",
  ],
  bossEffects: [
    "Giữ nguyên tất cả các tầng hiện có. Các hiệu ứng bổ sung được chốt tại thời điểm kích hoạt.",
    `Predator's Insight (SELF): mỗi tầng hiện có cộng thêm ${modifiers(nuke.predatorInsight.perStack)}, tối đa ${nuke.predatorInsight.maxStacks} tầng. ${persists}`,
    `Tidal Momentum (SELF): +${nuke.tidalMomentum.damageResistancePercentPerStack}% Damage Resistance mỗi tầng hiện có, tối đa +${nuke.tidalMomentum.maxStacks * nuke.tidalMomentum.damageResistancePercentPerStack}%. ${persists}`,
    `Equation Break (ALLY · Thalu’neth): hồi ngay ${number.format(nuke.equationBreak.healHp)} HP, giới hạn ở HP tối đa. Lượng hồi cố định. Boss nhận ${modifiers(nuke.equationBreak.modifiers)}. ${persists}`,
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
  damageType: evolution.damageType, targets: "Tất cả người chơi còn hoạt động", focusBehavior: "ignored",
  playerEffects: ["Luôn trúng, không thể né, không chí mạng và bỏ qua Taunt.", evolution.message],
  bossEffects: [
    "Khóa chuyển pha và triệu hồi mới. Boss dừng vòng tấn công thường trong lúc niệm.",
    `Pha cuối: khóa boss ở ${evolution.finalPhaseHpLock} HP. Hạ Choir hoặc hồi máu sau khi bắt đầu niệm đều không hủy đòn.`,
    "Chỉ một đòn niệm đặc biệt của boss được duy trì tại một thời điểm. Evolution được ưu tiên.",
  ],
};

const attacks = Object.entries(choir.attacks);
export const choirBaseline = attacks.flatMap(([id, attack]) => {
  const times = [];
  for (let second = attack.initialSeconds; second <= choir.fullStackSeconds; second += attack.cooldownSeconds) {
    times.push({ id, name: attack.name, second });
  }
  return times;
}).sort((a, b) => a.second - b.second);

export const choirFullStack = attacks.flatMap(([id, attack]) =>
  (Object.entries(attack.effects) as [string, ChoirEffect][])
    .flatMap(([name, effect]) => effect.target === "self" && "stacks" in effect && effect.stacks > 1
      ? [{ id, name, stacks: effect.stacks, second: attack.initialSeconds + (effect.stacks - 1) * attack.cooldownSeconds }]
      : [])
);

const coreEffects = attacks.flatMap(([, attack]) => Object.values(attack.effects) as ChoirEffect[]);
function fullPower(target: string, initial: Record<string, number> = {}): string {
  const totals = { ...initial };
  for (const effect of coreEffects) {
    if (effect.target !== target || !("modifiers" in effect)) continue;
    for (const [stat, value] of Object.entries(effect.modifiers)) {
      totals[stat] = (totals[stat] ?? 0) + value * effect.stacks;
    }
  }
  return modifiers(totals);
}

export const choirFullPower = {
  self: fullPower("self", {
    "Damage Resistance": choir.baseDamageResistancePercent,
    ...choir.passives["fathomless-instinct"].modifiers,
    ...choir.passives["hunter-song"].modifiers,
  }),
  players: fullPower("hit-player"),
};
