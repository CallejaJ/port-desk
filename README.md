# PortDesk

<div align="left">
    <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Motion-12-FFF312?style=for-the-badge&logo=framer&logoColor=black" alt="Motion" />
    <img src="https://img.shields.io/badge/Jest-30-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest" />
    <img src="https://img.shields.io/badge/Playwright-E2E-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright" />
    <img src="https://img.shields.io/badge/Incoterms-2020-0D9488?style=for-the-badge" alt="Incoterms 2020" />
    <img src="https://img.shields.io/badge/Vercel-Hosting-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</div>

<p align="left">
    <i>Desk guide for port and customs operations in the EU and Spain: Incoterms 2020, customs value, duty and import VAT, TARIC codes and every summary declaration from the ENS to release.</i>
</p>

## Cost Chain

Every international shipment is modelled as a canonical chain of 11 segments. Each Incoterms rule assigns each segment to the seller or the buyer, and the customs engine uses the same chain to decide which costs belong to the customs value and which to the import VAT base.

| Segment | Name | Customs treatment |
|---|---|---|
| **S1-S5** | Packing, loading, pre-carriage, export clearance, origin THC | Part of the customs value (before EU entry) |
| **S6** | Main freight | Customs value up to the EU border; the rest goes to the VAT base |
| **S7** | Insurance | Part of the customs value |
| **S8** | Destination THC | VAT base only (after EU entry) |
| **S9** | Import clearance, duty and VAT | Taxes and broker fee, never in the customs value |
| **S10-S11** | On-carriage and unloading | VAT base only, up to the first destination in Spain |

## Incoterms 2020 Rules

The 11 ICC rules, from least to most seller responsibility.

| Rule | Mode | Main carriage | Import clearance | Mandatory insurance | Risk passes at |
|---|---|---|---|---|---|
| **EXW** | Any | Buyer | Buyer | — | Seller's premises, not loaded |
| **FCA** | Any | Buyer | Buyer | — | Delivery to the carrier at origin |
| **FAS** | Sea | Buyer | Buyer | — | Alongside the ship at origin |
| **FOB** | Sea | Buyer | Buyer | — | On board at origin |
| **CFR** | Sea | Seller | Buyer | — | On board at origin |
| **CIF** | Sea | Seller | Buyer | ICC C | On board at origin |
| **CPT** | Any | Seller | Buyer | — | Handover to the first carrier |
| **CIP** | Any | Seller | Buyer | ICC A | Handover to the first carrier |
| **DAP** | Any | Seller | Buyer | — | Named place, not unloaded |
| **DPU** | Any | Seller | Buyer | — | Named place, unloaded |
| **DDP** | Any | Seller | Seller | — | Named place, not unloaded |

## Customs Declarations

An import through an EU port goes through a fixed sequence of declarations, each with its own filer, deadline and system. The Declarations section explains every step with its legal basis; the export path (AES and exit confirmation) is covered the same way.

| Step | Declaration | Filer | System | Legal basis |
|---|---|---|---|---|
| **1** | Entry summary declaration (ENS) | Carrier and house filers | ICS2 | Art. 127 UCC |
| **2** | Arrival notification | Vessel or aircraft operator | ICS2 | Art. 133 UCC |
| **3** | Presentation of goods | Whoever brings the goods in | AEAT G3 | Art. 139 UCC |
| **4** | Temporary storage declaration | Storage holder or carrier | AEAT G4 / DSDT (sea) | Art. 145 UCC |
| **5** | Customs declaration (DUA) | Importer or representative | AEAT import (H1, H6, H7) | Art. 158 UCC |
| **6** | Release (levante) | Customs | AEAT | Art. 194 UCC |

## Import and Transit from the Quay

SVG diagram inside the declarations section: once unloaded, goods either clear in the port of arrival or move under Union transit.

