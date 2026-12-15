# Pagination

*Molecule · Platform type: **Swap** · Status: draft 1 (2026-12-03)*

Moves through long results one page at a time: search results, statements, tables. On phones, lists usually load more as you scroll; use Pagination there only when people need to find their way back to a page.

## Anatomy
**Previous** and **Next** (Icon buttons) · **page numbers**: the first, the last, the current with its neighbours, and … for the gaps, never more than 7 · on phones, **"Page 3 of 12"** replaces the numbers.

## Specs
- Pages: 40px squares (control size), `label`, tabular numbers. Current page: `background/primary` with `text/on-primary`.
- Hover `background/hover`, a small squash when pressed (off with Reduce motion).
- On the first or last page, Previous / Next stay in place but are disabled, so the layout doesn't jump.

## Usage
- Put it below the results, centered (or under a table, aligned to its end).
- Keep the page in the URL (`?page=3`), so people can share and go back.
- After changing page, move focus to the top of the results (or their heading).
- "Load more" (a secondary Button) is friendlier for feeds; Pagination is better when position matters.

## Accessibility
- A `nav` named "Pages"; the current page has `aria-current="page"`; each number is read as "Page 3".
- Previous / Next have names ("Previous page") and `rel="prev|next"`.
- Disabled ones use `aria-disabled="true"`, not removed, so the count of controls stays the same.

## Files
Web [`components/web/navigation/pagination.css`](../web/navigation/pagination.css), [`pagination.js`](../web/navigation/pagination.js) (`renderPagination`, `pageItems`) · App [`components/native/Pagination.tsx`](../native/Pagination.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: numbers with gaps, previous/next, disabled ends, phone status · used in Activity
- [ ] Figma paused · [ ] screen reader test
