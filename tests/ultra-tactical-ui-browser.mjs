import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const base = process.env.AQW_QA_URL ?? "http://127.0.0.1:4173";
const output = process.env.AQW_TACTICAL_OUTPUT;
const load = async (name) => JSON.parse(await fs.readFile("src/content/ultra/" + name + ".json"));
const archive = await load("bosses");
const recovery = await load("recovery");
const slugs = [...new Set([...archive, ...recovery.bosses].map((boss) => boss.slug).concat("ultra-thaluneth"))];
const browser = await chromium.launch({
  executablePath: process.env.AQW_QA_CHROMIUM_PATH || undefined,
});
const results = [];
const coverage = new Map();
const screenshot = async (page, name) => {
  if (output) await page.screenshot({ path: path.join(output, name + ".png"), animations: "disabled" });
};
const navigate = async (page, slug) => {
  await page.goto(base + "/ultra-boss/" + slug);
  const root = page.locator(slug === "ultra-speaker" ? ".boss-speaker-tactics" :
    slug === "darkon-the-conductor" ? ".darkon-tactical-inspection" :
    slug === "ultra-thaluneth" ? ".th-strategy" : ".tactical-pair");
  await root.waitFor({ state: "attached" });
  await page.evaluate(() => document.fonts.ready);
  return root;
};

