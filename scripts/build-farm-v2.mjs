import { applyFarmClassScope } from "./lib/farm-class-scope.mjs";
import { isolateFarmQuests } from "./lib/farm-quest-isolation.mjs";
import { applyRecoveredFarmMetadata } from "./lib/farm-metadata-recovery.mjs";
// Offline deterministic adapter: curated recipes remain authoritative; imports never infer routes.
import fs from "node:fs";
import path from "node:path";
import { applyFarmV3Scope, applyVerifiedFarmFields } from "./lib/farm-v3-scope.mjs";
import { importUltraFarm, importThalunethEquipment } from "./lib/farm-ultra-import.mjs";
import { assignFarmGroups } from "./lib/farm-groups.mjs";
import { createHash } from "node:crypto";
import { validateFarmV2 } from "../src/lib/farm-v2.mjs";
import { farmWikiFacts } from "./lib/farm-wiki-facts.mjs";
import { farmClassMedia, farmClassRoles } from "./lib/farm-class-media.mjs";
import { enrichFarmGeography } from "./lib/farm-geography.mjs";
import { addAcquisitionGuides } from "./lib/farm-acquisition-instructions.mjs";
import { farmWikiDetails } from "./lib/farm-wiki-details.mjs";
import { verifiedFarmAsset, farmAssetEvidence } from "./lib/farm-image-evidence.mjs";
import { enrichFarmReview, loadFarmReviewPages } from "./lib/farm-review-enrichment.mjs";
import { applyResearchedFarmRoutes } from "./lib/farm-researched-routes.mjs";
import { applyPhase02aFarmRecovery } from "./lib/farm-phase-02a-recovery.mjs";
import { applyPhase02b2Expansion } from "./lib/farm-phase-02b2-expansion.mjs";
import { applyShopUnlockRecovery } from "./lib/farm-shop-unlock-recovery.mjs";
import { applyReviewedStoryPrerequisites } from "./lib/farm-prerequisite-recovery.mjs";
import { applyBatch006FarmRecovery } from "./lib/farm-batch006-recovery.mjs";
import { applyBatch007FarmRecovery } from "./lib/farm-batch007-recovery.mjs";
import { applyBatch009FarmRecovery } from "./lib/farm-batch009-recovery.mjs";
import { applyBatch010FarmRecovery } from "./lib/farm-batch010-recovery.mjs";
import { applyBatch011FarmRecovery } from "./lib/farm-batch011-recovery.mjs";
import { applyBatch012FarmRecovery } from "./lib/farm-batch012-recovery.mjs";
import { applyBatch013FarmRecovery } from "./lib/farm-batch013-recovery.mjs";
import { applyBatch014FarmRecovery } from "./lib/farm-batch014-recovery.mjs";
import { applyBatch015FarmRecovery } from "./lib/farm-batch015-recovery.mjs";
import { applyBatch016FarmRecovery } from "./lib/farm-batch016-recovery.mjs";
import { applyBatch017FarmRecovery } from "./lib/farm-batch017-recovery.mjs";
import { applyBatch018FarmRecovery } from "./lib/farm-batch018-recovery.mjs";
import { applyBatch019FarmRecovery } from "./lib/farm-batch019-recovery.mjs";
import { applyBatch020FarmRecovery } from "./lib/farm-batch020-recovery.mjs";
import { applyBatch021FarmRecovery } from "./lib/farm-batch021-recovery.mjs";
import { applyBatch023FarmRecovery } from "./lib/farm-batch023-recovery.mjs";
import { applyBatch022FarmRecovery } from "./lib/farm-batch022-recovery.mjs";
import { applyBatch008FarmRecovery } from "./lib/farm-batch008-recovery.mjs";
import { applyFarmRouteCorrections } from "./lib/farm-route-corrections.mjs";
import { applyFarmPublicWorkflows, attachTercessMapAccess } from "./lib/farm-public-workflows.mjs";
import { buildReviewedFarmWorkflows, writeFarmWorkflowReports } from "./lib/farm-quest-workflows.mjs";
import { loadVerifiedFarmPages } from "./lib/farm-review-parser.mjs";
import { buildEquipmentSets } from "./lib/farm-equipment-sets.mjs";
import { applyFarmRefinement } from "./lib/farm-refinement.mjs";
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const write = (p, d) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(d, null, 2) + "\n");
};
const legacy = read("src/content/farm/catalog.json");
const assets = [...read("src/data/aqw-assets.json"), ...read("content-sources/farm/equipment-sets/assets.json")];
const classProfiles = read("src/content/classes/catalog.json");
const classSources = read("src/content/classes/skill-registry.json").classes;
const effectOverrides = read(
  "content-sources/farm/import/effect-overrides.json",
);
const roleOverrides = read(
  "content-sources/farm/import/class-role-overrides.json",
);
const detailReview = read(
  "content-sources/farm/import/detail-review-batch.json",
);
const detailTranslations = read(
  "content-sources/farm/import/detail-translations.json",
);
const acquisitionOverrides = read(
  "content-sources/farm/import/acquisition-brief-overrides.json",
);
const guideOverrides = read("content-sources/farm/import/guide-overrides.json");
const routeCorrections = read("content-sources/farm/import/acquisition-route-corrections.json");
const classPortraits = read("src/content/classes/portrait-registry.json");
const input = "content-sources/farm/import/wiki-records.json";
if (!fs.existsSync(input))
  throw Error(
    "Run python3 scripts/import-farm-sources.py before building Farm V2. Source snapshot is required.",
  );
