# Typography

*Theme setting (fonts) · desktop and mobile scales*

Type does most of the work in an interface. Two families, eleven roles, two scales.

## Overview
- **Display font** for headings: **Syne** (Google Fonts, free; chosen 2026-12-04, replacing Clash Display). It is wide, so headings take more room than before.
- **Second display font: Geist** (Google Fonts, free, by Vercel; added 2026-12-09). A clean, technical grotesk: calmer than Syne, for products or themes that want a quieter, more precise voice. It ships as the token `font-family-geist`. A theme points its display role to it (`font-family.display` → `{font-family.geist}`) to use it. 
- **Third display font: Space Mono** (Google Fonts, free; added 2026-12-10). A monospaced, retro-technical face with an editorial feel. Token `font-family-space-mono`; a theme uses it by pointing `font-family.display` → `{font-family.space-mono}`. Two weights only (Regular 400, Bold 700), so headings set in medium or semibold show at the nearest of those. Its letters are wide, so long headings wrap sooner: keep display text short.
- Candidates kept in the theme selector: Clash Display, Cabinet Grotesk, Bebas Neue.
- **Text font** for everything else: **DM Sans** (Google Fonts, free). Candidate: Inter.
- Fonts are a **theme setting**: a brand can swap them without touching components.
- Components ask for a **role** (`heading-md`, `body-sm`), never a size.

Use **Text** and **Heading** components to apply them.

## Type scale
The roles at the current screen width. Resize the window under 600px to see the mobile scale.

<div data-specimen="type-scale"></div>

| Role | Desktop | Mobile | Use |
|---|---|---|---|
| display | 90 | 48 | Hero moments only |
| heading-lg | 50 | 33 | Page titles |
| heading-md | 38 | 28 | Section titles |
| heading-sm | 28 | 23 | Card and group titles |
| heading-xs | 21 | 19 | Titles in narrow cards (added 2026-12-04; Card switches to it on its own) |
| body-lg | 21 | 19 | Intros |
| body-md | 16 | 16 | Almost all text |
| body-sm | 14 | 14 | Secondary details, tables |
| label | 14 | 14 | Short UI words, semibold |
| caption | 12 | 12 | Metadata |
| code | 14 | 14 | Monospace |

## Choosing a display font
Free candidates for headings, side by side. Use **Weight** and **Letter spacing** to see each one lighter or looser (these also apply to every heading on the site). **Try on the site** swaps the display font everywhere on this site and in every sandbox (only in your browser), so you can judge it on real pages. You can also switch it from the **Style Controller**.

When you've chosen, tell me and I'll make it the system's display font (tokens, web, app and the Figma text styles).

<div data-specimen="display-fonts"></div>

## Details
- **Letter spacing** tightens as size grows (display and heading-lg the most), so big headings don't look loose.
- **Line height:** tight for headings, relaxed for body text.
- **Mobile text is never under 16px in inputs**, so iPhones don't zoom.
- **Readable width:** paragraphs stop at about 68 characters per line.
- Sizes follow the person's text-size setting on web and app.

## On a page
Rules for case studies and landing pages.
- **Big jumps, few sizes.** Display for the hero, heading-lg for section points, body for text, caption for labels. Skip the middle sizes, so the contrast does the work.
- **Display size is rare: 3 times per page at most** (the hero and 1–2 statement moments). Big everywhere is big nowhere: when most section headings are display-sized, nothing stands out.
- **One idea per headline**, at most 2 lines on desktop and 4 on phones. If it's longer, it's a paragraph.
- **Emphasis by role, not by a new color:** the accent or `text-primary` for the point, `text-secondary` for the rest. Check contrast on both.
- **Reading width:** paragraphs 45–75 characters per line (`max-width: 68ch`), never the full page width.
- **Labels:** small, caption size, with a number if the page uses chapters. Don't use all caps for anything longer than a label.
- Known issue: Syne's "~" looks like a dot at large sizes. Use the text font for symbols in big numbers.

### Showing a lot of content
Keep everything that matters, and give the reader **two layers**:
- **The skim layer** (loud): the label, the insight headline, one visual and one sentence per section. Someone who only reads this layer gets the whole story in 60 seconds.
- **The depth layer** (quiet): the details, behind a disclosure ("How it was measured"), in tabs, in a margin note, or in body text under the skim layer.

Then **turn text into things**, before writing a paragraph:
| If the text is… | Show it as… |
|---|---|
| A number | A Stat, or a statement sentence with the number in it |
| Steps or a process | A process diagram, or the steps-collapse animation |
| A comparison | A table (with the row that matters highlighted) or before/after |
| Dates or phases | A timeline |
| Several parallel variants (states, tabs, options) | Tabs or a segmented control showing one at a time |
| A long explanation with a screen | A **sticky scroll story**: the screen stays pinned while short text steps scroll past and change it |
| A quote from research | A pull quote with a face |

**Budgets:** at most about **1 screen of text without a visual**, and at most about **150 words in the skim layer per section**. The audit measures the first one.

### Measured checks
Run the page audit (`~/.claude/skills/build-page/page-audit.js`) in the browser at 1280px wide. It fails when:
| Check | Target |
|---|---|
| Alignment lines (distinct left edges) | ≤ 6 |
| Median line length | 45–75 characters |
| Longest line | ≤ 85 characters |
| Display-sized headings | ≤ 3 |
| Longest stretch with only text | ≤ 1 screen |
| Sections in a row with the same layout | ≤ 2 |

Numbers don't make a page good, but a page that fails them won't feel structured.
