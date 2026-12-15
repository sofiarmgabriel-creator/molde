# Card

*Molecule · Platform type: **Reshape** (less padding on phones; cards stack in one column) · Status: draft 1 (2026-12-03)*

A container for **one subject**: a transaction summary, a case study, an account. It groups related things so they read as one.

## Variants
| Variant | Looks | Use |
|---|---|---|
| **Outlined** (default) | `background/surface` + 1px `border/subtle` | Most cards; calm and clear in light and dark |
| **Elevated** | `background/surface` + elevation 1 | When cards sit on a busy or patterned background |
| **Filled** | `background/subtle`, no edge | Low-emphasis groups inside a page or another card |
| **Highlight** (2026-12-03) | `background/primary-subtle`, all text `text/on-primary-subtle` | The **one** card that sums things up: an order or payment summary, a total. At most one per screen |

### Bold cards (2026-12-04)
For moments that should stand out: a balance, a goal, a promotion. They come from the card directions exploration (`docs/scenarios/card-directions.html`). The **Object** direction (C) was left out.

| Variant | Looks | Use |
|---|---|---|
| **Glow** | The theme's material, with soft light from the primary and accent in the right corners | A hero card at the top of a screen: total balance, a new feature. Bold without any images |
| **Tinted** | A pale wash of the primary (or accent) fading into the surface; all text in the matching "on" color | A **grid of numbers** (income, spending, steps). Alternate Primary and Accent from card to card |
| **Inverse** | `background/inverse`: dark on a light page, light on a dark page | The **one** card that matters most on a screen: a budget alert, a quick action. At most one per screen |
| **Photo** | A full-bleed photo with a dark fade; white text at the bottom; dark in every mode | Emotional, personal moments: a savings goal, a trip, a new card on its way. Needs real photos that fit the brand |

**Parameters you can turn on (any variant):**
- **Color** (`data-tone="accent"`, app `tone="accent"`): Glow, Tinted and Highlight use the accent instead of the primary.
- **Big number** (`ds-card__value`, app `value`): one figure in the display font, the thing the card is about.
- **Icon tile** (`ds-card__icon`, app `icon`): a small raised square with one icon, top-left. Pairs well with Tinted.
- **Photo** (`ds-card__bg`, app `image`): the picture behind a Photo card. It's decorative (`alt=""`); the title says what the card is about.

**Rules for bold cards**
- One bold card per group catches the eye; a screen of bold cards shouts. Mix them with calm Outlined cards. Tinted is the exception: a grid of Tinted cards works.
- Glow: keep text on the left, where the light is softest.
- Photo: pick photos with a calm area at the bottom; don't put a Photo card's image on top as well (no `ds-card__media`).
- Tinted, Inverse and Photo recolor everything inside (text, lines, Secondary and Ghost buttons), so contrast holds in every theme. Primary and Accent buttons keep their own colors; on Inverse, Accent stands out best.

Corners use `radius/card`, so they follow the theme's roundness. The theme's **surface style** (glass, clay, soft…) gives cards their material, without any change to the component.

## Anatomy
Optional **media** at the top (image, edge to edge) · **header**: title (`heading-sm`; in cards narrower than 360px it steps down to `heading-xs` on its own, so long titles in a grid of three or on a phone stay at two lines) and subtitle (`body-sm`, secondary), with an optional trailing action (a ⋯ Menu) · **body** · optional **footer**: the place for the card's actions. The footer *is* an actions group (same rules as everywhere: same size, most important on the right, stacked on phones), with an optional short note on the left (`ds-actions__info`, like a total) and an optional line above it (`data-divider`).

## Specs
- Padding 24px on desktop, 16px on phones; 16px between sections.
- **Clickable card** (the whole card opens something): hover lifts it (elevation 2), pressing gives a gentle liquid squash, keyboard focus shows the focus ring around the card. Buttons inside it keep working on their own.
- Media keeps its aspect ratio (16:9 by default) and takes the card's top corners.

## Usage
- One subject per card. If it needs two titles, it's two cards.
- A clickable card has **one** destination; extra actions inside it (a ⋯ menu, a button) do their own thing.
- Don't put cards inside cards; use a Filled card or a List inside instead.
- Keep cards in a grid the same height per row (cut long text with Text's Lines).

## Accessibility
- A clickable card is built around a real link or button (its title), stretched over the card, so screen readers hear "Trip to Lisbon, link" instead of every word in the card.
- Inner buttons sit above that link, so they stay reachable by mouse, touch and keyboard.
- Titles are real headings (level set by the page), so cards appear in the page outline.

## Files
Web [`components/web/containers/card.css`](../web/containers/card.css) · App [`components/native/Card.tsx`](../native/Card.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: 3 variants, media, header, body, footer, clickable card with hover, press and focus
- [x] Bold cards (2026-12-04): Glow, Tinted, Inverse, Photo; accent color, big number, icon tile. App type-checked, not yet run on a phone
- [ ] Selectable card (pick one plan, like a big radio): when a scenario needs it
- [ ] Figma paused · [ ] real phone and screen reader test
