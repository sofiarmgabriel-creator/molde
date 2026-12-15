# Select

*Molecule · Platform type: **Swap** (a dropdown on desktop, a bottom sheet on phones) · Status: draft 1 (2026-12-02)*

A field people open to **pick one option from a list**: country, currency, account. It looks like an Input with a ▾ and shows the chosen option once picked.

## Anatomy
Inside a **Form field** (label, hint, error) · the field: the chosen option (or a placeholder) and a ▾ · the **panel** that opens: a list of options, each with an optional icon and a hint on the right ("EUR"), and a ✓ on the chosen one.

## Specs
| Part | Looks |
|---|---|
| Field | Same as Input: heights 32 / 40 / 48 desktop, 40 / 48 / 56 mobile, `border/strong` outline, the ▾ turns when open |
| Panel | `background/surface-raised`, `border/subtle` edge, elevation 3, corners follow the theme (capped so pill themes stay readable). As wide as the field, at least 200px |
| Option | 40px tall (48 on phones), `body-md`. Hover / keyboard focus: `background/hover`. Chosen: semibold with a ✓ |
| Phones | The panel becomes a **bottom sheet** with the label as its title, and 48px rows |

**Motion:** the panel drips open from the field (a quick stretch down with the liquid easing, 200ms) and fades away when closed. Reduced motion: it just fades.

**Opens up when there's no room below**, and scrolls when there are many options.

## States
Default · hover · focus · open · error (`border/error`, message from Form field) · disabled.

## Usage
- **Select or Radio?** Radio for 2–5 options people should see at once; Select for longer lists, or when space is tight.
- **Select or Menu?** Select *chooses a value* that stays shown in the field; Menu *does an action* (Edit, Delete) and nothing stays selected.
- Order options in a way people expect: alphabetical, by size, or most common first.
- Use a placeholder that says what to do ("Choose a currency"), and pre-select only when there's a safe, common default.
- Over ~15 options, add search (coming with **Search**).
- Need native behavior only? A plain `<select class="ds-input__field">` inside a `.ds-input` gets the same look and opens the phone's own picker.

## Accessibility
- The field is a combobox button (`role="combobox"`, `aria-haspopup="listbox"`), the panel a `listbox` with `option`s; the chosen one has `aria-selected`.
- **Keyboard:** Enter, Space or ↓ opens · ↑ ↓ move · Home / End jump · typing a letter jumps to the option starting with it · Enter picks · Esc closes and keeps the old value · Tab closes.
- The label is read with the field; the chosen value is read as the field's value.
- On phones the sheet traps focus while open and returns it to the field when closed.

## Files
- Web: [`components/web/forms/popover.css`](../web/forms/popover.css) (shared with Menu), [`popover.js`](../web/forms/popover.js)
- App: [`components/native/Select.tsx`](../native/Select.tsx) (a bottom sheet)
- Figma: paused

## Definition of Done (2026-12-02)
- [x] Web: field, panel, options with icon/hint/check, keyboard, typeahead, flip up, bottom sheet on phones, Form field states
- [x] App: field + bottom sheet, type-checked
- [ ] Search inside (with Search) · [ ] picking several (multi-select) when needed
- [ ] Figma: paused · [ ] real phone and screen reader test
