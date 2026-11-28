import overlay from './thaluneth-presentation';
import type { UltraBoss } from '../../types/ultra';

function literal<T extends string>(value: string, allowed: readonly T[]): T {
  const result = allowed.find(candidate => candidate === value);
  if (result === undefined) throw new Error(`Invalid Thalu’neth overlay value: ${value}`);
  return result;
}

// Validate JSON's widened enum strings at the Thalu’neth boundary. The weekly
// exchange remains intact; equipment progression belongs to its runtime module.
const boss = overlay.boss;
export const thalunethBoss = {
  ...boss,
  status: literal(boss.status, ['Đã biên soạn', 'Đang cập nhật', 'Hướng dẫn cộng đồng'] as const),
  challengeCategory: literal(boss.challengeCategory, ['daily', 'weekly', 'seasonal', 'other'] as const),
  mechanics: boss.mechanics.map(m => ({ ...m, severity: literal(m.severity, ['normal', 'danger'] as const) })),
  sources: boss.sources.map(s => ({ ...s, kind: literal(s.kind, ['community', 'official'] as const) })),
  equipmentRoutes: boss.equipmentRoutes.map(r => ({ ...r, quests: r.quests.map(q => ({
    ...q, repeatability: literal(q.repeatability, ['once', 'daily', 'weekly', 'repeatable'] as const),
  })) })),
} satisfies UltraBoss;
