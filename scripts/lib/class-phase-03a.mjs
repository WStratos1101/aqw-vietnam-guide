import fs from "node:fs";
import { createHash } from "node:crypto";
import { item, validateMaterials } from "../../src/lib/material-requirements.mjs";

const sourceFile = "content-sources/class-recovery/phase-03a.json";
const bytes = fs.readFileSync(sourceFile);
const digest = buffer => createHash("sha256").update(buffer).digest("hex");
const { profiles, reviewedAt, format } = JSON.parse(bytes);
const hash = digest(bytes);
const save = (path, data) => fs.writeFileSync(path, JSON.stringify(data, null, 2) + "\n");
const read = path => JSON.parse(fs.readFileSync(path));
const comboReview = read("content-sources/class-recovery/phase-03b-combos.json");
const visuals = read("content-sources/class-recovery/phase-03b-visuals.json");
const wiki = "https://aqwwiki.wikidot.com/";

export function readPhase03aClassReviews() { return profiles; }

export function addPhase03aClasses(rows, assets) {
  const registryPath = "src/content/classes/skill-registry.json";
  const acquisitionPath = "src/content/classes/acquisition.json";
  const identityPath = "src/content/classes/abbreviations-runtime.json";
  const identities = read(identityPath);
  const registry = read(registryPath);
  const acquisition = read(acquisitionPath);
  for (const asset of visuals.assets) {
    if (!registry.assets.some(current => current.id === asset.id)) registry.assets.push(asset);
  }
  for (const profile of profiles) {
    const { id, name, aliases, variantNames, role, playstyle, summary, strengths, weaknesses, skillSource, patch, lineageSource } = profile;
    if (rows.some(row => row.id === id || row.slug === id)) throw Error("Duplicate Class profile " + id);
    if (profile.snapshot && digest(fs.readFileSync(profile.snapshot.path)) !== profile.snapshot.sha256)
      throw Error("Phase 03A Class snapshot drift: " + id);
    const source = (key, title, url, type) => ({ id: key, title, url, type, verification: "checked", verifiedAt: reviewedAt });
    const bodyUrl = `/content/classes/${id}.json`;
    const image = "class-" + id;
    const skillHash = profile.snapshot?.sha256 || hash;
    const skills = profile.skills.map(s => ({
      id: s.id, name: s.name, rankRequirement: s.rank,
      ...(s.id.startsWith("skill-") ? { skillNumber: Number(s.id.slice(6)), manaCost: s.manaCost, cooldown: s.cooldown } : {}),
      passive: s.skillType === "Passive Ability", effectType: s.skillType,
      source: skillSource, description: s.description, usageNotes: [],
      ...(s.damageDisplay ? { damageDisplay: s.damageDisplay } : {}),
    }));
    if (new Set(skills.map(s => s.id)).size !== skills.length || skills.filter(s => !s.passive).length !== 5)
      throw Error("Unexpected skill set " + id);
    const review = comboReview.profiles[id];
    const visualReview = visuals.profiles[id];
    const portrait = visuals.portraits[id];
    const combos = review?.combos || [];
    const activeSkills = new Map(skills.filter(skill => !skill.passive).map(skill => [skill.skillNumber, skill]));
    for (const combo of combos) {
      const slots = [...combo.sequence, ...combo.flow.flatMap(group => group.sequences.flat())];
      if (slots.some(slot => !activeSkills.has(slot) || activeSkills.get(slot).name !== review.slots["skill-" + slot]))
        throw Error("Combo slot no longer matches reviewed kit: " + id + "/" + combo.id);
    }
    const body = { classContent: true, classId: id, skills, obtainSteps: [], combos, obtainOverview: [], notes: [] };
    fs.writeFileSync("public" + bodyUrl, JSON.stringify(body) + "\n");
    rows.push({
      id, name, slug: id, aliases, role, playstyle, strengths, weaknesses, shortDescription: summary, longDescription: summary,
      roleBasis: patch.source, normalEnhancement: profile.normalEnhancement, image, bodyUrl, acquisitionType: ["ac-shop", "token", "questline"],
      acquisitionSummary: "", skills: [], obtainSteps: [], combos: [], relatedClasses: [],
      sources: [
        source("phase03a-wiki", name + " — AQWorlds Wiki", skillSource, "wiki"),
        source("phase03a-patch", "Artix Class Balance · " + patch.date, patch.source, "official"),
        source("phase03a-lineage", "Artix Class lineage", lineageSource, "official"),
        ...(combos.length ? [{
          ...source("phase03b-community", comboReview.title + " · AQW Vietnam", comboReview.source, "community-guide"),
          verification: "community", verifiedAt: comboReview.retrievedAt,
        }] : []),
      ],
      lastVerified: reviewedAt, status: "Đang cập nhật", accent: "#b7c8c3", featured: false, skillCount: skills.length,
    });
    assets.push({
      id: image, name, entity: id, sourceUrl: skillSource,
      ...(portrait ? { imagePath: portrait.imagePath, originalImageUrl: portrait.originalImageUrl,
        width: portrait.width, height: portrait.height, verificationStatus: "verified" } : {}),
      credit: "AdventureQuest Worlds artwork © Artix Entertainment LLC",
      usageStatus: portrait ? "approved_noncommercial" : "pending",
      usageNote: portrait ? "Ảnh Class đã đối chiếu trang Wiki và điều kiện sử dụng của Artix." : "Chưa có ảnh local duyệt cho đúng Class.",
    });
    registry.classes[id] = { classId: id, name, sourceUrl: skillSource, sourceHash: skillHash,
      sameSkillVariants: variantNames.map((name, index) => ({ name, url: profile.variantUrls[index] })),
      status: "verified", candidateUrls: [skillSource] };
    registry.skills = registry.skills.filter(row => row.classId !== id);
    for (const s of profile.skills) {
      const passive = s.skillType === "Passive Ability";
      const icon = visualReview?.skills[s.id];
      if (icon && icon.name !== s.name) throw Error("Class icon identity mismatch: " + id + "/" + s.id);
      registry.skills.push({
        classId: id, skillId: s.id, importedName: s.name, officialName: s.name,
        passive, importedPassive: passive, supplemental: true,
        verificationStatus: icon?.iconAssetId ? "verified" : "manual_review", dataVerificationStatus: "verified",
        usageStatus: icon?.iconAssetId ? "approved_noncommercial" : "pending",
        ...(icon?.iconAssetId ? { iconAssetId: icon.iconAssetId, verifiedAt: visuals.checkedAt } : {}),
        rankRequirement: s.rank, skillType: s.skillType, target: s.target,
        manaCost: s.manaCost, cooldown: s.cooldown, sourceUrl: skillSource, sourceHash: skillHash,
        officialDescription: s.description, wikiNotes: [],
        evidence: { sourcePage: skillSource, sourceHash: skillHash, format,
          sourceFile: profile.snapshot?.path || sourceFile, reviewedFieldsFile: sourceFile, patch,
          ...(icon ? { iconUrl: icon.originalImageUrl, visualSourceHash: visualReview.sourceHash } : {}) },
      });
    }

    const methods = profile.methods.map(method => {
      const { id: methodId, type, variantName, itemUrl, source, label, npc, map, availability, prerequisites, notes } = method;
      const materials = method.materials.length ? { kind: "allOf", requirements: method.materials.map(([name, quantity, slug]) =>
        ({ ...item(name, quantity, source), wikiUrl: wiki + slug })) } : null;
      if (materials && validateMaterials(materials).length) throw Error("Invalid Class recipe " + methodId);
      const priceText = type === "shop" ? `${method.price.toLocaleString("en-US")} AC` : null;
      const isAvailable = { available: true, legacy: false }[availability] ?? null;
      const record = {
        id: methodId, classId: id, type, variantName, isAvailable,
        availability, verificationStatus: "verified", detailsStatus: method.detailsStatus || "complete",
        source: itemUrl, sourceHash: hash, sourceSnapshotPath: sourceFile, prerequisites,
        notes: type === "quest" && materials ? [...notes, "Nộp " +
          method.materials.map(([name, quantity]) => `${name} ×${quantity}`).join(", ") + "."] : notes,
        membershipRequirement: null, levelRequirement: null, baseLevel: null,
        evidence: { classPage: itemUrl, linkedSource: source, priceText, locationText: [map],
          issues: [], format, reviewedAt },
      };
      if (type === "shop") record.shop = { shopName: label, source, npc, map, price: { amount: method.price, currency: "AC", sourceText: priceText } };
      if (type === "merge") record.merge = { mergeShop: label, source, npc, map, materials,
        rawMaterials: [], prerequisiteItems: [], requiredQuests: [] };
      if (type === "quest") record.quest = { questId: methodId, questName: label, source, npc, map, prerequisites, materials, reward: variantName };
      return record;
    });
    if (new Set(methods.map(m => m.id)).size !== methods.length) throw Error("Duplicate acquisition method: " + id);
    acquisition.classes[id] = { classId: id, methods, reviewStatus: "reviewed",
      reviewedPages: [...new Set(methods.flatMap(m => [m.source, m.evidence.linkedSource]))], issues: [] };
    for (const [index, identity] of [name, ...variantNames].entries()) {
      const oldIndex = identities.findIndex(row => row.classId === id && row.officialName === identity);
      const identityRow = { classId:id, officialName:identity, primary:index === 0,
        primaryAbbreviation:null, alternativeAbbreviations:[], nicknames:[], familyId:profile.family };
      if (oldIndex < 0) identities.push(identityRow);
      else identities[oldIndex] = identityRow;
    }
  }
  save(registryPath, registry);
  save(acquisitionPath, acquisition);
  fs.writeFileSync(identityPath, JSON.stringify(identities) + "\n");
}
