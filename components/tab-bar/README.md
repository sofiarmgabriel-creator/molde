# Tab bar

*Organism · Platform type: **Swap** (phones: bottom tab bar; desktop: side navigation made of List items) · Status: draft 1 (2026-12-03)*

The bar at the bottom of a phone app that moves between its **3–5 main sections**: Home, Activity, Cards, Settings.

## Specs
- Fixed to the bottom, `background/surface`, a `border/subtle` line on top, plus the phone's safe area.
- Each item: an icon (24px) and a short label (`caption`). The current one: a `background/primary-subtle` **pill** behind a **filled** icon, label in `text/primary`, semibold.
- **Motion:** the pill grows in from the center when you switch (the liquid squash). Reduced motion: it just appears.
- Optional count Badge on an icon (Activity 3).
- On desktop and tablets, use a **side navigation** instead: a List of link rows with the current one highlighted (see the Dashboard scenario). The Tab bar hides itself from 600px up.

## Usage
- 3 to 5 sections; always visible; same order everywhere.
- Labels are one short word. Icons alone aren't enough.
- It switches sections; it doesn't do actions (no "Send" button in the tab bar).

## Accessibility
- A `<nav>` with links; the current one has `aria-current="page"`.
- Each item is at least 48px tall; labels are always visible, so the icons never stand alone.

## Files
Web [`components/web/overlays/tabbar.css`](../web/overlays/tabbar.css) · App [`components/native/TabBar.tsx`](../native/TabBar.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: 3–5 items, filled icon + pill for current, count badge, safe area, hides on desktop
- [ ] Figma paused · [ ] real phone and screen reader test
