# Dialog

*Organism · Platform type: **Swap** (a centered dialog on desktop, a bottom sheet on phones) · Status: draft 1 (2026-12-03)*

A window **on top of the page** that needs an answer or a short task before people go back: confirming something serious, a small form, details that don't deserve a page.

## Variants
| Variant | Desktop | Phones | Use |
|---|---|---|---|
| **Dialog** (default) | Centered, 560px wide (400 small, 720 large) | **Bottom sheet**, full width, slides up | Confirmations, short forms |
| **Drawer** | A panel from the right edge, full height | Same, from the right | Navigation menus, filters, long side content |
| **Fullscreen** (added 2026-12-04) | Fills the whole window, no corners | Same | A task that needs the whole screen: a demo or prototype, a long form. Same header with the ✕; Esc still closes |

## Anatomy
**Header** · **body** (scrolls if long) · **footer** with the actions.

**Header** (changed 2026-12-04). It works like the Card's header: a titles group with an icon button at the end.
- **Row 1: icon · title · ✕**, all on one line. The icon and the ✕ line up with the title's first line.
  - The **icon** is optional: a tone-colored circle, 40px, for confirmations.
  - The **title** is `heading-sm`.
  - The **✕** closes the dialog. It is standard on every dialog.
- **Row 2: description**, optional. One short line in `body-sm`, secondary color, starting under the title. It says what the dialog is about or what happens next ("Closing can't be undone"). Longer text goes in the body.
- Without an icon, the title and description start at the left edge.
- On phones the bottom sheet uses the same header.

**Footer:** It's the same footer as the Card's: an actions group with the same rules (most important on the right; on phones stacked full width, main action on top). Destructive confirmations use Primary + Danger.

## Specs
- `background/surface-raised`, elevation 5, `radius/sheet` (capped at 28px); the page behind dims (`background/inverse` at 40%).
- **Motion:** the dialog **grows in** from slightly below (250ms, liquid easing); the sheet **slides up** with the theme's spring feel; the drawer slides in from the side. Closing reverses it, faster. Reduced motion: fade only.
- Body scrolls when content is long; title and actions stay put.
- **Header spacing:** the icon and the ✕ line up with the title's **first line**, so a two-line title never pushes it to the middle. A 16px gap (`space/stack-md`) separates the header from the content.

## Usage
- **Ask a clear question, answer with verbs:** "Close your account?" → "Keep account" / "Close account", not "OK / Cancel".
- **Destructive confirmations:** a Destructive button for the dangerous action, and the **safe action gets the focus**, so Enter never destroys by accident.
- **Every dialog has a ✕.** It does the same as the safe button ("Keep account", "Cancel"), so it's never a hidden way to confirm.
- **Description or body?** The description is a single line that frames the title. Details, numbers and forms go in the body.
- Don't put dialogs on top of dialogs. Don't use them for information people need while working (use an Alert or a page).
- Keep forms in dialogs short (1–4 fields). Longer tasks deserve a page.

## Accessibility
- Built on the browser's own `<dialog>`: it **traps focus**, makes the page behind inert for screen readers, and closes with **Esc**.
- Focus moves into the dialog when it opens (to the safest useful control) and **returns to the button that opened it** when it closes.
- The title names the dialog (`aria-labelledby`), and the description is read right after it (`aria-describedby`). The ✕ is named "Close".
- Clicking the dimmed page closes it, unless it's a destructive confirmation (then only the buttons do).

## Files
Web [`components/web/overlays/dialog.css`](../web/overlays/dialog.css), `dialog.js` (`openDialog`, `closeDialog`) · App [`components/native/Dialog.tsx`](../native/Dialog.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: dialog, bottom sheet on phones, drawer, icon, scrolling body, actions, focus in/out, Esc, backdrop
- [x] 2026-12-04: header with icon · title · ✕ on one line, optional description, ✕ standard
- [x] 2026-12-04: Fullscreen variant (web `data-variant="fullscreen"`, app `fullscreen`)
- [ ] Figma paused · [ ] real phone and screen reader test
