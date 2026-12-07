import { createHash } from "node:crypto";
import { loadVerifiedFarmPages } from "./farm-review-parser.mjs";
import { materialId } from "../../src/lib/material-requirements.mjs";

const FAN_PROTECTED = /aegir|thaluneth|abyssus|drowned-choir|nameless-hunter|unnamed-hunter/i;

function mapJoinFor(page) {
  const name = page?.text?.match(/^Map Name:\s*([a-z0-9_-]+)$/im)?.[1];
  return name && page.joinCommands?.includes("/join " + name) ? "/join " + name : null;
}

function cleanQuestPreconditions(q) {
  const ownText = q.text || "";
  const reqs = q.requirements || [];
  const levelMatches = reqs.map((r) => r.match(/Must be Level (\d+)/i)).filter(Boolean);
  const maxLevel = levelMatches.length ? Math.max(...levelMatches.map((m) => Number(m[1]))) : null;
  const hasPrevQuest = reqs.some((r) => /previous quest/i.test(r));
  return reqs.filter((r) => {
    const m = r.match(/^Must be Level (\d+)\.?$/i);
    if (!m) return true;
    const lvl = Number(m[1]);
    if (maxLevel && lvl < maxLevel) return false;
    if (hasPrevQuest && !new RegExp(`Must be Level ${lvl}\\b`, "i").test(ownText)) return false;
    return true;
  });
}

function topoOrder(ids, quests, visiting = new Set(), result = []) {
  for (const id of ids) {
    if (!quests[id] || result.includes(id)) continue;
    if (visiting.has(id)) throw new Error("Cyclic shop-unlock quest dependency: " + id);
    visiting.add(id);
    topoOrder(quests[id].dependencies || [], quests, visiting, result);
    visiting.delete(id);
    result.push(id);
  }
  return result;
}

