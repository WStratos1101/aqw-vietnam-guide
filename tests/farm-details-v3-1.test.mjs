import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { farmWikiDetails } from "../scripts/lib/farm-wiki-details.mjs";
import { farmClassRoles } from "../scripts/lib/farm-class-media.mjs";
import {
  matchesFarmSubtype,
  farmSubtypeOptions,
  guidePaths,
  farmBoost,
  conciseFarmText,
} from "../src/lib/farm-details.mjs";
const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const c = read("src/content/farm/catalog-v2.generated.json");
const collectionRecords = read("content-sources/farm/equipment-sets/canonical-records.json");
const records = [
  ...collectionRecords,
  ...read("content-sources/farm/import/wiki-records.json"),
  ...read("content-sources/farm/import/detail-wiki-records.json"),
  ...read("content-sources/farm/import/ultra-import-audit.json").records,
];

test("Wiki header fields stay outside skills; Level requirement, damage, price and sellback are distinct", () => {
  const record = {
    wikiUrl: "https://aqwwiki.wikidot.com/fixture",
    text: "Location: Correct Map\nPrice: N/A\nSellback: 0 AC\nBase Level: 100\nWeapon Damage: 57%, 1.5 speed\nDescription: Recommended enhancement: Wizard. Original lore.\nStat Model: Offensive Caster\nSpecial Effects: First effect.\nSkills:\nDescription: Wrong skill description.\nRequired Level: 99",
  };
  const d = farmWikiDetails(record);
  assert.equal(d.levelRequired, null);
  assert.equal(d.priceRaw, "N/A");
  assert.equal(d.sellback, "0 AC");
  assert.equal(d.weaponDamage, "57%");
  assert.equal(d.speed, "1.5");
  assert.equal(d.enhancement, "Wizard");
  assert.equal(
    d.raw.description,
    "Recommended enhancement: Wizard. Original lore.",
  );
  assert.equal(d.raw.specialEffects, "First effect.");
  assert.equal(d.descriptionVi, null);
  assert.equal(
    farmWikiDetails({ ...record, text: "Required Level: 80\nBase Level: 1" })
      .levelRequired,
    80,
  );
  assert.equal(
    farmWikiDetails({ ...record, text: "Price: 100 Gold\nPrice: 200 AC" })
      .priceRaw,
    null,
  );
  assert.deepEqual(
    farmWikiDetails({ ...record, text: "Price: 100 Gold\nPrice: 200 AC" })
      .conflicts,
    ["price"],
  );
});
test("translations require exact retained source hash; independent effects and proper names survive", () => {
  const r = records.find((r) => r.id === "legion-revenant-class"),
    translation = read("content-sources/farm/import/detail-translations.json")[
      r.wikiUrl
    ];
  const d = farmWikiDetails(r, translation);
  assert.equal(d.enhancement, "Wizard");
  assert.equal(d.statModel, "Offensive Caster");
  assert.ok(d.descriptionVi.includes("Legion Revenant"));
  assert.equal(d.specialEffectsVi.length, 2);
  assert.ok(d.specialEffectsVi[1].includes("HP"));
  assert.equal(
    farmWikiDetails({ ...r, text: r.text + " changed" }, translation)
      .descriptionVi,
    null,
  );
  const item = c.items.find((i) => i.wikiUrl === r.wikiUrl);
  assert.equal(item.name, "Legion Revenant (Class)");
  assert.equal(item.wikiDetails.raw.description, d.raw.description);
});
test("all enriched fields retain exact item source and hash; unverified availability and membership are not invented", () => {
  for (const i of c.items) {
    if (!i.wikiDetails) continue;
    const r = records.find((r) => r.wikiUrl === i.wikiUrl);
    assert.ok(r);
    assert.equal(
      i.wikiDetails.evidence.sourceTextHash,
      createHash("sha256").update(r.text).digest("hex"),
    );
    assert.equal(i.wikiDetails.evidence.sourceUrl, i.wikiUrl);
    assert.equal(
      i.wikiDetails.evidence.snapshotCheckedAt,
      r.lastChecked || null,
    );
  }
  assert.equal(new Set(c.items.map((i) => i.id)).size, c.items.length);
});
test("Class Role is reused from exact Codex source or verified same-skill variant; multi-role matching never duplicates identities", () => {
  const profiles = read("src/content/classes/catalog.json"),
    sources = read("src/content/classes/skill-registry.json").classes;
  for (const i of c.items.filter((i) => i.category === "Classes")) {
    const match = farmClassRoles(
      i,
      profiles,
      sources,
      read("content-sources/farm/import/class-role-overrides.json"),
    );
    assert.deepEqual(i.classRoles, match?.roles || []);
    if (match)
      assert.deepEqual(
        i.classRoles,
        profiles.find((p) => p.id === match.classId).role,
      );
  }
  const fixture = { id: "one", classRoles: ["DPS", "Support"] };
  assert.deepEqual(farmSubtypeOptions([fixture], "all", []), []);
  assert.deepEqual(farmSubtypeOptions([fixture], "Classes", ["DPS"]), []);
  assert.equal(matchesFarmSubtype(fixture, "Classes", "DPS"), true);
  assert.equal(matchesFarmSubtype(fixture, "Classes", "Endgame"), true);
  const weapon = { category: "Weapons", subtype: "Sword" };
  assert.deepEqual(farmSubtypeOptions([weapon], "Weapons", []), ["Sword"]);
  assert.equal(matchesFarmSubtype(weapon, "Weapons", "Sword"), true);
  assert.equal(matchesFarmSubtype(weapon, "Weapons", "Axe"), false);
  assert.equal(
    [fixture].filter((i) => matchesFarmSubtype(i, "Classes", "DPS")).length,
    1,
  );
  assert.equal(
    farmClassRoles(
      { category: "Classes", wikiUrl: "https://aqwwiki.wikidot.com/unmapped" },
      profiles,
      sources,
    ),
    null,
  );
});
test("guide alternatives stay separate, have source line/hash evidence and never create a fake stepper", () => {
  const pages = read("content-sources/farm/import/source-extracts.json").pages;
  const lr = c.items.find((i) => i.id === "legion-revenant-class");
  const paths = guidePaths(lr.acquisitionRoutes[0]);
  assert.equal(paths.length, 3);
  assert.equal(paths[0].id, "legion-fealty");
  assert.equal(paths[1].id, "ultra-dage-supplement");
  const wikiPath = paths.find(path => path.id === "wiki-quest-workflow");
  assert.deepEqual(wikiPath.steps.map(step => step.title), [1,2,3,4].map(n => "Legion Fealty " + n));
  for (const task of lr.acquisitionRoutes[0].farmTasks) {
    assert.ok(task.evidence.length);
    for (const evidence of task.evidence)
      assert.equal(createHash("sha256").update(fs.readFileSync(evidence.sourceFile)).digest("hex"), evidence.sourceHash);
  }
  for (const path of paths.filter(path => path.id !== "wiki-quest-workflow"))
    for (const step of path.steps) {
      assert.ok(step.sources.length);
      assert.ok(step.evidence.length);
      for (const e of step.evidence) {
        const page = pages.find((p) => p.url === e.sourceUrl);
        assert.ok(page);
        assert.equal(
          e.sourceTextHash,
          createHash("sha256").update(page.text).digest("hex"),
        );
        for (const line of e.lines)
          assert.ok(page.text.split(/\r?\n/)[line - 1]);
      }
    }
  assert.equal(
    paths[0].steps.some((s) => s.text.includes("Dage Challenge Merge Shop")),
    false,
  );
  assert.deepEqual(
    guidePaths({
      steps: [],
      guidePaths: [
        { verificationStatus: "pending", steps: [{ text: "invented" }] },
      ],
    }),
    [],
  );
});

