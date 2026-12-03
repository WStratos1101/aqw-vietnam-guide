import { defineConfig } from "vite";
import { farmBrowserPayload } from "./scripts/lib/farm-browser-payload.mjs";

function pruneUltraEvidence(value) {
  if (!value || typeof value !== "object") return;
  for (const key of ["sourceNotes", "sourceText", "materialEvidence", "sourceMetadata", "questAcceptanceEvidence"])
    delete value[key];
  for (const child of Object.values(value)) pruneUltraEvidence(child);
}

export default defineConfig({
  plugins: [{
    name: "omit-internal-content-evidence-from-client",
    enforce: "pre",
    transform(code, id, options) {
      if (options?.ssr) return;
      const file = id.split("?")[0];
      if (file.endsWith("/src/content/ultra/recovery.json")) {
        const data = JSON.parse(code);
        delete data.audit;
        delete data.recipeAudit;
        pruneUltraEvidence(data);
        for (const detail of Object.values(data.details))
          for (const item of detail.additionalEquipment || []) delete item.blocks;
        return { code: JSON.stringify(data), map: null };
      }
      const farm = file.match(/\/src\/content\/farm\/(catalog-v2\.generated\.json|equipment-sets\.generated\.json)$/);
      if (farm) {
        return { code: JSON.stringify(farmBrowserPayload(farm[1], JSON.parse(code))), map: null };
      }
    },
  }],
  build: {
    manifest: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react-vendor";
        },
      },
    },
  },
});
