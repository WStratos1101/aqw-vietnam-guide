import fs from "node:fs";
import { createHash } from "node:crypto";
import { verifiedFarmAsset, farmAssetEvidence } from "./farm-image-evidence.mjs";
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const categories = {
  weapon: "Weapons",
  armor: "Armors",
  helm: "Helms",
  cape: "Capes / Back Items",
  pet: "Pets",
  class: "Classes",
};
const source = (url) => ({ url, label: "AQW Wiki", sourceType: "wiki" });
// Only item-specific, verified recipes from existing Ultra routes enter Farm.
export function importUltraFarm(items) {
  const recovery = read("src/content/ultra/recovery.json"),
    assets = read("src/data/aqw-assets.json");
  const bosses = [...read("src/content/ultra/bosses.json"), ...recovery.bosses];
  const added = [],
    pending = [],
    records = [];
  const routes = Object.entries(recovery.routeOverrides).flatMap(
    ([bossId, rows]) => rows.map((route) => ({ bossId, route })),
  );
  for (const { bossId, route } of routes) {
    const entity = recovery.equipment[route.canonicalId];
    if (!entity?.source || items.some((i) => i.wikiUrl === entity.source))
      continue;
    const file =
      "content-sources/recovery/" +
      new URL(entity.source).pathname.slice(1) +
      ".json";
    const snapshot = fs.existsSync(file) ? read(file) : null;
    const fallback =
      "content-sources/v678/" +
      new URL(entity.source).pathname.slice(1) +
      ".txt";
    const text =
      snapshot?.text ||
      (fs.existsSync(fallback) ? fs.readFileSync(fallback, "utf8") : null);
    if (
      !text ||
      !categories[entity.category] ||
      entity.materialConfidenceStatus !== "verified" ||
      entity.materialEvidence?.confidenceStatus !== "verified"
    ) {
      pending.push({
        id: entity.id,
        reason: "Missing exact cached body, category or verified recipe",
      });
      continue;
    }
    const boss = bosses.find((b) => b.slug === bossId),
      finish =
        route.quests?.find((q) => q.id === "acquire" || q.id === "merge") ||
        route.quests?.at(-1);
    if (!finish?.stepType || !["quest", "merge"].includes(finish.stepType)) {
      pending.push({
        id: entity.id,
        reason: "No explicit acquisition step type",
      });
      continue;
    }
    const method = finish.stepType === "quest" ? "Quest" : "Merge";
    const subtype =
      entity.category === "weapon"
        ? text.match(
            /^(sword|axe|dagger|bow|gun|mace|polearm|staff|wand)\s*$/im,
          )?.[1]
        : null;
    const asset = verifiedFarmAsset({ id: entity.id, originalName: entity.name, wikiUrl: entity.source }, assets);
    const sourceHash = createHash("sha256").update(text).digest("hex");
    const sources = [source(entity.source)];
    const tasks = (route.quests || []).flatMap((q) => {
      const url = q.source?.startsWith("https://")
        ? q.source
        : boss?.sources?.find((s) => s.id === q.source)?.url;
      if (!url) return [];
      return [
        {
          id: q.id,
          quest: q.name,
          requirements: q.requirements || [],
          preconditions: q.requirements || [],
          reward: q.reward,
          repeatability: q.repeatability,
          source: url,
          map: null,
          npc: null,
          rows: (q.items || []).map((value) => {
            const m = value.match(/^(.+?)\s*[×x](\d[\d,]*)$/);
            return {
              name: m ? m[1] : value,
              quantity: m ? Number(m[2].replaceAll(",", "")) : null,
              monster: null,
              map: null,
              source: url,
            };
          }),
        },
      ];
    });
    const acquisition = {
      id: "ultra-" + route.id,
      regionId: null,
      method,
      questReward: method === "Quest" ? finish.name : null,
      // A boss route describes ingredient farming, not necessarily the final
      // item's quest/shop. Exact item/quest geography is applied separately.
      location: null,
      mapCommand: null,
      description:
        method === "Quest"
          ? `Hoàn thành Quest: ${finish.name}`
          : `Merge ${entity.name}`,
      steps: [],
      materialTree: entity.materialTree,
      prerequisites: (route.prerequisites || []).map((value) => ({
        value,
        source: entity.source,
      })),
      sources,
      farmTasks: tasks,
      guidePaths: [
        {
          id: "ultra-verified",
          label: route.itemName,
          coverage: "source_notes",
          verificationStatus: "verified",
          steps: tasks.map((t) => ({
            id: t.id,
            title: t.quest,
            text: [...t.requirements, t.reward ? "Nhận " + t.reward : ""]
              .filter(Boolean)
              .join("; "),
            sources: [t.source],
          })),
        },
      ],
    };
    if (!acquisition.guidePaths[0].steps.length) acquisition.guidePaths = [];
    const labelValue = (label) =>
      text
        .match(new RegExp("^" + label + ":\\s*([^\\n]+)", "im"))?.[1]
        ?.trim() || null;
    const damage = [
      ...text.matchAll(
        /(?:does|deals)\s+(\d+(?:\.\d+)?)%\s+more\s+damage\s+to\s+(all monsters|humans?|undead|dragons?|elementals?|chaos monsters)/gi,
      ),
    ].map((match) => `${match[1]}% Damage to ${match[2]}`);
    const rewards = [
      ...text.matchAll(
        /\d+% (?:bonus|boost to) (?:Gold|Reputation|Experience|Class Points)[^.\n]*/gi,
      ),
    ].map((match) => match[0]);
    const item = {
      id: entity.id,
      name: entity.name,
      originalName: entity.name,
      category: categories[entity.category],
      subtype: subtype
        ? subtype[0].toUpperCase() + subtype.slice(1).toLowerCase()
        : null,
      wikiUrl: entity.source,
      level: entity.levelRequirement ?? null,
      membership:
        /^freeplayer$/im.test(text) && !/^legend$/im.test(text)
          ? "non-member"
          : /^legend$/im.test(text) && !/^freeplayer$/im.test(text)
            ? "member"
            : null,
      rarity: labelValue("Rarity"),
      sellback: labelValue("Sellback"),
      availability: null,
      effects: [...new Set([...damage, ...rewards])],
      image: asset?.imagePath || null,
      previewImage: asset?.imagePath || null,
      imageEvidence: asset ? farmAssetEvidence(asset) : null,
      verificationStatus: "needs-review",
      lastChecked: entity.lastVerified,
      reviewReason:
        "Ultra recipe verified in cache; primary faction and remaining item fields require review.",
      classRoles: [],
      acquisitionBrief: {
        status: "verified",
        kind: method,
        text: acquisition.description,
        source: entity.source,
        sourceTextHash: sourceHash,
      },
      acquisitionRoutes: [acquisition],
      regions: [],
      sources,
      provenance: [],
      groupIds: [],
      groupEvidence: [],
      groupStatus: "unknown",
    };
    items.push(item);
    added.push(item.id);
    records.push({
      id: item.id,
      wikiUrl: entity.source,
      text,
      sourceTextHash: sourceHash,
      sourceFile: file,
      lastChecked: entity.lastVerified,
    });
  }
  return { added, pending, records };
}

