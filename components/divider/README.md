# Divider

*Atom · Platform type: **Same** · Status: draft 1 (2026-12-02)*

A thin line that separates groups: list rows, sections, "or" between two options.

## When to use
- **Use it for** separating groups when space alone isn't enough: list rows, sections, "or" between two options.
- **Use [Card](../card/README.md) instead** for grouping things into one subject.

## Variants
- **Horizontal** (default) or **vertical** (between items in a row, e.g. a toolbar).
- **Strong**: a clearer break.
- **Inset**: starts after a leading avatar or icon in lists, so the line doesn't cut through them.
- **With a label**: "or" in the middle.

## Specs
| Variant | Looks |
|---|---|
| Default | 1px `border/subtle` |
| Strong | 1px `border/default` |
| Inset | Starts after an avatar (40px) plus its gap (12px) |
| Label | Caption text in `text/secondary`, lines on both sides |

## Usage
- Use space first; add a divider only when space alone isn't enough to show where one group ends.
- Don't put a divider at the very top or bottom of a card: the card's edge already does that.

## Accessibility
Decorative by default (hidden from screen readers). A divider between real sections of a page uses `<hr>` (`role="separator"`), so screen readers announce the break.
