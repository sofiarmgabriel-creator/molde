# Icon button

*Atom · Platform type: **Resize** (same design on desktop and mobile; only sizes change) · Status: draft 1 (2026-12-02)*

A button with only an icon: ✕ to close, ⋯ for more, ♡ to save. It's a **Button** in every way (types, states, liquid squash), just square and without a visible word.


## Variants
The same four as Button, with the same colors: **Primary · Accent · Secondary · Ghost**, plus the **Danger tone** on any of them for destructive actions (🗑 Remove).
**Ghost is the default**, because most icon buttons are quiet helpers next to other content. When to pick an icon button over a labelled one: Button → "Usage: which button, or a link?".

## Sizes
| Size | Desktop | Mobile | Icon |
|---|---|---|---|
| **Small** | 32×32 | 40×40 (tap area 48) | 16 |
| **Medium** (default) | 40×40 | 48×48 | 20 |
| **Large** | 48×48 | 56×56 | 24 |

**Shape follows the theme's roundness.** Sharp, soft and round themes give a rounded square; the pill theme gives a circle. No separate "circle" option, so shape stays a theme decision.

## States
Same as Button: default, hover, pressed (liquid squash), focus, disabled, loading.

**Selected (toggle), optional.** For on/off actions like ♡ save, ★ favourite, or a bold button in a text toolbar.
- Use it with **Ghost or Secondary** only.
- Selected = the icon switches to **filled** and gets a soft tint: `background/primary-subtle` · `text/on-primary-subtle`.
- The change is never color-only: the filled icon also shows it.

## Usage
- **Use it when** the icon is universally understood and space is tight: headers, toolbars, cards, tab bars.
- **Don't use it when** the action is rare, important or ambiguous. Use a Button with a label instead: words beat icons for clarity.
- Keep icon buttons in a row the same variant and size.
- A toggle (Selected) is for on/off actions like ♡ save; for choosing one of several options, use Segmented control (coming).

## Accessibility
- **A name is required.** There's no visible word, so every icon button has a hidden label read by screen readers ("Close", "More options", "Save"). In code it's a required property, so it can't be forgotten.
- The icon itself is decorative (hidden), since the button's name already says it.
- Toggles announce their state ("Save, selected") with `aria-pressed` on web and `accessibilityState.selected` on the app.
- Mobile: every icon button has a 48×48 tap area, even the small one.
- A **Tooltip** shows the name on hover and keyboard focus (add `data-tooltip`), and on long-press on phones.

## Files
- Web: [`components/web/icon-button/`](../web/icon-button/): `icon-button.css` (on top of `button.css`), `preview.html`. Uses `button.js` for the squash and loading
- App: [`components/native/IconButton.tsx`](../native/IconButton.tsx)
- Figma: paused for now. When it comes back, the plugin in `figma-plugins/icon-button/` builds it

## Definition of Done: where Icon button stands (2026-12-02)
- [x] Platform type: **Resize**
- [x] Web code: theme roles only, every Button state, plus Selected; reuses Button's behavior
- [x] App (React Native): type-checked, not yet run on a phone
- [x] A11y: required name, decorative icon, `aria-pressed` toggle, 48×48 tap area on mobile
- [ ] Figma: **paused** (free plan limits). A plugin that builds it is ready in `figma-plugins/icon-button/` for later
- [x] Tooltip on hover and focus (2026-12-03)
- [ ] Storybook + Code Connect: once Storybook is set up
- [ ] Not yet tested on a real phone or with a screen reader
