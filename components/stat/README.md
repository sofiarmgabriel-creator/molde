# Stat

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

One number that matters, with what it means and how it changed: a balance, a monthly total, a result on a landing page.

## Anatomy
**Label** ("Total balance") · **value** (tabular numbers, optional unit like "/mo") · optional **change**: a Badge with an arrow and the amount, plus **context** ("than last month").

## Variants
| Size | Value style | Use |
|---|---|---|
| `sm` | heading-sm | Dense dashboards, inside small cards |
| `md` (default) | heading-md | Most cards |
| `lg` | heading-lg | Landing pages, key results |
| `display` | display, 40–64px | The one hero number on a screen (a balance) |

Center alignment (`data-align="center"`) for landing pages; start alignment in apps. A row of stats: wrap them in `.ds-stats`.

## Specs
- 4px between label, value and change. The label sits **above** the value so people read what it is first.
- Change badge tones: **success** = good change, **error** = bad change, **neutral** = no judgment. Good isn't always "up": spending up is bad.
- Numbers that change count to the new value in 600ms (`animateStat`); with Reduce motion they just change.

## Usage
- One display-size stat per screen at most.
- Always say what the change compares to ("than last month"). A percentage alone means nothing.
- Round for scanning (€12.5k) only when the exact number lives one tap away.

## Accessibility
- The arrow icon is hidden; the badge text and context carry the meaning, and the tone is never the only signal ("2.4% more").
- Link the change to the value with `aria-describedby` so it's read right after the number.
- Counting animation: screen readers get only the final value. Don't make the value `aria-live` unless the change is something people are waiting for.

## Files
Web [`components/web/content/stat.css`](../web/content/stat.css), [`stat.js`](../web/content/stat.js) · App [`components/native/Stat.tsx`](../native/Stat.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: four sizes, center alignment, change badge, counting animation with reduced-motion fallback · used in Dashboard and Landing page
- [ ] Figma paused · [ ] real phone and screen reader test