test("membership and availability require explicit page evidence; AC tag and absent rarity do not imply a state", () => {
  const r = {
    wikiUrl: "https://aqwwiki.wikidot.com/fixture",
    text: "Price: N/A\nSellback: 0 AC",
    tags: ["ac"],
  };
  assert.equal(farmWikiDetails(r).membership, null);
  assert.equal(farmWikiDetails(r).availability, null);
  assert.equal(
    farmWikiDetails({ ...r, tags: ["freeplayer", "seasonal"] }).membership,
    "non-member",
  );
  assert.equal(
    farmWikiDetails({ ...r, tags: ["freeplayer", "seasonal"] }).availability,
    "seasonal",
  );
  assert.equal(
    farmWikiDetails({ ...r, tags: ["legend", "rare"] }).membership,
    "member",
  );
  assert.equal(
    farmWikiDetails({ ...r, tags: ["seasonal", "rare"] }).availability,
    null,
  );
  assert.equal(
    farmWikiDetails({ ...r, text: "Availability: Permanent" }).availability,
    "permanent",
  );
});

test("completion snapshots are exact canonical bodies; incomplete indexed evidence is never counted complete", () => {
  const audit = read("content-sources/farm/import/detail-audit.json");
  const collectionIds = new Set(collectionRecords.map(record => record.id));
  const complete = audit.filter(record => record.completeWikiSnapshot);
  const snapshots = complete.filter(record => !collectionIds.has(record.id));
  const catalogIds = new Map(c.items.map(item => [item.id, item]));
  const excluded = read("content-sources/farm/review/enrichment-audit.json").excluded;
  const reviewedPages = read("content-sources/farm/review/pages.json");
  assert.equal(snapshots.length, 220);
  assert.deepEqual(complete.filter(record => collectionIds.has(record.id)).map(record => record.id).sort(), [...collectionIds].sort());
  for (const record of complete) {
    const availableItem = catalogIds.get(record.id);
    if (availableItem) {
      assert.equal(availableItem.wikiUrl, record.wikiUrl, record.id);
      assert.ok(availableItem.acquisitionRoutes.length, record.id);
      const snapshot = records.find(row => row.wikiUrl === record.wikiUrl);
      assert.ok(snapshot?.text, record.id);
      assert.notEqual(snapshot.snapshotStatus, "partial", record.id);
      assert.equal(availableItem.wikiDetails.evidence.snapshotStatus, snapshot.snapshotStatus || "cached", record.id);
      continue;
    }
    const removal = excluded.find(row => row.itemId === record.id);
    assert.equal(removal?.sourcePage, record.wikiUrl, record.id);
    assert.ok(removal.breadcrumbs.some(row => row.path === "/housing"), record.id);
    const proof = reviewedPages.find(row => row.url === removal.sourcePage);
    assert.equal(createHash("sha256").update(fs.readFileSync(proof.sourceFile)).digest("hex"), removal.sourceHash, record.id);
  }
  const snapshotItems = snapshots.flatMap(record => catalogIds.has(record.id) ? [catalogIds.get(record.id)] : []);
  const partial = catalogIds.get("aureate-shield-aegis");
  assert.equal(audit.find(record => record.id === partial.id).completeWikiSnapshot, false);
  assert.equal(partial.wikiDetails.evidence.snapshotStatus, "partial");
  const translations = read(
    "content-sources/farm/import/detail-translations.json",
  );
  for (const item of snapshotItems) {
    assert.ok(item.wikiDetails.descriptionVi, item.id);
    const record = records.find((r) => r.wikiUrl === item.wikiUrl);
    assert.equal(
      translations[item.wikiUrl].sourceTextHash,
      createHash("sha256").update(record.text).digest("hex"),
      item.id,
    );
    assert.doesNotMatch(
      record.text,
      /Terms of Service|Privacy Policy|Redirect loop detected/,
    );
  }
});
test("tagged-monster bonuses keep their exact races; equipment bonuses never leak between set pieces", () => {
  const pirate = c.items.find((i) => i.id === "celestial-pirate-commander");
  assert.match(
    pirate.wikiDetails.specialEffectsVi.join(" "),
    /30%.*Chaos, Dragon, Elemental, Human.*Undead/,
  );
  assert.doesNotMatch(
    pirate.wikiDetails.specialEffectsVi.join(" "),
    /Damage to All/,
  );
  assert.match(
    c.items
      .find((i) => i.id === "void-warlock")
      .wikiDetails.specialEffectsVi.join(" "),
    /25%/,
  );
  assert.doesNotMatch(
    c.items
      .find((i) => i.id === "void-warlock")
      .wikiDetails.specialEffectsVi.join(" "),
    /40%/,
  );
  for (const [id, o] of Object.entries(
    read("content-sources/farm/import/effect-overrides.json"),
  )) {
    const record = records.find((r) => r.wikiUrl === o.wikiUrl);
    assert.equal(
      o.sourceTextHash,
      createHash("sha256").update(record.text).digest("hex"),
      id,
    );
    for (const quote of o.sourceQuotes)
      assert.ok(record.text.includes(quote), id);
  }
});
test("reviewed multi-step walkthroughs retain hashes, AND/OR and per-item rewards; acquisition-only paths are explicit", () => {
  const pages = read("content-sources/farm/import/source-extracts.json").pages;
  for (const item of c.items) {
    for (const route of item.acquisitionRoutes) {
      for (const path of route.guidePaths || []) {
        if (path.coverage === "acquisition_only") {
          const label = [item.id, route.id, path.id].join("/");
          assert.ok(path.steps.length, label);
          assert.equal(new Set(path.steps.map(step => step.id)).size, path.steps.length, label);
          if (path.steps.length > 1) {
            assert.equal(path.verificationStatus, "verified", label);
            for (const step of path.steps) {
              assert.ok(step.text.trim(), label + "/" + step.id);
              assert.ok(step.sources?.length && step.sources.every(url => new URL(url).protocol === "https:"), label + "/" + step.id);
            }
          }
        }
        for (const step of path.steps) {
          for (const e of step.evidence || []) {
            const page = pages.find((p) => p.url === e.sourceUrl);
            assert.ok(page, item.id);
            assert.equal(
              e.sourceTextHash,
              createHash("sha256").update(page.text).digest("hex"),
              item.id,
            );
            assert.ok(e.lines.every((n) => page.text.split(/\r?\n/)[n - 1]));
          }
        }
      }
    }
  }
  const free = c.items.find((i) => i.id === "chaorrupter-unlocked-free-player")
    .acquisitionRoutes[0].guidePaths[0];
  assert.match(free.steps.map((s) => s.text).join(" "), /Chaos Eye ×250/);
  assert.doesNotMatch(free.steps.map((s) => s.text).join(" "), /300 AC|×100/);
  const burning = c.items.find((i) => i.id === "burning-sword-of-doom")
    .acquisitionRoutes[0].guidePaths[0];
  assert.match(burning.steps.map((s) => s.text).join(" "), /HOẶC Sepulchuroth/);
  const tools = c.items.find((i) => i.id === "void-warlock")
    .acquisitionRoutes[0].guidePaths[0];
  const corrupted = c.items.find((i) => i.id === "void-warlock-hood")
    .acquisitionRoutes[0].guidePaths[0];
  assert.match(tools.steps.map((s) => s.text).join(" "), /Tools For the Job/);
  assert.doesNotMatch(
    tools.steps.map((s) => s.text).join(" "),
    /Corrupted Touch/,
  );
  assert.match(corrupted.steps.map((s) => s.text).join(" "), /Corrupted Touch/);
});
test("recovered role relationships cite exact class evidence; Blood Sorceress is never guessed from its upgrade", () => {
  const overrides = read(
    "content-sources/farm/import/class-role-overrides.json",
  );
  for (const [id, o] of Object.entries(overrides)) {
    const item = c.items.find((i) => i.id === id);
    if(!item){assert.ok(read("content-sources/farm/refinement/v3-3-class-scope.json").decisions.some(row=>row.id===id));continue;}
    const record = records.find((r) => r.wikiUrl === item.wikiUrl);
    assert.equal(
      o.sourceTextHash,
      createHash("sha256").update(record.text).digest("hex"),
    );
    assert.ok(record.text.includes(o.quote) && record.text.includes(o.member));
    assert.equal(
      item.classRoleEvidence.relationshipEvidence.sourceUrl,
      item.wikiUrl,
    );
  }
  assert.equal(c.items.find((i) => i.id === "blood-sorceress"),undefined);
  assert.ok(read("content-sources/farm/refinement/v3-3-class-scope.json").decisions.some(row=>row.id==="blood-sorceress"&&row.reason.includes("Beginner")));
  assert.equal(
    c.items.filter((i) => i.category === "Classes" && i.classRoles.length)
      .length,
    39,
  );
});

