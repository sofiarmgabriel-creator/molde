# Icons

*Theme setting (outline or filled) · Phosphor Icons, MIT*

Small symbols that help people recognise an action or a state faster. Icons support words; they rarely replace them.

## Overview
- **Source:** [Phosphor Icons](https://phosphoricons.com) (free, MIT), wrapped in our own Icon component so the library could be swapped later without touching screens.
- **Outline or filled is a theme setting.** Try **Icons** in the **Style Controller**. One icon can still override it, e.g. the selected tab in a tab bar.
- **No color of their own:** an icon takes the color of the text next to it, so it always matches its label in every theme.
- Simple glyphs (check, plus, x, minus, list, dots, link) use Phosphor's **bold** weight when filled, because their "fill" version is a solid square with the icon cut out.

<div data-specimen="icons"></div>

## Using icons
| Size | px | Use |
|---|---|---|
| sm | 16 | Small buttons, dense lists, captions |
| **md** (default) | 20 | Buttons, inputs, body text |
| lg | 24 | Navigation, tab bars, list leading icons |
| xl | 32 | Empty states, feature highlights |

- **Decorative** icons (next to a word that says the same thing) are hidden from screen readers.
- **An icon with no word next to it** must be an **Icon button**, which carries a name for screen readers. Never a bare icon.
- Never use color alone: an error icon is always paired with a message.
- Code: `<span class="ds-icon" data-icon="arrow-right" aria-hidden="true"></span>` · App: `<Icon name="arrow-right" />`

## Adding icons
1. Find the icon on phosphoricons.com and note its name, e.g. `shopping-cart`.
2. Add the name to `components/icon/icons.json`.
3. Run `npm run icons`. It updates the web, the app and the data for Figma in one go.
