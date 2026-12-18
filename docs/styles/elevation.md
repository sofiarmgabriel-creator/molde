# Elevation & surface

*Theme setting (surface) · draft*

How far something seems to float above the page, and what it's made of.

## Overview
**Elevation** is height: a card sits a little above the page, a menu higher, a modal highest. Height is shown with shadows, and with a slightly lighter surface in dark mode where shadows are hard to see.

**Surface** is the material: flat, glass, clay, skeuomorphic or soft. This is our addition to the usual elevation system, and it's a **theme setting**: one theme can be frosted glass, another soft clay, with the same components.

- **Components never choose a material.** A card asks for `surface/raised`; the theme decides what that looks like.
- **Every surface has a safe fallback** for "Reduce transparency", high contrast and low-power devices.

## Elevation
Six levels. Each shadow has two layers: a tight one for contact and a soft one for height.

<div data-specimen="elevation"></div>

| Level | Use |
|---|---|
| 0 | Flat on the page |
| 1 | Cards, list containers |
| 2 | Raised cards on hover, sticky headers |
| 3 | Menus, popovers, tooltips |
| 4 | Drawers, bottom sheets |
| 5 | Modals |

## Surfaces
| Surface | What it is | Rule |
|---|---|---|
| **Flat** | Solid color, thin edge, no shadow | The default and the fallback for all others |
| **Glass** | Frosted, see-through with blur, over a soft colored page | Text sits on a solid enough layer to keep contrast |
| **Clay** | Soft, puffy, inner highlights | Interactive edges stay clearly visible |
| **Skeuomorphic** | Real-world material cues: a light sheen from above | Used sparingly, for moments |
| **Soft (neumorphic)** | Shapes pressed out of the background, same color as the page | Always keeps a clear border on interactive elements |

The same card and menu in each surface, in the current palette and mode:

<div data-specimen="surfaces"></div>

### How it works
- **Each palette has a default surface** (`tokens/source/palettes.json`, `"surface"`). All six are **Flat** for now; you decide later which palette gets which.
- **The surface setting can override it:** `data-surface="glass"` on the page (web) or `surface: 'glass'` in the app's `ThemeProvider`. Flat is the default; with `theme`, the surface follows the palette's own choice (every palette picks Flat today).
- **What changes:** cards, dialogs, bottom sheets, Select and Menu panels, the header and tab bar, the segmented control's thumb, and the page behind them (glass adds a soft color glow so there's something to see through). Buttons, fields and text don't change.
- **One area, its own theme:** put `data-theme` and `data-mode` on any wrapper (a section, a whole page) and its surfaces follow that theme, not the page's. No `data-surface` needed (fixed 2026-12-04).
- **Components never pick a material.** They use the surface roles (`--surface-bg`, `--surface-shadow`, `--surface-raised-bg`, `--surface-bar-bg`… in `components/web/surface.css`; `t.surface.card` and `t.surface.raised` in the app).

### Accessibility
- **Reduce transparency or Increase contrast on** (phone or computer setting): every surface becomes solid and flat-looking, no blur, no glow.
- **Forced colors** (Windows high contrast): no blur, system borders.
- Text never sits on a see-through layer below 4.5:1: glass keeps a light fill under text, and the contrast audit checks the solid colors underneath.
- **In the app**, phones can't blur behind an ordinary view, so glass stays at least 90% solid; an app that adds a blur view (expo-blur) can use `t.surface.blur`.
