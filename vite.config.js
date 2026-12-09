import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import { farmBrowserPayload } from "./scripts/lib/farm-browser-payload.mjs";

function pruneUltraEvidence(value) {
  if (!value || typeof value !== "object") return;
  for (const key of ["sourceNotes", "sourceText", "materialEvidence", "sourceMetadata", "questAcceptanceEvidence"])
    delete value[key];
  for (const child of Object.values(value)) pruneUltraEvidence(child);
}

const DEFAULT_R2_ASSET_BASE_URL = "https://pub-1fd49aa5f7d843ceb954a760a8f9c379.r2.dev";

export default defineConfig(({ command }) => {
  const rawBase =
    process.env.VITE_ASSET_BASE_URL ??
    (command === "build" ? DEFAULT_R2_ASSET_BASE_URL : "");
  const assetBaseUrl = rawBase === "local" ? "" : rawBase.replace(/\/+$/, "");

  return {
  plugins: [
    {
      name: "copy-non-r2-public-assets",
      apply: "build",
      closeBundle() {
        const publicDir = path.resolve("public");
        const outDir = path.resolve("dist");
        const skipTopLevel = new Set(["images", "art", ".DS_Store"]);
        for (const ent of fs.readdirSync(publicDir, { withFileTypes: true })) {
          if (ent.name.startsWith("._") || skipTopLevel.has(ent.name)) continue;
          const src = path.join(publicDir, ent.name);
          const dest = path.join(outDir, ent.name);
          fs.cpSync(src, dest, {
            recursive: true,
            filter: (p) => !path.basename(p).startsWith("._") && path.basename(p) !== ".DS_Store",
          });
        }
      },
    },
    {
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
    },
    ...(assetBaseUrl
      ? [
          {
            name: "rewrite-asset-base-url",
            enforce: "post",
            transform(code, id) {
              if (id.includes("node_modules")) return;
              if (!code.includes("/images/") && !code.includes("/art/")) return;
              const next = code.replace(
                /(["'(])\/((?:images|art)\/[^"')\s]+)/g,
                `$1${assetBaseUrl}/$2`,
              );
              return next === code ? null : { code: next, map: null };
            },
          },
        ]
      : []),
  ],
  build: {
    copyPublicDir: false,
    manifest: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react-vendor";
          if (/node_modules\/lucide-react\//.test(id)) return "icons-vendor";
        },
      },
    },
  },
  };
});
