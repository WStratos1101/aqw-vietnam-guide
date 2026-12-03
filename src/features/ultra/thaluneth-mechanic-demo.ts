import { choir, mechanics, phases } from "./thaluneth-tactics";

const { migration, extinction, evolution, equation, zone } = mechanics;
type Cast = "humanity" | "evolution";
export type MigrationEvent = "zone-failure" | "zone-success" | "overload" | "choir-nuke" | "choir-clear";

export function startMigration(stacks = 0) {
  return {
    initialStacks: stacks,
    stacks: stacks === migration.maxStacks ? stacks - extinction.consumeMigrationStacksOnCast : stacks,
    at: 0,
    nextZone: zone.glowDurationSeconds,
    nextEquation: 0,
    nextNuke: choir.nuke.triggerSecondsAfterActivation,
    choirAlive: true,
    nukes: 0,
    cast: stacks === migration.maxStacks ? { kind: "humanity" as Cast, remaining: extinction.castSeconds } : null,
    resolved: null as Cast | null,
    last: "",
  };
}
export type MigrationDemo = ReturnType<typeof startMigration>;
type MigrationAction =
  | { type: "scenario"; stacks: number }
  | { type: "event"; event: MigrationEvent; at: number; phase: number }
  | { type: "step"; seconds: number }
  | { type: "evolution" };

export function nextMigrationEvent(state: MigrationDemo, event: MigrationEvent) {
  switch (event) {
    case "zone-failure":
    case "zone-success":
      return Math.max(state.nextZone, state.at);
    case "overload":
      return Math.max(state.nextEquation, state.at);
    case "choir-nuke":
      return state.nextNuke;
    case "choir-clear":
      return state.at;
  }
}

export function applyMigration(state: MigrationDemo, action: MigrationAction): MigrationDemo {
  if (action.type === "scenario") return startMigration(action.stacks);
  if (state.resolved) return state;
  if (action.type === "evolution") {
    if (!state.choirAlive || state.cast?.kind === "evolution") return state;
    return { ...state, cast: { kind: "evolution", remaining: evolution.castSeconds }, last: "Evolution ưu tiên tại ngưỡng HP." };
  }
  if (action.type === "step") {
    if (!state.cast) return state;
    const seconds = Math.max(0, Math.min(action.seconds, state.cast.remaining));
    const remaining = state.cast.remaining - seconds;
    return {
      ...state,
      cast: remaining ? { ...state.cast, remaining } : null,
      resolved: remaining ? null : state.cast.kind,
    };
  }
  if (state.cast || action.phase !== migration.phase || action.at < state.at ||
    action.at !== nextMigrationEvent(state, action.event)) return state;
  const next = { ...state, at: action.at };

  // Automatic Nuke catches up before later sample cues. Keep the event that
  // started a cast; overlapping new Migration during Humanity is unspecified.
  const change = (delta: number) => {
    next.stacks = Math.max(0, next.stacks + delta);
    if (next.stacks === migration.maxStacks) {
      next.stacks -= extinction.consumeMigrationStacksOnCast;
      next.cast = { kind: "humanity", remaining: extinction.castSeconds };
    }
  };
  const nuke = () => {
    next.nukes++;
    next.nextNuke += choir.nuke.cooldownSeconds;
    next.last = "Choir Nuke";
    change(choir.nuke.migration.delta);
  };
  const clear = action.event === "choir-clear";
  if ((clear || action.event === "choir-nuke") && !next.choirAlive) return state;
  // For a clear exactly at the first cue, the sample credits only clears
  // strictly before the first Nuke, without modeling hit ordering at that cue.
  while (next.choirAlive && next.nextNuke <= action.at) {
    const at = next.nextNuke;
    nuke();
    if (next.cast) return { ...next, at };
  }
  if (action.event === "choir-nuke") return next;

  switch (action.event) {
    case "zone-failure":
    case "zone-success": {
      const success = action.event === "zone-success";
      next.nextZone = action.at + zone.cooldownSeconds;
      next.last = success ? "Zone hợp lệ" : "Zone thất bại";
      change((success ? zone.success : zone.failure).phase3MigrationDelta);
      break;
    }
    case "overload":
      next.nextEquation = action.at + equation.durationSeconds;
      next.last = "Equation quá tải";
      change(equation.migrationGainPerOverload);
      break;
    case "choir-clear":
      next.choirAlive = false;
      next.last = "Hạ Choir";
      if (!next.nukes) change(-1);
      break;
  }
  return next;
}

export const heroDebuffs = ["Equation", "Tide of Erosion", "Ones", "The Call", "Debuff và DoT của Choir"];
export function startHeroDemo(phase = 0) {
  return {
    heroes: Array.from({ length: 4 }, () => ({ alive: true, debuffs: phase > 0 ? [...heroDebuffs] : [] })),
    encounter: { phase: phase + 1, bossHp: phases[phase].startHp, choirHp: choir.maxHp, migration: 0, elapsed: 0, monsterBuffs: [] as string[], choirStacks: 0, cooldowns: {}, pendingCast: null as string | null },
    stage: "ready" as "ready" | "death" | "revive" | "reset",
  };
}
export function applyHeroAction(state: ReturnType<typeof startHeroDemo>, slot: number, alive: boolean) {
  const hero = state.heroes[slot];
  if (!hero || hero.alive === alive || state.stage === "reset") return state;
  const heroes = state.heroes.map((entry, index) => index === slot ? { alive, debuffs: [] } : entry);
  if (!heroes.some(entry => entry.alive)) return { ...startHeroDemo(), heroes, stage: "reset" as const };
  return { ...state, heroes, stage: alive ? "revive" as const : "death" as const };
}
