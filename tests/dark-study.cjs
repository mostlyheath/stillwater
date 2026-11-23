const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(process.argv[2] || pathToFileURL(path.join(__dirname, "../index.html")).href);
    await page.getByRole("link", { name: "Darker options" }).click();
    const cards = page.locator(".study-card");
    assert.equal(await cards.count(), 3);
    assert.equal(new Set(await cards.locator("pre").allTextContents()).size, 1);
    const styles = await cards.locator(".terminal").evaluateAll((els) => els.map((el) => ({
      ground: getComputedStyle(el).backgroundColor, ink: getComputedStyle(el).color,
      comment: getComputedStyle(el.querySelector(".comment")).color,
    })));
    const [a, b, c] = styles;
    assert.notEqual(a.ground, b.ground);
    assert.equal(a.ink, b.ink);
    assert.equal(a.comment, b.comment);
    assert.equal(b.ground, c.ground);
    assert.notEqual(b.ink, c.ink);
    assert.notEqual(b.comment, c.comment);
    for (const width of [1440, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const value of ["0", "1", "2", "all"]) {
        await page.getByRole("combobox").selectOption(value);
        const visible = page.locator(".study-card:visible");
        assert.equal(await visible.count(), value === "all" ? 3 : 1);
        if (value !== "all") assert.ok(await cards.nth(Number(value)).isVisible());
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      }
    }
    assert.deepEqual(errors, []);
    console.log("PASS dark study: neutral changes, fixed sample, view picker, desktop and mobile widths");
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
