# Icon

*Atom · Platform type: **Same** (identical on desktop and mobile) · Status: draft 1 (2026-12-02)*

A small symbol that helps people recognise an action or a state faster. Icons support words; they rarely replace them.

## Source
**Phosphor Icons** (MIT, free), wrapped in our own Icon component so the library could be swapped later without touching screens.
The set the system ships is listed in [`icons.json`](icons.json) (45 icons today). **To add an icon:** find it on phosphoricons.com, add its name to `icons.json` and run `npm run icons`. This updates the web, the app and the data for Figma in one go.

## Styles
| Style | Looks | When |
|---|---|---|
| **Outline** (default) | Rounded 1.5px lines | Most UI |
| **Filled** | Solid shapes | A softer, bolder brand feel, or the "selected" item in a tab bar |

- **It's a theme setting.** One switch (`data-icon-style="outline|filled"`) changes every icon at once. A single icon can still override it, which is useful for a selected tab.
- Simple line icons (check, plus, x, minus, list, dots, link) use Phosphor's **bold** version when filled. Their "fill" version is a solid square with the icon cut out, which reads as a different icon.

## Sizes
| Size | px | Use |
|---|---|---|
| sm | 16 | Small buttons, dense lists, inline with captions |
| **md** (default) | 20 | Buttons, inputs, body text |
| lg | 24 | Navigation, tab bars, list leading icons |
| xl | 32 | Empty states, feature highlights |

## Color
An icon **has no color of its own**. It takes the color of the text next to it, so it always matches its label in every theme and mode: white on a primary button, red in an error message. In Figma, the icon starts as `color/text/primary`; inside components it is bound to the same variable as the label.

## Accessibility
- **Decorative** icons (next to a word that says the same thing) are hidden from screen readers: `aria-hidden="true"`.
- **An icon with no word next to it** needs a text alternative. That's the job of *Icon button* (next component), never a bare icon.
- Never use color alone: an error icon is paired with a message.
- Windows high-contrast mode: icons switch to the system text color, so they never disappear.

## Files
- Web: [`components/web/icon/`](../web/icon/): `icon.css`, `preview.html`. Needs `build/web/icons.css` (generated)
- App: [`components/native/Icon.tsx`](../native/Icon.tsx), drawn with react-native-svg from `build/native/icons.js`. The app has no "color from the text", so components pass their label color
- Figma: **Icon** page, one component set per icon (`Icon/<name>`) with `Style = Outline | Filled`. Swap icons with the instance swap property
- Build script: `scripts/build-icons.mjs` (`npm run icons`)

## Definition of Done: where Icon stands (2026-12-02)
- [x] Platform type: **Same**
- [x] Figma: 45 component sets, Outline + Filled, scalable vectors, color bound to a variable, description on each
- [x] Web code: theme roles only (lint passes), 4 sizes, theme-wide style switch plus per-icon override
- [x] A11y: decorative by default, high-contrast fallback
- [x] Used inside Button (icon before / after)
- [x] App (React Native) component (2026-12-02). Type-checked; not yet run on a phone
- [ ] Storybook + Code Connect: once Storybook is set up
- [ ] Motion: none on purpose. Icons move only as part of a component (e.g. a check that draws itself)
