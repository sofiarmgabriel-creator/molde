# Radio

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

Pick **exactly one** option from a short list (2–5) where seeing every option at once helps. For longer lists, use **Select** (Phase 5); for 2–4 options that switch a view, use **Segmented control**.

## Anatomy
A **Radio group**: the question (legend) with an optional hint below it, then its options. Each option: 20px circle · label · optional hint.

## States
| State | Looks | Motion |
|---|---|---|
| Unselected | Surface fill, 2px `border/strong` ring | — |
| Hover *(desktop)* | `background/hover` fill | Color fade |
| Selected | The ring fills in with `background/primary`, leaving a small dot of surface in the middle | **The ring flows inward like liquid** |
| Focus | System focus ring | Ring slides out |
| Error | `border/error` ring | — |
| Disabled | `background/disabled`, `text/disabled` label. A selected one keeps a `text/secondary` ring so it still reads as selected | None |

Always a circle, whatever the theme's roundness: the circle is what tells people "only one".

## Rules
- Usually pre-select the safest or most common option, so people can't skip the question by accident.
- Options are mutually exclusive and cover every case (add "Other" or "None" if needed).

## Accessibility
- Real radios in a fieldset with a legend (web), `radiogroup` + `radio` roles (app).
- Keyboard: Tab goes to the group, arrow keys move between options.
- Mobile: each row is at least 48px tall.

## Files
- Web: [`components/web/forms/choice.css`](../web/forms/choice.css) (shared with Checkbox)
- App: [`components/native/Radio.tsx`](../native/Radio.tsx) (`<RadioGroup>`)
- Figma: paused

## Definition of Done (2026-12-02)
- [x] Web and app: group with legend, every state, liquid fill, hints, 48px rows on mobile
- [ ] Figma: paused · [ ] real phone and screen reader test
