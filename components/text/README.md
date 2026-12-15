# Text

*Atom · Platform type: **Resize** (same roles; mobile uses the mobile type scale) · Status: draft 1 (2026-12-02)*

Any running text that isn't a heading: paragraphs, descriptions, hints, captions, numbers.

## Roles
| Role | Use |
|---|---|
| **body-lg** | Intros, the first paragraph of a story |
| **body-md** (default) | Almost all reading text |
| **body-sm** | Secondary details, dense UI, table cells |
| **label** | Short UI words next to controls (semibold) |
| **caption** | Timestamps, footnotes, metadata |
| **code** | Code, IDs, references (monospace) |

Sizes, line heights, letter spacing and fonts come from the theme's type roles, so they switch with the theme and grow on mobile.

## Tones (color)
| Tone | Role | Use |
|---|---|---|
| **primary** (default) | `text/primary` | Main text |
| **secondary** | `text/secondary` | Supporting text, hints |
| **disabled** | `text/disabled` | Text of something unavailable |
| **success · warning · error · info** | `text/success` … | Feedback messages. Always paired with words or an icon, never color alone |
| **inverse** | `text/inverse` | Text on an inverse (dark-on-light flipped) background |

## Options
- **Lines:** cut the text after 1, 2 or 3 lines with "…". Use it for titles in cards and lists, never for text people need to read in full.
- **Numbers: tabular** gives every digit the same width, so amounts line up in columns and don't jiggle when they change. Use it for money, times and tables.
- **Readable width:** paragraphs stop at about 68 characters per line, the comfortable range for reading.
- **Strong:** bold words inside a paragraph use semibold.

## Usage
- Use **body-md** unless there's a reason not to; reach for body-sm only for secondary details.
- Use **tones** for meaning (secondary for hints, error for errors), never just for decoration.
- Cut text with **Lines** only for titles and previews, never for text people need to read in full.
- Use **tabular numbers** wherever amounts or times line up in columns.

## Accessibility
- All text/background pairs pass AA contrast in all 12 themes (`tokens/themes/contrast-report.md`).
- Text resizes with the browser's text-size setting (font sizes are in rem) and with the phone's text size on the app.
- Cut-off text (Lines) keeps the full text available to screen readers.

## Files
- Web: [`components/web/typography/text.css`](../web/typography/text.css), preview `components/web/typography/preview.html`
- App: [`components/native/Text.tsx`](../native/Text.tsx)
- Figma: paused (the text styles already exist there)

## Definition of Done: where Text stands (2026-12-02)
- [x] Web: theme roles only, every role and tone, lines, tabular numbers, readable width
- [x] App: same props, type-checked, follows the phone's text size
- [ ] Figma: paused
- [ ] Not yet tested on a real phone or with a screen reader
