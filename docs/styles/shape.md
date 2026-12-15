# Roundness

*Theme setting (roundness) · 4 presets*

How rounded corners are. Roundness is one of the strongest signals of a brand's personality, so it's a theme setting.

## Overview
Components never ask for a number; they ask for a **role**, and the theme's roundness preset decides the radius. Try **Roundness** in the **Style Controller**.

<div data-specimen="shape"></div>

| Preset | Feel | small · control · card · sheet |
|---|---|---|
| **Sharp** | Crisp, editorial, precise | 2 · 4 · 6 · 8 |
| **Soft** | Friendly but structured | 6 · 12 · 16 · 24 |
| **Round** (default) | Generous, calm, touchable | 8 · 16 · 24 · 32 |
| **Pill** | Fully rounded controls, the most playful | 12 · full · 32 · 40 |

## Roles
| Role | Used by |
|---|---|
| `radius/small` | Badges, tooltips, checkbox corners, small surfaces |
| `radius/control` | Buttons, inputs, tags, switches |
| `radius/card` | Cards, textareas, images |
| `radius/sheet` | Bottom sheets, modals, large panels |

**Shapes that never change:** radios and avatars of people are always circles; checkboxes never become circles (that would mean radio); a textarea stops at the card radius so it never becomes a pill.

## States
The shape that appears when you point at or press something is part of the component, so it follows the theme's **Roundness** too.

| What | Radius | Sharp → Pill |
|---|---|---|
| Buttons, icon buttons, ✕ close, toggles, header nav links, toast and alert actions | `radius/control` | square-ish → circle/pill |
| List row hover, press and selected in a plain list (page, side menu) | `radius/control` | like a button |
| List row hover, press and selected inside a card, dialog or sheet | `radius/card` **minus** 8px (never less than `radius/small`) | parallel to the card's corners |
| Tab hover (top corners only), breadcrumb links | `radius/small` | barely rounded → soft |
| A shape **inside** another (a tag's ×, a segment's thumb, a menu item in its panel) | outer radius **minus** the gap between them | always looks concentric |

- Never hard-code a circle (`radius/full`) for a hover. The only circles that stay circles are things that are round by nature: avatars, dots, radio buttons, spinners, progress tracks.
- Pill themes still get circles, because there `radius/control` *is* full.
- A hover **never touches or covers its container's outline**. Rows keep a 2px gap above and below, and in a card that runs edge to edge they're also pulled in 8px from the sides.
- The keyboard focus ring takes the same shape as the hover.
