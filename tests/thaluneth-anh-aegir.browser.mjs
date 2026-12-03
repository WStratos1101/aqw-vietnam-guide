import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium, expect } from "@playwright/test";

const base = process.env.AQW_QA_URL ?? "http://127.0.0.1:4191";
const output = process.env.AQW_TACTICAL_OUTPUT;
const widths = process.env.AQW_QA_WIDTHS ? process.env.AQW_QA_WIDTHS.split(",").map(Number) : [1440, 768, 390];
const themes = ["light", "dark"];
const browser = await chromium.launch({ executablePath: process.env.AQW_QA_CHROMIUM_PATH || undefined });
const results = [];

const nav = (page, route) => page.goto(base + route, { waitUntil: "domcontentloaded" });
const button = (context, name) => context.getByRole("button", { name, exact: typeof name === "string" });
const section = (page, title) => page.locator("details.th-mechanic-group").filter({ has: page.locator("summary").getByText(title, { exact: true }) });
const tabs = (page, title) => page.getByRole("tab", { name: title, exact: true });
async function capture(locator, file) {
  if (!output) return;
  await locator.scrollIntoViewIfNeeded();
  await locator.page().evaluate(() => document.fonts.ready);
  await locator.screenshot({ path: path.join(output, file + ".png"), animations: "disabled", style: ".back-to-top { visibility: hidden; }" });
}
async function layout(page, locator) {
  return locator.evaluate(root => {
    const viewport = document.documentElement;
    const style = getComputedStyle(root);
    return {
      targetWidth: root.clientWidth, targetScroll: root.scrollWidth, height: root.offsetHeight,
      documentScroll: viewport.scrollWidth, viewportWidth: viewport.clientWidth,
      font: style.fontFamily, color: style.color, background: style.backgroundColor,
    };
  });
}

