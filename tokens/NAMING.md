# How tokens are named

Two layers, two rules.

## 1. Primitives: what the color *is*
`color / palette / hue / step`

- `color/neon-night/lime/300`
- `color/sunset-heat/terracotta/500`
- `color/feedback/red/600`, shared by every palette

Steps go from **50** (lightest) to **950** (darkest). Primitives are hidden from Figma's color pickers on purpose, because designs never use them directly.

## 2. Theme: what the color is *for*
`color / what you're coloring / role`

| Group | Use it for | Roles |
|---|---|---|
| **background** | Any fill | page, subtle, surface, surface-raised, inverse · primary (+ hover, pressed, subtle) · accent (+ hover, pressed, subtle) · success, warning, error, info (+ subtle) · disabled |
| **text** | Text and icons | primary, secondary, disabled, inverse, link · on-primary, on-accent… · success, warning, error, info |
| **border** | Strokes | subtle, default, strong, focus, error |

**One rule to remember:** `text/on-X` is the text color for anything sitting on `background/X`. For example, a primary button has `background/primary` as its fill and `text/on-primary` as its label.

Spacing and corners follow the same idea: `space/inset/md`, `space/stack/lg`, `radius/card`.

## Which palette does which job
Each palette decides which of its hues is **primary** (main actions) and which is **accent** (the warm opposite). This lives in `tokens/source/palettes.json`. For example, in Neon night, primary is violet and accent is lime.

In code, every Theme role has the same name as a CSS variable, for example `var(--color-background-primary)`.
