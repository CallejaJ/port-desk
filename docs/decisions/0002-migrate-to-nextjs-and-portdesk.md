# 0002. Migrate to Next.js and Rename to PortDesk

- **Date**: 2026-12-20
- **Status**: Accepted

## Context

The project started as Rumbo, a Vite and React monorepo (`@incoterms/core` plus `@incoterms/web`) focused only on Incoterms. It now also covers customs value, duties and VAT, TARIC, summary declarations and 2026 regulatory changes, and it must follow the shared project standard like the other projects.

## Decision

Replace the monorepo with a single Next.js 16 static export using the standard layout (`app/`, `components/`, `lib/`), design tokens, ES/EN strings, SEO files and Jest tests, and rename the brand to PortDesk, chosen by Jorge for its port operations focus.

## Alternatives

| Option | Why not |
|---|---|
| **Keep Vite and the monorepo** | Diverges from the standard stack, CI and SEO setup used by the other projects |
| **Keep the Rumbo name** | Only described the Incoterms compass; the scope is now port and customs operations |

## Consequences

- The domain engine moved from `packages/core/src` to `lib/incoterms.ts`; Vitest tests were ported to Jest.
- The standalone `prototipo/index.html` was removed; it remains in the git history.
- The GitHub repository is still called `incoterms2020`; renaming it is a manual step in GitHub settings.
