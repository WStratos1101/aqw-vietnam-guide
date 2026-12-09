import { farmStyleEntry } from "./lib/farm-style-entry.mjs";
import { THALUNETH_PATH } from "../src/lib/thaluneth-identity.mjs";
import { build } from "esbuild";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";
const siteOrigin = "https://aqwvnc.pages.dev";

const manifest = JSON.parse(fs.readFileSync("dist/.vite/manifest.json", "utf8"));
const farmEntry = farmStyleEntry(manifest);
if (!manifest[farmEntry]) throw Error("Missing Farm route in the client manifest");

const initialStyles = new Set(manifest["index.html"].css ?? []);
const visitedChunks = new Set();
function farmStylesForChunk(key) {
  if (visitedChunks.has(key)) return [];
  visitedChunks.add(key);
  const { css = [], imports = [] } = manifest[key];
  return [...imports.flatMap(farmStylesForChunk), ...css];
}
const farmStyles = [...new Set(farmStylesForChunk(farmEntry))]
  .filter(file => !initialStyles.has(file))
  .map(file => `<link rel="stylesheet" crossorigin href="/${file}">`)
  .join("\n");

await build({
  external: ['/images/*'],
  entryPoints: ["src/server.tsx"],
  bundle: true,
  platform: "node",
  format: "esm",
  packages: "external",
  outfile: ".build-tmp/server.mjs",
});
try {
  const { routes, render, bodyUrlForPath } = await import(
    pathToFileURL(path.resolve(".build-tmp/server.mjs")).href
  );
  const template = fs.readFileSync("dist/index.html", "utf8");
  const escape = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
  for (const route of [...routes, "/404"]) {
    globalThis.location = { pathname: route, search: "" };
    const bodyUrl = bodyUrlForPath(route);
    globalThis.__AQW_BODY__ = bodyUrl
      ? JSON.parse(fs.readFileSync("public" + bodyUrl, "utf8"))
      : undefined;
    const rendered = render(route);
    const target =
      route === "/"
        ? "dist/index.html"
        : route === "/404"
          ? "dist/404.html"
          : path.join("dist", route, "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    let html = template
      .replace('<div id="root"></div>', `<div id="root">${rendered.html}</div>`)
      .replace(
        /<title>[^<]*<\/title>/,
        `<title>${escape(route === "/404" ? "Không tìm thấy trang | AQW Vietnam Guide" : rendered.title)}</title>`,
      )
      .replace(
        /(<meta name="description" content=")[^"]*/,
        `$1${escape(rendered.description)}`,
      );
    html = html
      .replace(
        /(<meta property="og:title" content=")[^"]*/,
        `$1${escape(rendered.title)}`,
      )
      .replace(
        /(<meta property="og:description" content=")[^"]*/,
        `$1${escape(rendered.description)}`,
      );
    // Paint prerendered Farm content with the same styles used after its dynamic import.
    if (route === "/farm" || route.startsWith("/farm/item/")) {
      html = html.replace("</head>", `${farmStyles}\n</head>`);
    }
    if (route === THALUNETH_PATH) {
      const canonical = new URL(route, siteOrigin).href;
      const metadata = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        url: canonical,
        name: rendered.title,
        description: rendered.description,
        copyrightYear: 2026,
        copyrightNotice:
          "© 2026 WStratos (Website, source code, cốt truyện tiếng Việt) · © 2020 Guild AQWVietnam Collector (Thông tin tiếng Việt) · © Artix Entertainment LLC (Hình ảnh và thông tin nguyên bản).",
        copyrightHolder: [
          { "@type": "Person", name: "WStratos" },
          { "@type": "Organization", name: "Guild AQWVietnam Collector" },
        ],
      }).replaceAll("<", "\\u003c");
      html = html.replace("</head>", [
        `<link rel="canonical" href="${escape(canonical)}">`,
        `<meta property="og:url" content="${escape(canonical)}">`,
        `<script type="application/ld+json">${metadata}</script>`,
        "</head>",
      ].join("\n"));
    }
    if (globalThis.__AQW_BODY__)
      html = html.replace(
        "</body>",
        `<script id="aqw-page-data" type="application/json">${JSON.stringify(globalThis.__AQW_BODY__).replaceAll("<", "\u003c")}</script></body>`,
      );
    fs.writeFileSync(
      target,
      route === "/404"
        ? html.replace(
            "</head>",
            '<meta name="robots" content="noindex"/></head>',
          )
        : html,
    );
  }
  fs.writeFileSync("dist/routes.json", JSON.stringify(routes, null, 2));
  const sitemapUrls = routes.map(route => {
    const url = new URL(route, siteOrigin).href.replaceAll("&", "&amp;");
    return `  <url><loc>${url}</loc></url>`;
  });
  fs.writeFileSync("dist/sitemap.xml", [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapUrls,
    "</urlset>",
    "",
  ].join("\n"));
  console.log(`Prerendered ${routes.length} routes and 404 HTML.`);
} finally {
  fs.rmSync(".build-tmp", { recursive: true, force: true });
}
