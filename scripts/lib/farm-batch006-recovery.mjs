// Batch 006 facts are scoped to exact canonical identities and hash-pinned
// sources. This is a field/route overlay, never whole-item verification.
import fs from "node:fs";
import { createHash } from "node:crypto";
import { parseFarmReviewPage } from "./farm-review-parser.mjs";
import { materialId } from "../../src/lib/material-requirements.mjs";

const source = url => ({ url, label: "AQW Wiki", sourceType: "wiki" });
const sameRows = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join("|");
function readProof(proof) {
  const bytes = fs.readFileSync(proof.path);
  if (createHash("sha256").update(bytes).digest("hex") !== proof.sha256)
    throw Error("Changed Batch 006 source: " + proof.path);
  return proof.format === "reviewed-web-facts"
    ? JSON.parse(bytes)
    : parseFarmReviewPage(bytes.toString(), proof.url);
}
function tree(rows) {
  return { kind: "allOf", requirements: rows.map(row => ({
    kind: "item", itemId: row.itemId || materialId(row.name), name: row.name,
    quantity: row.quantity, source: row.source, ...(row.temporary ? { temporary: true } : {}),
  })) };
}

export function applyBatch006FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(r => r.id)).size !== 20)
    throw Error("Batch 006 requires twenty unique identities");
  const proofs = new Map(recovery.sources.map(proof => [proof.url, { proof, body: readProof(proof) }]));
  const register = task => {
    const entry = proofs.get(task.source);
    const panel = entry?.body.quests?.find(q => (q.name || q.quest) === task.quest);
    if (!panel || sameRows(panel.required || panel.rows) !== sameRows(task.rows))
      throw Error("Batch 006 quest source mismatch: " + task.id);
    const value = { ...task, verificationStatus: "verified", sourceHash: entry.proof.sha256,
      sectionIdentity: panel.sectionIdentity || "reviewed-web-facts/" + task.id,
      evidence: [{ url: task.source, sourceFile: entry.proof.path, sourceHash: entry.proof.sha256 }],
      rows: task.rows.map(row => ({ ...row, itemId: row.itemId || materialId(row.name), source: row.source || task.source })) };
    if (registry.quests[task.id] && JSON.stringify(registry.quests[task.id]) !== JSON.stringify(value))
      throw Error("Conflicting Batch 006 quest: " + task.id);
    registry.quests[task.id] = value;
    return value;
  };
  for (const record of recovery.records) {
    const item = items.find(i => i.id === record.id);
    const entry = proofs.get(record.wikiUrl);
    if (!item || item.wikiUrl !== record.wikiUrl || !entry)
      throw Error("Batch 006 canonical identity mismatch: " + record.id);
    item.fieldEvidence = { ...item.fieldEvidence };
    if (record.boosts) {
      for (const boost of record.boosts)
        if (!entry.body.text.includes(boost.percent + "%"))
          throw Error("Batch 006 boost absent from source: " + record.id);
      item.boosts = record.boosts.map(boost => ({ ...boost, scope: "equipped", source: item.wikiUrl, sourceHash: entry.proof.sha256 }));
      item.boostReviewStatus = "verified";
      item.fieldEvidence.boosts = item.wikiUrl;
    }
    if (record.boostReviewStatus === "unverified" && !item.boosts?.length)
      item.boostReviewStatus = "unverified";
    if (record.baseLevel != null) {
      if (!entry.body.text.includes("Base Level: " + record.baseLevel))
        throw Error("Batch 006 base Level absent from source: " + record.id);
      item.level = record.baseLevel;
      item.fieldEvidence.level = item.wikiUrl;
    }
    item.batch006Review = { checkedAt: recovery.checkedAt, source: item.wikiUrl,
      sourceFile: entry.proof.path, sourceHash: entry.proof.sha256,
      status: "PARTIAL", unresolved: record.unresolved };
    for (const patch of record.routes || []) {
      const route = item.acquisitionRoutes.find(r => r.id === patch.id);
      if (!route) throw Error("Missing Batch 006 route: " + record.id + "/" + patch.id);
      if (patch.steps) route.steps = patch.steps;
      if (patch.shopGate) {
        const ids = route.questWorkflowIds || [];
        const stop = ids.findIndex(id => registry.quests[id]?.quest === patch.shopGate);
        if (stop < 0) throw Error("Missing Batch 006 shop gate: " + record.id);
        const allowed = new Set(ids.slice(0, stop + 1));
        route.questWorkflowIds = [...allowed];
        route.questGraph = (route.questGraph || []).filter(node => allowed.has(node.questId));
        route.storyPrerequisites = (route.storyPrerequisites || []).filter(q => !q.questId || allowed.has(q.questId));
      }
      if (patch.existingQuestRecipe) {
        const task = registry.quests[patch.existingQuestRecipe];
        const proof = task && proofs.get(task.source);
        const panel = proof?.body.quests?.find(q => q.name === task.quest);
        if (!task || !panel || sameRows(panel.required) !== sameRows(task.rows))
          throw Error("Batch 006 existing quest recipe mismatch: " + record.id);
        route.directMaterials = task.rows;
        route.materialTree = tree(task.rows);
        route.materialTotalsComplete = false;
      }
      if (patch.acquire) {
        if (route.questWorkflowIds?.length || route.farmTasks?.length)
          throw Error("Reconcile existing Batch 006 tasks before replacement: " + record.id);
        const acquire = register(patch.acquire);
        const dependencies = (patch.dependencies || []).map(register);
        route.questReward = acquire.quest;
        route.npc = acquire.npc;
        route.location = acquire.location || acquire.map;
        route.mapCommand = acquire.map;
        route.directMaterials = acquire.rows;
        route.materialTree = tree(acquire.rows);
        route.questWorkflowIds = [acquire.id, ...dependencies.map(q => q.id)];
        route.questGraph = [{ questId: acquire.id, role: "directAcquisition", display: "stepper", source: acquire.source },
          ...dependencies.map(q => ({ questId: q.id, role: "materialSource", display: "condition", source: q.source }))];
        route.materialTotalsComplete = false;
        route.isolationStatus = "VERIFIED_DIRECT";
        for (const dependency of dependencies) {
          const reward = dependency.fixedRewards?.[0];
          if (!reward) throw Error("Batch 006 material quest has no fixed yield: " + dependency.id);
          const id = materialId(reward.name);
          const profile = registry.materials[id] || { name: reward.name, method: "Quest", tasks: [] };
          profile.questIds = [...new Set([...(profile.questIds || []), dependency.id])];
          registry.materials[id] = profile;
        }
      }
      if (patch.ingredientApplicability) route.ingredientApplicability = patch.ingredientApplicability;
      route.sources = [...new Map([...(route.sources || []), ...[record.wikiUrl, ...(patch.sources || [])].map(source)].map(s => [s.url, s])).values()];
    }
  }
}
