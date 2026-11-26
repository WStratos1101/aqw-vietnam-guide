// Read only, bounded by the twenty Batch 008 roots and observed source URLs.
// This inventories evidence gaps; it never asserts complete leaf coverage.
import fs from "node:fs";
import { parseFarmReviewPage } from "./lib/farm-review-parser.mjs";
const read = path => JSON.parse(fs.readFileSync(path, "utf8"));
const recovery = read("content-sources/farm/source-recovery/batch-008.json");
const items = read("artifacts/qa/batch-008/overlay-preview.json");
const registry = read("artifacts/qa/batch-008/registry-preview.json");
const sourceRows = ["content-sources/farm/review/pages.json", "content-sources/farm/equipment-sets/sources.json",
  "content-sources/farm/quest-workflow-review.json", "content-sources/farm/refinement/sources.json"]
  .flatMap(path => { const value = read(path); return Array.isArray(value) ? value : value.sources; });
const sources = new Map(sourceRows.map(source => [source.url, source]));
const cache = new Map(read("artifacts/qa/batch-008/item-source-review.json").map(page => [page.url, page]));
const leaves = node => !node ? [] : node.kind === "item" ? [node] : (node.requirements || []).flatMap(leaves);
const proofs = new Map(recovery.sources.map(p => [p.url, p]));
const load = url => {
  const proof = proofs.get(url);
  if (proof?.format === 'reviewed-web-facts') {
    const page = read(proof.path).pages.find(p => p.url === url);
    return { ...page, sourceFile: proof.path, sourceHash: proof.sha256 };
  }

  if (cache.has(url)) return cache.get(url);
  const source = sources.get(url);
  if (!source) return null;
  const page = { ...source, ...parseFarmReviewPage(fs.readFileSync(source.sourceFile, "utf8"), url) };
  cache.set(url, page);
  return page;
};
const result = recovery.records.map(record => {
  const item = items.find(item => item.id === record.id), nodes = [], seen = new Set();
  // Include unlock workflows for 0 AC shops: an empty purchase recipe says
  // nothing about the materials consumed before that purchase is unlocked.
  const queue = item.acquisitionRoutes.flatMap(route => [
    ...(route.directMaterials?.length ? route.directMaterials : leaves(route.materialTree)),
    ...(route.questWorkflowIds || []).flatMap(id => registry.quests[id]?.rows || []),
  ])
    .map(row => ({ row, path: [record.id], url: row.wikiUrl || items.find(item => item.id === row.itemId)?.wikiUrl || null }));
  for (let index = 0; index < queue.length; index++) {
    const { row, path, url } = queue[index], key = url || row.itemId || row.name;
    if (seen.has(key)) { nodes.push({ name: row.name, url, status: path.includes(key) ? "CYCLE_NO_EXPANSION" : "SHARED_REFERENCE_NO_DOUBLE_COUNT", path }); continue; }
    seen.add(key);
    if (row.temporary || row.usage === "owned") {
      nodes.push({ name: row.name, source: row.source, status: "TEMPORARY_OR_OWNED_NOT_PERSISTENT_TOTAL", path }); continue;
    }
    const profile = registry.materials[row.itemId], quests = (profile?.questIds || []).map(id => registry.quests[id]).filter(Boolean);
    if (quests.length) {
      nodes.push({ name: row.name, url, quantity: row.quantity, status: "SOURCE_QUEST_ROWS_OBSERVED_CHAIN_PARTIAL",
        questSources: quests.map(q => ({ id: q.id, source: q.source, sourceHash: q.sourceHash, rowsPerTurn: q.rows,
          fixedRewards: q.fixedRewards, ownedItems: q.ownedItems })), path,
        nextAction: "Review each alternative separately and verify yield/gates before computing full leaf totals." });
      for (const quest of quests) for (const child of quest.rows)
        queue.push({ row: child, url: child.wikiUrl || null, path: [...path, key] });
      continue;
    }
    const page = url ? load(url) : null;
    if (!page) {
      nodes.push({ name: row.name, url, quantity: row.quantity, source: row.source,
        status: url ? "PENDING_SNAPSHOT" : "PENDING_EXACT_ITEM_URL", path,
        nextAction: "Open the exact named material link from the parent source; verify yield, NPC/monster, map and access. No URL guessed." });
      continue;
    }
    const recipes = page.mergeRecipes?.filter(recipe => recipe.tree) || [];
    nodes.push({ name: row.name, url, quantity: row.quantity,
      status: recipes.length ? "RECIPE_OBSERVED" : "SOURCE_OBSERVED_LEAF_ROUTE_REVIEW_PENDING",
      sourceFile: page.sourceFile, sourceHash: page.sourceHash, recipes: recipes.map(recipe => recipe.tree),
      droppedBy: page.droppedBy, locations: page.locationLinks, path,
      nextAction: "Keep recipe alternatives separate; source presence alone does not verify a complete leaf route." });
    for (const recipe of recipes) for (const child of leaves(recipe.tree))
      queue.push({ row: child, url: child.wikiUrl || null, path: [...path, key] });
    if (queue.length > 2500) throw Error("Unexpectedly unbounded Batch 008 material graph");
  }
  return { id: record.id, complete: false, nodes };
});
fs.writeFileSync("artifacts/qa/batch-008/material-graph-review.json", JSON.stringify(result, null, 2) + "\n");
console.log({ targetGraphs: result.length, pendingNodes: result.flatMap(row => row.nodes).filter(node => node.status.startsWith("PENDING")).length });
// Compare every referenced quest panel, including checks formerly marked complete.
const questReviews = [];
for (const record of recovery.records) {
  const item = items.find(i => i.id === record.id);
  for (const route of item.acquisitionRoutes) for (const id of route.questWorkflowIds || []) {
    const task = registry.quests[id], page = task && load(task.source);
    const panel = page?.quests?.find(q => q.name === task.quest && q.sectionIdentity === task.sectionIdentity);
    const signature = rows => (rows || []).map(r => `${r.name}:${r.quantity}`).sort().join('|');
    questReviews.push({ id: record.id, route_id: route.id, quest_id: id, source: task?.source,
      sourceFile: page?.sourceFile, sourceHash: page?.sourceHash,
      directRowsMatch: !!panel && signature(panel.required) === signature(task.rows),
      required: panel?.required, retainedRows: task?.rows,
      status: panel ? 'SOURCE_PANEL_READ_FULL_CHAIN_PARTIAL' : 'PENDING_EXACT_SOURCE_PANEL',
      nextAction: 'Verify every material source/yield and map access independently; empty rows are not proof of no requirements.' });
  }
}
fs.writeFileSync('artifacts/qa/batch-008/quest-panel-review.json', JSON.stringify(questReviews, null, 2) + '\n');
console.log({ questChecks: questReviews.length, directRowsMatch: questReviews.filter(q => q.directRowsMatch).length });
