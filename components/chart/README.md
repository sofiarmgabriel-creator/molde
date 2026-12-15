# Bar chart

*Organism · Platform type: **Resize** (same chart on desktop and phone; it gets shorter on phones) · Status: draft 1 (2026-12-04)*

Bars that compare amounts: spending by month, by category, top merchants. For change over time with many points, use the [Line chart](../line-chart/README.md).

## Variants
| Variant | Looks | Use |
|---|---|---|
| **One series** (default) | Every bar in a **tint** of the primary; the bar that matters (this month) in the **full primary**, with its value in a pill | One measure over time or across categories |
| **Grouped** | Several series side by side, each in its series color, with a legend | Comparing a few series per category (Food vs Bills per month) |
| **Stacked** | Series stacked into one bar, with a legend; the tooltip and table add the total | Parts of a total (where the month's spending went) |
| **Horizontal** | Bars grow from the left, names on the left | Rankings and long names (top merchants) |

## Anatomy
**Title** (`label`) and optional **subtitle** (`body-sm`, secondary) · **Table** button (Ghost, small) · y-axis numbers · hairline **gridlines** · the **bars** · category labels · **legend** (2+ series only) · **tooltip** on hover and focus.

## Specs
- **Bars:** at most **24px** thick (the rest of the slot is air), **4px rounded data end, square at the baseline**. Grouped bars and stacked segments are separated by a **2px gap** in the card's color, never by an outline.
- **Gridlines:** 1px, solid, `color/chart/grid` (the subtle border); the baseline one step stronger. About 4 lines on clean numbers (0, 500, 1,000…); numbers from 10,000 up are shortened (10K, 20K).
- **Height:** 200px plot on desktop, 160px on phones (`--chart-height`, `--chart-height-mobile`).
- **Motion:** bars grow from the baseline (500ms, liquid easing) and grow to their new size when the data changes (a period switch). Reduce motion: no growing.
- **Text never wears a chart color:** values, labels and legend use the text colors; the colored swatch or line next to them says which series.

## Colors (`color/chart/*`, per theme)
**One series:** `chart/bar` (the tint) and `chart/bar-highlight` (the full primary). The tint is softer than 3:1 on purpose, so it reads as a tint (at least 2:1; Bluechip light 1.8:1, since its grey-blue needs a softer step to look different at all). The exact values are always in the tooltip and the table.

**Several series:** `chart/series-1` … `chart/series-6`, always in this order:
1. **The theme's own colors first:** series 1 is the primary, series 2 the accent (when it passes the tests), then any other brand color in the palette.
2. **Then helper hues** (`dataviz` primitives: teal, azure, cobalt, purple, pink, coral, gold, lime). The script picks the ones that sit best next to each theme's colors. Helper hues stay away from the status colors, so a series never looks like good or bad.

A script (`scripts/build-chart-colors.mjs`, part of `npm run colors`) picks them for every theme, in light and dark, and **tests them**:
- **Colorblind:** neighbouring series stay different for protanopia and deuteranopia.
- **Normal vision:** neighbouring series are easy to tell apart.
- **Contrast:** every color is at least 3:1 on the card and the page.
- **Colorful enough:** no color is so pale it reads as grey.
- **Lightness:** none too light or too dark for its mode.

The results per theme are in [`tokens/themes/chart-report.md`](../../tokens/themes/chart-report.md). Every theme gets 6, except Electric blue in dark mode, which gets 5. Bluechip's steel stays series 1 even though it's greyish, because it's the brand. `chart/other` (grey) is kept clearly different from it.

**More series than colors:** the extra series fold into **Other** (grey, `chart/other`). A color is never invented or reused.

## Usage
- **Is it even a chart?** One number is a **Stat**, not a one-bar chart.
- **One series:** use the highlight for the bar the story is about (this month, the biggest merchant), not a different color per bar. Bar length already shows the size.
- **Several series:** keep it to what people can compare, ideally 2–4. Past about 6, group the small ones into Other.
- **Grouped or stacked?** Grouped to compare series with each other; stacked to show a total and its parts.
- **Horizontal** for rankings and names longer than a few letters.
- **One axis only.** Two measures with different scales (euros and %) get two charts.
- Put period filters (Week / Month / Year, a Segmented control) **above** the chart, not inside it.
- **Label sparingly:** the highlighted bar gets its value. The axis, tooltip and table carry the rest, never a number on every bar.

## Accessibility
- **Never color alone:**
  - 2+ series always have a legend, and the tooltip and table name every series.
  - One series has no legend: the title says what it is.
- **Table view:** the **Table** button shows every number as a real table (row and column headers, the title as its caption). Nothing is only reachable by hovering.
- **Keyboard:** the chart is one tab stop, and the arrow keys move between bars (Home and End jump to the ends). Each bar's tooltip shows on focus too. Esc hides it.
- **Screen readers:** each column is read as "Oct: Food €510, Transport €190, …, total €1,810". The axis and labels are hidden, since the column already says it.
- **Hover:** the other columns step back, so the hovered one stands out. The whole slot is the hit target, not just the thin bar.
- **App:**
  - Tap a bar to see its values under the chart (announced).
  - "Table" switches to a list of every number.
- **Windows high contrast:** bars switch to the system colors.
- **Safe data:** names and labels are inserted as text, so data from an API can't inject markup.

## Files
- Web: [`components/web/content/chart.css`](../web/content/chart.css), [`chart.js`](../web/content/chart.js) (`renderBarChart`)
- App: [`components/native/BarChart.tsx`](../native/BarChart.tsx)
- Colors: [`scripts/build-chart-colors.mjs`](../../scripts/build-chart-colors.mjs), report in `tokens/themes/chart-report.md`
- Figma: paused

## Definition of Done (2026-12-04)
- [x] Web: one series with highlight, grouped, stacked, horizontal; legend, tooltip, keyboard, table view, growing bars
- [x] App: the same variants, tap for values, table view; type-checked, not yet run on a phone
- [x] Chart colors per theme, light and dark, generated and tested (colorblind, contrast, lightness, chroma)
- [x] Line chart: see [line-chart](../line-chart/README.md) · [ ] sparkline (later)
- [ ] Figma paused · [ ] real phone and screen reader test
