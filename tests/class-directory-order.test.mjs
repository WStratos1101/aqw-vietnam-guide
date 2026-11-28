import test from "node:test";
import assert from "node:assert/strict";
import { build } from "esbuild";
import fs from "node:fs";

const { outputFiles } = await build({
  entryPoints: ["src/lib/class-card-name.ts"],
  bundle: true, write: false, platform: "node", format: "esm",
});
const { classCardPresentation, compareClassCards } = await import(
  "data:text/javascript;base64," + Buffer.from(outputFiles[0].text).toString("base64")
);
const read = path => JSON.parse(fs.readFileSync(path, "utf8"));

test("new classes are inserted by displayed name regardless of catalog position", () => {
  const catalog = read("src/content/classes/catalog.json");
  const aegir = read("src/content/classes/aegir-concept.json");
  const early = catalog.filter(p => /^(abyssal-angel-|alpha-omega-|alpha-pirate-|arachnomancer-|arcana-invoker-)/.test(p.id));
  const names = [...early, aegir].sort(compareClassCards).map(p => classCardPresentation(p).name);
  assert.deepEqual(names, ["Abyssal Angel", aegir.name, "Alpha Omega", "Alpha Pirate", classCardPresentation(early.find(p => p.id.startsWith("arachnomancer-"))).name, "Arcana Invoker"]);
  const futureClass = { id: "last-added", name: "Albatross" };
  assert.deepEqual([aegir, ...early, futureClass].sort(compareClassCards).slice(0, 3).map(p => p.id),
    [early.find(p => p.id.startsWith("abyssal-angel-")).id, aegir.id, futureClass.id]);
});

test("display identity beats stored name and equal names use stable IDs", () => {
  const invoker = { id: "arcana-invoker-ai", name: "Z" };
  const rows = [invoker, { id: "b", name: "Blade 2" }, { id: "a", name: "blade 2" }, { id: "c", name: "Blade 10" }];
  assert.deepEqual(rows.sort(compareClassCards).map(p => p.id), [invoker.id, "a", "b", "c"]);
});
