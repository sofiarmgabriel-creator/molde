# Color

*Theme setting · 9 palettes × light and dark = 18 themes*

Color is the biggest thing a theme changes. Components never use a color directly: they ask for a **role** ("the fill of a primary button"), and the theme decides which real color plays it.

## Overview
**Two layers.**
- **Primitives** are the raw colors, named by what they are: `color/neon-night/lime/300`. Designs never use them directly.
- **Roles** say what a color is *for*: `background/primary`, `text/secondary`, `border/focus`. Every component uses roles only, and a lint check enforces it (`npm run lint:tokens`).

**One rule to remember:** `text/on-X` is the text color for anything sitting on `background/X`. A primary button has `background/primary` as its fill and `text/on-primary` as its label.

**Every theme passes contrast.** The build checks 61 color pairs per theme (every pair a component puts together) (4.5:1 for text, 3:1 for outlines and icons) and nudges a step if one fails. Reports: `tokens/themes/contrast-report.md` (per theme, with every automatic fix) and `tokens/themes/component-contrast-report.md` (`npm run audit:contrast`).

Use **Palette** in the **Style Controller** and the sun/moon toggle at the top of it: everything on this site changes with them.

## Roles
### Background
Any fill: pages, cards, buttons, badges.

<div data-specimen="color-roles" data-group="background"></div>

### Text
Text and icons. Icons take the color of the text around them.

<div data-specimen="color-roles" data-group="text"></div>

### Border
Strokes: dividers, outlines, the focus ring. `border/strong` is the one for input outlines (always 3:1).

<div data-specimen="color-roles" data-group="border"></div>

## Themes
| Palette | Feel |
|---|---|
| **Violet dusk** (default) | Calm violet paired with electric blue (a deeper blue in light mode), on warm neutrals |
| **Sunset heat** | Terracotta red paired with violet; warm and bold, with a cool surprise |
| **Electric blue** | Bright, confident blue |
| **Neon night** | Violet with a lime accent; made for dark mode |
| **Indigo & olive** | Earthy, editorial |
| **Blue & orange** | Classic opposites, high energy |
| **Solar** *(new, 2026-12-04)* | Magenta with a hot orange accent on deep violet; glowing and bold. |
| **Bluechip** *(new)* | Icy steel blues on near-black; calm, serious fintech |
| **Ember** *(new)* | Warm greige and black with burnt orange, paired with a soft lilac; grown-up and warm |

**White is part of every theme** (2026-12-18): in light mode the page, cards, menus and dialogs are pure white, and each theme brings its own colour through primary, accent and text. Cards stand out with an outline or a shadow, not a tint.

Each palette decides which of its hues is **primary** (main actions) and which is **accent** (the warm opposite), in `tokens/source/palettes.json`. Each has a **light** and a **dark** mode, designed separately rather than inverted.

**Status colors are made per palette.** Success, warning, error and info keep their meaning (error is always a red, success a green…) but each palette gets its own version:
- they **lean a little toward the palette's main color** (at most 20°, never leaving their color family: error stays between red and crimson, warning between orange and amber-yellow, success between yellow-green and teal, info between cyan-blue and blue), so they feel part of the same family;
- they take on its **energy**: a vivid palette gets vivid status colors, a calm one calmer (strength ×0.7 to ×1.3);
- they **step away from look-alikes**: if a status color is close to the palette's main or accent color, it moves inside its own color family (Sunset heat's error moves toward crimson so it doesn't look like the main button; Blue & orange's warning moves toward yellow so it doesn't look like the orange accent).

**Each palette also has a status style**, its character (`"statusStyle"` in `tokens/source/palettes.json`):
- **Classic**: clear, familiar colors that lean toward the palette.
- **Neon**: electric lime, laser yellow, hot red and cyan, pushed to the brightest each hue can be on screen. Strongest in dark mode: in light mode, bright fills on white would be too faint to see, so the contrast check darkens them.
- **Soft**: gentle and powdery.
- **Earthy**: olive, ochre, brick and slate; deeper and less saturated.

Neon night uses **Neon**; the others use **Classic** until you choose. Every palette in every style, side by side: [`tokens/preview/status-styles.html`](/tokens/preview/status-styles.html).

**Override any of them** in `tokens/source/palettes.json`, inside the palette: `"status": { "error": "#B3261E" }` keeps that exact color, `"status": { "error": { "hue": 12, "chroma": 0.2 } }` sets the hue and strength. Contrast is still checked and fixed automatically. Status never relies on color alone: always add an icon or a word.

<div data-specimen="status-palettes"></div>

**Adding a palette:** add it to `tokens/source/palettes.json` and run `npm run build`. Scales, roles, contrast fixes and the report are generated.

## Naming
`color / what you're coloring / role`, e.g. `color/background/primary-hover`. In code: `var(--color-background-primary-hover)`. In the app: `theme.color.background['primary-hover']`. Full rules: `tokens/NAMING.md`.

## On a page
Rules for case studies and landing pages.
- **One theme per page.** The theme is the case study's mood, picked per project.
- **One accent, used for emphasis only:** the point of a headline, the highlighted stat, the active chapter. The references that feel the most confident (Luma, Keel, W.Sender) use exactly one.
- **Bands:** a dark band (the Hero stage, an Inverse section) is a strong punctuation mark. Use **2–3 per page at most**: hero, maybe one mid-page moment, and the ending.
