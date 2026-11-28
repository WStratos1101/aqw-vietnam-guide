// V10.9.4 — Presentation-only normalization for the Thalu’neth page.
// This does not mutate generated JSON, source records or persisted progress IDs.
const GREAT_SWORD_LABEL = "Greatsword of Aegir Nameless Hunter";

function replaceAcquisitionCaption(text: string): string {
  // Includes spaces/newlines and alternative arrow glyphs; leaves other captions intact.
  if (!/the peace before\s*\(\s*misc drop\s*\)/i.test(text)) return text;
  if (!/weekly\s+quest|deep\s+insignia/i.test(text)) return text;
  return GREAT_SWORD_LABEL;
}

function normalizeUnknown(value: unknown): unknown {
  if (typeof value === 'string') return replaceAcquisitionCaption(value);
  if (Array.isArray(value)) {
    let changed = false;
    const result = value.map((part: unknown) => {
      const next = normalizeUnknown(part);
      if (next !== part) changed = true;
      return next;
    });
    return changed ? result : value;
  }
  if (value !== null && typeof value === 'object') {
    const current = value as Record<string, unknown>;
    let changed = false;
    const patch: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(current)) {
      const next = normalizeUnknown(entry);
      if (next !== entry) { patch[key] = next; changed = true; }
    }
    return changed ? { ...current, ...patch } : value;
  }
  return value;
}

export function normalizeThalunethDisplay<T>(value: T, slug: string): T {
  if (slug !== "ultra-thaluneth") return value;
  return normalizeUnknown(value) as T;
}