const thalunethSourceFile = "src/content/ultra/thaluneth-equipment.json";
const thalunethEncounterFile = "src/content/ultra/thaluneth-encounter.json";
const projectUrl = "https://github.com/WStratos1101/aqw-vietnam-guide";
const sourceUrl = (file) => `${projectUrl}/blob/main/${file}`;

// Import the same equipment definitions the boss viewer uses. Keep the
// project's evidence independent from the Wiki importer and its audit.
export function importThalunethEquipment(items) {
  const bytes = fs.readFileSync(thalunethSourceFile);
  const sourceHash = createHash("sha256").update(bytes).digest("hex");
  const progression = JSON.parse(bytes);
  const { boss } = read(thalunethEncounterFile);
  const portrait = read("src/content/classes/aegir-portrait.json");
  const reference = sourceUrl(thalunethSourceFile);
  const encounterReference = sourceUrl(thalunethEncounterFile);
  const guideHref = `/ultra-boss/${boss.slug}`;
  const sources = [{ url: reference, label: "Tiến trình trang bị Thalu’neth", sourceType: "project" }];
  const lookup = (value) => value.normalize("NFKC").trim().toLowerCase();

  for (const definition of progression.items) {
    const id = definition.farmId;
    const matching = items.filter(item => item.id === id ||
      (item.category === definition.category && lookup(item.originalName) === lookup(definition.name)));
    if (matching.length > 1 || matching.some(item => item.category !== definition.category ||
      lookup(item.originalName) !== lookup(definition.name))) throw Error(`Conflicting Aegir item identity: ${id}`);
    const existing = matching[0];
    const artwork = definition.artwork.id === portrait.id ? portrait : definition.artwork;
    const imageHash = createHash("sha256").update(fs.readFileSync("public" + artwork.imagePath)).digest("hex");
    if (artwork.fileHash !== imageHash) throw Error(`Aegir artwork hash mismatch: ${id}`);

    const materials = definition.materials.map(({ itemId, name, quantity }) => ({
      kind: "item", itemId: progression.materialAliases[itemId] ?? itemId, name, quantity, source: reference,
    }));
    const insignia = materials.find(material => material.itemId === progression.materialAliases["seaborn-insignia"]);
    const weekly = insignia && boss.equipmentRoutes.find(route => route.canonicalId === insignia.itemId);
    if (insignia && (!weekly || !weekly.quests.some(quest => quest.repeatability === "weekly")))
      throw Error("Missing Deep Insignia weekly source");
    const weeklySteps = weekly ? [
      { id: "boss-drop", title: "Nhận The peace before", text: weekly.prerequisites[0], sources: [encounterReference] },
      ...weekly.quests.map(quest => ({
        id: quest.id, title: `Weekly · ${quest.name}`,
        text: `Nộp ${quest.requirements.join(", ")} → nhận ${quest.reward}. ${weekly.note}`,
        sources: [encounterReference],
      })),
    ] : [];
    const steps = [...weeklySteps, ...materials.filter(material => material !== insignia).map(material => ({
      id: `collect-${material.itemId}`, title: `Chuẩn bị ${material.name}`,
      text: `Thu thập ${material.name} ×${material.quantity} cho ${definition.name}.`, sources: [reference],
    }))];
    const description = `Chuẩn bị ${materials.map(material => `${material.name} ×${material.quantity}`).join(", ")}.`;
    const route = {
      id: definition.routeId,
      regionId: null,
      method: "Nguyên liệu trang bị",
      description,
      mapCommand: weekly ? boss.joinCommand : null,
      steps: steps.map(step => step.text),
      sources: weekly ? [...sources, { url: encounterReference, label: "Quest Weekly Thalu’neth", sourceType: "project" }] : sources,
      guidePaths: [{ id: "thaluneth-progression", label: definition.name, coverage: "source_notes", verificationStatus: "verified", steps }],
      materialTree: { kind: "allOf", requirements: materials },
    };
    const item = {
      ...existing,
      id: existing?.id ?? id,
      projectIdentity: { bossId: progression.bossId, routeId: definition.routeId, guideHref, sourceFile: thalunethSourceFile, sourceHash },
      name: definition.name,
      originalName: definition.name,
      category: definition.category,
      subtype: definition.subtype ?? null,
      wikiUrl: existing?.wikiUrl ?? null,
      level: definition.level,
      membership: existing?.membership ?? null,
      rarity: existing?.rarity ?? null,
      availability: existing?.availability ?? null,
      effects: [`+${definition.boost.value}% Damage ${definition.boost.targetType === "All Damage" ? "to All Monsters" : `to ${definition.boost.targetType}`}`],
      equipmentDamage: definition.baseDamage ? `Stable ${definition.baseDamage.replace("-", "–")}` : null,
      image: artwork.imagePath,
      previewImage: artwork.imagePath,
      imageEvidence: { path: artwork.imagePath, source: artwork.source, credit: artwork.originalFilename, verificationStatus: "verified", usageStatus: "approved", fileHash: imageHash },
      verificationStatus: "project-source",
      lastChecked: existing?.lastChecked ?? null,
      classRoles: [],
      acquisitionBrief: { status: "verified", kind: route.method, text: description, source: reference },
      acquisitionRoutes: [route, ...(existing?.acquisitionRoutes ?? []).filter(other => other.id !== route.id)],
      regions: existing?.regions ?? [],
      primaryGroupId: "aegir",
      groupIds: ["aegir"],
      groupStatus: "verified",
      groupEvidence: [{
        groupId: "aegir", sourceDocument: progression.source, sourceFile: thalunethSourceFile, sourceUrl: reference,
        sourceHash, goalName: definition.name, sourceLine: null, sourceChapter: "Aegir", recordKind: "equipment",
        matchKind: "project-equipment-identity", status: "verified",
      }],
      sources: [...route.sources, ...(existing?.sources ?? []).filter(entry => !route.sources.some(source => source.url === entry.url))],
      provenance: existing?.provenance ?? [],
    };
    if (existing) Object.assign(existing, item);
    else items.push(item);
  }
}
