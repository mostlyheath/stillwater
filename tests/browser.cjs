const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const { palette, palettes, lightPalette } = require("../palette.js");

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const output = process.env.STILLWATER_REVIEW_DIR || path.join(__dirname, "../.impeccable/review");
  fs.mkdirSync(output, { recursive: true });
  const errors = [];
  const remoteRequests = [];
  try {
    for (const [name, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844], ["narrow", 320, 740]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
      const page = await context.newPage();
      page.on("pageerror", (error) => errors.push(error.message));
      await page.route(/^https?:/, (route) => {
        remoteRequests.push(route.request().url());
        return route.abort();
      });
      await page.goto(pathToFileURL(path.join(__dirname, "../index.html")).href);
      await page.waitForSelector("#ansi-swatches .swatch-color");
      assert.equal(await page.locator("#ansi-swatches .swatch-color").count(), 16);
      assert.equal(await page.locator("#role-swatches .swatch-color").count(), 8);
      assert.equal(await page.locator("#comparison article").count(), 3);
      assert.equal(await page.locator("#separation-rows tr").count(), 5);
      assert.equal(await page.locator("#contrast-rows tr").count(), 16);
      assert.equal(await page.locator("#contrast-rows .fail").count(), 1);

      assert.equal(await page.locator("#ansi-swatches .swatch-value").nth(1).textContent(), palette.ansi[1]);
      const accent = await page.locator("#specimen").evaluate((el) => getComputedStyle(el).getPropertyValue("--ansi-1").trim());
      assert.equal(accent, palette.ansi[1]);

      await page.getByRole("button", { name: "Agent session", exact: true }).focus();
      await page.keyboard.press("Enter");
      assert.equal(await page.locator("#agent-view").isVisible(), true);
      assert.equal(await page.locator("#terminal-view").isVisible(), false);
      assert.equal(await page.getByRole("button", { name: "Agent session", exact: true }).getAttribute("aria-pressed"), "true");
      await page.getByRole("button", { name: "Hard cases", exact: true }).click();
      assert.equal(await page.locator("#stress-view").isVisible(), true);
      assert.equal(await page.locator("#agent-view").isVisible(), false);
      await page.getByRole("button", { name: "Terminal", exact: true }).click();
      assert.equal(await page.locator("#terminal-view").isVisible(), true);

      const picker = page.getByRole("combobox", { name: "Palette" });
      await picker.selectOption(lightPalette.id);
      assert.equal(await page.locator("#specimen-label").textContent(), lightPalette.name);
      assert.equal(await page.locator("#contrast-ground").textContent(), lightPalette.background);
      assert.equal(await page.locator("#ansi-swatches .swatch-value").nth(1).textContent(), lightPalette.ansi[1]);
      assert.equal(await page.locator("#contrast-rows .fail").count(), 0);
      assert.equal(await page.locator("#specimen").evaluate((el) => getComputedStyle(el).colorScheme), "light");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${name}, light`);
      if (name !== "narrow") {
        await page.screenshot({ path: path.join(output, `${name}-light-viewport.png`) });
      }
      await picker.selectOption("stillwater-deep");
      assert.equal(await page.locator("#specimen-label").textContent(), "Stillwater Deep");
      assert.equal(await page.locator("#contrast-ground").textContent(), "#171a24");
      assert.equal(await page.locator("#comment-color").textContent(), "#9099b1");
      await picker.selectOption(palette.id);
      assert.equal(await page.locator("#contrast-rows .fail").count(), 1);
      await page.locator("summary").click();
      assert.equal(await page.locator("details").getAttribute("open"), "");
      if (name === "mobile") {
        // Capture from the top so offscreen fixed controls cannot enter section crops.
        await page.evaluate(() => window.scrollTo(0, 0));
        for (const [id, file] of [["contrast", "contrast"], ["compare", "comparison"], ["import", "import"]]) {
          const clip = await page.locator(`#${id}`).boundingBox();
          await page.screenshot({ path: path.join(output, `mobile-${file}.png`), fullPage: true, clip });
        }
      }
      await page.locator("summary").click();
      await page.locator('nav a[href="#import"]').click();
      assert.equal(new URL(page.url()).hash, "#import");
      const downloads = palettes.flatMap(({ id, file }) => [[file, file], [`${id}.toml`, `hunk/${id}.toml`]]);
      for (const [filename, file] of downloads) {
        const link = page.locator(`a[download="${filename}"]`);
        const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
        assert.equal(download.suggestedFilename(), filename);
        assert.equal(await download.failure(), null);
        assert.equal(fs.readFileSync(await download.path(), "utf8"),
          fs.readFileSync(path.join(__dirname, "../themes", file), "utf8"));
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, name);
      await page.evaluate(() => { history.replaceState(null, "", location.pathname); window.scrollTo(0, 0); });
      if (name !== "narrow") {
        await page.screenshot({ path: path.join(output, `${name}.png`), fullPage: true });
        await page.screenshot({ path: path.join(output, `${name}-viewport.png`) });
      }
      await context.close();
      console.log(`PASS ${name}: controls, keyboard, downloads, offline assets, no page overflow`);
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(remoteRequests, []);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
