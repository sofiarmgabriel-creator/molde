# Badge

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

A small, **non-interactive** label that shows a status or a count: "Paid", "Pending", "New", "3". If people can press it or remove it, it's a **Tag**.

## Tones × emphasis
| Tone | Subtle (default) | Strong |
|---|---|---|
| **Neutral** | `background/subtle` · `text/primary` | `background/inverse` · `text/inverse` |
| **Primary** | `primary-subtle` · `on-primary-subtle` | `primary` · `on-primary` |
| **Accent** | `accent-subtle` · `on-accent-subtle` | `accent` · `on-accent` |
| **Success · Warning · Error · Info** | `<tone>-subtle` · `text/<tone>` | `<tone>` · `on-<tone>` |

Every pair is contrast-checked (4.5) in all 12 themes. Use **subtle** in lists and tables (calm); **strong** for one thing that must catch the eye.

## Options
- **Sizes:** sm (20px tall, caption text) and md (24px, label text).
- **Dot** before the text, or an **icon** (e.g. ✓ for Paid).
- **Count on an icon:** a strong badge pinned to the top corner of an Icon button (🔔 3). With no number it becomes a small dot ("something new"). Numbers above 99 show "99+".

## Content
One or two words, sentence case. Status badges always carry a word, not just a color ("Failed", not a red dot), so color is never the only signal.

## Accessibility
- Plain text, read in place. A count on an icon button is added to the button's name ("Notifications, 3 new"), so the badge itself is hidden from screen readers.
- Shape follows the theme's roundness (small radius).

## Files
Web `components/web/atoms/badge.css` · App `components/native/Badge.tsx` · Figma paused · preview **Small atoms**

## Definition of Done (2026-12-02)
- [x] Web + app: 7 tones × 2 emphases, 2 sizes, dot, icon, count on icon button
- [ ] Figma: paused · [ ] real phone and screen reader test
