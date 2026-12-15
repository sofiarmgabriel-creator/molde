# Tabs

*Molecule · Platform type: **Reshape** (on phones they scroll sideways and can stick under the header) · Status: draft 1 (2026-12-03)*

Switch between **views of the same thing** without leaving the page: "Overview · Activity · Settings" for one account.

## Anatomy
A row of tabs (label, optional icon, optional count badge) · the **indicator**, a 3px line under the current tab · a divider under the row · the panel below.

## Specs
- Tabs are 48px tall, `label` text: `text/secondary`, the current one `text/primary`.
- The indicator is `background/primary`, rounded, as wide as the whole tab (the same width as its hover and pressed area), so the selected tab and the hover line up.
- **Motion (the wow detail):** when you switch, the indicator **flows** to the new tab like liquid: it first stretches to reach the new tab, then lets go of the old one (400ms with the theme's liquid easing). Reduced motion: it jumps.
- **Hover** `background/hover`; **pressed** a soft squash; **focus** the system focus ring inside the tab.
- **Fit:** tabs size to their labels and **scroll sideways** when they don't fit (the current tab scrolls into view). Option: stretch to fill the width (2–4 short tabs on phones).
- Optional count on a tab ("Activity 3") uses a small Badge.

## Usage
- **Tabs or Segmented control?** Tabs change **what content** you see (whole sections); Segmented control changes **how** the same content is shown (Week / Month) or picks one option in place.
- 2–6 tabs, one or two words each, nouns ("Activity", not "See activity").
- More than 6 sections? Don't add tabs: keep one page with an "On this page" contents list, or split it into pages in the navigation.
- Don't use tabs for steps in a process (use a stepper), or to navigate to other pages (use navigation).
- Keep the order stable; don't hide or add tabs as people use the page.

## Accessibility
- `tablist` with `tab`s, each controlling a `tabpanel`; the current tab has `aria-selected="true"`.
- **Keyboard:** Tab reaches the current tab, ← → move between tabs and show them, Home / End jump, Tab again goes into the panel.
- The panel is labelled by its tab.

## Files
Web [`components/web/navigation/tabs.css`](../web/navigation/tabs.css), `tabs.js` · App [`components/native/Tabs.tsx`](../native/Tabs.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: labels, icons, counts, liquid indicator, scroll or fill, keyboard
- [ ] Figma paused · [ ] real phone and screen reader test
