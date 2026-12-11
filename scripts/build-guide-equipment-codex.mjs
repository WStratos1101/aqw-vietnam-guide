#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { farmSetItemHref } from "../src/lib/farm-equipment-sets.mjs";

const COPYRIGHT_META = {
  rights_holder: "WStratos & Guild AQWVietnam Collector",
  copyright:
    "© 2026 WStratos (Website, source code, Vietnamese storyline) · © 2020 Guild AQWVietnam Collector (Vietnamese guide info) · © Artix Entertainment LLC (Original game assets & info).",
  copyright_vi:
    "Bản quyền Website, source code và cốt truyện tiếng Việt thuộc về WStratos. Bản quyền thông tin tiếng Việt thuộc về Guild AQWVietnam Collector (2020). Bản quyền hình ảnh và thông tin nguyên bản thuộc về Artix Entertainment.",
};

function stripCommentAndClean(raw) {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/^<!--[\s\S]*?-->\s*/u, "")
    .trim();
}

function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/\*\*|__|[*_`]/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cleanHeadingText(raw) {
  return raw
    .replace(/^#+\s*/, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*\*/g, "")
    .replace(/\*\*/g, "")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/^→\s*/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Split markdown body into clean logical lines while dropping empty spacer tables
 * (e.g. blank image-grid tables from Google Docs export).
 */
function cleanMarkdownBlock(md) {
  const lines = md.split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim().startsWith("|")) {
      const tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      const hasContent = tableLines.some((tl) => {
        if (/^\|[\s:|-]+\|$/.test(tl.trim())) return false;
        const cells = tl
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
        return cells.some((c) => c.length > 0);
      });
      if (hasContent) {
        out.push(...tableLines);
      }
      continue;
    }
    out.push(line);
    i++;
  }
  return out
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function splitByLevel(lines, level) {
  const prefix = "#".repeat(level) + " ";
  const sections = [];
  let current = { heading: null, rawHeading: null, lines: [] };
  for (const line of lines) {
    if (line.startsWith(prefix) && !line.startsWith("#".repeat(level + 1))) {
      if (current.heading || current.lines.some((l) => l.trim().length > 0)) {
        sections.push(current);
      }
      const rawHeading = line.slice(prefix.length).trim();
      current = {
        heading: cleanHeadingText(rawHeading),
        rawHeading,
        lines: [],
      };
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading || current.lines.some((l) => l.trim().length > 0)) {
    sections.push(current);
  }
  return sections;
}

function parseAcronymTables(h3Sections) {
  const categories = [];
  for (const sec of h3Sections) {
    if (!sec.heading) continue;
    const rows = [];
    for (const line of sec.lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("|")) continue;
      if (/^\|[\s:|-]+\|$/.test(trimmed)) continue;
      const parts = trimmed
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());
      if (parts.length >= 2 && (parts[0] || parts[1])) {
        rows.push({ term: parts[0] || "", meaning: parts[1] || "" });
      }
    }
    if (rows.length > 0) {
      categories.push({
        id: slugify(sec.heading),
        title: sec.heading,
        rows,
      });
    }
  }
  return categories;
}

function parseReputationSection(repLines) {
  const repIndex = repLines.findIndex((l) =>
    l.startsWith("#### Cách Rank up các Reputations"),
  );
  const introLines = repIndex >= 0 ? repLines.slice(0, repIndex) : repLines;
  const listStartIdx = introLines.findIndex((l) =>
    l.startsWith("#### Danh sách Reputation"),
  );
  const cleanIntroLines =
    listStartIdx >= 0 ? introLines.slice(0, listStartIdx) : introLines;
  const introMarkdown = cleanMarkdownBlock(cleanIntroLines.join("\n"));

  const bodyLines = repIndex >= 0 ? repLines.slice(repIndex + 1) : [];
  const noteLines = [];
  const reputations = [];
  let currentRep = null;

  for (const line of bodyLines) {
    if (line.startsWith("###### ")) {
      if (currentRep) reputations.push(currentRep);
      const raw = line.replace(/^######\s+/, "").trim();
      const linkMatch = raw.match(/\[([^\]]+)\]\(([^)]+)\)/);
      const cleanName = cleanHeadingText(
        linkMatch ? linkMatch[1] : raw.replace(/^◆\s*Với\s+/i, ""),
      );
      const afterColon = raw.includes("):")
        ? raw.split("):").slice(1).join("):").trim()
        : "";
      currentRep = {
        id: slugify(cleanName),
        name: cleanName,
        wikiUrl: linkMatch ? linkMatch[2] : null,
        rawLines: afterColon ? [afterColon] : [],
      };
    } else if (currentRep) {
      currentRep.rawLines.push(line);
    } else {
      noteLines.push(line);
    }
  }
  if (currentRep) reputations.push(currentRep);

  const parsedReps = reputations.map((rep) => {
    const md = cleanMarkdownBlock(rep.rawLines.join("\n"));
    const lower = (rep.name + "\n" + md).toLowerCase();
    const isMemberOnly =
      /đây là rep yêu cầu\s*\*+membership\*+/i.test(lower) ||
      /chỉ dành cho member/i.test(lower) ||
      (/\bmember\b/.test(lower) && !/\bnon-mem\b/.test(lower) && /yêu cầu.*member/i.test(lower));
    const isSeasonal = /seasonal/i.test(lower);
    const usesBlockMatch = md.match(
      /\*\*Uses:\*\*\s*([^\n]+(?:\n→\s*[^\n]+)*)/i,
    );
    const usesSummary = usesBlockMatch
      ? cleanHeadingText(usesBlockMatch[1])
          .replace(/^:\s*/, "")
          .slice(0, 140)
      : "";
    return {
      id: rep.id,
      name: rep.name,
      wikiUrl: rep.wikiUrl,
      isMemberOnly,
      isSeasonal,
      usesSummary,
      markdown: md,
    };
  });

  return {
    introMarkdown,
    noteMarkdown: cleanMarkdownBlock(noteLines.join("\n")),
    reputations: parsedReps,
  };
}

function buildHuongDan() {
  const raw = stripCommentAndClean(
    fs.readFileSync("docs/source-huong-dan.md", "utf8"),
  );
  const h2Sections = splitByLevel(raw.split("\n"), 2);

  const secAcronyms = h2Sections.find((s) =>
    s.heading?.startsWith("Acronyms"),
  );
  const secGeneral = h2Sections.find((s) =>
    s.heading?.startsWith("I. General Guide"),
  );
  const secAdvanced = h2Sections.find((s) =>
    s.heading?.startsWith("II. Advanced Features Guide"),
  );

  if (!secAcronyms || !secGeneral || !secAdvanced) {
    throw new Error("Unexpected H2 structure in docs/source-huong-dan.md");
  }

  const acronymCategories = parseAcronymTables(splitByLevel(secAcronyms.lines, 3));
  const generalSubs = splitByLevel(secGeneral.lines, 3);
  const advancedSubs = splitByLevel(secAdvanced.lines, 3);

  const findSub = (arr, prefix) => {
    const found = arr.find((s) => s.heading?.startsWith(prefix));
    if (!found) throw new Error(`Missing H3 section starting with: ${prefix}`);
    return found;
  };

  const gCommands = findSub(generalSubs, "1. Game Commands");
  const gLeveling = findSub(generalSubs, "2. Leveling-up Guide");
  const gGold = findSub(generalSubs, "3. Farming Gold Guide");
  const gRep = findSub(generalSubs, "4. Reputation Guide");
  const gAlchemy = findSub(generalSubs, "5. How to Play the Alchemy Minigame");
  const gSpellCraft = findSub(generalSubs, "6. How to Play the SpellCrafting Minigame");
  const gBadges = findSub(generalSubs, "7. Achievements Badge Guide");

  const aClient = findSub(advancedSubs, "1. Game Client Advanced Features Guide");
  const aMember = findSub(advancedSubs, "2. Membership Guide");
  const aAcs = findSub(advancedSubs, "3. Guide on using ACs for gameplay");
  const aBonus = findSub(advancedSubs, "4. Upgrade Bonus Packages Guide");
  const aBuyBack = findSub(advancedSubs, "5. Buy Back AC tagged items Function");
  const aWodIoda = findSub(advancedSubs, "6. Wheel of Doom & IoDA");
  const aRedeem = findSub(advancedSubs, "7. How to Redeem your Code");

  const repData = parseReputationSection(gRep.lines);

  const doc = {
    ...COPYRIGHT_META,
    title: "Hướng dẫn tổng hợp",
    groups: [
      {
        id: "acronyms-commands-settings",
        label: "Thuật ngữ, Lệnh & Setting",
        description:
          "Từ điển viết tắt (Combat Stats, Class, Item, Misc), lệnh chat/game cơ bản và cấu hình giảm lag trên Client.",
        acronyms: acronymCategories,
        sections: [
          {
            id: "game-commands",
            title: "1. Game Commands (Lệnh trong game)",
            markdown: cleanMarkdownBlock(gCommands.lines.join("\n")),
          },
          {
            id: "client-advanced-settings",
            title: "2. Game Client Advanced Features (v3.0081)",
            markdown: cleanMarkdownBlock(aClient.lines.join("\n")),
          },
        ],
      },
      {
        id: "leveling-gold-rep",
        label: "Cày Cấp, Vàng & Reputation",
        description:
          "Lộ trình cày Level (Non-Mem & Member), các phương pháp farm Gold hiệu quả và tra cứu toàn bộ Reputation.",
        sections: [
          {
            id: "leveling-up-guide",
            title: "Cày Cấp (Leveling-up Guide)",
            markdown: cleanMarkdownBlock(gLeveling.lines.join("\n")),
          },
          {
            id: "farming-gold-guide",
            title: "Cày Vàng (Farming Gold Guide)",
            markdown: cleanMarkdownBlock(gGold.lines.join("\n")),
          },
        ],
        reputationGuide: {
          id: "reputation-guide",
          title: "Cày Reputation",
          introMarkdown: repData.introMarkdown,
          noteMarkdown: repData.noteMarkdown,
          reputations: repData.reputations,
        },
      },
      {
        id: "minigames-badges",
        label: "Minigame & Badge",
        description:
          "Hướng dẫn chế tạo Potions (Alchemy), Scrolls (SpellCrafting) phục vụ combat/Ultra Boss và săn Achievements Badge.",
        sections: [
          {
            id: "alchemy-minigame",
            title: "Alchemy Minigame & Useful Potions",
            markdown: cleanMarkdownBlock(gAlchemy.lines.join("\n")),
          },
          {
            id: "spellcrafting-minigame",
            title: "SpellCrafting Minigame & Useful Scrolls",
            markdown: cleanMarkdownBlock(gSpellCraft.lines.join("\n")),
          },
          {
            id: "achievements-badge-guide",
            title: "Achievements Badge Guide",
            markdown: cleanMarkdownBlock(gBadges.lines.join("\n")),
          },
        ],
      },
      {
        id: "ac-member-ioda",
        label: "AC, Membership, IoDA & Code",
        description:
          "Quyền lợi Membership, cách chi ACs hợp lý, Upgrade Bonus Packages, Buy Back, Wheel of Doom / IoDA và nhập Code.",
        sections: [
          {
            id: "membership-guide",
            title: "1. Membership Guide",
            markdown: cleanMarkdownBlock(aMember.lines.join("\n")),
          },
          {
            id: "using-acs-guide",
            title: "2. Guide on using ACs for gameplay",
            markdown: cleanMarkdownBlock(aAcs.lines.join("\n")),
          },
          {
            id: "upgrade-bonus-packages",
            title: "3. Upgrade Bonus Packages Guide",
            markdown: cleanMarkdownBlock(aBonus.lines.join("\n")),
          },
          {
            id: "buy-back-function",
            title: "4. Buy Back AC tagged items Function",
            markdown: cleanMarkdownBlock(aBuyBack.lines.join("\n")),
          },
          {
            id: "wheel-of-doom-ioda",
            title: "5. Wheel of Doom & IoDA",
            markdown: cleanMarkdownBlock(aWodIoda.lines.join("\n")),
          },
          {
            id: "redeem-code",
            title: "6. How to Redeem your Code",
            markdown: cleanMarkdownBlock(aRedeem.lines.join("\n")),
          },
        ],
      },
    ],
  };

  return doc;
}

function parseStarterItems(lines) {
  const starterGroups = [];
  let currentGroup = null;
  let introNote = "";

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("◆ ")) {
      const cat = trimmed.replace(/^◆\s*Với\s+/i, "").trim();
      currentGroup = { id: slugify(cat), category: cat, items: [] };
      starterGroups.push(currentGroup);
      continue;
    }
    if (!currentGroup) {
      introNote = introNote ? introNote + "\n" + trimmed : trimmed;
      continue;
    }
    if (trimmed.startsWith("→")) {
      const body = trimmed.replace(/^→\s*/, "");
      const linkMatch = body.match(/^\[([^\]]+)\]\(([^)]+)\)/);
      const colonIdx = body.indexOf(": ");
      const namePart = colonIdx >= 0 ? body.slice(0, colonIdx) : body;
      const howToGet =
        colonIdx >= 0 ? body.slice(colonIdx + 2).trim() : body;
      const boostMatch = namePart.match(/\*\(([^)]+)\)\*/);
      const cleanName = cleanHeadingText(
        linkMatch
          ? linkMatch[1]
          : namePart.replace(/\*\([^)]+\)\*/g, "").trim(),
      );
      currentGroup.items.push({
        id: slugify(cleanName + "-" + currentGroup.category),
        name: cleanName,
        wikiUrl: linkMatch ? linkMatch[2] : null,
        boostText: boostMatch ? boostMatch[1].trim() : "",
        category: currentGroup.category,
        tier: "Starter",
        rawMarkdown: body,
        howToGetMarkdown: howToGet,
      });
    }
  }

  return { introNote, starterGroups };
}

function buildCatalogFromEquipment(starterGroups, bestSetSubs) {
  const map = new Map();
  const aliasMap = {
    "blinding light of destiny": ["BLoD"],
    "necrotic sword of doom": ["NSoD"],
    "archfiend doomlord": ["AFDL"],
    "radiant goddess of war": ["RGoW"],
    "infernal flame khopesh": ["IFK"],
    "star light of destiny": ["SLoD"],
    "empowered blade of chaos": ["EBoC"],
    "head of the legion beast": ["HotLB"],
    "nightmare carnax's guardians": ["NCG"],
    "prince darkon's poleaxe": ["PDP"],
    "burning blade": ["BB"],
    "chaorrupter unlocked": ["CU"],
  };

  const addItem = ({ name, wikiUrl, boostText, category, tier, howToGetMarkdown }) => {
    const key = name.toLowerCase();
    if (!map.has(key)) {
      map.set(key, {
        id: slugify(name),
        name,
        aliases: aliasMap[key] || [],
        wikiUrl: wikiUrl || null,
        boostText: boostText || "",
        categories: category ? [category] : [],
        tier,
        howToGetMarkdown: howToGetMarkdown || "",
      });
    } else {
      const existing = map.get(key);
      if (category && !existing.categories.includes(category)) {
        existing.categories.push(category);
      }
      if (!existing.wikiUrl && wikiUrl) existing.wikiUrl = wikiUrl;
      if (boostText && !existing.boostText.includes(boostText)) {
        existing.boostText = existing.boostText
          ? `${existing.boostText} · ${boostText}`
          : boostText;
      }
    }
  };

  for (const grp of starterGroups) {
    for (const item of grp.items) {
      addItem(item);
    }
  }

  const endgameHints = {
    "Empowered Higure": { boostText: "+51% All DMG · +35% XP, +30% Gold, +50% Rep & CP", cat: "All DMG" },
    "Necrotic Sword of Doom": { boostText: "+51% All DMG", cat: "All DMG" },
    "Radiant Goddess Of War": { boostText: "+50% All Tagged · +35% XP, +30% Gold, +50% Rep & CP", cat: "All DMG" },
    "Archfiend Doomlord": { boostText: "+35% All DMG · +25% XP, Gold, Rep & CP", cat: "All DMG" },
    "Nightmare Carnax's Guardians": { boostText: "+35% All DMG", cat: "All DMG" },
    "Head of the Legion Beast": { boostText: "+30% XP, Gold, Rep, CP · +40% Undead/Human", cat: "Point Boosts" },
    "Infernal Flame Khopesh": { boostText: "+75% Elemental DMG", cat: "Elemental" },
    "Empowered Blade of Chaos": { boostText: "+75% Chaos DMG", cat: "Chaos" },
    "Chaorrupter Unlocked": { boostText: "+50% Chaos / +75% Drakath", cat: "Chaos" },
    "Heroic Titan's Greatsword": { boostText: "+75% Drakath DMG", cat: "Chaos" },
    "Prince Darkon's Poleaxe": { boostText: "+75% Human DMG", cat: "Human" },
    "Dark Dragon Slayer's Halberd": { boostText: "+75% Dragon DMG", cat: "Dragon" },
    "Blinding Light of Destiny": { boostText: "+75% Undead DMG", cat: "Undead" },
    "Star Light of Destiny": { boostText: "+75% Human & Undead DMG", cat: "Undead" },
  };

  for (const sub of bestSetSubs) {
    const md = sub.lines.join("\n");
    const linkMatches = [...md.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)];
    for (const [, rawLabel, url] of linkMatches) {
      const cleanName = cleanHeadingText(rawLabel);
      const hint = endgameHints[cleanName];
      if (!hint) continue;
      const setTitle = sub.heading;
      addItem({
        name: cleanName,
        wikiUrl: url,
        boostText: hint.boostText,
        category: hint.cat,
        tier: "Endgame",
        howToGetMarkdown: `Nằm trong bộ đề xuất **${setTitle}**. Xem hướng dẫn farm chi tiết tại [tài liệu nguồn](${url}).`,
      });
    }
  }

  return Array.from(map.values());
}

const taggedTypes = ["Chaos", "Dragon", "Elemental", "Human", "Undead"];
const pointTypes = ["XP", "Gold", "Rep", "CP"];

function normalizeBoosts(boosts) {
  const labels = {
    "All Monsters": "All DMG", Chaoskind: "Chaos", Dragonkind: "Dragon",
    Elementalkind: "Elemental", Humankind: "Human", Undeadkind: "Undead",
    "Class Points Boost": "CP", "Gold Boost": "Gold",
    "Reputation Boost": "Rep", "Experience Boost": "XP",
  };
  return {
    ...Object.fromEntries(Object.entries(boosts).filter(([type]) => type !== "All 4")
      .map(([type, percent]) => [labels[type] ?? type, percent])),
    ...Object.fromEntries(pointTypes.filter(type => boosts["All 4"] &&
      !Object.keys(boosts).some(key => labels[key] === type))
      .map(type => [type, boosts["All 4"]])),
  };
}

function damageBoosts(targets, percent) {
  const unique = [...new Set(targets)];
  const coversAll = taggedTypes.every(type => unique.includes(type));
  return Object.fromEntries([
    ...(coversAll ? ["All Tagged"] : []),
    ...unique.filter(type => !coversAll || !taggedTypes.includes(type)),
  ].map(type => [type, percent]));
}

function ultraDamageBoosts({ targetType, value }) {
  if (targetType === "All Damage" || targetType === "monsters and 25% more Gold/XP/CP/Rep") {
    return { "All DMG": value };
  }
  if (targetType === "Chaos Monsters and 120% more damage to Drakath Monsters") {
    return { Chaos: value, Drakath: 120 };
  }
  const types = targetType.replace(/\bmonsters?\b/gi, "").split(/,|\band\b/i)
    .map(type => type.trim().replace(/^humans$/i, "Human")).filter(Boolean)
    .map(type => taggedTypes.find(tag => tag.toLowerCase() === type.toLowerCase()));
  return types.length && types.every(Boolean) ? damageBoosts(types, value) : {};
}

function renderCatalogBoosts({ boosts, ...item }) {
  if (!boosts) return item;
  const categories = new Set(Object.keys(boosts));
  if (boosts["All Tagged"]) taggedTypes.forEach(type => categories.add(type));
  const points = pointTypes.filter(type => boosts[type]);
  if (points.length) categories.add("Point Boosts");
  const stats = Object.entries(boosts).filter(([type, percent]) =>
    !pointTypes.includes(type) && !(taggedTypes.includes(type) && boosts["All Tagged"] === percent))
    .map(([type, percent]) => `+${percent}% ${type}`);
  for (const percent of new Set(points.map(type => boosts[type]))) {
    stats.push(`+${percent}% ${points.filter(type => boosts[type] === percent).join(", ")}`);
  }
  return { ...item, categories: [...categories], boostText: stats.join(" · "),
    allDamage: boosts["All DMG"], allTagged: boosts["All Tagged"] };
}

const wikiSlug = url => url?.match(/^https?:\/\/aqwwiki\.wikidot\.com\/([^/#?]+)\/?(?:[#?].*)?$/i)?.[1];
// Both snapshots refer to the Lost Ruins War drop, whose item page has a variant suffix.
const canonicalEquipmentSlug = slug => slug === "burning-blade" ? "burning-blade-2" : slug;
const wikiItemUrl = slug => "https://aqwwiki.wikidot.com/" + canonicalEquipmentSlug(slug);

function addWikiBoosts(curated) {
  const wiki = JSON.parse(fs.readFileSync("docs/equipment-wiki-index.json", "utf8"));
  const byPage = new Map(curated.map(item => [wikiSlug(item.wikiUrl), item]));
  const byId = new Map(curated.map(item => [item.id, item]));
  byPage.set("necrotic-sword-of-doom-sword", byId.get("necrotic-sword-of-doom"));
  byPage.set("blinding-light-of-destiny-axe", byId.get("blinding-light-of-destiny"));
  byPage.set("chaorrupter-unlocked-free-player", byId.get("chaorrupter-unlocked"));
  for (const [slug, { name, boosts, slot, image }] of Object.entries(wiki)) {
    const item = byPage.get(slug) ?? byId.get(slug);
    const fields = { slot, image, wikiUrl: wikiItemUrl(slug), boosts: normalizeBoosts(boosts) };
    if (item) Object.assign(item, fields);
    else curated.push({ id: slug, name, ...fields, howToGetMarkdown: "" });
  }
  return curated;
}

function addCodexBoosts(catalog) {
  const read = file => JSON.parse(fs.readFileSync(file, "utf8"));
  const farm = read("src/content/farm/catalog-v2.generated.json").items;
  const ultra = read("src/content/ultra/equipment.json");
  const recovery = read("src/content/ultra/recovery.json");
  const thaluneth = read("src/content/ultra/thaluneth-equipment.json");
  const slots = {
    Weapons: "weapon", Armors: "armor", Helms: "helm",
    "Capes / Back Items": "cape", Pets: "pet",
  };
  const equipmentSlots = new Set(Object.values(slots));
  const entries = new Map(catalog.map(item => [item.id, item]));
  const wikiEntries = new Map(catalog.map(item => [wikiSlug(item.wikiUrl) ?? item.id, item]));
  const farmItems = new Map(farm.map(item => [item.id, item]));
  const bossesByItem = new Map();
  for (const boss of [...read("src/content/ultra/bosses.json"), ...recovery.bosses]) {
    for (const route of [...boss.equipmentRoutes, ...(recovery.routeOverrides[boss.slug] ?? [])]) {
      if (route.itemName) bossesByItem.set(slugify(route.itemName), boss.slug);
    }
  }

  function include({ id, name, wikiUrl, slot, boosts, image, bossHref }) {
    if (!equipmentSlots.has(slot) || !Object.keys(boosts).length) return;
    const slug = canonicalEquipmentSlug(wikiSlug(wikiUrl));
    const existing = (slug && wikiEntries.get(slug)) || entries.get(id);
    const item = existing ?? { id: slug ?? id, name, wikiUrl, slot, image, howToGetMarkdown: "" };
    // Keep Wiki percentages when a Codex still records an older value.
    item.boosts = { ...boosts, ...item.boosts };
    if (image && !item.image) item.image = image;
    if (bossHref) item.bossHref = bossHref;
    if (existing) return;
    catalog.push(item);
    entries.set(item.id, item);
    if (slug) wikiEntries.set(slug, item);
  }

  const farmTypes = {
    damageToAll: "All DMG", experience: "XP", gold: "Gold",
    reputation: "Rep", classPoints: "CP",
  };
  for (const item of farm) {
    const equipped = item.boosts?.filter(boost => boost.scope === "equipped") ?? [];
    const wikiUrl = item.wikiUrl ?? equipped[0]?.source;
    const wikiItem = wikiEntries.get(canonicalEquipmentSlug(wikiSlug(wikiUrl)));
    const verified = item.boostReviewStatus === "verified";
    const boosts = {};
    for (const boost of equipped) {
      const type = farmTypes[boost.kind];
      const facts = type ? { [type]: boost.percent }
        : boost.kind === "damageToTagged" ? damageBoosts(boost.targets, boost.percent) : {};
      for (const [key, percent] of Object.entries(facts)) {
        if (verified || wikiItem?.boosts?.[key] === percent) boosts[key] = percent;
      }
    }
    include({ ...item, wikiUrl, slot: slots[item.category], boosts,
      image: item.imageEvidence?.usageStatus === "approved"
        ? item.imageEvidence.path?.replace(/^\/images\/aqw\//, "") : undefined });
  }

  const ultraAssets = new Map(read("src/content/ultra/assets.json").map(asset => [asset.id, asset]));
  for (const item of [...Object.values(ultra.entities), ...Object.values(recovery.equipment)]) {
    if (item.boostStatus !== "verified" || !item.damageBoost) continue;
    const boss = bossesByItem.get(slugify(item.name));
    const asset = ultraAssets.get(item.image);
    const image = asset?.usageStatus === "approved" ? asset.imagePath : undefined;
    include({ ...item, wikiUrl: item.damageBoost.source, slot: item.equipmentType === "helmet" ? "helm" : item.equipmentType,
      boosts: ultraDamageBoosts(item.damageBoost), image: image?.replace(/^\/images\/aqw\//, ""),
      bossHref: boss ? "/ultra-boss/" + boss + "#equipment-title" : undefined });
  }

  for (const item of thaluneth.items) {
    const farmItem = farmItems.get(item.farmId);
    include({ id: item.farmId, name: item.name, wikiUrl: null, slot: slots[item.category],
      boosts: ultraDamageBoosts(item.boost),
      image: (item.artwork.imagePath ?? farmItem?.image)?.replace(/^\/images\/aqw\//, ""),
      bossHref: "/ultra-boss/" + thaluneth.bossId + "#ish-v7-equipment-heading" });
  }

  return catalog;
}

function equipmentLinks(items) {
  const catalog = JSON.parse(fs.readFileSync("src/content/farm/catalog-v2.generated.json", "utf8")).items;
  const routeIds = new Set(JSON.parse(fs.readFileSync("src/content/farm/index.json", "utf8")).map(item => item.id));
  const farmById = new Map(catalog.filter(item => routeIds.has(item.id)).map(item => [item.id, item]));
  const farmByWiki = new Map();
  for (const item of farmById.values()) {
    // The Farm entry explicitly covers Burning Blade (2). Its Wiki URL points to disambiguation.
    const slug = item.id === "burning-blade" ? "burning-blade-2" : wikiSlug(item.wikiUrl);
    if (slug) farmByWiki.set(slug, item);
  }

  function hrefFor(item) {
    const slug = wikiSlug(item.wikiUrl);
    const farmItem = slug ? farmByWiki.get(slug) : farmById.get(item.id);
    return farmItem ? farmSetItemHref(farmItem) : item.wikiUrl;
  }

  const byName = new Map(items.map(item => [slugify(item.name), item]));
  function rewrite(markdown) {
    return markdown.replace(/\[([^\]\n]+)\]\(([^)\s]+)\)/g, (link, label, url) => {
      const slug = wikiSlug(url);
      const farmItem = farmByWiki.get(slug);
      if (farmItem) return `[${label}](${farmSetItemHref(farmItem)})`;
      if (!url.startsWith("https://docs.google.com/document/")) return link;
      const item = byName.get(slugify(label));
      const href = item && hrefFor(item);
      return href ? `[${label}](${href})` : link;
    });
  }

  return { hrefFor, rewrite };
}

function buildTrangBi() {
  const raw = stripCommentAndClean(
    fs.readFileSync("docs/source-trang-bi.md", "utf8"),
  );
  const h3Sections = splitByLevel(raw.split("\n"), 3);

  const secGeneral = h3Sections.find((s) => s.heading?.startsWith("1. General"));
  const secList = h3Sections.find((s) => s.heading?.startsWith("2. List all"));
  const secStarter = h3Sections.find((s) => s.heading?.startsWith("3. Starter"));
  const secBest = h3Sections.find((s) => s.heading?.startsWith("4. Best"));

  if (!secGeneral || !secList || !secStarter || !secBest) {
    throw new Error("Unexpected H3 structure in docs/source-trang-bi.md");
  }

  const mechanicsSubs = splitByLevel(secGeneral.lines, 4).map((s) => ({
    id: slugify(s.heading),
    title: s.heading,
    markdown: cleanMarkdownBlock(s.lines.join("\n")),
  }));

  const listMd = cleanMarkdownBlock(secList.lines.join("\n"));
  const sheetMatch = listMd.match(/https:\/\/docs\.google\.com\/spreadsheets\/[^)\s]+/);

  const { introNote, starterGroups } = parseStarterItems(secStarter.lines);

  const bestSetRawSubs = splitByLevel(secBest.lines, 4);
  const bestSets = bestSetRawSubs.map((s) => ({
    id: slugify(s.heading),
    title: s.heading,
    markdown: cleanMarkdownBlock(s.lines.join("\n")),
  }));

  const boostedItems = addCodexBoosts(addWikiBoosts(buildCatalogFromEquipment(starterGroups, bestSetRawSubs)))
    .map(renderCatalogBoosts);
  const { hrefFor, rewrite } = equipmentLinks(boostedItems);
  const catalogByName = new Map(boostedItems.map(item => [item.name, item]));

  return {
    ...COPYRIGHT_META,
    title: "Equipment Codex",
    mechanics: mechanicsSubs.map(section => ({ ...section, markdown: rewrite(section.markdown) })),
    listSection: {
      sheetUrl: sheetMatch ? sheetMatch[0] : "",
      markdown: rewrite(listMd),
    },
    starterSection: {
      introNote: rewrite(introNote),
      groups: starterGroups.map(group => ({
        ...group,
        items: group.items.map(item => ({
          ...item,
          href: hrefFor(catalogByName.get(item.name) ?? item),
          howToGetMarkdown: rewrite(item.howToGetMarkdown),
        })),
      })),
    },
    boostedItems: boostedItems.map(item => ({
      ...item, href: hrefFor(item), howToGetMarkdown: rewrite(item.howToGetMarkdown),
    })),
    bestSets: bestSets.map(section => ({ ...section, markdown: rewrite(section.markdown) })),
  };
}

fs.mkdirSync("public/content/guides-codex", { recursive: true });
const huongDan = buildHuongDan();
const trangBi = buildTrangBi();

fs.writeFileSync(
  "public/content/guides-codex/huong-dan.json",
  JSON.stringify(huongDan, null, 2) + "\n",
  "utf8",
);
fs.writeFileSync(
  "public/content/guides-codex/trang-bi.json",
  JSON.stringify(trangBi, null, 2) + "\n",
  "utf8",
);

console.log(
  JSON.stringify({
    huongDanGroups: huongDan.groups.length,
    acronymsCategories: huongDan.groups[0].acronyms.length,
    reputationsCount: huongDan.groups[1].reputationGuide.reputations.length,
    trangBiMechanics: trangBi.mechanics.length,
    starterGroups: trangBi.starterSection.groups.length,
    boostedItemsCatalog: trangBi.boostedItems.length,
    bestSets: trangBi.bestSets.length,
  }),
);
