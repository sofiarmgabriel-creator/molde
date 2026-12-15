# Line chart

*Organism · Platform type: **Resize** (same chart on desktop and phone; shorter on phones, with fewer labels) · Status: draft 1 (2026-12-04)*

Lines that show **change over time**: a balance across the year, spending by category month by month. It shares the frame, axis, legend, tooltip, table and colors with the [Bar chart](../chart/README.md).

## Variants
| Variant | Looks | Use |
|---|---|---|
| **One series** (default) | The primary line with a soft **area wash** under it; the latest point marked, its value in a pill | One measure over time (balance, savings) |
| **Several series** | Each line in its series color, a **legend**, and (up to 4 lines, desktop) the names at the line ends | Comparing how a few things move (Food vs Bills vs Transport) |

Options: **area wash** (on by default for one series, off for several, since washes would pile up) · **axis from 0** (off by default) · **missing values** (`null`): the line breaks instead of drawing a straight line across.

## Anatomy
**Title** and optional **subtitle** · **Table** button · y-axis numbers · hairline **gridlines** · the **lines** (and wash) · **end dots** · the **pill** (one series) or **end names** (several) · x labels · **legend** (2+ series) · **crosshair**, **dots** and **tooltip** on hover, tap and focus.

## Specs
- **Lines:** **2px**, round joins and caps, in the series color. They stay 2px whatever the chart's size.
- **Area wash:** the line's color at **10%**, down to the axis.
- **Dots:** **10px**, filled with the series color, with a **2px ring** in the card's color, so they read where lines cross.
- **Gridlines:** the same as the bar chart: 1px hairlines, about 4, on clean numbers.
- **Axis range:** starts at a clean number **just below the lowest value**, so the change is visible (a balance moving from 3,100 to 5,600 shouldn't look flat). It starts at 0 when the values are already close to 0, or when you ask (`zero`).
- **x labels:** about one every 64px (at most 7), evenly spaced and counted back from the **latest point**, which always has its label.
- **Height:** 200px plot on desktop, 160px on phones (`--chart-height`, `--chart-height-mobile`).
- **Motion:** the lines draw in from the left (1s, liquid easing) the first time; the end dots and pill appear when the line reaches them. Reduce motion: no drawing.
- **Text never wears a chart color:** values, labels and names use the text colors.

## Colors
The same `color/chart/*` roles as the bar chart, and the same order: **series 1 is the primary**, then the accent, other brand colors, then helper hues, all tested for colorblind readers per theme. One series uses `chart/series-1` (the primary). Past the theme's count, extra series fold into **Other** (`chart/other`, grey). See the [Bar chart colors](../chart/README.md#colors-colorchart-per-theme).

## Usage
- **Line or bar?** Line for **change over time** with many points (a year by month, a month by day). Bar for **comparing amounts** in a few categories, or a few periods where each one's total matters.
- **One number is a Stat**, not a chart. A tiny trend inside a card is a sparkline (later).
- **How many lines?** Ideally **2–4**. Past about 6, fold the small ones into Other, or split into small charts.
- **Axis from 0?** Leave it off for things that move within a range (balance, price). Turn it on when the size itself matters and a cut axis would exaggerate the change.
- **One axis only.** Euros and % get two charts.
- Put period filters (a Segmented control) **above** the chart.
- **Label sparingly:** the latest value (one series) or the names at the line ends (several). The tooltip and table carry the rest.
- **Missing data:** pass `null`; the line breaks. Never fill a gap with 0, which would draw a false drop.

## Accessibility
- **Never color alone:** 2+ series always have a legend, and the tooltip and table name every series. The tooltip lists them **in the order the lines sit** at that point (highest first).
- **Table view:** the **Table** button shows every number as a real table. Missing values show as "–".
- **Keyboard:** the chart is one tab stop. The arrow keys move between points (Home and End jump to the ends), and the tooltip follows. Esc hides it.
- **Screen readers:** the chart is announced as a line chart with its number of points and range. Each point is announced as "Aug: Food €560, Bills €330, Transport €170".
- **Hover and touch:** the crosshair snaps to the nearest point anywhere on the chart, so there's no tiny target to hit. When there's no room above the highest point, the tooltip moves beside the crosshair so it never covers a point.
- **App:**
  - Touch and drag along the chart to read the values under it (announced).
  - With VoiceOver or TalkBack, the chart is one element: swipe up and down to move through the points.
  - "Table" switches to a list of every number.
- **Phones:** the names at the line ends are hidden (the plot needs the width); the legend carries them.
- **Windows high contrast:** lines and dots switch to the system colors.
- **Safe data:** names and labels are inserted as text.

## Files
- Web: [`components/web/content/chart.css`](../web/content/chart.css), [`chart.js`](../web/content/chart.js) (`renderLineChart`)
- App: [`components/native/LineChart.tsx`](../native/LineChart.tsx)
- Figma: paused

## Definition of Done (2026-12-04)
- [x] Web: one series with wash and pill, several series with legend and end names, gaps, axis range, crosshair, tooltip, keyboard, table view, draw-in
- [x] App: the same, touch to read, screen reader adjustable, table view; type-checked, not yet run on a phone
- [x] Checked in light, dark and on a phone (web)
- [ ] Sparkline (later)
- [ ] Figma paused · [ ] real phone and screen reader test
