# Design: PFF Fashion

## System

- Genre is editorial.
- The first page uses a photographic campaign stage with an overlaid navigation bar.
- The custom direction is burgundy couture in a stone gallery.
- The same colors and type carry through the catalog, collections, and policies.

## Tokens

The source of truth is the `:root` block in `src/index.css`.

| Role | Value |
| --- | --- |
| Oxblood | `#250A13` |
| Burgundy | `#3A101F` |
| Wine | `#641D34` |
| Rich burgundy | `#50172B` |
| Muted wine | `#7B354B` |
| Ivory | `#F7F1E7` |
| Cream | `#EFE5D8` |
| Beige | `#DCCAB5` |
| Sand | `#C8B49D` |
| Champagne | `#C5A477` |
| Espresso | `#211719` |
| Rose | `#AD8490` |

Display type uses Georgia with serif fallbacks. Interface type uses Segoe UI
with system sans-serif fallbacks. Tailwind utilities and the Astryx theme
reference the shared CSS tokens.

## Controls

Primary actions use wine or ivory on dark photography. Secondary actions use
a fine border. Glass surfaces appear on navigation, overlays, and image controls.

## Motion

Motion handles transitions and scroll reveals. GSAP introduces the campaign
heading. The optional 3D pleat study renders on demand. Reduced-motion
preferences suppress nonessential movement.

## Exports

The Astryx adapter lives in `src/theme.ts`. The shared CSS tokens remain the
source of truth for the storefront.
