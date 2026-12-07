import { useState } from "react";
// Mapping verified against https://aqwwiki.wikidot.com/key (2026-11-14).
// The Wiki explicitly uses the same Gun/Bow type icon for both subtypes.
const files: Record<string, string> = {
  Inventory: "Inventory.png",
  Weapons: "Sword_Table.png",
  Armors: "Armor_Table.png",
  Helms: "Helmet_table.png",
  "Capes / Back Items": "Cloak_Table.png",
  Weapon: "Sword_Table.png",
  Helm: "Helmet_table.png",
  Cape: "Cloak_Table.png",
  Pets: "Pet_Table.png",
  Classes: "class_table.png",
  Grounds: "Ground_Table.png",
  Enhancements: "Enhancement_Table.jpg",
  Enhancement: "Enhancement_Table.jpg",
  Sword: "Sword_Table.png",
  Axe: "Axe_Table.png",
  Dagger: "Dagger_Table.png",
  Bow: "Gun_Table.png",
  Gun: "Gun_Table.png",
  Mace: "Mace_Table.png",
  Polearm: "Polearm_Table.png",
  Staff: "Staff_Table.png",
  Gauntlet: "Gauntlet_Table.png",
  Wand: "Wand_Table.png",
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
