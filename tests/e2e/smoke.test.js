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

/** New page with the guided tour already marked as seen, so it does not cover the app. */
async function newPage() {
  const page = await browser.newPage();
  await page.addInitScript(() => localStorage.setItem("pd_tour_done", "1"));
  return page;
}

after(async () => {
  await browser?.close();
  server?.close();
});

test("wizard recommends FCA for a container handed over at the terminal", async () => {
  const page = await newPage();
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
  const page = await newPage();
  await page.goto(`${base}/#calculator`);
  const total = page.locator("table.ledger tr.total").first();
  // 20,000 FOB + 1,400 freight + 90 insurance = 21,490
  assert.match(await total.innerText(), /21,490\.00/);
  await page.close();
});

test("TARIC reader splits a code and links to the EU database", async () => {
  const page = await newPage();
  await page.goto(`${base}/#taric`);
  await page.fill("#taric", "0901210000");
  assert.equal(await page.locator(".levels li").count(), 5);
  const href = await page.getByRole("link", { name: "Open measures in TARIC" }).getAttribute("href");
  assert.match(href, /Taric=0901210000/);
  await page.close();
});

test("self-test draws a random round of 12 and a new round replaces it", async () => {
  const page = await newPage();
  await page.goto(`${base}/#quiz`);
  const items = page.locator("ol.quiz > li");
  await items.first().waitFor();
  assert.equal(await items.count(), 12);
  const first = await page.locator("ol.quiz h3").allInnerTexts();
  await items.first().locator("button.opt").first().click();
  assert.equal(await items.first().locator(".alert").count(), 1);
  await page.getByRole("button", { name: "New round" }).click();
  const second = await page.locator("ol.quiz h3").allInnerTexts();
  assert.equal(second.length, 12);
  assert.notDeepEqual(second, first);
  assert.equal(await page.locator("ol.quiz .alert").count(), 0);
  await page.close();
});

test("port call diagram shows the three phases of the ship agent's work", async () => {
  const page = await newPage();
  await page.goto(`${base}/#portcall`);
  const svg = page.locator("svg.pc-wide");
  await svg.waitFor();
  assert.equal(await svg.locator("rect.pc-head").count(), 3);
  assert.equal(await svg.locator("rect.pc-box").count(), 15);
  assert.match(await svg.innerHTML(), /Statement of Facts/);
  await page.close();
});

test("declarations section shows the import or transit diagram", async () => {
  const page = await newPage();
  await page.goto(`${base}/#flow`);
  await page.getByRole("button", { name: "Transit", exact: true }).click();
  const svg = page.locator("svg.pc-wide");
  await svg.waitFor();
  assert.equal(await svg.locator("rect.pc-head").count(), 3);
  assert.equal(await svg.locator("path.pc-fork").count(), 1);
  assert.match(await svg.innerHTML(), /Transit declaration T1 in NCTS/);
  await page.close();
});

test("language toggle switches the interface to Spanish", async () => {
  const page = await newPage();
  await page.goto(base);
  await page.locator('.lang-btn[data-lang="es"]').click();
  await page.getByRole("button", { name: /^Aduanas/ }).click();
  await page.getByRole("tab", { name: "Declaraciones" }).click();
  assert.match(await page.locator("h1.section-title").innerText(), /De la ENS al levante/);
  await page.close();
});

test("/es serves Spanish preview tags and opens in Spanish", async () => {
  // Link previews read the raw HTML, so check it without running scripts.
  const html = await (await fetch(`${base}/es`)).text();
  assert.match(html, /<meta property="og:title" content="PortDesk: Incoterms, aduanas UE/);
  assert.match(html, /<meta property="og:image" content="[^"]+\/og\.png"/);
  assert.match(html, /<meta property="og:url" content="[^"]+\/es"/);
  assert.equal((await fetch(`${base}/og.png`)).status, 200);

  const page = await newPage();
  await page.addInitScript(() => localStorage.getItem("lang") ?? localStorage.setItem("lang", "en"));
  await page.goto(`${base}/es#calculator`);
  assert.equal(await page.locator("html").getAttribute("lang"), "es");
  await page.getByRole("button", { name: /^Aduanas/ }).waitFor();
  await page.locator('.lang-btn[data-lang="en"]').click();
  await page.getByRole("button", { name: /^Customs/ }).waitFor();
  assert.equal(await page.evaluate(() => location.pathname + location.hash), "/duty-vat-calculator");
  await page.locator('.lang-btn[data-lang="es"]').click();
  await page.getByRole("button", { name: /^Aduanas/ }).waitFor();
  assert.equal(await page.evaluate(() => location.pathname + location.hash), "/es/calculadora-aranceles-iva");
  await page.close();
});

test("every section page serves its own preview tags in both languages", async () => {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || "/").filter((p) => !p.endsWith(".txt"));
  assert.equal(paths.length, 26); // home and 12 sections, in two languages
  const seen = { "og:title": new Set(), "og:description": new Set(), "og:image": new Set() };
  for (const path of paths) {
    const res = await fetch(base + path);
    assert.equal(res.status, 200, path);
    const html = await res.text();
    for (const [property, values] of Object.entries(seen)) values.add(html.match(new RegExp(`property="${property}" content="([^"]+)"`))[1]);
  }
  assert.equal(seen["og:title"].size, paths.length);
  assert.equal(seen["og:description"].size, paths.length);
  assert.equal(seen["og:image"].size, paths.length / 2); // no text in the images, so both languages share them
  for (const image of seen["og:image"]) assert.equal((await fetch(base + new URL(image).pathname)).status, 200, image);
});

test("a section page opens its section and the address follows the tabs", async () => {
  const page = await newPage();
  await page.goto(`${base}/es/glosario`);
  assert.match(await page.locator("h1.section-title").innerText(), /Glosario portuario/);
  assert.equal(await page.title(), "Glosario portuario y aduanero | PortDesk");
  await page.locator(".area-card", { hasText: "Aduanas" }).click();
  await page.getByRole("tab", { name: "TARIC" }).click();
  await page.waitForFunction(() => document.title === "Lector de códigos TARIC | PortDesk");
  assert.equal(await page.evaluate(() => location.pathname), "/es/taric");
  await page.close();
});

test("the home address follows a stored Spanish choice, so the copied link is the Spanish one", async () => {
  const page = await newPage();
  await page.addInitScript(() => localStorage.setItem("lang", "es"));
  await page.goto(base);
  await page.waitForFunction(() => location.pathname === "/es");
  await page.goto(`${base}/#taric`);
  await page.waitForFunction(() => location.pathname === "/es/taric" && location.hash === "");
  assert.match(await page.locator("h1.section-title").innerText(), /código TARIC/);
  await page.close();
});

test("guided tour opens on the first visit, opens each section and closes with Esc", async () => {
  const page = await browser.newPage();
  await page.goto(base);
  const card = page.locator(".tour-card");
  await card.waitFor();
  assert.match(await card.locator("h2").innerText(), /Welcome to PortDesk/);
  for (let i = 0; i < 5; i++) await card.locator(".tour-next").click();
  assert.match(await card.locator("h2").innerText(), /Customs value, duty and VAT/);
  assert.match(await page.locator("h1.section-title").innerText(), /Customs value/);
  await page.keyboard.press("Escape");
  await card.waitFor({ state: "detached" });
  assert.equal(await page.evaluate(() => localStorage.getItem("pd_tour_done")), "1");
  await page.close();
});
