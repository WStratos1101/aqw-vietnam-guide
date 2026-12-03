import fs from "node:fs";
import { createHash } from "node:crypto";
import { loadVerifiedFarmPages } from "./farm-review-parser.mjs";

export function applyReviewedStoryPrerequisites({ registry, pages }, rules) {
  const inputs = rules.map(rule => rule.destination);
  const rawPages = loadVerifiedFarmPages(inputs.filter(input => !input.format));
  const reviewedPages = inputs.filter(input => input.format === "reviewed-web-facts").map(input => {
    const bytes = fs.readFileSync(input.sourceFile);
    if (createHash("sha256").update(bytes).digest("hex") !== input.sourceHash)
      throw Error("Changed Farm prerequisite facts: " + input.url);
    const facts = JSON.parse(bytes);
    const matches = facts.pages.filter(page => page.url === input.url);
    if (facts.format !== input.format || matches.length !== 1)
      throw Error("Mismatched reviewed Farm prerequisite facts: " + input.url);
    return { ...matches[0], ...input };
  });
  const destinations = new Map([...rawPages, ...reviewedPages].map(page => [page.url, page]));
  for (const rule of rules) {
    const page = destinations.get(rule.destination.url);
    const panel = page.quests.find(candidate => candidate.sectionIdentity === rule.sectionIdentity);
    const requiredName = `Must have completed the '${rule.name}' quest.`;
    const dependentPage = pages.get(rule.dependent.url);
    const expectedLink = `${page.url}#${rule.anchor}`;
    const reviewedLinks = dependentPage?.itemLinks.filter(link => link.name === rule.name);
    if (panel?.name !== rule.name || panel.npc !== rule.npc || panel.location !== rule.location ||
        !reviewedLinks?.length || reviewedLinks.some(link => link.url !== expectedLink))
      throw Error(`Mismatched Farm prerequisite source: ${rule.id}`);

    const dependents = Object.values(registry.quests).filter(task =>
      task.source === rule.dependent.url && task.location === rule.dependent.location &&
      (!rule.dependent.id || task.id === rule.dependent.id) &&
      task.unresolvedDependencies?.some(entry => entry.name === rule.name && entry.requirement === requiredName));
    if (!dependents.length || registry.quests[rule.id])
      throw Error(`Missing or duplicate Farm prerequisite binding: ${rule.id}`);
    for (const task of dependents) {
      const referringPanel = dependentPage.quests.find(candidate => candidate.sectionIdentity === task.sectionIdentity);
      if (task.sourceHash !== dependentPage.sourceHash || !referringPanel?.requirements.includes(requiredName))
        throw Error(`Mismatched Farm prerequisite panel: ${task.id}`);
    }

    // These are story gates. They stay outside the precomputed acquisition
    // terminals, repeatable workflows and material totals.
    registry.quests[rule.id] = {
      id: rule.id, quest: panel.name, npc: panel.npc, location: panel.location,
      source: page.url, sourceHash: page.sourceHash, sectionIdentity: panel.sectionIdentity,
      requirements: panel.requirements, preconditions: panel.requirements, rows: [], reward: "",
      evidence: [{ url: page.url, sourceFile: page.sourceFile, sourceHash: page.sourceHash,
        ...(page.format ? { format: page.format } : {}) }],
    };
    for (const task of dependents) {
      task.dependencies = [...new Set([...(task.dependencies || []), rule.id])];
      task.unresolvedDependencies = task.unresolvedDependencies.filter(entry =>
        entry.name !== rule.name || entry.requirement !== requiredName);
    }
  }
}