test("every canonical item has acquisition facts; multi-Quest rewards are alternatives and price never comes from Sellback", () => {
  const phasePath = "content-sources/farm/source-recovery/phase-02b2-equipment.json";
  const phaseBytes = fs.readFileSync(phasePath);
  const phaseHash = createHash("sha256").update(phaseBytes).digest("hex");
  const phaseItems = new Map(JSON.parse(phaseBytes).items.map(record => [record.id, record]));
  const enhancementProfiles = new Map(read("content-sources/farm/enhancements/enhancement-catalog.json").entries.map(record => [record.id, record]));
  const coverageItems = new Map(read("src/content/farm/guide-coverage-v4.json").map(entry => [entry.id, entry]));
  for (const item of c.items) {
    const b = item.acquisitionBrief;
    if (item.projectIdentity) {
      const { sourceFile, sourceHash } = item.projectIdentity;
      assert.equal(createHash("sha256").update(fs.readFileSync(sourceFile)).digest("hex"), sourceHash);
      assert.ok(b.text?.length && b.source.endsWith(sourceFile));
      continue;
    }
    const phase = phaseItems.get(item.id);
    if (phase) {
      const wiki = "https://aqwwiki.wikidot.com/";
      assert.equal(item.wikiUrl, wiki + phase.id);
      const provenance = item.provenance.find(entry => entry.sourceDocument === "aqwwiki-phase-02b2");
      assert.equal(provenance.sourceHash, phaseHash, item.id);
      assert.deepEqual(item.acquisitionRoutes.map(route => [route.id, route.location, route.mapCommand]),
        phase.routes.map(([id, location, , map]) => [id, location, "/join " + map]), item.id);
      assert.equal(b.source, wiki + (phase.recipeSource || phase.routes[0][0]), item.id);
      assert.ok(b.text.trim(), item.id);
      continue;
    }
    const enhancement = enhancementProfiles.get(item.id);
    if (enhancement) {
      assert.equal(item.entityType, "enhancement", item.id);
      assert.equal(item.wikiUrl, enhancement.wikiShopUrl, item.id);
      assert.equal(b.source, enhancement.wikiQuestUrl, item.id);
      assert.equal(b.text, enhancement.acquisition.steps.join(" "), item.id);
      assert.equal(createHash("sha256").update(fs.readFileSync(enhancement.guideExcerptPath)).digest("hex"),
        enhancement.guideExcerptSha256, item.id);
      continue;
    }
    const record = records.find((r) => r.wikiUrl === item.wikiUrl);
    const coverage = coverageItems.get(item.id);
    if (coverage) {
      assert.equal(b.source, item.wikiUrl, item.id);
      assert.ok(b.text?.length, item.id);
      assert.ok(coverage.fieldEvidence?.method, item.id + ": acquisition source evidence missing");
      continue;
    }
    assert.ok(record, item.id + ": exact item snapshot missing");
    assert.equal(b.source, item.wikiUrl, item.id);
    assert.equal(
      b.sourceTextHash,
      createHash("sha256").update(record.text).digest("hex"),
      item.id,
    );
    assert.ok(b.text?.length, item.id);
  }
  const crimson = c.items.find(
    (i) => i.id === "crimson-face-plate-of-nulgath",
  ).acquisitionBrief;
  assert.deepEqual(crimson.alternatives, ["Twisted Items of Nulgath"]);
  const shadow = c.items.find(
    (i) => i.id === "evolved-shadow-of-nulgath",
  ).acquisitionBrief;
  assert.equal(shadow.alternatives.length, 3);
  assert.match(shadow.text, / HOẶC /);
  const crag = c.items.find((i) => i.id === "crag-bamboozle");
  assert.equal(crag.acquisitionRoutes.length, 2);
  assert.deepEqual(crag.acquisitionRoutes.map(r => r.method), ["Shop", "Quest"]);
  assert.deepEqual(crag.acquisitionRoutes[0].purchase, { amount: 5000, currency: "ACs" });
  assert.match(crag.acquisitionBrief.text, /5,000 ACs/);
  assert.doesNotMatch(crag.acquisitionBrief.text, /Free/);
  const golden = c.items.find((i) => i.id === "golden-hanzo-void");
  assert.match(golden.acquisitionBrief.text, /100,000 Gold/);
  assert.match(
    c.items.find((i) => i.id === "dual-champion-blade-of-nulgath")
      .acquisitionBrief.text,
    /Rare Rarity/,
  );
});