const collectionRecords = read("content-sources/farm/equipment-sets/canonical-records.json");
const records = [...read(input),...collectionRecords];
const detailRecords = [
  ...collectionRecords,
  ...records,
  ...read("content-sources/farm/import/detail-wiki-records.json"),
  ...collectionRecords,
];
const extracts = read("content-sources/farm/import/source-extracts.json");
const access = read("content-sources/farm/import/source-access.json");
const category = {
  weapon: "Weapons",
  armor: "Armors",
  helm: "Helms",
  cape: "Capes / Back Items",
  pet: "Pets",
  class: "Classes",
};
const source = (url) => ({
  url,
  label: url.includes("wikidot.com")
    ? "AQW Wiki"
    : url.includes("docs.google.com")
      ? "Google Docs"
      : "VNCollector",
  sourceType: url.includes("wikidot.com")
    ? "wiki"
    : url.includes("docs.google.com")
      ? "google-docs"
      : "vncollector",
});
const dedupe = (xs) => [...new Map(xs.map((s) => [s.url, s])).values()];
const canonical = (url) =>
  url
    .replace(/^http:/, "https:")
    .split(/[?#]/)[0]
    .replace(/\/$/, "");
const fact = (x) => x?.value ?? null;
const byWiki = new Map();
for (const item of legacy.items) {
  const wikiUrl =
    item.fieldEvidence?.officialName ||
    item.sources.find((s) => s.startsWith("https://aqwwiki.wikidot.com/"));
  const routes = item.acquisition.map((r) => ({
    id: r.id,
    method: r.method,
    description: r.description,
    regionId: r.regionId === undefined ? item.regionId : r.regionId,
    location: fact(r.location),
    mapCommand: fact(r.joinCommand),
    steps: (r.steps || []).map(fact),
    guidePaths: r.steps?.length
      ? [
          {
            id: "curated",
            label: "Hướng dẫn",
            verificationStatus: "verified",
            steps: r.steps.map((step, index) => ({
              id: "step-" + (index + 1),
              title: "Bước " + (index + 1),
              text: fact(step),
              sources: [step.source],
            })),
          },
        ]
      : [],
    materialTree: r.materialTree || null,
    prerequisites: r.prerequisites || [],
    sources: dedupe(
      [
        r.source,
        ...(r.steps || []).map((s) => s.source),
        r.location?.source,
        r.joinCommand?.source,
      ]
        .filter(Boolean)
        .map(source),
    ),
  }));
  byWiki.set(canonical(wikiUrl), {
    id: item.id,
    name: item.officialName,
    originalName: item.officialName,
    category: category[item.type],
    subtype: null,
    wikiUrl,
    level: fact(item.requiredLevel),
    membership: fact(item.membership),
    rarity: null,
    availability: fact(item.availability),
    effects: item.boosts.map(fact),
    image: item.image?.path || null,
    previewImage: item.image?.path || null,
    imageEvidence: item.image,
    lastChecked: item.retrievedAt,
    verificationStatus:
      item.verificationStatus === "verified" ? "verified" : "needs-review",
    reviewReason: item.reviewReason,
    fieldEvidence: item.fieldEvidence,
    acquisitionRoutes: routes,
    regions: [...new Set(routes.map((r) => r.regionId).filter(Boolean))],
    sources: dedupe(item.sources.map(source)),
    provenance: [],
    unknownFields: ["rarity"],
    prerequisites: item.prerequisites,
    classHref: item.classHref || null,
  });
}
const disagreements = [];
for (const r of records) {
  if (r.disposition !== "equipment") continue;
  const facts = farmWikiFacts(r);
  let item = byWiki.get(canonical(r.wikiUrl));
  if (!item) {
    // Required level only. "Level:" on weapons is item level, not unlock level.
    const { level, rarity, location } = facts;
    item = {
      id: r.id,
      name: r.originalName,
      originalName: r.originalName,
      category: r.category,
      wikiUrl: r.wikiUrl,
      level,
      membership: r.tags.includes("freeplayer")
        ? "non-member"
        : r.tags.includes("legend")
          ? "member"
          : "unknown",
      rarity,
      availability: r.tags.includes("rare")
        ? "rare"
        : r.tags.includes("seasonal")
          ? "seasonal"
          : "unknown",
      image: null,
      previewImage: null,
      imageEvidence: null,
      lastChecked: null,
      verificationStatus: "needs-review",
      reviewReason:
        "Tên và loại khớp Wiki; tuyến nhận, Region, điều kiện và availability cần đối chiếu.",
      fieldEvidence: {
        name: r.wikiUrl,
        category: r.wikiUrl,
        ...(level !== null ? { level: r.wikiUrl } : {}),
        ...(rarity ? { rarity: r.wikiUrl } : {}),
        ...(facts.materialTree ? { materials: r.wikiUrl } : {}),
        ...(facts.questReward ? { questReward: r.wikiUrl } : {}),
        ...(facts.purchase ? { purchase: r.wikiUrl } : {}),
      },
      effects: r.effects || [],
      acquisitionRoutes:
        location || facts.materialTree || facts.questReward || facts.purchase || facts.dropSource
          ? [
              {
                id: "wiki-location",
                regionId: null,
                method: facts.materialTree
                  ? "Merge"
                  : facts.questReward
                    ? "Quest"
                    : facts.purchase
                      ? "Shop"
                      : facts.dropSource ? "Drop" : "Other",
                questReward: facts.questReward,
                ...(facts.dropSource ? {dropSource:facts.dropSource} : {}),
                purchase: facts.purchase,
                location,
                description: facts.materialTree
                  ? "Công thức Merge theo snapshot Wiki; Region và điều kiện mở khóa còn cần đối chiếu."
                  : facts.questReward
                    ? `Hoàn thành Quest: ${facts.questReward}`
                    : facts.purchase
                      ? `${facts.purchase.amount.toLocaleString("en-US")} ${facts.purchase.currency} · ${location || "—"}`
                      : "Nơi nhận theo Wiki; chưa tách và xác minh từng tuyến.",
                mapCommand: null,
                steps: [],
                materialTree: facts.materialTree,
                sources: [source(r.wikiUrl)],
              },
            ]
          : [],
      regions: [],
      sources: [source(r.wikiUrl)],
      provenance: [],
      unknownFields: [
        "region",
        "routes",
        ...(!facts.materialTree ? ["materials"] : []),
        "image",
        "availability",
      ],
      recipeReviewReason: facts.recipeReviewReason,
    };
    byWiki.set(canonical(r.wikiUrl), item);
  } else if (item.category !== r.category) {
    disagreements.push({
      id: item.id,
      field: "category",
      curated: item.category,
      imported: r.category,
      decision: "retain curated; review cached tags",
    });
  }
  // Fill a missing rarity from an explicit Wiki label; never replace curated
  // routes, recipes, availability, verification dates or membership assertions.
  if (!item.rarity && facts.rarity) {
    item.rarity = facts.rarity;
    (item.fieldEvidence ||= {}).rarity = r.wikiUrl;
  }
  item.provenance = r.provenance;
  item.sources = dedupe([
    ...item.sources,
    ...r.provenance.map((p) => source(p.sourceUrl)),
  ]);
  item.identityEvidence = {
    wikiUrl: r.wikiUrl,
    tags: r.tags,
    cachePath: r.cachePath,
    lastChecked: r.lastChecked || null,
  };
}
// Add literal community mentions for preserved curated entries, without adding invented links.
for (const item of byWiki.values())
  for (const page of extracts.pages) {
    if (item.provenance.some((p) => p.sourceUrl === page.url)) continue;
    const needle = item.originalName.toLowerCase();
    const lines = page.text
      .split(/\r?\n/)
      .flatMap((line, i) =>
        line.toLowerCase().includes(needle) ? [i + 1] : [],
      );
    if (lines.length) {
      item.provenance.push({
        sourceDocument: page.sourceDocument,
        sourceUrl: page.url,
        lines,
        lastChecked: page.lastChecked,
      });
      item.sources = dedupe([...item.sources, source(page.url)]);
    }
  }
const items = applyFarmClassScope([...byWiki.values()], read("content-sources/farm/refinement/v3-3-class-scope.json"));
const subtypes = {
  sword: "Sword",
  dagger: "Dagger",
  axe: "Axe",
  staff: "Staff",
  gun: "Gun",
  mace: "Mace",
  polearm: "Polearm",
  bow: "Bow",
  wand: "Wand",
  scythe: "Scythe",
  rifle: "Rifle",
  whip: "Whip",
  gauntlet: "Gauntlet",
  handgun: "HandGun",
};
for (const item of items) {
  const media = farmClassMedia(
    item,
    classProfiles,
    classSources,
    classPortraits,
  );
  if (media) {
    const profile = classProfiles.find(
      (p) => "/class/" + p.slug === media.classHref,
    );
    item.classRoles = profile?.role || [];
    item.classRoleEvidence = {
      classId: profile.id,
      sourceUrl: classSources[profile.id].sourceUrl,
      basis: profile.roleBasis || null,
    };
    item.classHref ||= media.classHref;
    const a = media.portrait;
    if (!item.image && a && fs.existsSync("public" + a.imagePath)) {
      const hash = createHash("sha256")
        .update(fs.readFileSync("public" + a.imagePath))
        .digest("hex");
      if (hash !== a.sha256)
        throw Error("Farm Class portrait hash mismatch: " + item.id);
      item.image = item.previewImage = a.imagePath;
      item.imageEvidence = {
        path: a.imagePath,
        source: a.sourceUrl,
        assetId: a.id,
        credit: "AdventureQuest Worlds artwork © Artix Entertainment LLC",
        verificationStatus: "verified",
        usageStatus: a.usageStatus,
        policyUrl: a.policyUrl,
      };
    }
  }
  const matched = (item.identityEvidence?.tags || []).filter(
    (t) => subtypes[t],
  );
  item.subtype = matched.length === 1 ? subtypes[matched[0]] : null;
  if (!item.image) {
    const asset = verifiedFarmAsset(item, assets);
    if (asset) {
      const hash = createHash("sha256")
        .update(fs.readFileSync("public" + asset.imagePath))
        .digest("hex");
      if (hash !== asset.fileHash)
        throw Error("Farm image hash mismatch: " + item.id);
      item.image = item.previewImage = asset.imagePath;
      item.imageEvidence = farmAssetEvidence(asset);
    }
  }
  if (item.image && item.unknownFields)
    item.unknownFields = item.unknownFields.filter(
      (field) => field !== "image",
    );
}

const detailAudit = [];
for (const item of items) {
  const record = detailRecords.find(
    (r) => canonical(r.wikiUrl) === canonical(item.wikiUrl),
  );
  const roleOverride = roleOverrides[item.id];
  if (roleOverride) {
    if (
      !record ||
      roleOverride.sourceTextHash !==
        createHash("sha256").update(record.text).digest("hex") ||
      !record.text.includes(roleOverride.quote) ||
      !record.text.includes(roleOverride.member)
    )
      throw Error("Unverified Class role override: " + item.id);
  }
  const roleMatch = farmClassRoles(
    item,
    classProfiles,
    classSources,
    roleOverrides,
  );
  item.classRoles = roleMatch?.roles || [];
  if (roleMatch) {
    item.classHref ||= roleMatch.classHref;
    item.classRoleEvidence = roleMatch;
  }
  if (record) {
    item.wikiDetails = farmWikiDetails(
      record,
      detailTranslations[item.wikiUrl],
    );
    const effect = effectOverrides[item.id];
    if (effect) {
      if (
        effect.wikiUrl !== item.wikiUrl ||
        effect.sourceTextHash !== item.wikiDetails.evidence.sourceTextHash ||
        effect.sourceQuotes.some((q) => !record.text.includes(q))
      )
        throw Error("Unverified item effects: " + item.id);
      if (!item.wikiDetails.specialEffectsVi.length)
        item.wikiDetails.specialEffectsVi = effect.effectsVi;
      item.wikiDetails.effectsEvidence = effect;
    }
    item.wikiDetails.evidence.snapshotStatus =
      record.snapshotStatus || "cached";
    if (
      detailReview.records[item.wikiUrl] ===
      item.wikiDetails.evidence.sourceTextHash
    )
      item.wikiDetails.evidence.inspectedAt = detailReview.inspectedAt;
    item.wikiDetails.evidence.fields = Object.fromEntries(
      Object.entries(item.wikiDetails)
        .filter(
          ([name, value]) =>
            !["raw", "evidence", "conflicts"].includes(name) &&
            value != null &&
            value !== "" &&
            (!Array.isArray(value) || value.length),
        )
        .map(([name]) => [
          name,
          name.endsWith("Vi")
            ? item.wikiDetails.evidence.translationStatus
            : "explicit_header_field",
        ]),
    );
    if (!item.rarity && item.wikiDetails.rarity) {
      item.rarity = item.wikiDetails.rarity;
      (item.fieldEvidence ||= {}).rarity = item.wikiUrl;
      item.unknownFields = (item.unknownFields || []).filter(field=>field!=="rarity");
    }
    if (item.level == null && item.wikiDetails.levelRequired != null)
      item.level = item.wikiDetails.levelRequired;
  }
  const overrides = guideOverrides[item.wikiUrl];
  if (overrides) {
    // Exact route IDs are reviewed in the manifest; alternatives stay separate paths.
    for (const route of item.acquisitionRoutes) {
      const paths = overrides.routes[route.id];
      if (!paths) continue;
      for (const path of paths)
        for (const step of path.steps) {
          for (const e of step.evidence || []) {
            const page = extracts.pages.find((p) => p.url === e.sourceUrl);
            if (!page || e.lines.some((n) => !page.text.split(/\r?\n/)[n - 1]))
              throw Error("Missing guide source evidence: " + item.id);
            if (
              e.sourceTextHash &&
              createHash("sha256").update(page.text).digest("hex") !==
                e.sourceTextHash
            )
              throw Error("Changed guide source: " + item.id);
          }
        }
      route.guidePaths = paths;
    }
  }
  addAcquisitionGuides(item, record, acquisitionOverrides[item.id]);
  detailAudit.push({
    id: item.id,
    wikiUrl: item.wikiUrl,
    hasWikiSnapshot: Boolean(record),
    completeWikiSnapshot:
      Boolean(record) && record.snapshotStatus !== "partial",
    acquisitionStatus: item.acquisitionBrief.status,
    acquisitionKind: item.acquisitionBrief.kind,
    acquisitionInfo: Boolean(item.acquisitionBrief.text),
    hasDescriptionVi: Boolean(item.wikiDetails?.descriptionVi),
    hasSpecialEffects: Boolean(item.wikiDetails?.specialEffectsVi?.length),
    rawDescriptionPending: Boolean(
      item.wikiDetails?.raw.description && !item.wikiDetails.descriptionVi,
    ),
    rawSpecialEffectsPending: Boolean(
      item.wikiDetails?.raw.specialEffects &&
        !item.wikiDetails.specialEffectsVi.length,
    ),
    classRoles: item.classRoles,
    guidePaths: item.acquisitionRoutes.reduce(
      (n, r) => n + (r.guidePaths?.length || 0),
      0,
    ),
    conflicts: item.wikiDetails?.conflicts || [],
  });
}
write("content-sources/farm/import/detail-audit.json", detailAudit);
const geography = read("content-sources/farm/import/geography-evidence.json");
const geographyChanges = enrichFarmGeography(items, geography);
write("content-sources/farm/import/geography-changes.json", geographyChanges);
const ultraImport = importUltraFarm(items);
write("content-sources/farm/import/ultra-import-audit.json", ultraImport);
const groupManifest = read("content-sources/farm/faction-groups.json");
const manualFactionGoals = read(
  "content-sources/farm/manual-faction-guide/faction_goals.json",
).goals;
const factionGoalAliases = read(
  "content-sources/farm/import/faction-goal-aliases.json",
);
const factionItemMappings = read(
  "content-sources/farm/import/faction-item-mappings.json",
);
const legacyFactionGroups = read(
  "content-sources/farm/import/group-reconciliation-before.json",
).items;
const empoweredUltraFactionEvidence = read(
  "content-sources/farm/import/empowered-ultra-faction-evidence.json",
);
assignFarmGroups(
  items,
  manualFactionGoals,
  groupManifest,
  factionGoalAliases,
  factionItemMappings,
  legacyFactionGroups,
  empoweredUltraFactionEvidence,
  collectionRecords,
);
// AQWVN Guide Coverage V4: source-driven, idempotent Farm additions.
const coverageV4 = read("src/content/farm/guide-coverage-v4.json");
const coverageIds = new Set();
const coverageUrls = new Set();
const coverageItems = structuredClone(coverageV4);
assignFarmGroups(
  coverageItems,
  manualFactionGoals,
  groupManifest,
  factionGoalAliases,
  factionItemMappings,
  legacyFactionGroups,
  empoweredUltraFactionEvidence,
  collectionRecords,
);
for (const extra of coverageItems) {
  if (coverageIds.has(extra.id) || coverageUrls.has(extra.wikiUrl))
    throw new Error(`Duplicate Guide Coverage V4 identity: ${extra.id} / ${extra.wikiUrl}`);
  coverageIds.add(extra.id);
  coverageUrls.add(extra.wikiUrl);
  if (items.some(item => item.id === extra.id || item.wikiUrl === extra.wikiUrl))
    throw new Error(`Guide Coverage V4 conflicts with canonical Farm record: ${extra.id} / ${extra.wikiUrl}`);
  items.push(extra);
}
const reviewRoot = "content-sources/farm/review";
const optionalReview = name => fs.existsSync(`${reviewRoot}/${name}.json`) ? read(`${reviewRoot}/${name}.json`) : [];
const ultraRecovery = read("src/content/ultra/recovery.json");
const refinement = read("content-sources/farm/refinement/sources.json");
const farmWikiPages = loadFarmReviewPages();
for(const page of loadVerifiedFarmPages([...refinement.sources,...read("content-sources/farm/equipment-sets/sources.json").sources.filter(source=>!source.url.includes("#"))].map(source=>({breadcrumbs:[],...source})))){
  const previous=farmWikiPages.findIndex(existing=>existing.url===page.url);
  if(previous<0)farmWikiPages.push(page);
}
const review = enrichFarmReview(items, farmWikiPages,
  [...read("src/content/ultra/bosses.json"), ...ultraRecovery.bosses],
  optionalReview("image-approvals"), optionalReview("image-candidates"));
review.routeCorrections = applyFarmRouteCorrections(
  items,
  routeCorrections,
  farmWikiPages,
  fs.readFileSync("content-sources/farm/manual-guide/FARMING_ITEM_GUIDE_SOURCE.txt", "utf8"),
);
// Exact Quest recovery: retain the existing canonical item and its guide routes.
const questRecovery = read("content-sources/farm/material-guides.json")["legion-revenant-class"];
if (createHash("sha256").update(fs.readFileSync(questRecovery.evidence.sourceFile)).digest("hex") !== questRecovery.evidence.sourceHash)
  throw Error("Legion Fealty snapshot changed; reverify Quest recipe");
const revenant = items.find(item => item.id === "legion-revenant-class");
const revenantRoute = revenant?.acquisitionRoutes.find(route => route.questReward === "Legion Fealty 4");
if (!revenantRoute) throw Error("Missing canonical Legion Fealty 4 route");
revenantRoute.farmTasks = questRecovery.tasks;
revenantRoute.materialTree = { kind: "allOf", requirements: questRecovery.tasks[0].rows.map(row => ({
  kind: "item", itemId: row.itemId, name: row.name, quantity: row.quantity, source: row.source,
})) };
const questWorkflows = buildReviewedFarmWorkflows(items, review.materialSources, farmWikiPages);
const publicWorkflows = applyFarmPublicWorkflows(items, questWorkflows.cachedWikiPages, review.materialSources,
  [...read("src/content/ultra/bosses.json"), ...ultraRecovery.bosses]);
applyFarmRefinement(items, publicWorkflows.registry, publicWorkflows.pages, refinement);
buildEquipmentSets(items, publicWorkflows.pages);
write("content-sources/farm/refinement/v3-scope-audit.json",applyFarmV3Scope(items,publicWorkflows.registry,publicWorkflows.pages,read("src/content/farm/equipment-sets.generated.json").sets));
for(const spec of read("content-sources/farm/refinement/v3-verified-fields.json").records){
  const item=items.find(i=>i.id===spec.id),record=ultraImport.records.find(r=>r.wikiUrl===spec.url);
  if(item && !item.wikiDetails && record)item.wikiDetails=farmWikiDetails(record,detailTranslations[spec.url]);
}
applyVerifiedFarmFields(items,publicWorkflows.pages,read("content-sources/farm/refinement/v3-verified-fields.json").records,farmWikiDetails);
if(fs.existsSync("content-sources/farm/refinement/v3-4-metadata-review.json"))
  applyRecoveredFarmMetadata(items,publicWorkflows.pages,read("content-sources/farm/refinement/v3-4-metadata-review.json").records);
const isolation = isolateFarmQuests(items,publicWorkflows.registry,publicWorkflows.pages);
write("Update/FARM_V3_4_QUEST_ISOLATION_AUDIT.json",{
  ...isolation,
  scope: "pre-overlay-quest-isolation",
  itemIds: items.map(item => item.id),
});
write("Update/FARM_V3_4_MATERIAL_AUDIT.json",{schemaVersion:1,status:"PARTIAL",routesAudited:isolation.routesAudited,
  routes:isolation.records.map(({itemId,routeId,directMaterialsAfter,dependenciesRetained,verificationStatus,materialTotalsComplete})=>
    ({itemId,routeId,directMaterials:directMaterialsAfter,dependenciesRetained,verificationStatus,materialTotalsComplete}))});

const publicProfiles={...publicWorkflows.registry.materials,...read("content-sources/farm/material-guides.json"),...review.materialSources};
for (const record of questWorkflows.records) {
  const item = items.find(item => item.id === record.canonicalId);
  if(!item.acquisitionRoutes.length && publicWorkflows.audit.removedRoutes.some(route=>route.itemId===item.id)) {
    record.status="BLOCKED";
    record.blockers=["Only Nostalgia acquisition is evidenced in cached sources; no permitted ordinary route verified. Canonical identity retained."];
  }
  record.primaryGroupId = item.primaryGroupId;
  record.publicWorkflowIds = item.acquisitionRoutes.map(route => ({ routeId: route.id, questIds: route.questWorkflowIds, modes:(route.farmModes || []).map(mode=>({id:mode.id,questIds:mode.questIds})) }));
  const tasks=[...new Set(item.acquisitionRoutes.flatMap(route=>[...(route.questWorkflowIds || []),...(route.farmModes || []).flatMap(mode=>mode.questIds)]))].map(id=>publicWorkflows.registry.quests[id]);
  const profiles=publicProfiles;
  const inputs=[...new Map(tasks.flatMap(task=>task.rows).map(row=>[row.itemId || row.name.toLowerCase().replace(/[^a-z0-9]+/g,"-"),row])).values()];
  record.publicReview={
    questCount:tasks.length,
    questsMissingNpc:tasks.filter(task=>!task.npc).map(task=>task.quest),
    questsMissingAcceptMap:tasks.filter(task=>!task.map&&!task.acceptanceMaps?.length).map(task=>task.quest),
    unresolvedQuestDependencies:tasks.flatMap(task=>task.unresolvedDependencies || []),
    materialsWithoutSharedSources:inputs.filter(row=>{const profile=profiles[row.itemId];return !profile?.tasks?.length&&!profile?.questIds?.length;}).map(row=>row.name),
    image:item.image?"verified-existing":"PENDING",
    primaryGroup:item.primaryGroupId?"verified-existing":"PENDING",
    nestedMaterialAndAlternativeAudit:record.status==="DONE"?"DONE":"PENDING",
  };

  if (record.status === "PENDING" && (item.acquisitionRoutes.some(route => route.questWorkflowIds.length || route.farmModes?.some(mode=>mode.questIds.length)) || publicWorkflows.audit.factionChanges.some(change => change.itemId === item.id))) {
    record.status = "PARTIAL";
    record.blockers = [
      ...(record.publicReview.questsMissingNpc.length?["Quest NPC missing: "+record.publicReview.questsMissingNpc.join("; ")]:[]),
      ...(record.publicReview.questsMissingAcceptMap.length?["Quest acceptance /join missing: "+record.publicReview.questsMissingAcceptMap.join("; ")]:[]),
      ...(record.publicReview.unresolvedQuestDependencies.length?["Mandatory Quest dependencies pending: "+record.publicReview.unresolvedQuestDependencies.map(row=>row.name).join("; ")]:[]),
      ...(record.publicReview.materialsWithoutSharedSources.length?["Shared material sources missing: "+record.publicReview.materialsWithoutSharedSources.join("; ")]:[]),
      "Nested material sources, alternatives and ownership/shop unlock audit remain incomplete.",
    ];
  }
}
const statusById=new Map(questWorkflows.records.map(record=>[record.canonicalId,record.status]));
for(const batch of publicWorkflows.audit.batches)for(const row of batch.items)row.status=statusById.get(row.id);
publicWorkflows.audit.coverage={canonicalItems:items.length,removedNostalgiaRoutes:publicWorkflows.audit.removedRoutes.length,
  sharedQuests:Object.keys(publicWorkflows.registry.quests).length,sharedMaterials:Object.keys(publicWorkflows.registry.materials).length,
  itemsWithQuestGraph:items.filter(item=>item.acquisitionRoutes.some(route=>route.questWorkflowIds.length || route.farmModes?.some(mode=>mode.questIds.length))).length,
  itemsWithTwoFarmModes:items.filter(item=>item.acquisitionRoutes.some(route=>route.farmModes?.length===2)).length,
  itemsWithUltraLink:items.filter(item=>item.acquisitionRoutes.some(route=>route.insigniaSources?.some(source=>source.bossId))).length,
  alternativeHero:items.filter(item=>item.primaryGroupId==="alternative-hero").length,
  statuses:Object.fromEntries(["DONE","PARTIAL","PENDING","BLOCKED"].map(status=>[status,questWorkflows.records.filter(record=>record.status===status).length])),
  completionPolicy:"Quest graph coverage is not full verified workflow completion; only CPC and Polly Roger remain DONE."};
write("content-sources/farm/review/public-workflow-audit.json",publicWorkflows.audit);
write("src/content/farm/material-sources.generated.json", review.materialSources);
write(`${reviewRoot}/enrichment-audit.json`, { changes: review.changes, conflicts: review.conflicts, excluded: review.excluded, routeCorrections: review.routeCorrections });
// Source Recovery 2026-11-20 is a fact-level overlay on canonical Farm
// records. Apply it after all refiners so later build stages cannot erase
// recovered fields or explicitly pending evidence.
const sourceRecovery = read("content-sources/farm/source-recovery/items-20261120.json");
const recoveryId = name => name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
const recoveryMaterial = (node, source) => {
  if (!node) return null;
  if (Array.isArray(node)) {
    if (typeof node[0] === "string" && Number.isSafeInteger(node[1])) {
      return { kind: "item", itemId: recoveryId(node[0]), name: node[0], quantity: node[1], source };
    }
    return { kind: "allOf", requirements: node.map(([name, quantity]) => ({ kind: "item", itemId: recoveryId(name), name, quantity, source })) };
  }
  if (node.kind === "item") return { ...node, source: node.source || source };
  if (node.kind === "allOf" || node.kind === "anyOf") {
    return {
      kind: node.kind,
      ...(node.kind === "anyOf" ? { requiredChoices: node.requiredChoices || 1 } : {}),
      requirements: node.requirements.map(child => recoveryMaterial(child, source)),
    };
  }
  throw new Error(`Invalid recovered material node: ${JSON.stringify(node)}`);
};
const recoveryRows = (rows, source) => (rows || []).map(([name, quantity]) => ({ itemId: recoveryId(name), name, quantity, source }));
for (const recovered of sourceRecovery.records) {
  const item = items.find(candidate => candidate.id === recovered.id);
  if (!item) throw new Error(`Source Recovery record has no canonical item: ${recovered.id}`);
  if (item.wikiUrl !== recovered.wikiUrl && item.wikiUrl !== recovered.previousWikiUrl)
    throw new Error(`Source Recovery Wiki identity mismatch: ${recovered.id}`);
  if (recovered.previousWikiUrl) {
    const oldUrl = recovered.previousWikiUrl;
    item.wikiUrl = recovered.wikiUrl;
    item.sources = dedupe([source(item.wikiUrl), ...item.sources.filter(entry => entry.url !== oldUrl)]);
    for (const route of item.acquisitionRoutes)
      route.sources = (route.sources || []).filter(entry => entry.url !== oldUrl);
  }
  Object.assign(item, recovered.data);
  const route = item.acquisitionRoutes.find(candidate => candidate.id === recovered.route.id);
  if (!route) throw new Error(`Source Recovery route is missing: ${recovered.id}/${recovered.route.id}`);
  const routeSource = recovered.route.source || recovered.wikiUrl;
  Object.assign(route, recovered.route);
  if (recovered.route.materialTree) route.materialTree = recoveryMaterial(recovered.route.materialTree, routeSource);
  if (recovered.route.directMaterials) route.directMaterials = recoveryRows(recovered.route.directMaterials, routeSource);
  route.sources = [...new Map([...(route.sources || []), { url: routeSource, label: "AQW Wiki", sourceType: "wiki" }].map(entry => [entry.url, entry])).values()];
  for (const alternative of recovered.alternativeRoutes || []) {
    if (item.acquisitionRoutes.some(candidate => candidate.id === alternative.id))
      throw new Error(`Duplicate Source Recovery route: ${recovered.id}/${alternative.id}`);
    item.acquisitionRoutes.push({
      ...alternative,
      regionId: route.regionId,
      sources: [{ url: alternative.source, label: "AQW Wiki", sourceType: "wiki" }],
    });
  }
}
// Some exact item identities, including source-recovery overlays, are only
// canonical after the overlay above. Resolve their approved local art here as
// well, so a pre-overlay name mismatch cannot silently leave the image blank.
for (const recovered of sourceRecovery.records) {
  const item = items.find(candidate => candidate.id === recovered.id);
  if (!item || item.image) continue;
  const asset = verifiedFarmAsset(item, assets);
  if (!asset) continue;
  const hash = createHash("sha256").update(fs.readFileSync("public" + asset.imagePath)).digest("hex");
  if (hash !== asset.fileHash) throw Error("Farm image hash mismatch: " + item.id);
  item.image = item.previewImage = asset.imagePath;
  item.imageEvidence = farmAssetEvidence(asset);
  item.unknownFields = (item.unknownFields || []).filter(field => field !== "verified-local-image");
}
applyResearchedFarmRoutes(
  items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-005.json"),
  [...farmWikiPages, ...read("content-sources/farm/quest-workflow-review.json").sources],
);
applyBatch006FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-006.json"));
applyBatch007FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-007.json"));
applyBatch008FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-008.json"));
applyBatch009FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-009.json"));
applyBatch010FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-010.json"));
applyBatch011FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-011.json"));
applyBatch012FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-012.json"));
applyBatch013FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-013.json"));
applyBatch014FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-014.json"));
applyBatch015FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-015.json"));
applyBatch016FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-016.json"));
applyBatch017FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-017.json"));
applyBatch018FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-018.json"));
applyBatch019FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-019.json"));
applyBatch020FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-020.json"));
applyBatch021FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-021.json"));
applyBatch022FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-022.json"));
applyBatch023FarmRecovery(items, publicWorkflows.registry, read("content-sources/farm/source-recovery/batch-023.json"));
applyPhase02aFarmRecovery(items, publicWorkflows.audit.removedRoutes, read("content-sources/farm/source-recovery/phase-02a.json"));
attachTercessMapAccess(items, publicWorkflows);
applyReviewedStoryPrerequisites(publicWorkflows, [
  ...read("content-sources/farm/source-recovery/phase-02b1-prerequisites.json"),
  ...read("content-sources/farm/source-recovery/phase-02b2-prerequisites.json"),
]);
applyPhase02b2Expansion(items, publicWorkflows.registry, assets, ultraRecovery.equipment, review.materialSources);
const shopUnlockStats = applyShopUnlockRecovery(items, publicWorkflows.registry, publicWorkflows.pages, read("content-sources/farm/source-recovery/shop-unlock-sources.json"));
console.log("Shop unlock recovery:", JSON.stringify(shopUnlockStats));
write("src/content/farm/quest-workflows.generated.json", publicWorkflows.registry);
// Canonical Enhancement profiles are researched objects, not physical gear.
// This overlay is deliberately after the item import/recovery stages so normal
// Farm builds cannot erase them or interpret their effects as equipment boosts.
const enhancementCatalog = read("content-sources/farm/enhancements/enhancement-catalog.json");
if (enhancementCatalog.schemaVersion !== 1 || enhancementCatalog.entries.length !== 27)
  throw new Error("Enhancement source catalog must contain the reviewed 27 profiles");
const enhancementIds = new Set();
for (const profile of enhancementCatalog.entries) {
  if (enhancementIds.has(profile.id) || items.some(item => item.id === profile.id))
    throw new Error(`Duplicate Enhancement identity: ${profile.id}`);
  enhancementIds.add(profile.id);
  const unlockRequirements = profile.acquisition.req;
  if (!Array.isArray(unlockRequirements) || unlockRequirements.some(value => typeof value !== "string" || !value.trim()))
    throw new Error(`Invalid Enhancement requirements: ${profile.id}`);
  const sourcePageUrl = profile.wikiShopUrl;
  const guideFile = profile.guideExcerptPath;
  const groupId = profile.family === "Awe" ? "awe" : "blacksmithing";
  const sourceChapter = profile.family === "Awe" ? "V. Museum" : "VI. Forge";
  const guideHash = createHash("sha256").update(fs.readFileSync(guideFile)).digest("hex");
  if (guideHash !== profile.guideExcerptSha256)
    throw new Error(`Enhancement guide excerpt hash mismatch: ${profile.id}`);
  const materials = profile.acquisition.material.map(([name, quantity, map, sourceName]) => ({
    kind: "item",
    itemId: recoveryId(name),
    name,
    quantity,
    source: profile.wikiQuestUrl,
    sourceDetails: [{
      kind: "user-guide-research",
      monster: sourceName,
      mapJoin: map,
      evidence: [{ url: enhancementCatalog.sources.guide }],
    }],
  }));
  const wikiSource = { url: sourcePageUrl, label: "AQW Wiki · Enhancement shop", sourceType: "wiki" };
  const effectSource = { url: profile.effectSourceUrl, label: "AQ.com · Enhancement Traits", sourceType: "official" };
  const questSource = { url: profile.wikiQuestUrl, label: "AQW Wiki · Unlock quests", sourceType: "wiki" };
  const guideSource = { url: enhancementCatalog.sources.guide, label: "Farming Item Guide · supplied excerpt", sourceType: "user-guide" };
  const chapterEvidence = {
    groupId,
    sourceDocument: "user-guide-enhancement-chapter",
    sourceFile: guideFile,
    sourceUrl: enhancementCatalog.sources.guide,
    sourceHash: guideHash,
    authority: "batch051-source-data",
    goalName: profile.name,
    sourceLine: profile.acquisition.line,
    sourceChapter,
    recordKind: "enhancement-profile",
    evidenceText: `${profile.family} ${profile.slot} Enhancement is indexed under ${sourceChapter}; source group is the chapter, not ingredient factions.`,
    matchKind: "verified-enhancement-chapter",
    status: "verified",
  };
  const route = {
    id: "enhancement-unlock",
    regionId: null,
    method: profile.family === "Awe" ? "Quest / Shop unlock" : profile.acquisition.quest ? "Quest" : "Reputation / Shop unlock",
    questReward: profile.acquisition.quest,
    location: profile.acquisition.location,
    npc: profile.acquisition.npc,
    mapCommand: profile.acquisition.map,
    steps: profile.acquisition.steps,
    description: profile.acquisition.steps.join("\n"),
    sources: [wikiSource, questSource, guideSource],
    enhancementUnlock: {
      quest: profile.acquisition.quest,
      level: profile.acquisition.level,
      rank: profile.acquisition.rank,
      prerequisites: unlockRequirements,
      steps: profile.acquisition.steps,
      source: profile.wikiQuestUrl,
      guideSource: enhancementCatalog.sources.guide,
      guideExcerpt: guideFile,
      guideExcerptSha256: guideHash,
    },
    ...(materials.length ? { directMaterials: materials, materialTree: { kind: "allOf", requirements: materials } } : {}),
    materialTotalsComplete: false,
  };
  items.push({
    id: profile.id,
    entityType: "enhancement",
    enhancementIdentity: {
      family: profile.family,
      slot: profile.slot,
      traitName: profile.name,
      sourcePageUrl,
      identityKey: `${profile.family.toLowerCase()}:${profile.slot.toLowerCase()}:${profile.name.toLowerCase()}`,
    },
    enhancement: {
      traitKind: profile.traitKind,
      effectSummaryVi: profile.effectSummaryVi,
      effectDetailsVi: profile.effectDetailsVi,
      triggerVi: profile.triggerVi,
      triggerCondition: profile.triggerCondition,
      activationChancePercent: profile.activationChancePercent,
      cooldownSeconds: profile.cooldownSeconds,
      sourceUrl: profile.effectSourceUrl,
      sourceStatus: profile.sourceConflict ? "conflict" : "verified",
      sourceConflict: profile.sourceConflict || null,
      reviewNotes: profile.reviewNotes,
      stats: profile.stats || [],
      statPatterns: profile.statPatterns || null,
      statPatternSources: profile.statPatternSources || null,
      statsSourceUrl: profile.statsSourceUrl,
    },
    name: profile.name,
    originalName: profile.name,
    category: "Enhancements",
    subtype: profile.slot,
    image: null,
    previewImage: null,
    imageEvidence: null,
    wikiUrl: sourcePageUrl,
    level: null,
    membership: "unknown",
    rarity: "unknown",
    availability: "unknown",
    effects: [],
    boostReviewStatus: "not_applicable",
    verificationStatus: profile.sourceConflict ? "needs-review" : "verified",
    lastChecked: profile.reviewDate,
    reviewReason: profile.sourceConflict || "Enhancement trait and slot stats use linked AQ.com/Wiki pages. Unlock route uses copied numbered Farming Item Guide excerpt; current in-game availability is unknown.",
    unknownFields: ["availability", "membership", "rarity"],
    acquisitionBrief: { status: "verified", kind: route.method, text: profile.acquisition.steps.join(" "), source: profile.wikiQuestUrl },
    acquisitionRoutes: [route],
    regions: [],
    primaryGroupId: groupId,
    groupIds: [groupId],
    groupStatus: "verified",
    groupEvidence: [chapterEvidence],
    sources: [...new Map([wikiSource, questSource, effectSource, guideSource].map(source => [source.url, source])).values()],
    provenance: [{ sourceDocument: "batch051-enhancement-source", sourceUrl: enhancementCatalog.sources.guide, lines: [profile.acquisition.line], lastChecked: profile.reviewDate }],
  });
}
importThalunethEquipment(items);
const usedRegions = new Set(items.flatMap((i) => i.regions));
const supplementedImages = {
  "crimson-orb-pet": {
    path: "/images/aqw/farm-reviewed/crimson-orb-pet.png",
    sourceUrl: "https://aqwwiki.wdfiles.com/local--files/crimson-orb-pet/CrimsonOrb.png",
  },
  "dual-necrotic-swords-of-doom": {
    path: "/images/aqw/farm-reviewed/dual-necrotic-swords-of-doom.png",
    sourceUrl: "https://i.imgur.com/ofC2zj5.png",
  },
  "ultimate-blinding-light-of-destiny": {
    path: "/images/aqw/farm-reviewed/ultimate-blinding-light-of-destiny.png",
    sourceUrl: "https://i.imgur.com/SCpVmiz.png",
  },
  "polished-blinding-light-of-destiny": {
    path: "/images/aqw/farm-reviewed/polished-blinding-light-of-destiny.png",
    sourceUrl: "https://i.imgur.com/VrF9EJb.png",
  },
};
const enhancementIconAsset = {
  path: "/images/aqw/farm-types/Enhancement_Table.jpg",
  sourceUrl: "https://www.aq.com/images/icons/badges/charbadge-aweascension.jpg",
};
for (const item of items) {
  const mapped = supplementedImages[item.id] || (item.category === "Enhancements" && !item.image ? enhancementIconAsset : null);
  if (mapped && !item.image) {
    const abs = "public" + mapped.path;
    if (fs.existsSync(abs)) {
      item.image = mapped.path;
      item.previewImage = mapped.path;
      item.imageEvidence = {
        verificationStatus: "verified",
        usageStatus: "approved",
        sourceUrl: mapped.sourceUrl,
        fileHash: createHash("sha256").update(fs.readFileSync(abs)).digest("hex"),
        checkedAt: "2026-12-07",
      };
      if (Array.isArray(item.unknownFields)) {
        item.unknownFields = item.unknownFields.filter((f) => f !== "image");
      }
    }
  }
}

const catalog = {
  schemaVersion: 2,
  groups: groupManifest.groups,
  verificationDisclaimer:
    "Danh mục còn thiếu đối chiếu; không bảo đảm mọi item đều đang farm được. Verified kế thừa snapshot có ngày; không phải kiểm tra trong game hôm nay.",
  regions: [
    ...legacy.regions,
    ...geography.regions.filter(
      (r) =>
        usedRegions.has(r.id) && !legacy.regions.some((old) => old.id === r.id),
    ),
  ],
  items,
};
const errors = validateFarmV2(catalog);
if (errors.length) throw Error(errors.join("\n"));
writeFarmWorkflowReports(questWorkflows);
write("src/content/farm/catalog-v2.generated.json", catalog);
write(
  "src/content/farm/index.json",
  items.map((i) => ({ id: i.id, name: i.name })),
);
const bySource = (key) =>
  items.filter((i) => i.provenance.some((p) => p.sourceDocument === key));
const a = bySource("vncollector"),
  b = bySource("google-docs");
const ledger = extracts.pages.map((p) => ({
  url: p.url,
  sourceDocument: p.sourceDocument,
  entries: p.text.split(/\r?\n/).flatMap((text, index) => {
    if (!text.trim()) return [];
    const matched = items
      .filter((i) =>
        i.provenance.some(
          (ref) => ref.sourceUrl === p.url && ref.lines.includes(index + 1),
        ),
      )
      .map((i) => i.id);
    const excluded = records
      .filter(
        (r) =>
          r.disposition === "excluded" &&
          r.provenance.some(
            (ref) => ref.sourceUrl === p.url && ref.lines.includes(index + 1),
          ),
      )
      .map((r) => ({
        name: r.originalName,
        wikiUrl: r.wikiUrl,
        reason: r.reason,
      }));
    return [
      {
        line: index + 1,
        text,
        matchedItemIds: matched,
        excluded,
        disposition: matched.length
          ? "imported-reference"
          : excluded.length
            ? "excluded-reference"
            : "pending-context-review",
        reason: matched.length
          ? "Literal item reference; technical facts require per-field verification"
          : excluded.length
            ? "Non-equipment Wiki tags"
            : "Not yet classified: may be equipment, material, quest, instruction or context; not silently excluded",
      },
    ];
  }),
}));
write("content-sources/farm/import/source-accounting.json", ledger);
write(
  "content-sources/farm/import/image-review.json",
  extracts.pages.flatMap((p) =>
    (p.images || []).map((image, index) => ({
      sourceDocument: p.sourceDocument,
      sourceUrl: p.url,
      index,
      ...image,
      status: "pending-review",
      reason:
        "Reference retained; embedded graphic not visually reconciled. Not approved item artwork.",
    })),
  ),
);
const summary = {
  unique: items.length,
  physicalItems: items.filter((i) => i.entityType !== "enhancement").length,
  enhancements: {
    total: items.filter((i) => i.entityType === "enhancement").length,
    awe: items.filter((i) => i.entityType === "enhancement" && i.primaryGroupId === "awe").length,
    blacksmithing: items.filter((i) => i.entityType === "enhancement" && i.primaryGroupId === "blacksmithing").length,
    slots: Object.fromEntries(["Weapon", "Helm", "Cape"].map(slot => [slot, items.filter(i => i.entityType === "enhancement" && i.enhancementIdentity?.slot === slot).length])),
  },
  sourceA: a.length,
  sourceB: b.length,
  overlap: a.filter((i) => b.some((x) => x.id === i.id)).length,
  withoutABProvenance: items.filter((i) => i.entityType !== "enhancement" && !i.provenance.length).length,
  sourcePages: extracts.pages.length,
  sourceFailures: access.failures.length,
  verifiedSnapshot: items.filter((i) => i.entityType !== "enhancement" && i.verificationStatus === "verified")
    .length,
  pendingReview: items.filter((i) => i.entityType !== "enhancement" && i.verificationStatus !== "verified")
    .length,
  withImage: items.filter((i) => i.entityType !== "enhancement" && i.image).length,
  missingImage: items.filter((i) => i.entityType !== "enhancement" && !i.image).length,
  unknownRegion: items.filter((i) => i.entityType !== "enhancement" && !i.regions.length).length,
  unknownRouteRegion: items.filter(
    (i) =>
      i.entityType !== "enhancement" && (
      !i.acquisitionRoutes.length ||
      i.acquisitionRoutes.some((r) => !r.regionId)),
  ).length,
  byCategory: Object.fromEntries(
    [...Object.values(category), "Enhancements"].map((c) => [
      c,
      items.filter((i) => i.category === c).length,
    ]),
  ),
  byRegion: Object.fromEntries(
    catalog.regions.map((r) => [
      r.name,
      items.filter((i) => i.acquisitionRoutes.some((x) => x.regionId === r.id))
        .length,
    ]),
  ),
  excludedWikiRecords: records.filter((r) => r.disposition === "excluded")
    .length,
  pendingSourceLines: ledger.reduce(
    (n, p) =>
      n +
      p.entries.filter((e) => e.disposition === "pending-context-review")
        .length,
    0,
  ),
  wikiPending: access.wikiPending.length,
  disagreements,
};
write("content-sources/farm/import/coverage.json", summary);
console.log("Farm V2:", summary);
