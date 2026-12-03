import fs from "node:fs";
import { createHash } from "node:crypto";
import { farmAssetEvidence, verifiedFarmAsset } from "./farm-image-evidence.mjs";
import { applyDirectUltraGroups } from "./farm-public-workflows.mjs";
import { sumMaterials } from "../../src/lib/farm-workflows.mjs";

const wiki = "https://aqwwiki.wikidot.com/";
const factsPath = "content-sources/farm/source-recovery/phase-02b2-equipment.json";
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const source = url => ({ url, label: "AQW Wiki", sourceType: "wiki" });

export function applyPhase02b2Expansion(items, registry, assets, ultraEquipment, materialSources) {
  const factsBytes = fs.readFileSync(factsPath);
  const { reviewedAt, items: additions, reverse } = JSON.parse(factsBytes);
  const sourceHash = hash(factsBytes);

  function makeRoutes(entry, item, materials) {
    const method = entry.quest ? "Quest" : "Merge";
    const ownedItems = (entry.quest?.owned || []).map(([name, slug]) => ({ name, wikiUrl: wiki + slug }));
    return entry.routes.map(([id, location, mapSlug, map, npc, mapAccess = []]) => {
      const recipeSource = wiki + (entry.recipeSource || id);
      const prerequisites = [
        ...(entry.access || []).map(([value, slug]) => ({ value, source: wiki + slug })),
        ...mapAccess.map(value => ({ value, source: wiki + mapSlug })),
        ...ownedItems.map(owned => ({ value: "Giữ " + owned.name + " trong túi.", source: recipeSource })),
      ];
      const mapCommand = "/join " + map;
      const description = entry.quest ? `Hoàn thành ${entry.quest.name}.` : `Đổi tại ${location}.`;
      const sources = [...new Set([item.wikiUrl, recipeSource, wiki + mapSlug, ...prerequisites.map(proof => proof.source)])].map(source);
      const insigniaSources = materials.filter(material => /Insignia/.test(material.name)).flatMap(material => {
        const profile = materialSources[material.itemId];
        const task = profile?.tasks?.length === 1 ? profile.tasks[0] : null;
        const bossId = profile?.bossId || task?.bossId;
        const sourcePage = profile?.sourcePage || task?.source;
        const sourceHash = profile?.sourceHash ||
          task?.evidence?.find(reference => reference.url === sourcePage)?.sourceHash;
        if (!bossId || !sourcePage || !sourceHash || !task?.quest || !task.npc || !task.map) return [];
        if (!sources.some(reference => reference.url === sourcePage)) sources.push(source(sourcePage));
        return [{ ...task, materialId: material.itemId, name: material.name, quantity: material.quantity,
          scope: "direct", status: "verified-snapshot", bossId,
          bossName: profile.bossName || task.bossName, sourcePage, sourceHash }];
      });
      const route = {
        id, method, regionId: null, location, npc, mapCommand, description, steps: [description],
        sources, prerequisites, directMaterials: materials, materialTree: { kind: "allOf", requirements: materials },
        isolationStatus: "VERIFIED_DIRECT", materialTotalsComplete: false,
        ...(insigniaSources.length ? { insigniaSources } : {}),
      };
      if (insigniaSources.length) {
        const quests = insigniaSources.map(receipt => {
          const matches = Object.entries(registry.quests).filter(([, quest]) =>
            quest.quest === receipt.quest &&
            quest.source === receipt.sourcePage &&
            quest.sourceHash === receipt.sourceHash &&
            quest.rewardQuantity === receipt.rewardQuantity,
          );
          if (matches.length !== 1 || !(receipt.rewardQuantity > 0))
            throw Error("Missing reviewed Insignia quest: " + item.id + "/" + receipt.materialId);
          const [questId, quest] = matches[0];
          return { id: questId, quest, runs: Math.ceil(receipt.quantity / receipt.rewardQuantity) };
        });
        route.questWorkflowIds = [];
        route.farmModes = [{
          id: "insignia", label: "Farm bằng Insignia",
          questIds: quests.map(quest => quest.id),
          questRuns: Object.fromEntries(quests.map(quest => [quest.id, quest.runs])),
          materials: sumMaterials([{ rows: materials }, ...quests.map(({ quest, runs }) => ({ ...quest, numberOfRuns: runs }))]),
          finishingTasks: [],
          insignias: insigniaSources.map(receipt => ({
            ...receipt,
            perQuest: receipt.rewardQuantity,
            questCompletions: Math.ceil(receipt.quantity / receipt.rewardQuantity),
          })),
        }];
      }
      const task = {
        id: `receive-${item.id}-${id}`, title: description, quest: null, npc, location, map: mapCommand,
        source: recipeSource, requirements: [], preconditions: prerequisites.map(proof => proof.value),
        rows: materials, reward: item.originalName, rewardQuantity: 1,
      };
      if (entry.quest) {
        const questId = id + ":" + entry.quest.name.toLowerCase().replaceAll(" ", "-");
        if (registry.quests[questId]) throw Error("Duplicate Farm quest " + questId);
        registry.quests[questId] = {
          ...task, id: questId, quest: entry.quest.name, ownedItems,
          fixedRewards: [{ name: item.originalName, wikiUrl: item.wikiUrl, quantity: 1 }],
          sectionIdentity: entry.quest.panel, sourceHash,
          evidence: [{ url: recipeSource, sourceFile: factsPath, sourceHash }],
        };
        Object.assign(route, {
          questReward: entry.quest.name, questWorkflowIds: [questId], questFinishIds: [questId],
          questGraph: [{ questId, role: "directAcquisition", display: "stepper", source: recipeSource }],
        });
      } else {
        route.completionTasks = [task];
        if (route.farmModes) route.farmModes[0].finishingTasks.push(task);
      }
      return route;
    });
  }

  function materialsFor(entry) {
    const recipeSource = wiki + (entry.recipeSource || entry.routes[0][0]);
    if (!entry.snapshotSha256) {
      return entry.materials.map(([itemId, name, slug, quantity]) =>
        ({ kind: "item", itemId, name, wikiUrl: wiki + slug, quantity, source: recipeSource }));
    }
    const entity = ultraEquipment[entry.id];
    const snapshot = fs.readFileSync(`content-sources/recovery/${entry.id}.json`);
    if (hash(snapshot) !== entry.snapshotSha256 || entity?.source !== wiki + entry.id ||
        entity.name !== entry.name || entity.materialConfidenceStatus !== "verified" ||
        entity.materialTree?.kind !== "allOf" ||
        entity.materialTree.requirements.length !== entry.materialSlugs.length ||
        (entity.levelRequirement ?? null) !== (entry.level ?? null)) {
      throw Error("Review changed canon equipment evidence " + entry.id);
    }
    const page = JSON.parse(snapshot);
    return entity.materialTree.requirements.map((row, index) => {
      const slug = entry.materialSlugs[index];
      if (!page.links.some(link => link.url === "/" + slug) ||
          !page.text.includes(`${row.name}\nx${row.quantity}`)) {
        throw Error("Review changed canon equipment recipe " + entry.id);
      }
      return { ...row, wikiUrl: wiki + slug, source: recipeSource };
    });
  }

  for (const entry of additions) {
    const wikiUrl = wiki + entry.id;
    if (items.some(item => item.id === entry.id || item.wikiUrl === wikiUrl)) throw Error("Duplicate Farm identity " + entry.id);
    const item = {
      id: entry.id, name: entry.name, originalName: entry.name, wikiUrl, category: entry.category,
      subtype: entry.subtype, level: entry.level ?? null, membership: entry.membership ?? null,
      rarity: entry.rarity, availability: null, effects: [], boostReviewStatus: "unverified",
      verificationStatus: "needs-review", lastChecked: reviewedAt,
      reviewReason: "Đã đối chiếu cách nhận. Các thông tin còn trống cần nguồn riêng.",
      provenance: [{ sourceDocument: "aqwwiki-phase-02b2", sourceUrl: wikiUrl, sourceHash, lines: [], lastChecked: reviewedAt }],
      primaryGroupId: null, groupIds: [], groupEvidence: [], groupStatus: "unknown", regions: [], setIds: [],
    };
    const approved = verifiedFarmAsset(item, assets);
    item.image = item.previewImage = approved?.imagePath ?? null;
    item.imageEvidence = approved ? farmAssetEvidence(approved) : null;
    item.unknownFields = ["image", "level", "membership", "availability"].filter(field => item[field] == null);
    item.acquisitionRoutes = makeRoutes(entry, item, materialsFor(entry));
    if (entry.snapshotSha256) {
      applyDirectUltraGroups([item], new Map([[wikiUrl, {
        sourceHash: entry.snapshotSha256,
        sourceFile: `content-sources/recovery/${entry.id}.json`,
      }]]));
    }
    item.sources = [...new Map(item.acquisitionRoutes.flatMap(route => route.sources).map(ref => [ref.url, ref])).values()];
    item.acquisitionBrief = {
      status: "verified", kind: item.acquisitionRoutes[0].method,
      text: item.acquisitionRoutes.map(route => route.description + " " + route.mapCommand).join(" "),
      source: item.acquisitionRoutes[0].sources[1].url,
    };
    items.push(item);
  }

  const single = items.find(item => item.id === reverse.id);
  if (single?.wikiUrl !== wiki + reverse.wikiSlug || single.acquisitionRoutes.some(route => route.id === reverse.routes[0][0])) {
    throw Error("Review changed Necrotic Sword of Doom identity");
  }
  single.acquisitionRoutes.push(...makeRoutes(reverse, single, materialsFor(reverse)));
}