test("Boost keeps damage targets and percentages, distinguishes absent and explicit none", () => {
  assert.deepEqual(farmBoost({ effects: [] }), ["Chưa xác minh"]);
  assert.deepEqual(farmBoost({ effects: ["Không có boost"] }), [
    "Không",
  ]);
  assert.deepEqual(farmBoost({ effects: ["Hồi 10% HP"] }), ["Chưa xác minh"]);
  const hood = c.items.find((i) => i.id === "adept-of-awe-hood");
  assert.deepEqual(
    hood.boosts.map(({ kind, percent, targets, scope }) => [kind, percent, targets, scope]),
    [["damageToTagged", 10, ["Chaos", "Dragon", "Elemental", "Human", "Undead"], "equipped"]],
  );
  assert.deepEqual(farmBoost(hood), [
    "Tăng 10% sát thương lên Chaos, Dragon, Elemental, Human, Undead.",
  ]);
  const abyss = c.items.find((i) => i.id === "sin-of-the-abyss");
  assert.deepEqual(
    abyss.boosts.map(({ kind, percent, scope }) => [kind, percent, scope]),
    [["damageToAll", 51, "equipped"], ["gold", 25, "equipped"]],
  );
  assert.deepEqual(farmBoost(abyss), [
    "Tăng 51% sát thương lên All Monsters khi trang bị.",
    "Tăng 25% Gold.",
  ]);
  assert.deepEqual(
    farmBoost({ boosts: [
      { kind: "damageToAll", percent: 10 },
      { kind: "damageToAll", percent: 10 },
      { kind: "gold", percent: 25 },
    ] }),
    [
      "Tăng 10% sát thương lên All Monsters khi trang bị.",
      "Tăng 25% Gold.",
    ],
  );
  assert.ok(
    farmBoost(c.items.find((i) => i.id === "head-of-the-legion-beast"))
      .join(" ")
      .includes("30% sát thương lên Dragon"),
  );
});
test("AQW type icon mappings retain verified local PNG bytes and the shared Gun/Bow classification", () => {
  const manifest = read("content-sources/farm/type-icons.json");
  assert.equal(manifest.source, "https://aqwwiki.wikidot.com/key");
  assert.equal(manifest.mapping.Bow, manifest.mapping.Gun);
  assert.equal(manifest.mapping.Grounds, "Ground_Table.png");
  for (const name of [
    "Sword",
    "Axe",
    "Dagger",
    "Bow",
    "Mace",
    "Polearm",
    "Staff",
    "Gun",
    "Weapons",
    "Armors",
    "Helms",
    "Capes / Back Items",
    "Pets",
    "Classes",
    "Grounds",
  ]) {
    const asset = manifest.assets.find((a) =>
      a.path.endsWith("/" + manifest.mapping[name]),
    );
    assert.ok(asset, name);
    const bytes = fs.readFileSync("public" + asset.path);
    assert.equal(bytes.subarray(1, 4).toString(), "PNG");
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      asset.sha256,
    );
  }
});

test("concise guide copy retains names, counts and prerequisite actions", () => {
  const text =
    "Cần Level 80, Rank 10 Rep Evil; nhận Quest x25 tại /join revenant.";
  assert.equal(conciseFarmText(text), text);
  assert.equal(
    conciseFarmText(
      "Đến Museum, gặp Valencia và thu thập đủ nguyên liệu trong công thức bên dưới.",
    ),
    "Đến Museum, gặp Valencia.",
  );
});
