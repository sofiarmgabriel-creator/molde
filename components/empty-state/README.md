# Empty state

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

What to show when there's nothing to show: nothing yet, nothing found, or it couldn't load. A good empty state says what will appear here and offers the next step.

## Kinds
| Kind | Example | Art | Action |
|---|---|---|---|
| **First use** | "No payments yet" | primary circle | The thing that fills it ("Send money") |
| **No results** | "Nothing matches 'xyz'" | neutral (`data-tone="neutral"`) | "Clear filters" |
| **Couldn't load** | "Can't load your activity" | error (`data-tone="error"`) | "Try again" |
| **All done** | "You're all caught up" | primary | None needed |

## Anatomy
**Art** (an icon in a 64px circle, or your own illustration up to 120px) · **title** (`heading-sm`) · **text** (one or two sentences, secondary) · **actions** (one primary, an optional secondary).

## Specs
- Centered, max 400px wide, 48px padding top and bottom. Small size (`data-size="sm"`, inside cards, lists and dropdowns): 48px art, 24px padding, label-size title.
- Fades and rises in gently when it appears (off with Reduce motion).

## Usage
- Title says what's missing in plain words; text says why or what will appear. No blame ("You haven't…"), no jokes in error states.
- Couldn't load: say what to do, not the error code.
- Don't show an empty state while loading: use Skeletons until you know it's empty.

## Accessibility
- The title is a real heading at the right level for the page.
- When results go from some to none after a search or filter, announce it (the Search component does this already).
- Illustrations are decorative (`alt=""`): the title and text carry the meaning.

## Files
Web [`components/web/content/empty.css`](../web/content/empty.css) · App [`components/native/EmptyState.tsx`](../native/EmptyState.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: four kinds, two sizes, icon or illustration · used in Activity (no results)
- [ ] On-brand illustrations per theme (a theme asset, later) · [ ] Figma paused · [ ] real phone and screen reader test
