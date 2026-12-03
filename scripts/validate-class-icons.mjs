import fs from "node:fs";
import { createHash } from "node:crypto";
import { validateSkillMapping } from "../src/lib/class-skill-validation.mjs";

const read = path => JSON.parse(fs.readFileSync(path, "utf8"));
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
const registry = read("src/content/classes/skill-registry.json");
const catalog = read("src/content/classes/catalog.json");
const reviewedVisuals = read("content-sources/class-recovery/phase-03b-visuals.json");
const errors = [];
const seen = new Set();
let verified = 0;

// The staged visual manifest hashes the sorted snapshot of each page's reviewed facts.
function reviewedFactBytes(value) {
  if (Array.isArray(value)) return "[" + value.map(reviewedFactBytes).join(", ") + "]";
  if (value && typeof value === "object") {
    return "{" + Object.keys(value).sort().map(
      key => JSON.stringify(key) + ": " + reviewedFactBytes(value[key]),
    ).join(", ") + "}";
  }
  return JSON.stringify(value);
}

function verifySource(row, asset) {
  const visualReview = reviewedVisuals.profiles[row.classId];
  const reviewedSkill = visualReview?.skills[row.skillId];
  if (!reviewedSkill) {
    const url = new URL(row.sourceUrl);
    const snapshot = fs.readFileSync("content-sources/class-wiki/" + url.pathname.slice(1) + ".html");
    if (sha256(snapshot) !== row.sourceHash) throw Error("source snapshot mismatch");
    return;
  }
  const { sourceHash, ...facts } = visualReview;
  if (sha256(reviewedFactBytes(facts)) !== sourceHash ||
      sourceHash !== row.evidence?.visualSourceHash ||
      visualReview.source !== row.sourceUrl ||
      reviewedSkill.name !== row.officialName ||
      reviewedSkill.iconAssetId !== row.iconAssetId ||
      reviewedSkill.originalImageUrl !== asset.sourceUrl ||
      reviewedSkill.originalImageUrl !== row.evidence.iconUrl) {
    throw Error("reviewed icon source or identity mismatch");
  }
  if (sha256(fs.readFileSync(row.evidence.sourceFile)) !== row.sourceHash)
    throw Error("skill evidence snapshot mismatch");
}

for (const row of registry.skills) {
  const key = row.classId + "/" + row.skillId;
  if (seen.has(key)) errors.push(key + ": duplicate mapping");
  seen.add(key);
  const profile = catalog.find(entry => entry.id === row.classId);
  if (!profile) {
    errors.push(key + ": missing Class");
    continue;
  }
  const body = read("public" + profile.bodyUrl);
  const skill = body.skills.find(entry => entry.id === row.skillId) ??
    (row.supplemental ? { id: row.skillId } : null);
  if (!skill) {
    errors.push(key + ": missing skill");
    continue;
  }
  const asset = registry.assets.find(entry => entry.id === row.iconAssetId);
  errors.push(...validateSkillMapping(row, asset, profile, skill).map(error => key + ": " + error));
  if (row.verificationStatus !== "verified") continue;
  verified++;
  try {
    if (sha256(fs.readFileSync("public" + asset.imagePath)) !== asset.sha256)
      throw Error("byte hash mismatch");
    verifySource(row, asset);
  } catch (error) {
    errors.push(key + ": " + error.message);
  }
}

const report = {
  classes: catalog.length, recordsReviewed: registry.skills.length, verified,
  needsReview: registry.skills.length - verified, invalidMappings: errors.length, errors,
};
fs.mkdirSync("artifacts/qa", { recursive: true });
fs.writeFileSync("artifacts/qa/class-icon-validation.json", JSON.stringify(report, null, 2) + "\n");
console.log({ recordsReviewed: report.recordsReviewed, verified, needsReview: report.needsReview, invalidMappings: errors.length });
if (errors.length) {
  console.error(errors.slice(0, 15));
  process.exitCode = 1;
}
