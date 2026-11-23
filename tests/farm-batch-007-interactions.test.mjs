import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { build } from "esbuild";
import { Window } from "happy-dom";
import { act, createElement } from "react";
const window = new Window({ url: "http://localhost/farm" });
for (const key of ["window", "document", "HTMLElement", "Node", "Event", "MouseEvent", "localStorage"])
  globalThis[key] = key === "window" ? window : window[key];
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { createRoot } = await import("react-dom/client");
const bundle = await build({ stdin: { contents: "export {Directory} from './src/features/farm/route';", resolveDir: process.cwd(), loader: "tsx" },
  bundle: true, write: false, platform: "node", format: "esm", packages: "external", loader: { ".css": "empty" } });
await fs.mkdir("artifacts/qa/batch-007", { recursive: true });
await fs.writeFile("artifacts/qa/batch-007/interactions.mjs", bundle.outputFiles[0].text);
const { Directory } = await import("../artifacts/qa/batch-007/interactions.mjs");
const recovery = JSON.parse(await fs.readFile("content-sources/farm/source-recovery/batch-007.json", "utf8"));
const catalog = JSON.parse(await fs.readFile("src/content/farm/catalog-v2.generated.json", "utf8"));
const host = document.createElement("div"); document.body.append(host);
const root = createRoot(host);
const click = async button => { assert.ok(button); await act(async () => button.dispatchEvent(new window.MouseEvent("click", { bubbles: true }))); };
const tab = (detail, name) => [...detail.querySelectorAll('[role="tab"]')].find(button => button.textContent === name);

test("all twenty Batch 007 names search and deep-link to their canonical existing Farm detail and image", async () => {
  for (const record of recovery.records) {
    const item = catalog.items.find(item => item.id === record.id);
    window.history.replaceState(null, "", "/farm?" + new URLSearchParams({ item: item.id, q: item.name }));
    await act(async () => root.render(createElement(Directory, { key: item.id })));
    const detail = host.querySelector(`[data-item-id="${item.id}"]`);
    assert.ok(detail, item.id);
    assert.ok(host.querySelector(`[data-inventory-item="${item.id}"]`), item.id + " search");
    assert.equal(detail.querySelector(".fv2-image-large img").getAttribute("src"), item.image);
    const materials = tab(detail, "Nguyên liệu");
    if (materials) {
      await click(materials);
      for (const disclosure of detail.querySelectorAll(".fv32-collapsible-material"))
        assert.equal(disclosure.open, false, item.id + ": material sections default closed");
    }
  }
});

test("DeathLord acquisition guide shows its distinct Voucher and quest", async () => {
 for(const [id,quest] of [["archfiend-deathlord","It Calls to You"],["archfiend-deathlord-helmet","The Swirling Abyss Gathers"]]){
  window.history.replaceState(null,"","/farm?item="+id);
  await act(async()=>root.render(createElement(Directory,{key:id})));
  const detail=host.querySelector(`[data-item-id="${id}"]`);
  await click(tab(detail,"Hướng dẫn Farm"));
  assert.ok(detail.textContent.includes(quest));
  assert.ok(detail.textContent.includes("Voucher of Nulgath"));
 }
 await act(async()=>root.unmount());window.happyDOM.abort();
});