export function applyShopUnlockRecovery(items, registry, existingPages, manifest) {
  const loaded = loadVerifiedFarmPages(manifest.sources);
  const pages = new Map(existingPages);
  for (const page of loaded) pages.set(page.url, page);

  const quests = registry.quests;
  const materials = (registry.materials ||= {});
  const materialLinks = (registry.materialLinks ||= {});

  const questRows = [...pages.values()].flatMap((page) =>
    (page.quests || []).map((q) => ({ page, q })),
  );
  const byName = (name) => questRows.filter((row) => row.q.name === name);

  const registerQuest = ({ page, q }) => {
    const variants = byName(q.name).filter((row) => row.page.url === page.url);
    const key =
      new URL(page.url).pathname.slice(1) +
      ":" +
      materialId(q.name) +
      (variants.length > 1
        ? ":" +
          createHash("sha256")
            .update(JSON.stringify([q.sectionIdentity, q.npc, q.location, q.required]))
            .digest("hex")
            .slice(0, 8)
        : "");
    if (quests[key]) return key;

    const locations = [
      ...new Set(
        (q.locationLinks || [])
          .filter((link) => link.name === q.location || q.locationNames?.includes(link.name))
          .map((link) => mapJoinFor(pages.get(link.url)))
          .filter(Boolean),
      ),
    ];
    const preconditions = cleanQuestPreconditions(q);
    const task = {
      id: key,
      quest: q.name,
      npc: q.npc,
      location: q.location || q.locationNames?.join(" · ") || null,
      acceptanceMaps: locations,
      map: locations.length === 1 ? locations[0] : null,
      source: page.url,
      sourceHash: page.sourceHash,
      sectionIdentity: q.sectionIdentity,
      preconditions,
      requirements: [],
      ownedItems: [
        ...new Map((q.ownedItems || []).map((item) => [item.wikiUrl || item.name, item])).values(),
      ],
      rows: (q.required || []).map((row) => ({
        name: row.name,
        itemId: materialId(row.name),
        quantity: row.quantity,
        ...row,
        monster: row.monster || null,
        map: null,
        source: page.url,
      })),
      reward: (q.fixedRewards || []).map((r) => `${r.name} ×${r.quantity}`).join("; "),
      fixedRewards: q.fixedRewards || [],
      rewardChoices: q.choiceRewards || [],
      randomRewards: q.randomRewards || [],
      randomChoiceRewards: q.randomChoiceRewards || [],
      repeatability: q.repeatability || null,
      dependencies: [],
      dependencyChoices: [],
      unresolvedDependencies: [],
    };
    quests[key] = task;

    const deps = [];
    for (const req of preconditions.filter((t) => /completed/i.test(t))) {
      if (/previous quest/i.test(req) && q.previousQuest) {
        const prev = questRows.find(
          (row) =>
            row.page.url === page.url &&
            row.q.name === q.previousQuest &&
            row.q.location === q.location,
        );
        if (prev) deps.push(prev);
      } else {
        const named = [
          ...new Set(
            questRows
              .filter((row) => req.includes("'" + row.q.name + "'"))
              .map((row) => row.q.name),
          ),
        ];
        for (const name of named) {
          const local = byName(name).filter((row) => row.page.url === page.url);
          const matches = local.length ? local : byName(name);
          if (matches.length === 1) deps.push(matches[0]);
          else task.unresolvedDependencies.push({ name, requirement: req });
        }
      }
    }
    task.dependencies = [...new Set(deps.map(registerQuest))].filter((id) => id !== key);

    // Populate material profiles from verified loaded pages (e.g. VDK Quest 1 materials)
    for (const row of task.rows) {
      const mId = row.itemId;
      if (row.wikiUrl) materialLinks[mId] = row.wikiUrl;
      const mPage = row.wikiUrl ? pages.get(row.wikiUrl) : null;
      if (!mPage || materials[mId]?.tasks?.length) continue;
      const direct = mPage.text.match(/^Price:\s*N\/A\s*\(Dropped by (.+)\)$/im)?.[1];
      const monsters = direct || mPage.droppedBy?.map((m) => m.name).join(", ");
      const locs = (mPage.locationLinks || [])
        .map((l) => mapJoinFor(pages.get(l.url)))
        .filter(Boolean);
      const mapCmd = locs.length === 1 ? locs[0] : null;
      if (monsters || mapCmd) {
        const dropRow = {
          name: row.name,
          quantity: null,
          monster: monsters || mPage.location || null,
          map: mapCmd,
          source: mPage.url,
        };
        materials[mId] = {
          name: row.name,
          method: "Drop",
          questIds: [],
          tasks: [
            {
              id: "shop-unlock-drop-" + mId,
              quest: null,
              title: dropRow.monster || row.name,
              source: mPage.url,
              preconditions: [],
              requirements: [],
              rows: [dropRow],
              reward: row.name,
            },
          ],
          sourceHash: mPage.sourceHash,
        };
      }
    }
    return key;
  };

  // Explicit verified shop-unlock bindings for missing quest chains
  const bindings = [
    {
      itemIds: ["verus-doomknight-class"],
      questPage: "https://aqwwiki.wikidot.com/a-mysterious-stranger-s-quests",
      terminalQuest: "Unleash Doom",
      location: "Termina Temple",
      shopPage: "https://aqwwiki.wikidot.com/verus-doomknight-shop",
      shopName: "Verus DoomKnight (Shop)",
      npc: "A Mysterious Stranger",
      mapPage: "https://aqwwiki.wikidot.com/termina-temple",
      shopConditions: ["Must be Level 40+ to access this shop."],
      itemConditions: ["Must have completed the 'Unleash Doom' quest to purchase."],
    },
    {
      itemIds: ["king-s-echo"],
      questPage: "https://aqwwiki.wikidot.com/queen-victoria-alteon-s-quests",
      terminalQuest: "Echo of the King",
      location: "Termina Temple",
      shopPage: "https://aqwwiki.wikidot.com/alteon-s-gear",
      shopName: "Alteon's Gear",
      npc: "Queen Victoria Alteon",
      mapPage: "https://aqwwiki.wikidot.com/termina-temple",
      shopConditions: ["Must be Level 80+ and Rank 10 Good (per Termina Temple questline)."],
      itemConditions: ["Must have completed the 'Echo of the King' quest to purchase."],
    },
    {
      itemIds: ["martial-artist-class"],
      questPage: "https://aqwwiki.wikidot.com/the-master-s-quests",
      terminalQuest: "Cheater Cheater",
      location: "Haku Village",
      shopPage: "https://aqwwiki.wikidot.com/martial-artist-shop",
      shopName: "Martial Artist (Shop)",
      npc: "The Master (NPC)",
      mapPage: "https://aqwwiki.wikidot.com/haku-village",
      shopConditions: ["Must be Level 65+ to complete the Dojo quest chain."],
      itemConditions: ["Must have completed the 'Cheater Cheater' quest to purchase."],
    },
    {
      itemIds: [
        "vordred-s-blade",
        "vordred-s-armor",
        "vordred-s-chestpiece",
        "vordred-s-helm",
        "vordred-s-cape",
        "rolling-vordred-head",
      ],
      questPage: "https://aqwwiki.wikidot.com/vordred-s-quests",
      terminalQuest: "VOIDUMINANCE",
      location: "Stonewood",
      shopPage: "https://aqwwiki.wikidot.com/grave-rob-vordred",
      shopName: "(Grave)Rob Vordred",
      npc: "VORDRED (NPC)",
      mapPage: "https://aqwwiki.wikidot.com/stonewood",
      shopConditions: ["Must have completed the 'VOIDUMINANCE' quest to access this shop."],
      itemConditions: [],
    },
    {
      itemIds: [
        "celestial-archfiend",
        "celestial-blade-of-judgement",
        "celestial-abyss-blade",
      ],
      existingTerminalQuestId: "fiend-shard-s-quests:the-fiend-shard-s-finale",
      shopName: "Fiend Shard (Shop)",
      npc: "Fiend Shard (NPC)",
      mapCommand: "/join fiendshard",
      shopConditions: ["Must have completed the 'The Fiend Shard's Finale' quest."],
      itemConditions: [],
    },
  ];

  const stats = {
    recoveredRoutes: 0,
    recoveredItems: [],
    questsRegistered: 0,
    shopUnlockTagged: 0,
  };
  const beforeQuestCount = Object.keys(quests).length;

  for (const b of bindings) {
    let terminalId = b.existingTerminalQuestId || null;
    if (!terminalId) {
      const match = questRows.find(
        (r) =>
          r.page.url === b.questPage &&
          r.q.name === b.terminalQuest &&
          (!b.location || r.q.location === b.location),
      );
      if (!match) throw new Error(`Missing verified terminal quest: ${b.terminalQuest} (${b.questPage})`);
      terminalId = registerQuest(match);
    }
    if (!quests[terminalId]) throw new Error(`Missing terminal quest in registry: ${terminalId}`);
    const chain = topoOrder([terminalId], quests);
    const mapCommand = b.mapCommand || mapJoinFor(pages.get(b.mapPage)) || null;

    for (const itemId of b.itemIds) {
      if (FAN_PROTECTED.test(itemId)) continue;
      const item = items.find((i) => i.id === itemId);
      if (!item) continue;
      const route = item.acquisitionRoutes.find((r) => r.method === "Shop") || item.acquisitionRoutes[0];
      if (!route) continue;

      route.questWorkflowIds = chain;
      route.questFinishIds = [terminalId];
      route.questGraph = chain.map((qId) => ({
        questId: qId,
        role: qId === terminalId ? "directAcquisition" : "shopUnlockPrerequisite",
        display: "stepper",
        source: quests[qId].source,
      }));
      route.npc = b.npc || route.npc;
      if (mapCommand) route.mapCommand = mapCommand;

      const cls =
        chain.length > 1
          ? "QUEST_CHAIN_REQUIRED"
          : b.shopConditions.length && b.itemConditions.length
            ? "SHOP_AND_ITEM_UNLOCK_REQUIRED"
            : b.shopConditions.length
              ? "SHOP_UNLOCK_REQUIRED"
              : "ITEM_UNLOCK_REQUIRED";

      route.shopUnlock = {
        classification: cls,
        shop: b.shopName,
        shopUrl: b.shopPage || null,
        npc: b.npc || route.npc || null,
        mapCommand,
        location: b.location || route.location || null,
        purchase: route.purchase || route.completionTasks?.[0]?.purchase || null,
        shopConditions: b.shopConditions,
        itemConditions: b.itemConditions,
        terminalQuestId: terminalId,
        terminalQuestName: quests[terminalId].quest,
      };

      if (route.completionTasks?.length) {
        const ct = route.completionTasks[0];
        ct.npc = b.npc || ct.npc;
        ct.map = mapCommand || ct.map;
        ct.shop = b.shopName || ct.shop;
        ct.preconditions = [...new Set([...b.shopConditions, ...b.itemConditions])];
      }
      if (b.questPage && !route.sources.some((s) => s.url === b.questPage)) {
        route.sources.push({ url: b.questPage, label: "AQW Wiki · Quest chain", sourceType: "wiki" });
      }
      if (b.shopPage && !route.sources.some((s) => s.url === b.shopPage)) {
        route.sources.push({ url: b.shopPage, label: "AQW Wiki · Shop", sourceType: "wiki" });
      }
      stats.recoveredRoutes++;
      stats.recoveredItems.push(itemId);
    }
  }

  // Tag remaining existing conditional Shop routes (e.g. Awe, ArchPaladin, Arcana Invoker,
  // Chaos Avenger, Infernal Fiend Shard, Digital ArchFiend DoomLord) with structured shopUnlock
  for (const item of items) {
    if (FAN_PROTECTED.test(item.id + " " + (item.primaryGroupId || ""))) continue;
    for (const route of item.acquisitionRoutes || []) {
      if (route.shopUnlock || route.method !== "Shop") continue;
      const ct = route.completionTasks?.[0];
      const rawPre = [...new Set(ct?.preconditions || [])];
      if (!rawPre.length && !(route.questWorkflowIds || []).length) continue;

      const shopConds = rawPre.filter((l) => /access this shop|order to purchase items from this shop|to access/i.test(l));
      const itemConds = rawPre.filter((l) => !shopConds.includes(l));
      const wfIds = route.questWorkflowIds || [];
      const termId = wfIds.at(-1) || null;
      const cls =
        wfIds.length > 1
          ? "QUEST_CHAIN_REQUIRED"
          : shopConds.length && itemConds.length
            ? "SHOP_AND_ITEM_UNLOCK_REQUIRED"
            : shopConds.length
              ? "SHOP_UNLOCK_REQUIRED"
              : wfIds.length === 1
                ? "ITEM_UNLOCK_REQUIRED"
                : "OTHER_CONDITIONAL_UNLOCK";

      route.shopUnlock = {
        classification: cls,
        shop: ct?.shop || route.location || null,
        shopUrl: null,
        npc: ct?.npc || route.npc || null,
        mapCommand: ct?.map || route.mapCommand || null,
        location: ct?.location || route.location || null,
        purchase: route.purchase || ct?.purchase || null,
        shopConditions: shopConds,
        itemConditions: itemConds,
        terminalQuestId: termId,
        terminalQuestName: termId ? quests[termId]?.quest || null : null,
      };
      stats.shopUnlockTagged++;
    }
  }

  stats.questsRegistered = Object.keys(quests).length - beforeQuestCount;
  return stats;
}
