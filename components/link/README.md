# Link

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

A link **takes you somewhere**: another page, a section, a website. If it *does* something (save, send, delete), it's a **Button**, even if it looks like a link.

## Variants
| Variant | Looks | Use |
|---|---|---|
| **Inline** (default) | Underlined, in `text/link`, same size as the text around it | Inside sentences |
| **Standalone** | Label style, no underline until hover, optional arrow after it | On its own inside content: "Forgot your password?", "Read the case study" |

**Tone "inherit"**: an inline link inside colored text (an error message, a caption) takes that text's color and keeps the underline.

## Link or Ghost button?
- **Link**: inside a sentence, or a link that is part of the content (a footer list, breadcrumbs, "Forgot your password?").
- **Ghost button**: a standalone action in a card or section header, or next to other buttons: "See all →", "View details". It's still an `<a>` when it opens a page; it only *looks* like a button, so it gets the same tap area, hover shape and alignment as the other actions.
- **Button**: anything that *does* something (save, send, delete, play, open a dialog), even if a new page loads afterwards. Never write an action as a link.

The full decision guide, with every button variant, is in Button → "Usage: which button, or a link?".

## States
| State | What changes |
|---|---|
| Hover *(desktop)* | Underline gets thicker (standalone: underline appears) |
| Pressed | A soft tint behind it (`background/primary-subtle`) |
| Focus (keyboard) | The same 3px focus ring as buttons, with a gap |

## External links
Links that leave the site/app show a ↗ icon (`arrow-square-out`) and tell screen readers "(opens in a new tab)". On the app, they open in the browser.

## Content
- Say where it goes: "Read the pricing guide", never "click here" or "more". Screen-reader users often list links out of context.
- Keep inline links short: link the key words, not the whole sentence.

## Accessibility
- Inline links are **always underlined**, so they're never identified by color alone.
- Real `<a href>` on web (works with middle-click, "open in new tab", copy link); `link` role on the app.
- Mobile: standalone links get a 48px-tall tap area. Inline links inside a sentence are exempt (WCAG allows it), so keep them away from each other.

## Files
- Web: [`components/web/typography/link.css`](../web/typography/link.css)
- App: [`components/native/Link.tsx`](../native/Link.tsx)
- Figma: paused

## Definition of Done: where Link stands (2026-12-02)
- [x] Web: inline + standalone, inherit tone, hover, pressed, focus, external
- [x] App: inline (inside Text) + standalone, opens web links in the browser, type-checked
- [ ] Figma: paused
- [ ] Not yet tested on a real phone or with a screen reader
