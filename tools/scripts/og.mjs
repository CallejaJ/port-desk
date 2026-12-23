// Renders public/og.png (English) and public/og-es.png (Spanish), 1200x630, from the logo with the shared dark palette and dot grid.
// Usage: PLAYWRIGHT_CHROMIUM=/path/to/chrome node tools/scripts/og.mjs
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const logo = await readFile("public/favicon.svg", "utf8");
const CARDS = {
  "public/og.png": ["Incoterms 2020, EU customs value, duty and import VAT, TARIC and summary declarations", "2026 updates"],
  "public/og-es.png": ["Incoterms 2020, valor en aduana, aranceles e IVA de importación, TARIC y declaraciones sumarias", "novedades 2026"],
};
const html = (tagline, updates) => `<html><body style="margin:0">
<div style="width:1200px;height:630px;box-sizing:border-box;padding:80px 90px;display:flex;flex-direction:column;justify-content:center;gap:28px;
  background:#0f172a radial-gradient(rgba(148,163,184,.16) 1.1px, transparent 1.5px) 0 0/16px 16px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#e2e8f0">
  <div style="display:flex;align-items:center;gap:28px">
    ${logo.replace("<svg", '<svg width="132" height="132"')}
    <div style="font-size:84px;font-weight:800;letter-spacing:-2px">Port<span style="color:#14b8a6">Desk</span></div>
  </div>
  <div style="font-size:38px;line-height:1.3;max-width:980px;color:#e2e8f0">${tagline}</div>
  <div style="font-size:26px;color:#94a3b8">ENS · ICS2 · DSDT / G4 · DUA · H7 · CBAM · ${updates}</div>
</div></body></html>`;

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [path, card] of Object.entries(CARDS)) {
  await page.setContent(html(...card));
  await page.screenshot({ path });
  console.log(path);
}
await browser.close();
