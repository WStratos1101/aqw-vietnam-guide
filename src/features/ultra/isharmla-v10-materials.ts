// Legacy import compatibility. A name alone never enables a boss-specific override.
import { isharmlaMaterialsFor } from './isharmla-equipment';
export function isharmlaMaterialRequirements(name: string, bossSlug?: string) {
  return isharmlaMaterialsFor(bossSlug, name) ?? undefined;
}
