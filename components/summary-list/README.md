# Summary list

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

Label → value pairs: the review step before sending money, a transaction's details, an order summary. Built on a real description list (`dl`), so the pairs stay paired for screen readers.

## Anatomy
**Row**: label (`body-sm`, secondary) and value (`label`, primary, aligned to the end) · optional **action** after the value ("Change") · optional **total** row, bigger and set apart by a stronger line.

## Variants
| Variant | When |
|---|---|
| **Side by side** (default) | Short values: amounts, dates, names |
| **Stacked** (`data-layout="stacked"`) | Long values (addresses, notes) or narrow columns |
| **With dividers** (`data-dividers`) | More than 4 rows, or inside a card |
| **Total** (`data-total` on the last row) | The amount that will actually be charged |

## Specs
- Rows: 8px top and bottom; 16px between label and value. Labels never take more than 45% of the width; long values wrap.
- Numbers use tabular figures so amounts line up.
- Total: `heading-sm`, a `border/default` line above it.
- Phones: same layout; switch to **stacked** if values are long.

## Usage
- Label = the question ("Arrives"), value = the answer ("Tomorrow"). Keep labels to one or two words.
- An empty value is an em dash (—), never blank.
- A "Change" action takes people back to the step where they set it; its accessible name says what changes ("Change fee").
- Use a Table instead when rows share several columns.

## Accessibility
- `dl` / `dt` / `dd`: screen readers announce "To: Ana Silva" as a pair. Each pair sits in a `div` (allowed in HTML).
- The total is part of the list, not only visual: it's read last, as the final answer.

## Files
Web [`components/web/content/summary.css`](../web/content/summary.css) · App [`components/native/Summary.tsx`](../native/Summary.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: side by side, stacked, dividers, action, total · used in Send money and Activity detail
- [ ] Figma paused · [ ] real phone and screen reader test
