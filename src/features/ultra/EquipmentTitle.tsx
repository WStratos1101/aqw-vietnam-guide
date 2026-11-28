const lineBreaks: Record<string, [string, string]> = {
  "Greatsword of Aegir's Unnamed Hunter": ["Greatsword of Aegir's", "Unnamed Hunter"],
  "Necrotic Blade of the Underworld": ["Necrotic Blade of the", "Underworld"],
  "Malgor's ShadowFlame Blade": ["Malgor's ShadowFlame", "Blade"],
  "Darkon's Debris 2 (Reconstructed)": ["Darkon's Debris 2", "(Reconstructed)"],
};

export function EquipmentTitle({name}: {name: string}) {
  const lines = lineBreaks[name];
  return lines ? <>{lines[0]}<br />{' '}{lines[1]}</> : name;
}
