# Heading

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

Titles that structure a page: page titles, section titles, card titles.

## Two separate choices: level and size
- **Level (1–6)** is the heading's place in the page outline. Screen-reader users jump between headings by level, like a table of contents. One level 1 per page, and don't skip levels going down.
- **Size** is how big it looks: **display · lg · md · sm**.

They're separate on purpose: a card title can be a level 3 for the outline but look small. If you don't pick a size, it follows the level: level 1 → lg, level 2 → md, level 3 and below → sm. **Display** is only ever chosen on purpose, for hero moments.

| Size | Desktop | Mobile | Font |
|---|---|---|---|
| **display** | 90 | 48 | Display font, tightest spacing |
| **lg** | 50 | 33 | Display font |
| **md** | 38 | 28 | Display font |
| **sm** | 28 | 23 | Display font |

## Details
- **Balanced lines:** a heading that wraps splits into lines of similar length, so there's no lonely word on the last line.
- Color: `text/primary`. A `secondary` tone exists for an eyebrow or subtitle-style heading.
- No full stop at the end. Sentence case.

## Usage
- One level 1 per page, then go down one level at a time (don't skip from 2 to 4).
- Pick the size for the look, and the level for the outline; they don't have to match.
- Keep headings short and specific; they're often read out of context, as a list.
- **Display** is for hero moments only, once per screen at most.

## Accessibility
- Real heading elements (`h1`–`h6` on web, `header` role on the app), so the outline works.
- Sizes follow the person's text-size setting.

## Files
- Web: [`components/web/typography/heading.css`](../web/typography/heading.css)
- App: [`components/native/Heading.tsx`](../native/Heading.tsx)
- Figma: paused (the text styles already exist there)

## Definition of Done: where Heading stands (2026-12-02)
- [x] Web: level and size separate, defaults by level, balanced wrapping
- [x] App: same props, header role, type-checked
- [ ] Figma: paused
- [ ] Not yet tested on a real phone or with a screen reader
