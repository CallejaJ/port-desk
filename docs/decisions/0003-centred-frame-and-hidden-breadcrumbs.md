# 0003. Centred frame and hidden breadcrumbs

- **Date**: 2026-12-20
- **Status**: Accepted

## Context

On wide screens the standard 1600 px frame with 40 px padding spread the tabs, forms and result tables edge to edge, which made the calculators hard to scan. The visible breadcrumbs (Jorge Calleja › PortDesk) added a line of chrome with no navigation value on a single-page app.

## Decision

The page frame becomes a centred column driven by two layout tokens: `--frame-max: 1280px` and `--frame-pad` (64 px, 32 px under 900 px, 16 px under 640 px). Header, page intro, main and footer all use them. The breadcrumbs are visually hidden but stay in the markup for screen readers, and the JSON-LD `BreadcrumbList` is unchanged.

## Alternatives

| Option | Why not |
|---|---|
| **Keep the standard 1600 px frame** | Content too wide to read on large monitors |
| **Remove the breadcrumbs component** | Drifts further from the standard and loses the accessible landmark |

## Consequences

- Content reads as one centred column on every desktop width
- PortDesk deviates from the standard layout; keep the override noted in `CLAUDE.md`
