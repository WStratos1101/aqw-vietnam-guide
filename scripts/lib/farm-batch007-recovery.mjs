// Exact-identity field/route recovery. Source hashes guard against silent drift.
import fs from "node:fs";
import { createHash } from "node:crypto";
import { parseFarmReviewPage } from "./farm-review-parser.mjs";
import { materialId } from "../../src/lib/material-requirements.mjs";

const signature = rows => rows.map(r => `${materialId(r.name)}:${r.quantity}`).sort().join("|");
export function applyBatch007FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(r => r.id)).size !== 20)
    throw Error("Batch 007 requires twenty unique identities");
  const proofs = new Map(recovery.sources.map(proof => {
    const bytes = fs.readFileSync(proof.path);
    if (createHash("sha256").update(bytes).digest("hex") !== proof.sha256)
      throw Error("Changed Batch 007 source: " + proof.path);
    return [proof.url, { ...proof, page: parseFarmReviewPage(bytes.toString(), proof.url) }];
  }));
  for (const record of recovery.records) {
    const item = items.find(i => i.id === record.id), proof = proofs.get(record.wikiUrl);
    if (!item || item.wikiUrl !== record.wikiUrl || !proof)
      throw Error("Batch 007 identity mismatch: " + record.id);
    item.fieldEvidence = { ...item.fieldEvidence };
    if (record.boosts) {
      for (const boost of record.boosts)
        if (!proof.page.text.includes(boost.percent + "%"))
          throw Error("Batch 007 boost absent: " + record.id);
      item.boosts = record.boosts.map(b => ({ ...b, scope: "equipped", source: record.wikiUrl, sourceHash: proof.sha256 }));
      item.boostReviewStatus = "verified";
      item.fieldEvidence.boosts = record.wikiUrl;
    } else if (record.boostReviewStatus === "unverified" && !item.boosts?.length) {
      item.boostReviewStatus = "unverified";
    }
    if (record.baseLevel != null) {
      if (!proof.page.text.includes("Base Level: " + record.baseLevel))
        throw Error("Batch 007 base level absent: " + record.id);
      item.level = record.baseLevel;
      item.fieldEvidence.level = record.wikiUrl;
    }
    item.batch007Review = { checkedAt: recovery.checkedAt, source: record.wikiUrl,
      sourceFile: proof.path, sourceHash: proof.sha256, status: "PARTIAL", unresolved: record.unresolved };
    for (const patch of record.routes) {
      const route = item.acquisitionRoutes.find(r => r.id === patch.id);
      if (!route) throw Error("Batch 007 route missing: " + record.id);
      if (patch.shopGate) {
        const shopProof = proofs.get(patch.shopSource);
        if (!shopProof?.page.text.includes(patch.shopGate) || !shopProof.page.text.includes(item.name))
          throw Error("Batch 007 purchase gate source mismatch: " + record.id);
        const stop = route.questWorkflowIds.findIndex(id => registry.quests[id]?.quest === patch.shopGate);
        if (stop < 0) throw Error("Batch 007 shop gate missing: " + record.id);
        const allowed = new Set(route.questWorkflowIds.slice(0, stop + 1));
        route.questWorkflowIds = [...allowed];
        route.questFinishIds = [...new Set((route.questFinishIds || []).filter(id => allowed.has(id)))];
        route.questGraph = (route.questGraph || []).filter(q => allowed.has(q.questId));
        route.storyPrerequisites = (route.storyPrerequisites || []).filter(q => !q.questId || allowed.has(q.questId));
        // A shared shop can contain several item tiers. Keep only this item's
        // evidenced purchase gate; the quest graph retains its prerequisites.
        for (const task of route.completionTasks || [])
          if (task.title === item.name && task.purchase?.amount === 0)
            task.preconditions = ["Must have completed the '" + patch.shopGate + "' quest"];
      }
      if (patch.existingQuestRecipe) {
        const task = registry.quests[patch.existingQuestRecipe], questProof = task && proofs.get(task.source);
        const panel = questProof?.page.quests.find(q => q.name === task.quest && q.sectionIdentity === task.sectionIdentity);
        if (!task || !panel || signature(panel.required) !== signature(task.rows) ||
            !task.rewardChoices.some(reward => reward.wikiUrl === item.wikiUrl))
          throw Error("Batch 007 acquisition recipe mismatch: " + record.id);
        route.directMaterials = structuredClone(task.rows);
        route.materialTree = { kind: "allOf", requirements: task.rows.map(row => ({
          kind: "item", itemId: materialId(row.name), name: row.name, quantity: row.quantity, source: task.source,
        })) };
        route.materialTotalsComplete = false;
        route.questGraph = route.questGraph.map(node => ({ ...node,
          role: node.questId === task.id ? "directAcquisition" : "unlockCondition",
          display: node.questId === task.id ? "stepper" : "condition" }));
        // Source headings establish the receiver. Do not fill the shared registry
        // or claim every material leaf is verified from this one quest panel.
        if (!questProof.page.text.includes("Quests Begun From: Oversoul Spirit") ||
            !questProof.page.text.includes("Quest Location: Fiendshard"))
          throw Error("Batch 007 receiver absent: " + record.id);
        route.npc = "Oversoul Spirit";
        route.location = "Fiendshard";
        for (const local of route.farmTasks || [])
          if (local.quest === task.quest) local.npc = "Oversoul Spirit";
      }
      if (patch.steps) route.steps = patch.steps;
      if (patch.ingredientApplicability) route.ingredientApplicability = patch.ingredientApplicability;
      if (patch.shopSource && !route.sources.some(s => s.url === patch.shopSource))
        route.sources.push({ url: patch.shopSource, label: "AQW Wiki", sourceType: "wiki" });
    }
  }
}
