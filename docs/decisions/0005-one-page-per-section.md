# 0005. One page per section

- **Date**: 2026-12-23
- **Status**: Accepted

## Context

The 12 sections were tabs of one page, addressed with `#taric`. Browsers do not send the part after `#`, so every shared link showed the same preview. Jorge asked for a preview per page in both languages, as in the Alcohólicos Anónimos project.

## Decision

Each section gets a static page per language (`/glossary`, `/es/glosario`) with its own metadata and an image that adds a section icon to the logo. The images carry no text, at Jorge's request, so both languages share them. Switching tabs or language still happens in the browser and only rewrites the address. A stored Spanish choice also moves the address to `/es`.

## Alternatives

| Option | Why not |
|---|---|
| **Navigate between pages on every tab** | Remounts the workspace and loses the shipment shared by wizard and comparator |
| **Generate the images on request** | Needs server code; the site is a static export |

## Consequences

- 26 addresses with their own preview, listed in the sitemap
- Old `#section` links open the section and move to the new address, but keep the generic preview
- The images are committed files: a new section needs an icon in `tools/scripts/og.mjs`