try {
  if (output) await fs.mkdir(output, { recursive: true });
  const check = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

  const gramiel = await navigate(check, "gramiel-the-graceful");
  const qcm = gramiel.locator(".tactical-card").filter({ hasText: "Quantum Chronomancer" }).first();
  assert.ok(await qcm.getByRole("button", { name: /Quantum Chronomancer · Class chính/ }).count());
  await qcm.locator(".formation-primary").click();
  const cooldown = gramiel.locator(".tactical-cooldown");
  await cooldown.locator("img").first().waitFor({ state: "attached" });
  assert.match(await cooldown.innerText(), /sẵn sàng/);
  assert.equal(await cooldown.locator("img").count(), 3);
  assert.equal(await gramiel.getByRole("heading", { name: "Prebuff", exact: true }).count(), 0);
  const paladin = gramiel.locator(".tactical-card").filter({ hasText: "Paladin Chronomancer" });
  await paladin.getByRole("button", { name: "ArchPaladin · Class thay thế" }).click();
  const classRotation = gramiel.locator(".tactical-class-inspection");
  assert.match(await classRotation.locator("h4").innerText(), /ArchPaladin/);
  assert.match(await classRotation.locator(".tactical-source").getAttribute("href"), /archpaladin/);
  await gramiel.getByRole("button", { name: "Gramiel the Graceful", exact: true }).click();
  assert.match(await classRotation.locator("h4").innerText(), /ArchPaladin/);
  assert.equal(await gramiel.locator(".boss-taunt-entries article").count(), 1);

  const drago = await navigate(check, "ultra-drago");
  const loop = drago.locator(".tactical-rotation-fold").filter({ has: check.getByText("Loop Taunt", { exact: true }) });
  await loop.locator("summary").click();
  const cycle = loop.locator(".tactical-taunt-cycle");
  assert.match(await cycle.innerText(), /CD 3 gần 1\/2.*SoE.*CD SoE gần 2\/3/s);
  assert.match(await cycle.getAttribute("aria-label"), /mới dùng lại 3/);
  assert.equal(await cycle.locator(".tactical-item-token").count(), 1);
  assert.equal(await drago.locator(".tactical-rotation-fold").count(), 2);
  await drago.scrollIntoViewIfNeeded();
  await screenshot(check, "drago-loop");

  const darkon = await navigate(check, "darkon-the-conductor");
  const darkonRotation = darkon.locator(".tactical-class-inspection");
  const prebuff = darkonRotation.getByRole("button", { name: /Skill 4 · Illuminate/ });
  await prebuff.waitFor({ state: "attached" });
  await prebuff.focus();
  assert.match(await darkonRotation.locator(".tactical-skill-preview").innerText(), /Illuminate/i);
  const stone = darkon.locator(".tactical-card").filter({ hasText: "StoneCrusher" });
  await stone.getByRole("button", { name: /Infinity Titan ·/ }).click();
  assert.equal(await darkonRotation.locator("h4").innerText(), "Infinity Titan");
  assert.equal(await darkonRotation.locator(".tactical-rotation-sequence img").count(), 0);
  const fallback = darkonRotation.locator(".tactical-slot-pending").first();
  assert.match(await fallback.innerText(), /^[2-5]$/);
  await check.locator(".boss-phase-selector button").filter({ hasText: "RECITATIVE" }).first().click();
  assert.equal(await darkonRotation.locator("h4").innerText(), "Infinity Titan");
  assert.equal(await darkonRotation.getByRole("heading", { name: "Prebuff", exact: true }).count(), 0);

  for (const slug of ["ultra-ezrajal", "ultra-warden", "ultra-engineer"]) {
    const root = await navigate(check, slug);
    assert.equal(await check.locator(".equipment-progression-path").count(), 0);
    assert.equal(await root.getByText(/Phân công theo đúng đội hình; các ví dụ/).count(), 0);
    assert.ok(await check.getByText(/Exalted Apotheosis|Exalted Unity|Exalted Penultima/).count());
  }

  const ezrajal = await navigate(check, "ultra-ezrajal");
  await ezrajal.getByRole("button", { name: "Team 6", exact: true }).click();
  for (const variant of ["Chronomancer Prime", "Dark Legendary Hero"]) {
    const card = ezrajal.locator(".tactical-card").filter({ has: check.getByRole("button", { name: new RegExp("^" + variant + " ·") }) }).first();
    if (await card.count()) await card.getByRole("button", { name: new RegExp("^" + variant + " ·") }).click();
    else await ezrajal.locator(".formation-primary").filter({ hasText: variant }).click();
    const rotation = ezrajal.locator(".tactical-class-inspection");
    assert.equal(await rotation.locator("h4").innerText(), variant);
    await rotation.locator(".tactical-combo img").first().waitFor({ state: "attached" });
  }

  const th = await navigate(check, "ultra-thaluneth");
  assert.equal(await th.locator(".th-board").count(), 1);
  assert.equal(await th.getByText(/Lịch Focus và Equation|Phân vai vào Zone|DPS check lý thuyết/).count(), 0);
  assert.ok(await th.locator(".th-board-step").count() >= 9);
  await th.locator(".th-board-step summary").first().click();
  assert.ok(await th.locator(".th-board-step[open] dt").count() >= 4);
  await th.getByRole("button", { name: "Focus · Drowned Choir", exact: true }).click();
  assert.match(await th.locator(".th-board").innerText(), /Focus của Choir độc lập/);
  assert.equal(await th.getByRole("button", { name: "Team 1", exact: true }).getAttribute("aria-pressed"), "true");
  await th.getByRole("button", { name: "Phân công", exact: true }).click();
  const groups = th.locator(".th-mechanic-group");
  assert.equal(await groups.count(), 6);
  assert.equal(await th.locator(".th-mechanic-body").count(), 0);
  await groups.nth(0).locator("summary").click();
  await groups.nth(0).locator(".thaluneth-progression").waitFor();
  assert.match(await groups.nth(0).innerText(), /300\.000.*C\+18s.*20% HP tối đa True Damage.*1\.000\.000/s);
  await groups.nth(0).locator("summary").click();
  await groups.nth(0).locator(".th-mechanic-body").waitFor({ state: "detached" });
  await groups.nth(1).locator("summary").click();
  await groups.nth(1).getByRole("button", { name: "Zone trống" }).click();
  assert.match(await groups.nth(1).locator("[role=status]").innerText(), /Thất bại/);
  await groups.nth(1).locator("summary").click();
  await groups.nth(1).locator("summary").click();
  assert.equal(await groups.nth(1).getByRole("button", { name: "Zone trống" }).getAttribute("aria-pressed"), "true");
  await groups.nth(2).locator("summary").click();
  await groups.nth(2).locator(".th-mechanic-body").waitFor();
  assert.match(await groups.nth(2).innerText(), /8\.000\.000.*5\.600\.000.*2\.800\.000.*Niệm 5s.*100\.000\.000/s);
  await groups.nth(3).locator("summary").click();
  await groups.nth(3).getByRole("button", { name: "5 tầng Migration" }).click();
  assert.match(await groups.nth(3).locator("[aria-live]").innerText(), /5\/5/);
  await groups.nth(4).locator("summary").click();
  await groups.nth(4).locator(".th-mechanic-body").waitFor();
  assert.match(await groups.nth(4).innerText(), /Được xóa.*Được giữ/s);
  await groups.nth(5).locator("summary").click();
  await groups.nth(5).locator(".th-mechanic-body").waitFor();
  assert.equal(await groups.nth(5).locator("option").count(), 3);
  await th.getByRole("button", { name: /Tidal Calamity/ }).last().click();
  assert.equal(await groups.nth(5).locator("option").count(), 5);
  await groups.nth(5).locator("select").selectOption("2");
  assert.equal(await groups.nth(5).locator(".th-lane").count(), 5);
  await th.getByRole("button", { name: /Sacrifice Hy sinh/ }).click();
  await th.getByRole("button", { name: "Team 2", exact: true }).click();
  assert.match(await th.locator(".th-team-grid").innerText(), /Dragon of Time/);
  for (const strategy of ["Survival", "Sacrifice"]) {
    await th.getByRole("button", { name: new RegExp("^" + strategy) }).first().click();
    for (const team of ["Team 1", "Team 2"]) {
      await th.getByRole("button", { name: team, exact: true }).click();
      const replacement = th.locator(".formation-alternatives").first().getByRole("button").last();
      const active = await replacement.getAttribute("title");
      await replacement.click();
      for (const phase of ["Still Sea", "Abyssal Chorus", "Tidal Calamity"]) {
        await th.getByRole("group", { name: "Chọn pha chiến thuật" }).getByRole("button", { name: new RegExp(phase) }).click();
        assert.equal(await th.locator(".th-rotation h4").innerText(), active);
        assert.match(await th.locator(".th-rotation header").innerText(), new RegExp(phase));
        assert.match(await th.locator(".th-board-assignments").first().textContent(), new RegExp(active));
      }
    }
  }
  await check.close();

  for (const width of [1440, 1280, 768, 390, 375]) for (const theme of ["light", "dark"]) {
    const p = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    await p.addInitScript((mode) => localStorage.setItem("aqw-theme", mode), theme);
    for (const slug of slugs) {
      const root = await navigate(p, slug);
      const dimensions = await root.evaluate((element) => ({
        page: document.documentElement.scrollWidth,
        cards: [...element.querySelectorAll(".tactical-card")].filter((card) => card.scrollWidth > card.clientWidth + 1).length,
      }));
      assert.ok(dimensions.page <= width + 1 && !dimensions.cards, `${slug} ${width} ${theme}: ${JSON.stringify(dimensions)}`);
      assert.equal(await root.locator(".tactical-card select, .tactical-card button button").count(), 0);
      const cards = root.locator(".tactical-card");
      for (const card of await cards.all()) {
        const labels = await card.locator(".tactical-class-abbreviation, .formation-alternatives button").allTextContents();
        assert.ok(labels.length && labels.every((label) => label.trim()), slug);
      }
      results.push({ slug, width, theme, cards: await cards.count() });
      if ([1440, 390].includes(width) && ["darkon-the-conductor", "gramiel-the-graceful", "ultra-thaluneth"].includes(slug)) {
        await root.scrollIntoViewIfNeeded();
        await screenshot(p, `${slug}-${width}-${theme}`);
      }
      if (width <= 390 && slug === "gramiel-the-graceful") {
        const heading = root.locator(".formation-primary strong").first();
        const fits = await heading.evaluate((name) => {
          const style = getComputedStyle(name);
          const canvas = document.createElement("canvas").getContext("2d");
          canvas.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
          return name.clientWidth >= canvas.measureText("Chronomancer").width;
        });
        assert.ok(fits, "Chronomancer fits without a midword break");
      }
      if (width === 1440 && theme === "light" && slug !== "ultra-speaker") {
        const teams = root.locator('.tactical-team-selector[aria-label^="Chọn đội hình"] button, .th-roster [aria-label="Chọn đội hình"] button');
        for (const team of await teams.all()) {
          await team.click();
          for (const card of await root.locator(".tactical-card").all()) {
            const record = async (abbreviation, boss) => {
              const name = await card.locator(".formation-primary strong").innerText();
              const portrait = await card.locator(".tactical-portrait img").evaluateAll((images) => images[0]?.getAttribute("src"));
              coverage.set(name, { abbreviation, portrait, boss });
            };
            const alternatives = await card.locator(".formation-alternatives button").all();
            if (!alternatives.length) {
              const name = await card.locator(".formation-primary strong").innerText();
              if (!coverage.has(name)) await record(await card.locator(".tactical-class-abbreviation").innerText(), slug);
            }
            for (const alternate of alternatives) {
              const fullName = await alternate.getAttribute("title");
              if (coverage.has(fullName)) continue;
              await alternate.click();
              assert.equal(await card.locator(".formation-primary strong").innerText(), fullName);
              await record(await alternate.evaluate((button) => button.firstChild.textContent.trim()), slug);
            }
          }
        }
      }
    }
    await p.close();
  }
  console.log(`Tactical UI regression passed for ${results.length} viewport/theme/route combinations.`);
} finally {
  await browser.close();
  if (output) {
    await fs.writeFile(path.join(output, "matrix.json"), JSON.stringify(results, null, 2));
    await fs.writeFile(path.join(output, "class-coverage.json"), JSON.stringify(Object.fromEntries(coverage), null, 2));
  }
}
