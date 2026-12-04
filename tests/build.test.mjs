import { farmStyleEntry } from "../scripts/lib/farm-style-entry.mjs";
import { THALUNETH_PATH, LEGACY_THALUNETH_PATH, canonicalUltraPath } from "../src/lib/thaluneth-identity.mjs";
import { isComingSoon } from "../src/lib/site-feature-access.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
const routes = JSON.parse(fs.readFileSync("dist/routes.json", "utf8"));
const overlayBosses = [JSON.parse(fs.readFileSync("src/content/ultra/thaluneth-encounter.json", "utf8")).boss];
const loreRegionSlugs = ["battleon", "greenguard", "swordhaven", "shadowfall", "darkovia", "dwarfhold", "yokai-isle", "sandsea", "arcangrove", "doomwood", "chiral-valley", "mythsong", "bloodtusk", "thunderforge", "frozen-northlands", "throne-of-darkness", "chaos", "xans-lab", "mirror-realm", "skullholme", "oaklore-forest", "chronospan", "etherstorm-wastes", "dage-the-evil", "skull-punch", "northpointe-island", "fire-islands"];
const htmlFor = (route) =>
  fs.readFileSync(
    route === "/" ? "dist/index.html" : path.join("dist", route, "index.html"),
    "utf8",
  );
