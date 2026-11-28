// Legacy import compatibility. A name alone never enables a boss-specific override.
import { thalunethMaterialsFor } from './thaluneth-equipment';
export function thalunethMaterialRequirements(name: string, bossSlug?: string) {
  return thalunethMaterialsFor(bossSlug, name) ?? undefined;
}
