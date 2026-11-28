// Legacy import compatibility; shares the canonical, boss-scoped recipe.
import { thalunethMaterialsFor } from './thaluneth-equipment';
export type { ThalunethMaterialItem as ThalunethV105Material } from './thaluneth-equipment';
export function thalunethV105Materials(bossSlug: string | undefined, name: string) {
  return thalunethMaterialsFor(bossSlug, name) ?? undefined;
}
