# Architecture

## Overview

PortDesk is a static Next.js export that runs entirely in the browser. There is no server code, no database and no external API call: the calculators run on framework-free functions in `lib/`, and the regulatory content is typed data in `lib/content/`. Links to TARIC, AEAT and EUR-Lex open the official sites in a new tab.

## Components

| Component | Location | Role |
|---|---|---|
| **App shell** | `app/layout.tsx` | Metadata, theme script, JSON-LD, language and motion providers, header and footer |
| **Page routes** | `app/page.tsx`, `app/[section]/page.tsx`, `app/es/` | Same workspace opened at one section, in English (`/taric`) or Spanish (`/es/taric`), with its own metadata |
| **Section table** | `lib/sections.ts` | Address, title and description of each section by language; `lib/seo.ts` builds the metadata from it |
| **Workspace** | `components/Workspace.tsx` | Two-level navigation (area cards, then section tabs) that keeps the address in step with the open section (old `#hash` links still work), and the shipment shared by wizard and comparator |
| **Incoterms tools** | `components/Wizard.tsx`, `Comparator.tsx`, `CostChain.tsx`, `RulesGuide.tsx` | Recommendation, cost split by rule and the 11-segment chain |
| **Customs tools** | `components/DutyCalculator.tsx`, `TaricExplorer.tsx` | Customs value, duty, VAT, low-value charges and the TARIC code reader |
| **Reference sections** | `components/DeclarationsFlow.tsx`, `Procedures.tsx`, `Updates.tsx`, `Glossary.tsx`, `Quiz.tsx` | Render the content modules |
| **Cost engine** | `lib/incoterms.ts` | Rules, segments, cost split, EU duty and VAT method, wizard scoring |
| **Customs engine** | `lib/customsValue.ts` | Arts. 70-72 UCC, art. 83 Spanish VAT Act, EUR 3 flat duty and EUR 2 handling fee |
| **TARIC parser** | `lib/taric.ts` | Code levels, HS sections, TARIC links |
| **Content** | `lib/content/*.ts` | Bilingual flow steps, deadlines, procedure codes, updates, glossary and quiz |

## Data Flow

| Step | From | To | Data |
|---|---|---|---|
| 1 | User | Calculator component | Invoice price, Incoterm, costs, rates |
| 2 | Component | `customsValue()` | `CustomsInput` |
| 3 | `customsValue()` | Component | Adjustments, customs value, duty, VAT base, VAT, warnings |
| 4 | Component | UI | Ledger translated with `lib/strings.ts` |

## External Services

| Service | Used for | Key | Where it is restricted |
|---|---|---|---|
| **Vercel** | Hosting | none | n/a |
| **EU TARIC (link only)** | Measures of a goods code | none | n/a |

## Constraints

- Duty rates are entered by the user: TARIC has no public CORS API, and rates depend on origin and date.
- VAT logic covers mainland Spain and the Balearic Islands; the Canary Islands, Ceuta and Melilla use IGIC or IPSI.
- Regulatory content is a dated snapshot (`CONTENT_REVIEWED`); review it when AEAT or the Commission publish changes.
