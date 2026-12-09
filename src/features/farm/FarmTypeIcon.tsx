import { useState } from "react";
// Mapping verified against https://aqwwiki.wikidot.com/key (2026-11-14).
// The Wiki explicitly uses the same Gun/Bow type icon for both subtypes.
const files: Record<string, string> = {
  Inventory: "Inventory.webp",
  Weapons: "Sword_Table.webp",
  Armors: "Armor_Table.webp",
  Helms: "Helmet_table.webp",
  "Capes / Back Items": "Cloak_Table.webp",
  Weapon: "Sword_Table.webp",
  Helm: "Helmet_table.webp",
  Cape: "Cloak_Table.webp",
  Pets: "Pet_Table.webp",
  Classes: "class_table.webp",
  Grounds: "Ground_Table.webp",
  Enhancements: "Enhancement_Table.jpg",
  Enhancement: "Enhancement_Table.jpg",
  Sword: "Sword_Table.webp",
  Axe: "Axe_Table.webp",
  Dagger: "Dagger_Table.webp",
  Bow: "Gun_Table.webp",
  Gun: "Gun_Table.webp",
  Mace: "Mace_Table.webp",
  Polearm: "Polearm_Table.webp",
  Staff: "Staff_Table.webp",
  Gauntlet: "Gauntlet_Table.webp",
  Wand: "Wand_Table.webp",
};
export function FarmTypeIcon({ name, fallbackName }: { name: string; fallbackName?: string }) {
  const [failed, setFailed] = useState(false);
  const file = files[name] || (fallbackName ? files[fallbackName] : undefined);
  const source = file?.startsWith("https://")
    ? file
    : file
      ? "/images/aqw/farm-types/" + file
      : undefined;
  return source && !failed ? (
    <>
      <img
        className="fv2-type-icon"
        src={source}
        alt=""
        aria-hidden="true"
        width={28}
        height={28}
        onError={() => setFailed(true)}
      />
      <span className="fv2-sr-only">{name}</span>
    </>
  ) : (
    <span title="Chưa có icon xác minh">{name}</span>
  );
}
