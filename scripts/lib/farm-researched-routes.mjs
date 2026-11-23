import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { loadVerifiedFarmPages } from "./farm-review-parser.mjs";
import { materialId } from "../../src/lib/material-requirements.mjs";

const wikiSource = url => ({ url, label: "AQW Wiki", sourceType: "wiki" });
const uniqueSources = sources => [...new Map(sources.map(entry => [entry.url, entry])).values()];
const andTree = rows => ({
  kind: "allOf",
  requirements: rows.map(({ itemId, name, quantity, source, wikiUrl }) => ({
    kind: "item", itemId, name, quantity, source, ...(wikiUrl ? { wikiUrl } : {}),
  })),
});

function registerQuest(quests, quest, pages) {
  const page = pages.get(quest.source);
  const signature = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join("|");
  const matches = page?.quests.filter(panel => panel.name === quest.quest &&
    signature(panel.required) === signature(quest.rows));
  if (matches?.length !== 1) throw new Error(`Reviewed recipe disagrees with Wiki: ${quest.id}`);
  const panel = matches[0];
  if (!quest.rows?.length || quest.rows.some(row => !Number.isSafeInteger(row.quantity) || row.quantity < 1)) {
    throw new Error(`Invalid reviewed quest ingredients: ${quest.id}`);
  }
  const task = {
    ...quest,
    rows: quest.rows.map(row => ({
      ...row, itemId: materialId(row.name), source: row.wikiUrl || quest.source,
    })),
    verificationStatus: "verified",
    sectionIdentity: panel.sectionIdentity,
    sourceHash: page.sourceHash,
    evidence: [{ source: "wiki", url: page.url, sourceFile: page.sourceFile, sourceHash: page.sourceHash }],
  };
  if (quests[task.id] && JSON.stringify(quests[task.id]) !== JSON.stringify(task)) {
    throw new Error(`Conflicting reviewed quest: ${task.id}`);
  }
  quests[task.id] = task;
  return task;
}

function applyRoute(item, entry, registry, pages) {
  const { id, source, quests = [], dependencyQuests = [], ...fields } = entry;
  const route = item.acquisitionRoutes.find(candidate => candidate.id === id);
  if (!route) throw new Error(`Missing reviewed Farm route: ${item.id}/${id}`);
  const tasks = quests.map(quest => registerQuest(registry.quests, quest, pages));
  const dependencies = dependencyQuests.map(quest => registerQuest(registry.quests, quest, pages));
  Object.assign(route, fields);
  route.sources = uniqueSources([
    ...(route.sources || []), ...[source, ...dependencies.map(task => task.source)].map(wikiSource),
  ]);
  for (const task of route.completionTasks || []) {
    task.location = route.location;
    task.map = route.mapCommand;
    if (route.npc) task.npc = route.npc;
  }

  if (tasks.length) {
    if (route.questWorkflowIds?.length || route.farmTasks?.length) {
      throw new Error(`Existing quest data must be reconciled before replacing ${item.id}/${id}`);
    }
    const alternatives = tasks.map(task => ({
      name: task.quest, questId: task.id, workflowIds: [task.id], directMaterials: task.rows,
    }));
    route.questReward = tasks.length === 1 ? tasks[0].quest : null;
    route.questAlternatives = tasks.length === 1 ? [] : tasks.map(task => ({
      quest: task.quest, npc: task.npc, sources: [task.source],
    }));
    route.questOptions = tasks.length === 1 ? [] : alternatives;
    route.questWorkflowIds = tasks.map(task => task.id);
    route.questGraph = tasks.map(task => ({
      questId: task.id, role: "acquisition", display: "stepper", source: task.source,
    }));
    route.directMaterials = tasks.length === 1 ? tasks[0].rows : [];
    route.materialTree = tasks.length === 1 ? andTree(tasks[0].rows) : {
      kind: "anyOf", requiredChoices: 1, requirements: tasks.map(task => andTree(task.rows)),
    };
    route.isolationStatus = "VERIFIED_DIRECT";
    // These rows record each turn-in. Deeper dependencies and live gates are still open.
    route.materialTotalsComplete = false;
  }

  if (dependencies.length) {
    route.questWorkflowIds = [...new Set([...(route.questWorkflowIds || []), ...dependencies.map(task => task.id)])];
    // The merge plan already counts the direct inputs. Keep source quests out of its total.
    route.questGraph = [...(route.questGraph || []), ...dependencies.map(task => ({
      questId: task.id, role: "materialSource", display: "condition", source: task.source,
    }))];
    route.storyPrerequisites = [...(route.storyPrerequisites || []), ...dependencies.map(task => ({
      questId: task.id, name: task.quest, npc: task.npc, location: task.map, source: task.source,
    }))];
  }

  if (route.method === "Shop" && route.purchase) route.isolationStatus = "VERIFIED_DIRECT";
}

export function applyResearchedFarmRoutes(items, registry, recovery, sourceRecords) {
  const sources = new Map(sourceRecords.map(entry => [entry.url, entry]));
  const pages = new Map(loadVerifiedFarmPages(recovery.questSourceUrls.map(url => {
    const entry = sources.get(url);
    if (!entry) throw new Error(`Missing reviewed Wiki snapshot: ${url}`);
    const { sourceFile, sourceHash } = entry;
    return { url, sourceFile, sourceHash };
  })).map(page => [page.url, page]));
  for (const { name, quest } of recovery.materialQuests || []) {
    const task = registerQuest(registry.quests, quest, pages);
    const id = materialId(name);
    const profile = registry.materials[id] || { name, method: "Quest", tasks: [] };
    profile.questIds = [...new Set([...(profile.questIds || []), task.id])];
    registry.materials[id] = profile;
  }

  const byId = new Map(items.map(item => [item.id, item]));
  for (const record of recovery.records) {
    const item = byId.get(record.id);
    if (!item || item.wikiUrl !== record.wikiUrl) {
      throw new Error(`Reviewed Farm Wiki identity mismatch: ${record.id}`);
    }
    if (record.boosts) {
      const actualHash = createHash("sha256").update(readFileSync(record.boostSnapshotPath)).digest("hex");
      if (actualHash !== record.boostSnapshotSha256) throw new Error(`Changed boost source: ${item.id}`);
      item.boosts = record.boosts.map(boost => ({
        ...boost, scope: "equipped", source: record.wikiUrl, sourceHash: record.boostSnapshotSha256,
      }));
      item.boostReviewStatus = "verified";
      item.fieldEvidence = { ...item.fieldEvidence, boosts: record.wikiUrl };
    }
    if (record.boostReviewStatus === "unverified" && !item.boosts?.length) {
      item.boostReviewStatus = "unverified";
    }
    if (record.availability) {
      item.availability = record.availability;
      item.fieldEvidence = { ...item.fieldEvidence, availability: record.wikiUrl };
    }
    for (const route of record.routes || []) applyRoute(item, route, registry, pages);
  }
}
