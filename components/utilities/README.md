# Utilities: Visually hidden & Focus ring

*Status: 2026-12-02*

Two small helpers every component uses. They aren't components you place on a screen.

## Visually hidden
Text that **only screen readers hear**, e.g. "(opens in a new tab)" after an external link, or a heading for a section that's obvious visually. Web: `class="ds-visually-hidden"` (in `components/web/utilities.css`). App: not needed; use `accessibilityLabel` / `accessibilityHint`.

## Focus ring
Every interactive element shows the same ring when reached with the keyboard: **3px in `border/focus`, 2px away from the edge**, sliding out in 150ms. It follows the element's shape and roundness. It only appears for keyboard focus (`:focus-visible`), not on mouse clicks. Tokens: `focus-ring/width`, `focus-ring/offset`, `border/focus` (contrast-checked 3:1 in every theme). For custom elements, add `class="ds-focus-ring"`.
