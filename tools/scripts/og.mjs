// Renders the link-preview images (1200x630) with the shared dark palette and dot grid:
// public/og.png for the home page and public/og/<section>.png for each section.
// They show the logo alone, with an icon badge per section and no text, so both languages share them.
// Usage: PLAYWRIGHT_CHROMIUM=/path/to/chrome node tools/scripts/og.mjs
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";

// 24x24 stroke icons, one per section id of lib/sections.ts.
const ICONS = {
  wizard: '<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
  compare: '<path d="M12 3v18M7 21h10M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/><path d="M5 7l-3 8c1.8 1.3 4.2 1.3 6 0zM19 7l-3 8c1.8 1.3 4.2 1.3 6 0z"/>',
  rules: '<path d="M10 6h11M10 12h11M10 18h11M3 6l1.2 1.2L6.5 5M3 12l1.2 1.2L6.5 11M3 18l1.2 1.2L6.5 17"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h4"/>',
  flow: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',
  taric: '<path d="M3 5v14M7 5v14M11 5v14M14 5v14M18 5v14M21 5v14"/>',
  procedures: '<path d="M9 3h6l-1 7h-4z"/><path d="M5 14a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3H5zM5 21h14"/>',
  updates: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 13.5V18M9.8 15.8h4.4"/>',
  portcall: '<circle cx="12" cy="5" r="3"/><path d="M12 22V8M5 12H2a10 10 0 0 0 20 0h-3"/>',
  fuel: '<path d="M3 22h12M4 9h10M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.8a2 2 0 0 0-.6-1.4L18 5"/>',
  glossary: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 11h5"/>',
  quiz: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
};

const logo = (await readFile("public/favicon.svg", "utf8")).replace("<svg", '<svg style="width:100%;height:100%;display:block"');

const badge = (icon) => `<div style="position:absolute;top:-34px;right:-52px;width:190px;height:190px;box-sizing:border-box;border-radius:50%;
  background:#14b8a6;border:12px solid #0f172a;display:grid;place-items:center">
  <svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg></div>`;

const html = (icon) => `<html><body style="margin:0">
<div style="width:1200px;height:630px;display:grid;place-items:center;
  background:#0f172a radial-gradient(rgba(148,163,184,.16) 1.1px, transparent 1.5px) 0 0/16px 16px">
  <div style="position:relative;width:500px;height:500px">${logo}${icon ? badge(icon) : ""}</div>
</div></body></html>`;

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await mkdir("public/og", { recursive: true });
const cards = [["public/og.png"], ...Object.entries(ICONS).map(([id, icon]) => [`public/og/${id}.png`, icon])];
for (const [path, icon] of cards) {
  await page.setContent(html(icon));
  await page.screenshot({ path });
  console.log(path);
}
await browser.close();
