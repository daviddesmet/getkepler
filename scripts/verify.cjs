/* global require, document, __dirname, console */
/* eslint-disable @typescript-eslint/no-require-imports -- Standalone Node smoke test. */
const { chromium } = require("playwright-core");
const { join } = require("node:path");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");

async function verify(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 990 } });
  const errors = [];
  page.setDefaultTimeout(4000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("request", (r) => {
    if (!r.url().startsWith("file:")) errors.push("External dependency " + r.url());
  });
  const url = pathToFileURL(join(__dirname, "../site/index.html")).href;
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector("canvas");
  const click = (selector) => page.locator(selector).first().click();
  const pick = (label) => page.locator(".switcher select").selectOption(label);
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  await click('nav [href="#tour"]');
  await pick("Live traffic");
  await page.waitForFunction(() => document.querySelector("video")?.currentTime > 0);
  await click(".playback");
  assert(await page.locator("video").evaluate((v) => v.paused));
  await click("[data-theme=both]");
  const slider = page.locator(".screens input");
  const box = await slider.boundingBox();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.5, { steps: 4 });
  await page.mouse.up();
  assert(Number(await slider.inputValue()) >= 68);
  await slider.fill("50");
  await slider.press("ArrowRight");
  assert.equal(await slider.inputValue(), "51");
  await click(".enlarge");
  await page.locator("dialog input").press("ArrowRight");
  assert.equal(await slider.inputValue(), "52");
  await page.keyboard.press("Escape");
  await page.waitForSelector("#tour .screens");
  const count = await page.locator(".switcher option").count();
  assert.equal(count, 16);
  for (let i = 0; i < count; i++) {
    await page.locator(".switcher select").selectOption({ index: i });
    await page
      .locator(".capture img")
      .evaluateAll((images) => Promise.all(images.map((img) => img.decode())));
    assert.equal(await page.locator(".capture img").count(), 2);
  }
  await click("[data-theme=light]");
  await click(".shot");
  await page.locator("dialog img").evaluate((img) => img.decode());
  await click("dialog .close");
  await pick("Overview");
  for (let i = 0; i < 16; i++) {
    await page.locator(".caption select").selectOption({ index: i });
    await page.locator(".shot img").evaluate((img) => img.decode());
  }
  await click("[data-theme=aurora]");
  await click(".log-controls [role=group] button:nth-child(2)");
  await page.waitForFunction(
    () => document.querySelector(".log-frame img[aria-hidden=false]")?.naturalWidth > 0,
  );
  await click(".log-frame");
  await page.locator("dialog img").evaluate((img) => img.decode());
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".workload-map i").count(), 87);
  assert.equal(await page.locator(".workload-map .match").count(), 15);
  await click("#mcp [data-page]");
  assert.equal(await page.locator(".switcher select").inputValue(), "AI Assistants");
  await page.locator("#features input").fill("tokens");
  assert.match(await page.locator("#features .index-grid").innerText(), /AI assistants and MCP/);
  await page.locator("#features input").fill("opencost");
  assert.equal(await page.locator("#features details").count(), 1);
  await click("#features details a");
  assert.equal(await page.locator(".switcher select").inputValue(), "Cost");
  const repo = "https://github.com/daviddesmet/getkepler";
  await click('footer [href="#coming-soon"]');
  assert.deepEqual(await page.locator("#coming-soon h3").allTextContents(), ["Argo CD", "Team Collab"]);
  assert.match(await page.locator("#coming-soon article").last().innerText(), /private in your cluster/);
  for (const [id, template] of [
    ["coming-soon", "feature"],
    ["faq", "bug"],
  ]) {
    const link = page.locator(`#${id} a.feedback`);
    assert.equal(await link.getAttribute("href"), `${repo}/issues/new?template=${template}.yml`);
  }
  const privacy = page.locator("#faq details").filter({ hasText: "Does Kepler collect my data?" });
  await privacy.locator("summary").click();
  assert(await privacy.locator("p").isVisible());
  assert.match(await privacy.innerText(), /usage telemetry, and crash reports/);
  await click("[data-download]");
  const latest = repo + "/releases/latest";
  const links = await page.locator("dialog a").evaluateAll((anchors) => anchors.map((a) => a.href));
  assert.deepEqual(links, [
    latest + "/download/Kepler-macOS-arm64.dmg",
    latest + "/download/Kepler-Windows-x64.exe",
    latest + "/download/Kepler-Linux-x86_64.AppImage",
    latest + "/download/Kepler-Linux-amd64.deb",
    latest,
    latest + "/download/SHA256SUMS",
  ]);
  assert.equal(await page.locator('footer a[href$="/issues"]').getAttribute("href"), repo + "/issues");
  for (const width of [320, 360, 390, 414, 560, 735, 768, 900, 1024, 1280, 1600]) {
    await page.setViewportSize({ width, height: 850 });
    const overflow = await page.evaluate(() =>
      [
        document.documentElement,
        ...document.querySelectorAll(
          ".actions,#mcp,#mcp figure,.roadmap,.roadmap article,#faq,.questions,.tour-bar,.log-controls,.switcher,.caption,header,footer,dialog,.installer",
        ),
      ]
        .filter((el) => el.scrollWidth > el.clientWidth + 2)
        .map((el) => el.className || el.tagName),
    );
    assert.deepEqual(overflow, [], "Orbit overflow at " + width + ": " + overflow.join(","));
  }
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  assert.equal(await page.locator("canvas").count(), 0);
  assert.equal(await page.locator("video[src]").count(), 0);
  assert.equal(await page.locator(".log-play").getAttribute("aria-label"), "Play slideshow");
  assert.deepEqual(errors, []);
  await page.close();
  console.log("Orbit passed");
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    await verify(browser);
  } finally {
    await browser.close();
  }
})();
