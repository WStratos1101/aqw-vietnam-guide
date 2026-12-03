import { materialLeaves } from "../../src/lib/material-requirements.mjs";

const wiki = "https://aqwwiki.wikidot.com/";
const reference = url => ({ url, label: "AQW Wiki", sourceType: "wiki" });
const recipe = rows => rows.map(row => [row.name, row.quantity]);

export function applyPhase02aFarmRecovery(items, removedRoutes, { merges }) {
  for (const entry of merges) {
    const item = items.find(row => row.id === entry.id);
    const routeId = "wiki-location";
    const active = item?.acquisitionRoutes.find(row => row.id === routeId);
    const previous = active || removedRoutes.find(row => row.itemId === entry.id && row.routeId === routeId)?.previous;
    const directMaterials = entry.materials.map(([itemId, name, slug, quantity]) => ({
      kind: "item", itemId, name, quantity, wikiUrl: wiki + slug, source: entry.source,
    }));
    if (item?.wikiUrl !== entry.wikiUrl || previous?.method !== "Merge" ||
        JSON.stringify(recipe(materialLeaves(previous.materialTree))) !== JSON.stringify(recipe(directMaterials))) {
      throw Error("Phase 02A Farm identity or direct recipe changed: " + entry.id);
    }

    const materialTree = { kind: "allOf", requirements: directMaterials };
    const cost = directMaterials.map(row => row.name + " ×" + row.quantity).join(", ");
    const merge = `Gặp ${entry.npc} tại ${entry.map}, mở ${entry.shop} và nộp ${cost}.`;
    const steps = [
      { id: "unlock", text: entry.prerequisite.value, source: entry.prerequisite.source },
      ...(entry.ingredientQuest ? [{ id: "ingredient", text: entry.ingredientQuest.instruction, source: entry.ingredientQuest.source }] : []),
      { id: "acquisition-fact", text: merge, source: entry.source },
    ];
    const urls = [...new Set([entry.wikiUrl, ...steps.map(step => step.source)])];
    const route = {
      ...previous,
      location: entry.shop, npc: entry.npc, mapCommand: entry.map,
      description: merge, steps: steps.map(step => step.text),
      sources: urls.map(reference),
      prerequisites: [entry.prerequisite],
      directMaterials, materialTree,
      materialTotalsComplete: false,
      isolationStatus: "VERIFIED_DIRECT",
      ingredientApplicability: {
        ...previous.ingredientApplicability, quest: "not_applicable", recipe: "applicable", source: entry.source,
        reason: "Vật phẩm được nhận qua Merge. Quest lấy nguyên liệu là bước riêng.",
      },
      fieldEvidence: { ...previous.fieldEvidence, directMaterials: entry.source },
      completionTasks: [{
        ...previous.completionTasks?.[0],
        id: previous.completionTasks?.[0]?.id ?? `receive-${entry.id}-${routeId}`,
        title: "Merge " + item.name,
        source: entry.source, npc: entry.npc, map: entry.map, location: entry.shop,
        preconditions: [entry.prerequisite.value], rows: directMaterials, reward: item.name,
      }],
      guidePaths: [{
        id: "verified-acquisition", label: "Cách nhận", coverage: "acquisition_only",
        verificationStatus: "verified", availability: "unknown",
        steps: steps.map((step, index) => ({
          id: step.id, title: "Bước " + (index + 1), text: step.text, sources: [step.source],
        })),
      }],
    };
    if (active) Object.assign(active, route);
    else item.acquisitionRoutes.push(route);
    const { reason, ...brief } = item.acquisitionBrief;
    item.acquisitionBrief = { ...brief, status: "verified", kind: "Merge", text: merge,
      location: entry.shop, materialTree };
  }
}
