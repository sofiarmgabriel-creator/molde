# Input & Textarea

*Atom · Platform type: **Reshape** (mobile: taller, and always 16px text) · Status: draft 1 (2026-12-02)*

A box people type into. **Input** is one line (name, amount, email); **Textarea** is several lines (a message, a note) and grows as people type.

An input is never used alone: it always sits in a **Form field**, which adds the visible label, the hint and the error message.

## Anatomy
Outline box · optional **leading icon** (🔍 search, ✉ email) · optional **prefix/suffix** text (€, kg, .com) · the text · optional **trailing action** (an Icon button: clear, show password).

## Sizes
| Size | Desktop | Mobile | Text |
|---|---|---|---|
| Small | 32 | 40 | body-sm on desktop |
| **Medium** (default) | 40 | 48 | body-md |
| Large | 48 | 56 | body-md |

Same heights as Button, so an input and a button sit perfectly in a row. **On mobile the text is always at least 16px**: below that, iPhones zoom the whole page when you tap the field.

## States
| State | Looks |
|---|---|
| Default | Surface fill, 1.5px `border/strong` outline (passes 3:1, so the box is always visible) |
| Hover *(desktop)* | Outline turns `text/secondary` |
| Focus | The system focus ring (3px, with a gap), same as buttons |
| Error | Outline `border/error`. The message, with its warning icon, comes from **Form field**, so the error shows as outline + icon + words. Errors appear only after the person acts, never on an untouched field |
| Disabled | `background/subtle` fill, `border/subtle` outline, `text/disabled`. Can't be focused |
| Read-only | `background/subtle` fill, no outline. Can be focused and copied |

**Placeholder** text (`text/secondary`) is only an example of the format ("e.g. PT50 0002…"). Never use it as the label: it disappears when people type.

**Shape:** follows the theme's roundness. Textarea caps at the card radius, so it doesn't become a pill, and its padding grows with its corners (12×8 in round themes, about 19×14 in pill) so the first and last lines never touch the curve.

## Usage
- Always a visible label above the field. Never use the placeholder as the label: it disappears when people type.
- Size the field to the expected answer (a postcode field is short, an address field is wide), so people know what to type.
- Use prefix/suffix for units (€, kg, .com) instead of asking people to type them.
- Show errors only after people act (leaving the field or pressing submit), never on an untouched field, and clear them as soon as they're fixed.
- Textarea for anything that may need more than one line (a note, a message).

## Accessibility
- Always a visible label, linked to the input (`<label for>` on web, `accessibilityLabel` on the app).
- Errors: `aria-invalid` + message linked with `aria-describedby` (Form field).
- The right keyboard: `type="email"`, `inputmode="decimal"`, `autocomplete="…"` on web, `keyboardType` / `textContentType` on the app.

## Files
- Web: [`components/web/forms/input.css`](../web/forms/input.css), preview `components/web/forms/preview.html`, `forms.js` (textarea growing in all browsers)
- App: [`components/native/Input.tsx`](../native/Input.tsx) (`<Input>` and `<Input multiline>`)
- Figma: paused

## Definition of Done (2026-12-02)
- [x] Web: sizes, icons, prefix/suffix, trailing action, every state, textarea that grows
- [x] App: same, type-checked
- [x] Form field (label, hint, error message): done 2026-12-02
- [ ] Figma: paused · [ ] real phone and screen reader test
