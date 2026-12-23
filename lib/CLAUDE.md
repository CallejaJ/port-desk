# lib Module

- Framework-free logic: no React imports except `i18n.tsx`.
- `strings.ts` holds every UI string in `en` and `es`; adding a key to one language without the other is a type error.
- `sections.ts` holds the address, title and description of every section. It takes type-only imports, because `tools/scripts/og.mjs` loads it with Node. After changing a title, run that script. Do not change a published slug without a redirect.
- `site.ts` is the only place for the URL, brand, version, author and geo data.
- Every exported function with logic has a test in `__tests__/`.
- `incoterms.ts` is the cost-chain engine (11 segments, 11 rules, comparator, wizard scoring).
- `customsValue.ts` holds the customs value, duty, import VAT and low-value e-commerce rules. Keep the legal references in its header comment in sync with the code.
- `content/` is bilingual regulatory data (`L = { en, es }`). Each update or flow step must name its legal basis or official source; `content.test.ts` enforces the shape.
- Dates are ISO strings compared lexically (`"2026-11-01"`), never `Date` objects, so tests are timezone-proof.
