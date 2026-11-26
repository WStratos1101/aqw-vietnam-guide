import fs from "node:fs";
import assert from "node:assert/strict";
import { runQa, inspectPage } from "./qa-runtime.mjs";
const recovery = JSON.parse(fs.readFileSync("content-sources/farm/source-recovery/batch-009.json"));
const catalog = JSON.parse(fs.readFileSync("src/content/farm/catalog-v2.generated.json"));
await runQa("batch-009", async ({ browser, base, result, dir, expect }) => {
  for (const width of [375, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    try {
      for (const record of recovery.records) {
        const item = catalog.items.find(item => item.id === record.id);
        const entry = { id: item.id, width, status: "running" };
        result.cases.push(entry);
        await page.goto(base + "/farm?" + new URLSearchParams({ item: item.id, q: item.name }));
        const detail = page.locator(`[data-item-id="${item.id}"]`);
        await expect(detail).toBeVisible();
        await expect(page.locator(`[data-inventory-item="${item.id}"]`)).toHaveCount(1);
        for (const image of await detail.locator(".fv2-image-large img").all()) {
          await image.scrollIntoViewIfNeeded();
          await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
        }
        assert.equal(await detail.locator(".fv2-image-large img").count(), 1);
        const materials = detail.getByRole("tab", { name: "Nguyên liệu", exact: true });
        if (await materials.count()) {
          await materials.click();
          await expect(detail.locator('[role="tabpanel"]')).toBeVisible();
        }
        const check = await inspectPage(page);
        assert.equal(check.overflow, false, item.id);
        assert.deepEqual(check.brokenImages, [], item.id);
        assert.deepEqual(errors, [], item.id);
        const screenshot = `${dir}/${item.id}-${width}.png`;
        await page.screenshot({ path: screenshot, fullPage: true });
        result.screenshots.push(screenshot);
        entry.status = "passed";
      }
    } finally {
      await page.close();
    }
  }
}, { browserName: "chromium", outputDir: "artifacts/qa/batch-009/browser" });
