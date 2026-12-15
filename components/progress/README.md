# Progress

*Atom (bar) and Molecule (steps) · Platform type: **Same** · Status: draft 1 (2026-12-03)*

Shows **how far** something has got. Two kinds:

| Kind | Use |
|---|---|
| **Progress bar** | A task or an amount: uploading a file (64%), a savings goal (€640 of €1,000), spending against a budget |
| **Steps** | Where people are in a short flow: "Recipient → Amount → Review" |

For short waits with no known length, use a **Spinner**; for content that's loading, a **Skeleton**.

## Progress bar
- Track `background/subtle`, fill `background/primary` (or a tone: success, warning, error), rounded ends. 4px (default) or 8px thick.
- Optional label above ("Groceries") and value on the right ("€420 of €500"), in tabular numbers.
- **Determinate:** the fill **flows** to its new value with the liquid easing.
- **Indeterminate** (unknown length): a drop of color flows across the track, stretching as it moves. Reduced motion: a gentle pulse.
- Tones say something about the value (over budget = error); the value text always says it too.

## Steps
- A row of segments or numbered dots with optional labels. **Done** steps show a ✓ in `background/primary`; the **current** one is outlined and its label semibold; the rest are `border/strong`.
- Compact version: segments only plus "Step 2 of 3" text (phones).
- Steps can link back to finished steps; never forward past the current one.

## Usage
- **When to show Steps** (decided 2026-12-03): only for flows of **3–5 steps**, where knowing what's left helps people decide to keep going. If a flow needs more, it probably needs to be shorter.
- **Two steps don't need Steps:** "Step 1 of 2" under the title in the Header is enough.
- **No separate Review step when a summary is always visible.** On desktop, a summary card next to the form *is* the review, so the last form step sends. On phones there's no room for it, so the Review step comes back. The same flow can be 2 steps on desktop and 3 on phones, and that's fine (Reshape).
- **Steps disappear when the flow ends.** Prefer a Success toast to a success screen; if there is a result page, it has no Steps.
- **Steps and buttons stay in place.** Steps sit at the top of the flow and the buttons in one footer at the bottom; neither moves while people go from step to step. See Button → "Buttons in a flow with steps".
- **Warnings belong to the step where the choice is made.** "Instant transfers can't be cancelled" goes right under the Speed choice, not on a later step.
- Labels are nouns: "Recipient, Amount, Review".
- Progress bars for budgets: say the number, and what happens when it's over.

## Accessibility
- The bar is a `progressbar` with its value (`aria-valuenow`, and `aria-valuetext` like "€420 of €500") and a name (its label).
- Indeterminate bars have no value and say "Loading".
- Steps are an ordered list; the current step has `aria-current="step"`, and finished ones say "completed" to screen readers.

## Files
Web [`components/web/atoms/progress.css`](../web/atoms/progress.css) · App [`components/native/Progress.tsx`](../native/Progress.tsx) (`ProgressBar`, `Steps`) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: bar (determinate, indeterminate, tones, sizes, label and value), steps (labels, compact, done/current/todo)
- [ ] Figma paused · [ ] real phone and screen reader test