test('client route registry contains the Thaluneth summary as well as the encounter payload',()=>{
 const entry=htmlFor('/').match(/<script[^>]+src="([^"]+\.js)"/)[1];
 const bundle=fs.readFileSync('dist'+entry,'utf8').replaceAll('\\"','"');
 const summary=JSON.stringify(overlayBosses.map(({id,slug,subtitle,description})=>({id,slug,name:subtitle,description}))[0]);
 const minifiedObject=summary.replace(/"(id|slug|name|description)":/g,'$1:');
 assert.ok(bundle.includes(summary)||bundle.includes(minifiedObject),'Missing lightweight client routing summary; an encounter payload alone cannot resolve the route');
});
test('V11 Boss SSR has one selected preview, three valid recommendations and no source section',()=>{
 const bossRoutes=routes.filter(r=>r.startsWith('/ultra-boss/')&&r.split('/').length===3);
 assert.equal(bossRoutes.length,17 + overlayBosses.length);
 for (const boss of overlayBosses)
  assert.equal(bossRoutes.filter(route => route === '/ultra-boss/' + boss.slug).length,1);
 for(const route of bossRoutes){const html=htmlFor(route);
  assert.equal((html.match(/class="rpg-equipment-preview"/g)||[]).length,1,route);
  assert.match(html,/>TRANG BỊ ENDGAME<\/h2>/);
  assert.doesNotMatch(html,/<h2[^>]*>Nguồn tham khảo<\/h2>/);
  const section=html.match(/<section[^>]*boss-recommendations[\s\S]*?<\/section>/)?.[0];assert.ok(section,route);
  const links=[...section.matchAll(/class="ultra-boss-card"[^>]*?\bhref="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(links.length,3);assert.equal(new Set(links).size,3);assert.ok(!links.includes(route));
  assert.ok(links.every(link=>routes.includes(link)));
 }
});
test("all published routes ship readable HTML, one h1 and metadata", () => {
  const recovered = JSON.parse(fs.readFileSync("content-sources/class-recovery/phase-03a.json", "utf8")).profiles;
  const recoveredPaths = recovered.flatMap(profile => [profile.id, ...profile.aliases].map(id => "/class/" + id));
  for (const route of recoveredPaths) assert.ok(routes.includes(route), route);
  assert.equal(
    routes.length,
    JSON.parse(fs.readFileSync("src/content/imported/catalog.json", "utf8"))
      .length + 41 + 1 /* Aegir concept route */ + overlayBosses.length + JSON.parse(fs.readFileSync('src/content/ultra/recovery.json')).bosses.length + JSON.parse(fs.readFileSync('src/content/classes/calendar-extension.json')).profiles.length + JSON.parse(fs.readFileSync('src/content/challenges/catalog.json')).length + 2 + JSON.parse(fs.readFileSync('src/content/farm/index.json')).length + loreRegionSlugs.length + recoveredPaths.length,
  );
  assert.equal(new Set(routes).size, routes.length);
  for (const route of routes) {
    const html = htmlFor(route);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route);
    assert.match(html, /<main/);
    assert.match(html, /<meta name="description" content="[^\"]{30}/);
    assert.match(html, /AQW Vietnam Guide/);
    assert(!html.includes('<div id="root"></div>'));
  }
});
test("internal links and article TOC targets resolve in prerendered pages", () => {
  for (const route of routes) {
    const html = htmlFor(route);
    const ids = new Set(
      [...html.matchAll(/\sid="([^\"]+)"/g)].map((m) => m[1]),
    );
    for (const [, href] of html.matchAll(/\shref="([^\"]+)"/g)) {
      if (href.startsWith("#"))
        assert(ids.has(href.slice(1)), `${route}: ${href}`);
      if (href.startsWith("/") && !href.startsWith("//")) {
        const target = href.split(/[?#]/)[0];
        assert(
          routes.includes(target) || fs.existsSync(path.join("dist", target)),
          `${route}: ${href}`,
        );
      }
    }
  }
});
test("prerender links Farm layouts before paint and scopes their CSS to Farm routes", () => {
  const manifest = JSON.parse(fs.readFileSync("dist/.vite/manifest.json", "utf8"));
  const entry = manifest[farmStyleEntry(manifest)];
  const shared = entry.imports
    .filter(key => key.startsWith("_FarmTypeIcon-"))
    .flatMap(key => manifest[key].css);
  assert.ok(shared.length > 0);
  assert.ok(entry.css.length > 0);
  for (const file of [...shared, ...entry.css]) {
    const link = `<link rel="stylesheet" crossorigin href="/${file}">`;
    for (const route of ["/farm", "/farm/item/blinding-light-of-destiny"]) {
      const head = htmlFor(route).split("</head>")[0];
      assert.equal(head.split(link).length, 2, `${route}: ${file}`);
    }
    for (const route of ["/", "/cot-truyen/the-13-lords-of-chaos-saga"]) {
      assert.ok(!htmlFor(route).split("</head>")[0].includes(link), `${route}: ${file}`);
    }
  }
});

test("unknown route artifact carries 404, recovery and noindex", () => {
  const html = fs.readFileSync("dist/404.html", "utf8");
  assert.match(html, /Lạc khỏi bản đồ/);
  assert.match(html, /name="robots" content="noindex"/);
  assert.match(html, /href="\/huong-dan"/);
});

test("the literary pilot and its canon reference both ship on the existing Saga route", () => {
  const pilot = JSON.parse(fs.readFileSync("content-sources/lore/phase-04b-literary.json", "utf8"));
  const html = htmlFor(pilot.route);
  const storyStart = html.indexOf('id="canon-literary-pilot"');
  const referenceStart = html.indexOf(`id="${pilot.referenceSectionId}"`);
  assert.ok(storyStart >= 0 && referenceStart > storyStart);
  const story = html.slice(storyStart, referenceStart);
  const reader = html.slice(html.indexOf('class="article-page chaos-reader"'), referenceStart);
  assert.ok(reader.includes(`href="#${pilot.referenceSectionId}"`));
  assert.ok(reader.includes(pilot.introduction));
  const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("'", "&#x27;").replaceAll('"', "&quot;");
  let previous = -1;
  for (const chapter of pilot.chapters) {
    const heading = `<h2 id="${chapter.id}">`;
    const headingAt = story.indexOf(heading);
    assert.ok(headingAt > previous, chapter.id);
    assert.ok(reader.includes(`href="#${chapter.id}"`), chapter.id);
    assert.ok(story.includes(escape(chapter.title)), chapter.title);
    previous = headingAt;
    for (const paragraph of [...chapter.paragraphs, ...(chapter.interlude?.paragraphs ?? [])]) {
      const mark = `<p id="${paragraph.id}"><span>${escape(paragraph.text)}</span></p>`;
      const at = story.indexOf(mark);
      assert.ok(at > previous, paragraph.id);
      previous = at;
    }
  }
  assert.ok(story.includes('id="pilot-hau-canh-chaos-gate"'));
  assert.ok(story.includes('id="pilot-qua-rung-va-phe-tich"'));
  assert.ok(!story.includes('<h4 id="pilot-'));
  assert.ok(pilot.readingSources.every(source => html.slice(referenceStart).includes(`href="${source.url}"`)));
  assert.ok(html.slice(referenceStart).includes('id="canon-chiral-mobius"'));
  assert.ok(html.slice(referenceStart).includes('id="canon-chiral-hydra"'));
  assert.ok(html.slice(referenceStart).includes('id="canon-chiral-escherion"'));
  assert.ok(html.slice(referenceStart).includes('href="https://www.aq.com/lore/guides/firstchaoslord"'));
});

test("migrated reader ships valid initial content and cross-page anchors resolve", () => {
  const catalog = JSON.parse(
    fs.readFileSync("src/content/imported/catalog.json", "utf8"),
  );
  const cache = new Map();
  const idsFor = (route) => {
    if (!cache.has(route)) {
      const html = htmlFor(route);
      cache.set(
        route,
        new Set([...html.matchAll(/\sid="([^\"]+)"/g)].map((m) => m[1])),
      );
    }
    return cache.get(route);
  };
  for (const page of catalog) {
    const route = "/" + page.category + "/" + page.slug;
    const html = htmlFor(route);
    const data = html.match(
      /<script id="aqw-page-data" type="application\/json">([\s\S]*?)<\/script>/,
    );
    if (isComingSoon(route)) {
      assert.match(html, /<h1>Thông tin đang được cập nhật<\/h1>/);
      assert.equal(data, null, route);
      continue;
    }
    assert(data, route);
    const seed = JSON.parse(data[1]);
    if (seed.classContent) {
      assert.equal(seed.classId, page.slug);
      assert(Array.isArray(seed.skills));
    } else assert(seed.sections.length);
    for (const [, href] of html.matchAll(/\shref="(\/[^\"]*#[^\"]+)"/g)) {
      const [target, id] = href.split("#");
      assert(idsFor(target).has(id), `${route}: missing anchor ${href}`);
    }
  }
  const boost = htmlFor("/trang-bi/general-boosted");
  assert.match(boost, /Thông tin đang được cập nhật/);
  assert.doesNotMatch(boost, /Stack Rule/);
  assert(!boost.split('id="nguon"')[0].includes("docs.google.com/document/"));
});

test("reader removes citation panels and obsolete topic return controls", () => {
  const atlas = JSON.parse(fs.readFileSync("src/content/lore-atlas-canon.json", "utf8"));
  for (const route of routes.filter((r) => r.split("/").length === 3)) {
    const html = htmlFor(route).split('<script id="aqw-page-data"')[0];
    assert(!html.includes('id="nguon"'), route);
    assert(!html.includes('class="source-context"'), route);
    const count = (html.match(/class="guide-topic"/g) || []).length;
    if (count) {
      if (html.includes('data-lore-region-page=')) {
        assert.equal(count, 1, route);
        assert.match(html, /id="lore-region-canon"/, route);
        const region = atlas[route.split("/").at(-1)];
        if (region?.related) {
          for (const reference of [...region.related, ...region.sources])
            assert.ok(html.includes(`href="${reference.url}"`), `${route} → ${reference.url}`);
        } else {
          assert.match(html, /href="\/cot-truyen\/the-13-lords-of-chaos-saga#canon-breakstone-chiral-valley"/, route);
        }
      } else {
        assert(html.includes('id="muc-chinh"'), route);
      }
      assert.equal(
        (html.match(/class="topic-return" href="#muc-chinh"/g) || []).length,
        0,
        route,
      );
    }
  }
});
test("Legacy boss guide and equipment drafts are gated while the Ultra encounter remains available", () => {
  for (const route of ["/huong-dan/dage-the-dark-lord", "/trang-bi/blade-of-awe"]) {
    const html = htmlFor(route);
    assert.match(html, /<h1>Thông tin đang được cập nhật<\/h1>/);
    assert.doesNotMatch(html, /aqw-page-data|boss-showcase/);
  }
  const boss = htmlFor("/ultra-boss/ultra-dage");
  assert.match(boss, /DAGE THE DARK LORD/);
  assert.match(boss, /enemy-inspection/);
  assert.doesNotMatch(boss, /<img[^>]+https?:/);
});

test("Ultra routes render inspection tabs, scoped quest inputs and truthful asset placeholders", () => {
  const ultra = routes.filter((r) => r.startsWith("/ultra-boss"));
  assert.equal(ultra.length, 1+JSON.parse(fs.readFileSync('src/content/ultra/bosses.json')).length+JSON.parse(fs.readFileSync('src/content/ultra/recovery.json')).bosses.length+overlayBosses.length);
  for (const route of ultra) {
    const html = htmlFor(route);
    assert(!html.includes("Quay lại mục chính"));
    assert(html.includes("Asset cần bổ sung") || html.includes("/images/aqw/"));
    assert(!html.match(/<img[^>]+https?:/));
  }
  const html = htmlFor("/ultra-boss/ultra-dage");
  assert.equal((html.match(/role="tab"/g) || []).length, 2);
  assert.equal((html.match(/role="tabpanel"/g) || []).length, 1);
  assert.match(html, /THÔNG SỐ/);
  assert.match(html, /KỸ NĂNG/);
  assert.match(html, /Thông số Monster/);
  assert.equal((html.match(/aria-label="Chọn đội hình"/g) || []).length, 1);
  const renderedText = html.replaceAll("<!-- -->", "");
  assert.deepEqual([...renderedText.matchAll(/>Team (\d+)<\/button>/g)].map((match) => match[1]), ["1", "2"]);
  assert.match(html, /Nhật ký tuần/);
  assert(!html.includes('Quest lặp không tính vào mốc vĩnh viễn'));
  assert.match(html, /aria-label="Cuộn lên đầu trang"/);
  assert.match(htmlFor("/ultra-boss/ultra-speaker"), /10\.000\.000/);
});

test("expanded Ultra guides prerender community content without remote image hotlinks", () => {
  for (const slug of [
    "ultra-ezrajal",
    "ultra-engineer",
    "ultra-tyndarius",
    "ultra-nulgath",
    "ultra-drago",
    "ultra-speaker",
  ]) {
    const html = htmlFor("/ultra-boss/" + slug);
    assert.match(html, /enemy-inspection/);
    assert.match(html, /boss-taunt/);
    assert.match(html, /aqw-page-data/);
    assert(!html.match(/<img[^>]+https?:/));
    assert(!html.includes("Tuyến trang bị đang được đối chiếu"));
  }
});

test("Lore atlas hotspot, mobile links and regional prerender", () => {
  const home = htmlFor("/");
  assert.match(home, /id="ban-do-lore"/);
  assert.match(home, /src="\/art\/aqw-world-map-official\.png"/);
  assert.equal(fs.existsSync("dist/art/aqw-world-map-official.png"), true);
  assert.match(home, /data-lore-map-mode="fixed"/);
  assert.doesNotMatch(home, /class="lore-map-control"|class="lore-map-toolbar"|class="lore-official-viewport"/);
  assert.doesNotMatch(home, /Từng mảnh\./);
  for (const slug of loreRegionSlugs) {
    const route = "/cot-truyen/" + slug;
    assert.ok(routes.includes(route), route);
    const offMap = ["battleon", "swordhaven", "shadowfall"];
    assert.equal(home.includes('data-lore-pin="' + slug + '"'), !offMap.includes(slug), route);
    assert.ok(home.includes('data-lore-region="' + slug + '"'), route);
    const page = htmlFor(route);
    assert.ok(page.includes('data-lore-region-page="' + slug + '"'), route);
    assert.ok(page.includes('href="/#ban-do-lore"'), route);
    assert.doesNotMatch(page, /Lạc khỏi bản đồ/);
    const atlas = JSON.parse(fs.readFileSync("src/content/lore-atlas-canon.json", "utf8"))[slug];
    if (atlas) {
      assert.match(page, /id="lore-region-canon"/);
      for (const source of atlas.sources) assert.ok(page.includes(source.url), route);
      if (atlas.artwork) {
        assert.ok(page.includes(atlas.artwork.path), route);
        assert.ok(fs.existsSync("dist" + atlas.artwork.path), route);
      }
    }
  }
});


test("Thalu’neth casing is updated in prerendered labels and source slug stays stable", () => {
 const html = htmlFor("/ultra-boss/ultra-thaluneth");
 assert.match(html, /<title>Thalu’neth the Firstborn \| AQW Vietnam Guide<\/title>/);
 assert.doesNotMatch(html, /Ishar(?:&#x27;|['’])mla,? The Firstborn/);
 assert.equal(routes.filter(route => route === "/ultra-boss/ultra-thaluneth").length, 1);
 assert.equal(canonicalUltraPath(LEGACY_THALUNETH_PATH), THALUNETH_PATH);
 assert.equal(routes.includes(LEGACY_THALUNETH_PATH), false);
 assert.match(fs.readFileSync("dist/_redirects", "utf8"), new RegExp(`${LEGACY_THALUNETH_PATH} ${THALUNETH_PATH} 301`));
 assert.ok(html.includes(`<link rel="canonical" href="https://aqwvnc.pages.dev${THALUNETH_PATH}">`));
 assert.ok(html.includes('"@type":"WebPage"'));
 const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
 assert.ok(sitemap.includes(THALUNETH_PATH));
 assert.ok(!sitemap.includes(LEGACY_THALUNETH_PATH));
});

test("Story directory registers each primary once and preserves archive routes and exact fragments", () => {
  const stories = JSON.parse(fs.readFileSync("src/content/story-registry.json", "utf8"));
  const index = htmlFor("/cot-truyen");
  assert.equal((index.match(/data-story-id="/g) ?? []).length, stories.stories.length);
  assert.equal(new Set(stories.stories.map(story => story.href)).size, stories.stories.length);
  for (const story of stories.stories) {
    assert.ok(index.includes(`data-story-id="${story.id}"`));
    assert.ok(routes.includes(story.href), story.id);
    const primary = htmlFor(story.href);
    for (const id of story.chapters) assert.ok(primary.includes(`id="${id}"`), id);
    for (const alias of story.legacy) {
      assert.ok(routes.includes(alias.href), alias.href);
      const archive = htmlFor(alias.href);
      assert.ok(archive.includes(`href="${story.href}"`), alias.href);
      for (const id of alias.anchors) assert.ok(archive.includes(`id="${id}"`), `${alias.href}#${id}`);
    }
  }
});
