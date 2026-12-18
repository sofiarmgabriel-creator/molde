# Tag

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

A keyword people **interact with**: a filter they turn on or off ("Food", "Travel"), or a chosen item they can remove ("Lisbon ✕"). If it only shows a status, it's a **Badge**.

## When to use
- **Use it for** a keyword people press or remove: a filter to turn on or off, or a chosen item they can remove.
- **Use [Badge](../badge/README.md) instead** for only showing a status.
- **Use [Segmented control](../segmented-control/README.md) instead** for exactly one option is always on.

## Kinds
| Kind | Behavior |
|---|---|
| **Filter** (toggle) | Press to select. Unselected = outline only. Selected = soft primary fill, a primary outline and a check before the label. If it has a leading icon, the check takes its place while selected |
| **Removable** | An ✕ at the end removes it. The ✕ is its own button: "Remove Lisbon" |
| **Static** | Just a keyword, e.g. on a case study. No hover |

## Looks
32px tall on desktop, 40px on mobile (with a 48px tap area). Filters: a `border/default` outline, no fill, until selected. Removable and static: `background/subtle` fill; shape follows the theme's roundness. States: hover, pressed (liquid squash), focus ring, selected, disabled. Optional leading icon.

## Usage
- **Tag or Badge?** Tag when people press or remove it; Badge when it only shows a status.
- **Tag or Segmented control?** Tags turn filters on and off, any number at once. When **exactly one** option is always on (Desktop or Phone, Page or Card), use a Segmented control.
- Filters in a row should all be the same kind (all toggles), with short one- or two-word labels.
- Show selected filters first, or keep a stable order, so things don't jump around while people choose.

## Accessibility
- Filters are toggle buttons (`aria-pressed` / `selected` state), so screen readers say "Food, selected".
- Selected isn't color alone: the check appears.
- Removing a tag moves keyboard focus to the next tag (or the field before it), so focus is never lost.
