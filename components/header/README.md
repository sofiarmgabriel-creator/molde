# Header

*Organism · Platform type: **Reshape** (the website header's links move into a menu on phones) · Status: draft 1 (2026-12-03)*

The bar at the top of a screen: where you are, how to go back, and the main actions for that screen.

## Variants
| Variant | Looks | Use |
|---|---|---|
| **App** (default) | Back or menu button · title · actions on the right | Screens inside an app |
| **Large title** | A big title under the bar; when you scroll past it, it **flows up** into the bar | Top-level app screens (Home, Activity) |
| **Website** | Brand · navigation links (the current one underlined) · a call-to-action | Your portfolio and marketing pages. On phones the links move into a **menu** (a Drawer) |

## Specs
- 64px tall on desktop, 56 on phones; `background/page`; sticks to the top.
- A 1px `border/subtle` line appears **only once the page has scrolled**, so the header separates from content when it matters.
- Title: `heading-sm` (app), `heading-lg` for the large title. Actions are Icon buttons with tooltips (at most 3; more go into a ⋯ Menu).
- Website links: `label` text; the current page gets a 2px underline in `background/primary`.
- **Line up with the page grid:** set `--header-max-width` and `--header-padding-inline` to the grid's max width and margin, so the brand sits on column 1 and the last link ends on column 12.

## Usage
- One header per screen. The title says where people are, not what the app is called (except on the home of a website).
- Back (←) goes up one level; the menu (☰) opens navigation. Not both.
- Keep actions to the ones people need on this screen.

## Accessibility
- A `<header>` landmark; the title is the page's `h1`.
- Website navigation is a `<nav>` with `aria-current="page"` on the current link.
- The phone menu button says "Menu" and opens a Drawer that traps focus.

## Files
Web [`components/web/overlays/header.css`](../web/overlays/header.css), `header.js` (scroll line, large title) · App [`components/native/Header.tsx`](../native/Header.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: app, large title that flows into the bar, website with phone menu, scroll line
- [ ] Figma paused · [ ] real phone and screen reader test
