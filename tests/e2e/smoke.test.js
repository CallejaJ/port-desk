// End-to-end smoke test against the static export. Run `npm run build` first, then `npm run test:e2e`.
// Set PLAYWRIGHT_CHROMIUM to a Chrome binary when the bundled Playwright browser is not installed.
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { chromium } = require("playwright");
const { serve } = require("../server");

let server, browser, base;

before(async () => {
  server = await serve(path.resolve(__dirname, "../../out"));
  base = `http://localhost:${server.address().port}`;
  browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
});

after(async () => {
  await browser?.close();
  server?.close();
});

test("wizard recommends FCA for a container handed over at the terminal", async () => {
  const page = await browser.newPage();
  await page.goto(base);
  await page.getByRole("button", { name: /Container or multimodal/ }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: /^The buyer/ }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: /Until the goods are loaded/ }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: /^The buyer/ }).click();
  await page.getByRole("button", { name: "See recommendation" }).click();
  assert.match(await page.locator(".result-title").innerText(), /FCA/);
  await page.close();
});

test("duty calculator adds freight and insurance to an FOB invoice", async () => {
  const page = await browser.newPage();
  await page.goto(`${base}/#calculator`);
  const total = page.locator("table.ledger tr.total").first();
  // 20,000 FOB + 1,400 freight + 90 insurance = 21,490
  assert.match(await total.innerText(), /21,490\.00/);
  await page.close();
});

test("TARIC reader splits a code and links to the EU database", async () => {
  const page = await browser.newPage();
  await page.goto(`${base}/#taric`);
  await page.fill("#taric", "0901210000");
  assert.equal(await page.locator(".levels li").count(), 5);
  const href = await page.getByRole("link", { name: "Open measures in TARIC" }).getAttribute("href");
  assert.match(href, /Taric=0901210000/);
  await page.close();
});

test("language toggle switches the interface to Spanish", async () => {
  const page = await browser.newPage();
  await page.goto(base);
  await page.locator('.lang-btn[data-lang="es"]').click();
  await page.getByRole("button", { name: /^Aduanas/ }).click();
  await page.getByRole("tab", { name: "Declaraciones" }).click();
  assert.match(await page.locator("h1.section-title").innerText(), /De la ENS al levante/);
  await page.close();
});
