# 0006. Line grid background

- **Date**: 2026-12-23
- **Status**: Accepted

## Context

The standard dot grid read as noise behind the content. Jorge asked for thin straight lines that blur out in some areas while scrolling.

## Decision

`body` draws a 32 px grid of 1 px lines in `--grid-line`, which replaces `--grid-dot`. `body::before` lays soft radial patches of `--bg` over it, fixed to the viewport. The grid scrolls with the page and the patches do not, so the lines fade out and return as they pass beneath. It is CSS only.

## Alternatives

| Option | Why not |
|---|---|
| **Patches that scroll with the page** | The fade never changes while scrolling |
| **Scroll listener or Motion `useScroll`** | JavaScript work on every scroll for the same effect |

## Consequences

- PortDesk deviates from the standard background; keep the override noted in `CLAUDE.md`
- `body` is a stacking context (`isolation: isolate`)
- The link-preview images keep the dot grid until they are redrawn
