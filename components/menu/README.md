# Menu

*Molecule · Platform type: **Swap** (a dropdown on desktop, an action sheet on phones) · Status: draft 1 (2026-12-02)*

A list of **actions** that opens from a button or an icon button: "⋯ → Edit, Share, Delete", or "Sort by ▾". People pick one and it happens; nothing stays selected (except in an option group like Sort by).

## Anatomy
The trigger (a Button with ▾, or an Icon button like ⋯) · the panel: items with an optional icon, an optional hint on the right, dividers between groups, a group label, and a **destructive** item in red at the end.

## Specs
Same panel as **Select** (`background/surface-raised`, elevation 3, 200px minimum width).

| Item | Looks |
|---|---|
| Action | `body-md`, icon in `text/secondary`. Hover / keyboard focus: `background/hover` |
| Choice in a group (e.g. Sort by) | A ✓ on the current one (`menuitemradio`) |
| Destructive | `text/error` and its icon in red, always last, after a divider |
| Disabled | `text/disabled`, skipped by the keyboard |
| Divider | 1px `border/subtle` |
| Group label | `caption`, `text/secondary` |

**Phones:** the panel becomes an **action sheet** from the bottom, with 48px rows.

**Motion:** same as Select: it drips open from its button.

## Usage
- **Menu or Select?** Menu *does* something; Select *chooses a value*.
- Keep menus short (up to ~7 items) and group related actions with dividers.
- Destructive actions go last, and still ask for confirmation when they can't be undone.
- An icon-only trigger (⋯) needs a name for screen readers: "More options for Trip to Lisbon".

## Accessibility
- The trigger has `aria-haspopup="menu"` and `aria-expanded`; the panel is a `menu` with `menuitem`s.
- **Keyboard:** Enter, Space or ↓ opens on the first item, ↑ on the last · ↑ ↓ move · Home / End · typing a letter jumps · Enter runs the action · Esc closes · focus returns to the trigger.

## Files
- Web: [`components/web/forms/popover.css`](../web/forms/popover.css) (shared with Select), [`popover.js`](../web/forms/popover.js)
- App: [`components/native/Menu.tsx`](../native/Menu.tsx) (an action sheet)
- Figma: paused

## Definition of Done (2026-12-02)
- [x] Web: button or icon-button trigger, icons, hints, dividers, group label, radio choices, destructive, disabled, keyboard, action sheet on phones
- [x] App: action sheet, type-checked
- [ ] Submenus (only if needed) · [ ] Figma: paused · [ ] real phone and screen reader test

## When to use a ⋯ menu on a row
Only for 3 or more actions, or when the row has no room for icon buttons (phones). For 1–2 actions, show icon buttons on the row. See List item → Row actions.

## Never clipped
Menus open in the browser's top layer, so a card, a scrolling list or a glass blur can't cut them off.

## Destructive items
A destructive item (Delete, Remove) always uses `data-tone="danger"` (red), sits last, and has a divider above it.

## Alignment
A menu always lines up with an **edge** of the button that opens it, never somewhere in between:
- **Left edge** (default): the menu's left side lines up with the button's left side. Use it for buttons at the start of a row ("Sort by ▾").
- **Right edge** (`data-align="end"`): the menu's right side lines up with the button's right side. Use it for buttons at the end of a row, card or header (⋯, the account avatar).
- If the preferred edge doesn't fit on screen, it flips to the other edge. It opens below the button, or above when there's no room below, and grows from the corner it's attached to.
- On phones, menus become a bottom sheet, so alignment doesn't apply.