| Route | Steps | Legal basis (UCC) |
|---|---|---|
| **Arrival** | Arrival notification, presentation (G3), temporary storage declaration (DSDT / G4), up to 90 days in the ADT | Arts. 133, 139, 145, 149 |
| **Import in port** | DUA H1, risk channel, checks, duty and VAT paid or secured, release, gate out | Arts. 158, 188, 194, 195 |
| **T1 transit** | NCTS declaration, guarantee, release for transit with MRN and seals, carriage with the TAD, arrival at destination, procedure ended | Arts. 89, 226, 233 |

## Ship Agent Port Call

What the shipping agent (consignatario) handles in one call, drawn as an SVG diagram in the Transport area.

| Phase | Documents | Received or signed by |
|---|---|---|
| **Before arrival** | ETA, DUE, IMO FAL forms 1 to 7, Maritime Declaration of Health, ISPS security notification, MARPOL waste notification, cargo manifest and ENS | Port Authority, Capitanía Marítima, Sanidad Exterior, Customs |
| **On board** | Notice of Readiness, Statement of Facts, supply delivery notes, crew change papers, letters of protest, cash to master receipt | Master, chief officer, agent, receiver |
| **Departure** | Port clearance, PDA / FDA settlement | Capitanía Marítima, shipowner |

## Duty and VAT Calculator

The calculator starts from the invoice price and its Incoterm, because the Incoterm tells which logistics costs the price already includes. `customsValue()` in `lib/customsValue.ts` adds buyer-paid costs before EU entry and removes seller-paid costs after it, then applies the TARIC duty, anti-dumping duty and the Spanish import VAT base.

| Element | Detail |
|---|---|
| **Customs value** | Arts. 70-72 UCC: transaction value plus transport and insurance up to EU entry, with art. 71 additions and art. 72 deductions |
| **Air freight share** | Configurable percentage of the main freight up to EU entry (Annex 23-01 UCC-IA) |
| **Import VAT base** | Art. 83 Ley 37/1992: customs value + duties + transport and handling to the first destination in Spain |
| **Low-value parcels** | `lowValueCharges()`: EUR 3 flat duty per tariff item (1 Jul 2026 to 1 Jul 2028) inside the VAT base, EUR 2 handling fee per item (from 1 Nov 2026) outside it |
| **Warnings** | DDP prices with taxes inside, air freight fully included, negative values |

## TARIC Reader

`parseTaric()` in `lib/taric.ts` splits a goods code into chapter, HS heading, HS subheading, CN subheading and TARIC subheading, maps the chapter to its HS section and builds a link to the measures in the European Commission TARIC database. The section also lists the six General Interpretative Rules and the TARIC measure types an importer meets most.

| Level | Digits | Scope |
|---|---|---|
| **Chapter** | 2 | Worldwide (HS) |
| **Heading** | 4 | Worldwide (HS) |
| **HS subheading** | 6 | Worldwide; used in the ENS |
| **CN subheading** | 8 | EU; exports and Intrastat |
| **TARIC subheading** | 10 | EU imports, with all measures |

## Regulatory Updates

The 2026 updates section is a dated timeline of changes that affect EU and Spanish import and export work, each linked to its official source, filterable by area. Content lives in `lib/content/updates.ts` and is reviewed against AEAT and European Commission publications; the review date is `CONTENT_REVIEWED` in `lib/site.ts`.

| Date | Change |
|---|---|
| **1 Jan 2026** | CBAM definitive period, 50-tonne threshold |
| **9 Mar 2026** | Air DSDT closed in Spain, G3/G4 only |
| **1 Jun 2026** | ICS2: valid ENS required for every mode |
| **1 Jul 2026** | EUR 150 duty relief replaced by a EUR 3 flat duty per item |
| **1 Nov 2026** | EUR 2 Union Handling Fee per item |
| **30 Dec 2026** | EUDR applies to large and medium operators |

## System Architecture

