# Checkbox

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

Pick **any number** of options, or confirm one thing ("I accept the terms"). Changes take effect when the form is sent. For something that happens **immediately** (notifications on/off), use a **Switch**.

## Anatomy
20px box · label (body-md) · optional hint below the label (body-sm, `text/secondary`). The whole row is clickable.

## States
| State | Looks | Motion |
|---|---|---|
| Unchecked | Surface fill, 2px `border/strong` outline | — |
| Hover *(desktop)* | `background/hover` fill | Color fade |
| Pressed | Squashes like a drop, same as Button | Liquid squash |
| Checked | `background/primary` fill, check in `text/on-primary` | **The check draws itself** |
| Indeterminate | Same fill with a dash: "some of the items below are checked" | The dash draws itself |
| Focus | System focus ring around the box | Ring slides out |
| Error | `border/error` outline (message from Form field) | — |
| Disabled | `background/disabled` box, `text/disabled` label. The check or dash uses `text/secondary` so the checked state stays readable (5:1+) | None |

**Shape:** corners follow the theme's roundness, but never become a circle, because a circle means radio.

## Usage
- **Checkbox or Switch?** Checkbox when the choice applies after pressing "Save" or "Continue"; Switch when it applies immediately.
- **Checkbox or Radio?** Checkbox for any number of options (including none); Radio for exactly one.
- Write labels as positive statements ("Email me receipts", not "Don't email me").
- A single checkbox for consent ("I accept the terms") is never pre-checked.

## Accessibility
- A real checkbox underneath (`<input type="checkbox">` on web, `checkbox` role on the app), so keyboard (Space) and screen readers work.
- Mobile: each row is at least 48px tall to tap.
- Groups of checkboxes go in a fieldset with a legend (the question).
- Reduced motion: the check appears without drawing.

## Files
- Web: [`components/web/forms/choice.css`](../web/forms/choice.css) (shared with Radio)
- App: [`components/native/Checkbox.tsx`](../native/Checkbox.tsx)
- Figma: paused

## Definition of Done (2026-12-02)
- [x] Web and app: every state, self-drawing check, indeterminate, hint, 48px rows on mobile
- [ ] Figma: paused · [ ] real phone and screen reader test
