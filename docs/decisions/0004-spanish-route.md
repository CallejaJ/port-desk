# 0004. Spanish route at /es

- **Date**: 2026-12-23
- **Status**: Accepted

## Context

The language lived only in `localStorage`, so every shared link previewed in English and `/es` returned a 404. Link previews read the static HTML without running scripts, so a Spanish preview needs its own URL.

## Decision

`/es` renders the same workspace in Spanish with its own title, description, canonical and preview image (shared with English since ADR 0005). `/` stays English by default and still honours the stored choice. The ES/EN toggle moves the address between `/` and `/es`.

## Alternatives

| Option | Why not |
|---|---|
| **Redirect `/es` to `/`** | The preview would stay in English |
| **One root layout per language** | Duplicates the shell and loses it on the 404 page, only to set `<html lang>` in the static HTML |

## Consequences

- Each language has a shareable, indexable URL linked by `hreflang`
- The static HTML of `/es` says `lang="en"` until an inline script corrects it before the first paint
