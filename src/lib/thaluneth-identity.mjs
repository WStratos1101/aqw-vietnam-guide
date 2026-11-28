// Keep shared links and local checklist namespaces valid across the rename.
export const THALUNETH_SLUG = "ultra-thaluneth";
export const LEGACY_THALUNETH_SLUG = "ultra-isharmla";
export const THALUNETH_PATH = `/ultra-boss/${THALUNETH_SLUG}`;
export const LEGACY_THALUNETH_PATH = `/ultra-boss/${LEGACY_THALUNETH_SLUG}`;

export function canonicalUltraPath(pathname) {
  return pathname.replace(/\/$/, "") === LEGACY_THALUNETH_PATH
    ? THALUNETH_PATH
    : pathname;
}
