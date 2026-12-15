# Form field

*Molecule · Platform type: **Reshape** (follows its control) · Status: draft 1 (2026-12-02)*

Everything around a control that helps people fill it in: the **label**, a **hint**, an **error message** and, for limited text, a **counter**. It wraps an Input, a Textarea, a Select, or a group of checkboxes.

## Anatomy
Label (and "(optional)") · the control · below it, the hint **or** the error message, and the counter on the right.

## Specs
| Part | Looks |
|---|---|
| Label | `label` type, `text/primary`, 4px above the control |
| "(optional)" | `body-sm`, `text/secondary`, next to the label |
| Hint | `body-sm`, `text/secondary`, 4px below the control |
| Error | `body-sm`, `text/error`, with a warning icon. It **replaces the hint** while it's showing, so the space doesn't jump twice |
| Counter | `caption`, tabular numbers, right-aligned: "12/140". Turns `text/error` when over the limit |

**Motion:** an error slides in 4px and fades in (150ms). With Reduce motion it just appears.

**The control shows the error too:** an Input's outline turns `border/error`, a checkbox's box `border/error`. So the error is shown three ways: outline, icon and words. Never color alone.

## Usage
- **Every control has a visible label.** Placeholders are examples, never labels.
- **Mark the optional fields, not the required ones:** most fields in a good form are required, so "(optional)" is the exception worth pointing out. No asterisks.
- **Hints say what's expected before people type:** the format ("25 characters, starting with PT50"), or why we ask ("We'll send receipts here").
- **When errors appear** (the rule from the plan):
  - Only after the person acts: when they **leave a field they typed in**, or **press submit**. Never on an untouched field.
  - On submit, the first field with an error gets the focus.
  - The error **clears as soon as it's fixed**, while typing. People don't have to leave the field again to see it's right.
- **Error messages say how to fix it**, in plain words: "Enter an email like name@example.com", not "Invalid input".
- **Spacing:** related fields 16px apart, unrelated sections 32px, the buttons 32px below the last field. Use `ds-form`, `ds-form__section` and `ds-form__row` (full table in Styles → Spacing).
- **The main button waits for the required fields** (decided 2026-12-03): until every required field is filled, the Next / Review / Send button looks disabled (`aria-disabled="true"`). It stays focusable, and pressing it shows what's missing (errors on the empty fields, focus on the first), so nobody is left wondering why it doesn't work. Optional fields never block it.

## Accessibility
- The label is linked to the control (`<label for>`), and the hint and error are linked with `aria-describedby`, so screen readers read them with the field.
- An error sets `aria-invalid="true"` on the control. When errors appear after submit, the first one is focused, so it's announced.
- Groups of checkboxes or radios use a `<fieldset>` with the label as `<legend>`.
- The counter is shown, and also read out when people are close to the limit.

## Files
- Web: [`components/web/forms/field.css`](../web/forms/field.css) and `field.js` (error timing, counter, submit check), in the Form controls preview and the sandbox
- App: [`components/native/FormField.tsx`](../native/FormField.tsx)
- Figma: paused

## Definition of Done (2026-12-02)
- [x] Web + app: label, optional, hint, error with icon, counter, groups (fieldset)
- [x] Error timing from the plan's rule: after leaving a touched field or on submit, cleared while fixing, first error focused
- [ ] Figma: paused · [ ] real phone and screen reader test
