// Vite can give the Farm facade an anonymous key when it shares imports with
// its lazy panels. Resolve it via its published dynamic child in that case.
export function farmStyleEntry(manifest) {
  const direct = "src/features/farm/route.tsx";
  if (manifest[direct]) return direct;
  return manifest["index.html"]?.dynamicImports?.find(key =>
    manifest[key]?.dynamicImports?.includes("src/features/farm/FarmEquipmentSets.tsx"),
  );
}
