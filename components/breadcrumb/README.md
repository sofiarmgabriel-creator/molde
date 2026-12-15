# Breadcrumb

*Molecule · Platform type: **Swap** · Status: draft 1 (2026-12-03) · web*

Shows where a page sits in a website ("Help › Payments › Refunds") and lets people go up a level. For sites with 3+ levels; apps use the Header's back button instead.

## Anatomy
Links to each parent, a › between them, and the **current page** as plain text (bold, not a link).

## Specs
- `body-sm`, secondary; current page primary, semibold. 32px tall hit area per link; long names cut with … after 24 characters.
- **Long trails** (5+ levels, `data-collapse`): first › … › last two.
- **Phones (Swap):** only the parent shows, as a back link "‹ Payments", with a 48px tap height.

## Usage
- Put it above the page title, never below.
- Use page titles as the names, so people recognise them.
- Don't use it for steps in a flow (that's Progress → Steps) or for history (that's the browser's back).

## Accessibility
- A `nav` named "Breadcrumb" with an ordered list; the current page has `aria-current="page"`.
- The › separators are drawn by CSS, so screen readers don't read them.

## Files
Web [`components/web/navigation/breadcrumb.css`](../web/navigation/breadcrumb.css) · App: use Header's back button · Figma paused

## Definition of Done (2026-12-03)
- [x] Web: default, collapsed, phone back link
- [ ] Figma paused · [ ] screen reader test
