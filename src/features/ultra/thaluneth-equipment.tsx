import aegirPortrait from '../../content/classes/aegir-portrait.json';
import { Package } from 'lucide-react';
import type { EquipmentRoute, QuestStep } from '../../types/ultra';

// Editor-provided encounter progression, not an official AQW Wiki recipe.
export const THALUNETH_EQUIPMENT_SOURCE = 'aqwvnc-editor-thaluneth-progression';
export type ThalunethMaterialItem = { itemId: string; name: string; quantity: number; source: string };
type Definition = {
  routeId: string; name: string; category: string; level: number;
  boost: { value: number; targetType: string }; stable: boolean;
  baseDamage?: `${number}-${number}`;
  artwork?: { id: string; imagePath: string; width: number; height: number; fileHash: string; source: string; originalFilename: string };
  materials: readonly ThalunethMaterialItem[];
};
const material = (itemId: string, name: string, quantity: number): ThalunethMaterialItem =>
  ({ itemId, name, quantity, source: THALUNETH_EQUIPMENT_SOURCE });
const definitions: readonly Definition[] = [
  {
    routeId: 'ish-v7-greatsword', name: "Greatsword of Aegir Nameless Hunter", category: 'Weapons',
    level: 95, boost: { value: 51, targetType: 'All Damage' }, stable: true, baseDamage: '30-30',
    // User-selected H01 Candidate A; editorial illustration, not verified AQW game art.
    artwork: { id: 'thaluneth-greatsword-h01-a', imagePath: '/images/aqw/thaluneth/unnamed-aegirs-hunter-greatsword-h01-a.png',
      width: 2172, height: 724, fileHash: '9d453e12904e9fde1bc05e58dfc78293d196cdf643ae5a4893ac08ea14ae6d5e', source: 'user-provided:H01_Candidate_A.png', originalFilename: 'H01_Candidate_A.png' },
    materials: [material('seaborn-insignia', 'Deep Insignia', 5), material('nameless-sword-bag', 'Nameless Sword Bag', 1)],
  },
  {
    artwork: aegirPortrait,
    routeId: 'ish-v7-armor', name: "Aegir Nameless Hunter", category: 'Armors',
    level: 80, boost: { value: 50, targetType: 'Chaos, Dragon, Elemental, Human, and Undead monsters' }, stable: false,
    materials: [material('endless-dream', 'Endless Dream', 1), material('hopeless-life', 'Hopeless Life', 1),
      material('loneliness-soul', 'Loneliness Soul', 1), material('pure-love', 'Pure Love', 1)],
  },
];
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
  const materials = thalunethMaterialsFor(bossSlug, name);
  if (!materials) return null;
  return <details className="material-requirements">
    <summary>Nguyên liệu cần thiết<span aria-hidden="true">⌄</span></summary>
    <ul className="equipment-materials">{materials.map(m => <li key={m.itemId}>
      <Package size={15} aria-hidden="true" /><span>{m.name}</span><strong>×{m.quantity.toLocaleString('vi-VN')}</strong>
    </li>)}</ul>
  </details>;
}
