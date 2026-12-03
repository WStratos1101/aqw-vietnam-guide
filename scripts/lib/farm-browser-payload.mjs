// The canonical JSON (including provenance and review history) is the input to
// all validation scripts and to SSR. This projection only changes the data Vite
// sends to an interactive browser. Keep runtime source links and whole workflows.
const itemAuditFields = new Set([
  "acquisitionFactionEvidence", "classificationEvidence", "fieldEvidence",
  "groupEvidence", "identityEvidence", "imageEvidence", "legacyGroupId",
  "provenance", "recoveredMetadataEvidence",
]);
const auditField = key => itemAuditFields.has(key) || /^batch\d+Review$/.test(key);

export function farmBrowserPayload(filename, data) {
  if (filename === "catalog-v2.generated.json") {
    return {
      ...data,
      items: data.items.map(item => {
        if (item.projectIdentity) return item;
        const visible = Object.fromEntries(Object.entries(item).filter(([key]) => !auditField(key)));
        if (visible.wikiDetails) {
          const { evidence, ...details } = visible.wikiDetails;
          visible.wikiDetails = details;
        }
        return visible;
      }),
    };
  }
  if (filename === "equipment-sets.generated.json") {
    return { ...data, sets: data.sets.map(({ evidence, ...set }) => set) };
  }
  return data;
}
