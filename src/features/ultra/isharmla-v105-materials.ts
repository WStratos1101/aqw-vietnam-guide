// Legacy import compatibility; shares the canonical, boss-scoped recipe.
import { isharmlaMaterialsFor } from './isharmla-equipment';
export type { IsharmlaMaterialItem as IsharmlaV105Material } from './isharmla-equipment';
export function isharmlaV105Materials(bossSlug: string | undefined, name: string) {
  return isharmlaMaterialsFor(bossSlug, name) ?? undefined;
}
