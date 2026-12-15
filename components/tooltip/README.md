# Tooltip

*Molecule · Platform type: **Swap** (hover on desktop, long-press on phones) · Status: draft 1 (2026-12-03)*

A short label that appears when people point at or focus something whose meaning isn't written: mostly **Icon buttons** ("Share", "More options"), or text cut off with "…".

## Specs
- `background/inverse` with `text/inverse` (contrast-checked), `body-sm`, 4×8px padding, `radius/small`, at most 240px wide.
- Sits 8px **above** its trigger, or below when there's no room; stays inside the screen.
- **Timing:** appears after 500ms of pointing (so it doesn't flash while the mouse passes), **immediately** on keyboard focus. Moving to another nearby tooltip shows it straight away.
- **Motion:** fades and grows in from its trigger, 150ms. Reduced motion: fade only.

## Usage
- One short phrase, no full stop: "Share", "Copy IBAN".
- Only for things that already work without it: never put essential information, links or buttons inside a tooltip.
- Don't add tooltips to things with a visible label (a Button that says "Share" needs no tooltip saying "Share").
- **On phones** there's no hover: a long-press shows it for a moment. Don't rely on it there; prefer visible labels or a hint.

## Accessibility
- For an icon button, the tooltip shows the button's own name (its `aria-label`), so screen readers hear it once, not twice.
- For extra information, the tooltip is linked with `aria-describedby`.
- **Esc** hides it; pointing at the tooltip itself keeps it open (so people can read or magnify it); it never covers the thing it describes (WCAG 1.4.13).

## Files
Web [`components/web/messages/tooltip.css`](../web/messages/tooltip.css), `tooltip.js` · App [`components/native/Tooltip.tsx`](../native/Tooltip.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web: hover with delay, instant on focus, Esc, flip, hoverable, used by Icon button (`data-tooltip`)
- [x] App: long-press
- [ ] Figma paused · [ ] real phone and screen reader test