try {
  if (output) await fs.mkdir(output, { recursive: true });
  for (const width of widths) {
    for (const theme of themes) {
      const suffix = `${width}-${theme}`;
      const context = await browser.newContext({ viewport: { width, height: 1000 }, reducedMotion: "reduce" });
      await context.addInitScript(value => localStorage.setItem("aqw-theme", value), theme);
      const page = await context.newPage();
      const failures = [];
      page.on("pageerror", error => failures.push(error.message));
      page.on("response", response => {
        if (response.url().startsWith(base) && response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
      });
      page.on("console", event => {
        if (event.type() === "error") failures.push(event.text());
      });

      await nav(page, "/ultra-boss/ultra-thaluneth");
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      const strategy = page.locator(".th-strategy");
      await expect(strategy).toBeVisible();
      await button(strategy, /Sacrifice/).click();
      await expect(button(strategy, "Team 3")).toHaveCount(0);
      await button(strategy, /Survival/).click();
      await button(strategy, "Team 3").click();
      const roster = strategy.locator(".th-roster");
      await expect(roster.locator(".formation-primary")).toHaveCount(4);
      await expect(roster.locator(".formation-alternatives")).toHaveCount(0);
      for (const [name, icon, slot] of [
        ["Chaos Avenger", "Chaos Bulwark", "Scroll of Enrage (tùy chọn dự phòng)"],
        ["ArchPaladin", "Commandment", "Scroll of Enrage"],
        ["Lord of Order", "Axiom", "Scroll of Enrage"],
        ["Aegir Nameless Hunter", "Hunter's Equation", "Homeland Elegy"],
      ]) {
        await button(roster, new RegExp(name)).click();
        await expect(roster.locator(".tactical-role-heading h4")).toHaveText(name);
        const skill = button(roster, new RegExp(`Skill [1-5] · ${icon}`)).first();
        await expect(skill.locator("img")).toBeVisible({ timeout: 15000 });
        await skill.focus();
        await expect(skill).toHaveAttribute("aria-expanded", "true");
        await expect(roster.locator(".tactical-skill-preview strong")).toHaveText(icon);
        await expect(roster.locator(".th-enhancement")).toContainText(`Slot 6 · ${slot}`);
      }
      await expect(roster.getByRole("heading", { name: "Prebuff", exact: true })).toHaveCount(0);
      await roster.getByText("Lưu ý khác", { exact: true }).click();
      await button(roster, "Slot 6 · Homeland Elegy").focus();
      await expect(roster.locator(".tactical-skill-preview")).toContainText("dưới 5");
      await expect(roster.getByRole("link", { name: "Mở Class Codex" })).toHaveAttribute("href", "/class/aegirs-unnamed-hunter");
      await capture(roster, "team-" + suffix);
      await button(strategy, /Pha 3 ·/).click();
      await expect(roster.locator(".tactical-role-heading h4")).toHaveText("Aegir Nameless Hunter");
      await button(strategy, "Focus · Thalu’neth").click();
      await expect(strategy.locator(".th-board-guide")).toContainText("H+40");
      await expect(strategy.locator(".th-board-guide")).toContainText("Giữ Scroll AP/LoO");
      await button(strategy, "Zone").click();
      await expect(strategy.locator(".th-board-guide .th-chain li")).toHaveText([
        "ChínhP3 · Lord of Order", "Dự phòngP2 · ArchPaladin", "Khẩn cấpP4 · Aegir Nameless Hunter",
      ]);

      const migration = section(page, "Migration và Extinction of Humanity");
      await migration.locator(":scope > summary").focus();
      await page.keyboard.press("Enter");
      await expect(migration).toHaveAttribute("open", "");
      await button(migration, "4 tầng Migration").click();
      await button(migration, /Zone thất bại, minh họa/).click();
      await expect(migration).toContainText("0/5 tầng");
      await expect(button(migration, "4 tầng Migration")).toHaveAttribute("aria-pressed", "true");
      await expect(migration).toContainText("còn 20s");
      await expect(button(migration, /Choir Nuke, minh họa/)).toBeDisabled();
      await capture(migration, "migration-" + suffix);
      await button(migration, "Mô phỏng Evolution").click();
      await expect(migration).toContainText("Đang niệm Evolution · còn 5s");
      await button(migration, "Đến hết niệm").click();
      await expect(migration).toContainText("Evolution · 100.000.000 True Damage");
      await migration.locator(":scope > summary").click();
      await migration.locator(":scope > summary").click();
      await expect(migration).toContainText("Evolution · 100.000.000 True Damage");
      await button(migration, "2 tầng Migration").click();
      await button(migration, /Hạ Choir, minh họa/).click();
      await expect(migration).toContainText("1/5 tầng");
      await expect(button(migration, /Hạ Choir, minh họa/)).toBeDisabled();

      const death = section(page, "Hero Death và hồi sinh");
      await death.locator("summary").click();
      await expect(death).toContainText("4/4 Hero sống");
      await button(death, /P4 ANH · Tử trận/).click();
      await expect(death).toContainText("3/4 Hero sống");
      await capture(death, "death-" + suffix);
      await button(death, /P4 ANH · Hồi sinh/).click();
      await expect(death).toContainText("4/4 Hero sống");
      for (let i = 1; i <= 4; i++) {
        await button(death, new RegExp(`P${i} .* · Tử trận`)).click();
        await expect(death).toContainText(`${4 - i}/4 Hero sống`);
      }
      await expect(death).toContainText("Reset encounter");
      await expect(button(death, /P4 ANH · Hồi sinh/)).toBeDisabled();
      await button(death, "Bắt đầu lại").click();
      await expect(death).toContainText("4/4 Hero sống");
      const bossLayout = [await layout(page, migration), await layout(page, death)];
      for (const size of bossLayout) {
        assert.ok(size.targetScroll <= size.targetWidth + 2, JSON.stringify(size));
        assert.ok(size.documentScroll <= size.viewportWidth + 2, JSON.stringify(size));
      }
      const choir = section(page, "Xử lý Drowned Choir");
      await choir.locator("summary").click();
      await expect(choir.getByRole("table")).toBeVisible();
      await expect(choir).toContainText("Power Progression");
      const farmLink = page.locator('.rpg-equipment-preview details.material-requirements:has(a[href^="/farm/item/"])').first();
      await farmLink.locator("summary").click();
      await expect(farmLink.getByRole("link")).toHaveAttribute("href", "/farm/item/greatsword-of-aegir-nameless-hunter");

      await nav(page, "/farm");
      await page.evaluate(() => localStorage.setItem("aqw:farm-guide:prior-item:old-route", JSON.stringify(["old-step"])));
      const faction = button(page, "Lọc phe phái: Aegir");
      await faction.click();
      await expect(faction).toHaveAttribute("aria-pressed", "true");
      const inventory = page.getByRole("region", { name: "Danh sách trang bị" });
      await expect(inventory.locator(".fv2-item")).toHaveCount(2);
      const palette = await page.locator(".fv2-root").evaluate(root => ({
        heading: getComputedStyle(root.querySelector("h1")).color,
        accent: getComputedStyle(root).getPropertyValue("--fv2-accent").trim(),
      }));
      assert.equal(palette.heading, theme === "dark" ? "rgb(166, 199, 250)" : "rgb(36, 74, 118)");
      await capture(page.locator(".fv2-inventory"), "farm-" + suffix);
      await button(inventory, "Armors").click();
      await expect(inventory.locator(".fv2-item")).toHaveCount(1);
      await expect(inventory.locator(".fv2-item")).toContainText("Aegir Nameless Hunter");
      await button(inventory, "Weapons").click();
      await expect(inventory.locator(".fv2-item")).toHaveCount(1);
      await button(inventory, "Tất cả").click();
      await page.getByRole("searchbox", { name: "Tìm trang bị" }).fill("Nameless Hunter");
      await expect(inventory.locator(".fv2-item")).toHaveCount(2);
      await nav(page, "/farm/item/greatsword-of-aegir-nameless-hunter");
      const item = page.locator(".fv2-detail");
      await expect(item.getByRole("heading", { name: "Greatsword of Aegir Nameless Hunter" })).toBeVisible();
      await expect(item.locator(".fv2-image-large img")).toHaveJSProperty("complete", true);
      await expect(item).toContainText("Stable 30–30");
      await expect(item).toContainText("51%");
      await tabs(item, "Cách nhận").click();
      await expect(item.locator("code").filter({ hasText: "/join ultrathaluneth" })).toBeVisible();
      await tabs(item, "Nguyên liệu").click();
      await expect(item).toContainText("Deep Insignia");
      const material = item.getByRole("checkbox").first();
      await material.check();
      await tabs(item, "Hướng dẫn Farm").click();
      await expect(item).toContainText("Nhận The peace before");
      const guide = item.getByRole("checkbox").first();
      await guide.check();
      await page.reload();
      await tabs(item, "Nguyên liệu").click();
      await expect(item.getByRole("checkbox").first()).toBeChecked();
      await tabs(item, "Hướng dẫn Farm").click();
      await expect(item.getByRole("checkbox").first()).toBeChecked();
      assert.equal(await page.evaluate(() => localStorage.getItem("aqw:farm-guide:prior-item:old-route")), '["old-step"]');
      await capture(item, "sword-" + suffix);

      await nav(page, "/farm/item/aegir-nameless-hunter-armor");
      await expect(item.getByRole("heading", { name: "Aegir Nameless Hunter", exact: true })).toBeVisible();
      await expect(item).toContainText("50%");
      await tabs(item, "Hướng dẫn Farm").click();
      await expect(item).toContainText("Endless Dream");
      await expect(item.getByText(/Weekly/)).toHaveCount(0);
      await expect(item.getByRole("link", { name: "Hướng dẫn Thalu’neth the Firstborn" })).toHaveAttribute("href", "/ultra-boss/ultra-thaluneth");
      const farmLayout = await layout(page, item);
      assert.ok(farmLayout.targetScroll <= farmLayout.targetWidth + 2, JSON.stringify(farmLayout));

      if (width === 1440) {
        await nav(page, "/farm?q=Aegir%20Nameless%20Hunter");
        await expect(page.getByRole("link", { name: /Aegir Nameless Hunter Class · Class Codex/ })).toHaveAttribute("href", "/class/aegirs-unnamed-hunter");
        await expect(page.getByRole("button", { name: "Chọn Aegir Nameless Hunter", exact: true })).toContainText("Armors");
      }

      for (const [slug, selector] of [["darkon-the-conductor", ".darkon-tactical-inspection"], ["ultra-speaker", ".speaker-tutorial"]]) {
        await nav(page, "/ultra-boss/" + slug);
        await expect(page.locator(selector).first()).toBeVisible();
        if (width === 1440) await capture(page.locator(selector).first(), slug + "-" + theme);
      }
      assert.deepEqual(failures, []);
      results.push({ width, theme, bossLayout, farmLayout, failures });
      console.log("Verified", suffix);
      await context.close();
    }
  }
} finally {
  if (output) await fs.writeFile(path.join(output, "browser-results.json"), JSON.stringify(results, null, 2) + "\n");
  await browser.close();
}
