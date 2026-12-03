import aegirPortrait from '../../content/classes/aegir-portrait.json';
import equipment from '../../content/ultra/thaluneth-equipment.json';
import { farmItemHref } from '../../lib/farm-catalog.mjs';
import { Package } from 'lucide-react';
import type { EquipmentRoute, QuestStep } from '../../types/ultra';

// Editor-provided encounter progression, not an official AQW Wiki recipe.
export const THALUNETH_EQUIPMENT_SOURCE = equipment.source;
export type ThalunethMaterialItem = { itemId: string; name: string; quantity: number; source: string };
type Definition = {
  routeId: string; farmId: string; name: string; category: string; level: number;
  boost: { value: number; targetType: string }; stable: boolean;
  baseDamage?: `${number}-${number}`;
  artwork?: { id: string; imagePath: string; width: number; height: number; fileHash: string; source: string; originalFilename: string };
  materials: readonly ThalunethMaterialItem[];
};
const definitions: readonly Definition[] = equipment.items.map(({ artwork, materials, ...item }) => ({
  ...item,
  baseDamage: item.baseDamage as Definition['baseDamage'],
  artwork: artwork.id === aegirPortrait.id ? aegirPortrait : artwork as Definition['artwork'],
  materials: materials.map(material => ({ ...material, source: THALUNETH_EQUIPMENT_SOURCE })),
}));
const normalize = (name: string) => name.normalize('NFKC').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
export function thalunethEquipmentFor(bossSlug: string | undefined, name: string | undefined) {
  if (bossSlug !== 'ultra-thaluneth' || !name) return undefined;
  return definitions.find(d => normalize(d.name) === normalize(name));
}
export function thalunethMaterialsFor(bossSlug?: string, name?: string): ThalunethMaterialItem[] | null {
  return thalunethEquipmentFor(bossSlug, name)?.materials.map(m => ({ ...m })) ?? null;
}
export function thalunethRouteWithProgression(bossSlug: string, route: EquipmentRoute): EquipmentRoute {
  const definition = thalunethEquipmentFor(bossSlug, route.itemName);
  if (!definition) return route;
  const quests = definition.materials.map(m => ({
    // Keep V10.6 keys, independently scoped by boss and route in progressKey.
    id: `collect-${m.itemId}`, name: `${m.name} ×${m.quantity}`,
    repeatability: 'once', dependencies: [],
    requirements: [`Thu thập ${m.name} ×${m.quantity} cho ${definition.name}.`],
    items: [`${m.name} ×${m.quantity}`], reward: `Đã hoàn tất mốc ${m.name} ×${m.quantity}`,
    source: THALUNETH_EQUIPMENT_SOURCE,
  } satisfies QuestStep));
  return { ...route, source: THALUNETH_EQUIPMENT_SOURCE, quests };
}
// This is the endgame viewer's route source. The encounter's separate weekly
// Misc exchange remains in its original data; it is not an equipment milestone.
export const THALUNETH_EQUIPMENT_ROUTES: EquipmentRoute[] = definitions.map(d => thalunethRouteWithProgression('ultra-thaluneth', {
  id: d.routeId, itemName: d.name, category: d.category, image: d.artwork?.id, note: d.stable ? 'Stable weapon' : 'Armor',
  prerequisites: [], quests: [], rewards: [d.name], source: THALUNETH_EQUIPMENT_SOURCE,
}));

export function ThalunethMaterialRequirements({ bossSlug, name }: { bossSlug?: string; name: string }) {
  const definition = thalunethEquipmentFor(bossSlug, name);
  if (!definition) return null;
  return <details className="material-requirements">
    <summary>Nguyên liệu cần thiết<span aria-hidden="true">⌄</span></summary>
    <ul className="equipment-materials">{definition.materials.map(m => <li key={m.itemId}>
      <Package size={15} aria-hidden="true" /><span>{m.name}</span><strong>×{m.quantity.toLocaleString('vi-VN')}</strong>
    </li>)}</ul>
    <a href={farmItemHref(definition.farmId)}>Xem lộ trình trong Farming</a>
  </details>;
}