| Component | Role |
|---|---|
| **App shell** (`app/layout.tsx`) | Metadata, theme script, JSON-LD, language and motion providers |
| **Page routes** (`app/page.tsx`, `app/[section]/`, `app/es/`) | One address per section and language, each with its own title, description and link preview |
| **Section table** (`lib/sections.ts`) | Address, title and description of every section in both languages |
| **Workspace** (`components/Workspace.tsx`) | Two-level navigation (area cards, then section tabs) that keeps the address in step with the open section, and the shipment shared by wizard and comparator |
| **UI components** (`components/`) | Glass header, footer, toggles and one component per section |
| **Cost engine** (`lib/incoterms.ts`) | Rules, cost split by rule, EU duty and VAT method and wizard scoring |
| **Customs engine** (`lib/customsValue.ts`) | Customs value, duty, import VAT and low-value e-commerce charges |
| **TARIC parser** (`lib/taric.ts`) | Code levels, HS sections and TARIC links |
| **Content** (`lib/content/`) | Bilingual flow steps, ENS deadlines, procedure codes, updates, glossary and quiz |
| **Hosting** | Static export served by Vercel |

## Technology Stack

- **Frontend**: Next.js 16 (App Router, static export), React 19, TypeScript 5.5
- **Animation**: Motion 12
- **Styling**: Global CSS with the shared design tokens, dark and light themes
- **Testing**: Jest 30 with ts-jest, Playwright for E2E
- **CI**: GitHub Actions on Node 22
- **Deployment**: Vercel

## Key Features

1. **Invoice-to-customs-value engine** — rebuilds the EU customs value from any Incoterm and shows every cost added or removed with its legal reason
2. **Summary declaration walkthrough** — ENS, arrival, G3, DSDT/G4, temporary storage, DUA and release, with filer, deadline, system and article
3. **2026 low-value rules** — EUR 3 flat duty and EUR 2 handling fee with their dates and VAT treatment
4. **TARIC code reader** — splits any code into its five levels and opens its measures in the EU database
5. **Dated regulatory timeline** — CBAM, ICS2, EUDR, UCC reform and AEAT changes with official links
6. **Incoterm wizard and comparator** — recommends a rule from four questions and compares cost split and risk point
7. **Self-test and glossary** — a bank of 118 explained questions drawn at random in rounds of 12 and 273 port, customs, transport, trade and tax terms filterable by topic
8. **Bilingual interface** — Spanish and English with the choice remembered per browser
9. **Guided tour** — a spotlight walkthrough of every area on the first visit, restartable from the header "?" button
10. **Search and AI ready** — one page per section and language with its own link preview, structured data, sitemap, robots rules for AI crawlers and `llms.txt`

## Testing Strategy

Jest unit tests in `lib/__tests__/` cover rule integrity, the cost split, the EU customs value for every Incoterm, freight share, additions and deductions, duty and VAT, the low-value regime across its key dates, the TARIC parser and the shape of every content module (bilingual text, sorted dates, valid quiz answers). Playwright E2E tests in `tests/e2e/` run against the static export and check the wizard, the calculator, the TARIC link, the language switch, the preview tags and images of all 26 pages, the section addresses, and the guided tour. CI runs `npm test` and `npm run build` on every pull request.

## Localization

Strings live in `lib/strings.ts` as `en` and `es` dictionaries with identical keys, enforced by TypeScript; regulatory content uses `{ en, es }` objects in `lib/content/`. `LanguageProvider` defaults to English, restores the stored choice from `localStorage`, and updates `<html lang>`. Pages under `/es` always open in Spanish, and the address follows the active language and section, so a copied link previews what is on screen.

## Link Previews

Every section has its own page in English (`/taric`, `/glossary`) and Spanish (`/es/taric`, `/es/glosario`), with its own title, description and 1200×630 image: the logo with an icon badge for the section and no text, shared by both languages. The texts live in `lib/sections.ts`; the images are rendered by `node tools/scripts/og.mjs`, which needs an icon for each new section.

## Project Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local`:

   ```env
   # Site
   NEXT_PUBLIC_SITE_URL=https://portdesk.vercel.app
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Visit `http://localhost:3000`

5. Run the E2E tests against a production build:

   ```bash
   npm run build
   npm run test:e2e
   ```

---

Built for freight forwarders, customs brokers and port operations teams.
