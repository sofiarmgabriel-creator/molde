# Component build status

Internal notes for whoever builds Molde: where each component's code lives and what is left to finish. They used to sit at the end of every component page in the docs; they are kept here so nothing is lost, and the docs only show what people who use the system need.

## alert

### Files
Web [`components/web/messages/alert.css`](../web/messages/alert.css) + [`alert.js`](../web/messages/alert.js) (Show more, dismiss) · App [`components/native/Alert.tsx`](../native/Alert.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: 4 tones, title, message, actions, dismiss
- [ ] Figma paused · [ ] real phone and screen reader test

## avatar

### Files
Web `components/web/atoms/avatar.css` + `avatar.js` (photo fallback, initials color) · App `components/native/Avatar.tsx` · Figma paused

### Definition of Done (2026-12-02)
- [x] Web + app: 5 sizes, photo / initials / icon, square for organizations, status dot, group
- [ ] Figma: paused · [ ] real phone and screen reader test

## badge

### Files
Web `components/web/atoms/badge.css` · App `components/native/Badge.tsx` · Figma paused · preview **Small atoms**

### Definition of Done (2026-12-02)
- [x] Web + app: 7 tones × 2 emphases, 2 sizes, dot, icon, count on icon button
- [ ] Figma: paused · [ ] real phone and screen reader test

## breadcrumb

### Files
Web [`components/web/navigation/breadcrumb.css`](../web/navigation/breadcrumb.css) · App: use Header's back button · Figma paused

### Definition of Done (2026-12-03)
- [x] Web: default, collapsed, phone back link
- [ ] Figma paused · [ ] screen reader test

## button

### Files
- Web: [`components/web/button/`](../web/button/): `button.css`, `button.js`, `preview.html`
- App: [`components/native/Button.tsx`](../native/Button.tsx) (React Native, phone sizes, same variants, states and liquid squash)
- Figma: **Button** component set in the Design System file

### Definition of Done: where Button stands (2026-12-02)
- [x] Platform type: **Resize**. Figma has a `Platform` property (Desktop / Mobile) with bigger mobile sizes
- [x] Figma: 55 variants (Variant × State on Desktop/Medium, plus every size on Desktop and Mobile), auto layout, every color, padding, radius, height and text bound to variables and styles, plus an editable **Label** property
- [x] Web code: theme roles only (`npm run lint:tokens` passes), every state: default, hover, focus-visible, pressed, disabled, loading, success
- [x] Motion: liquid squash on press (theme springs), 150ms hover, sliding focus ring, loading fade, self-drawing check. Reduced-motion version: colors only, a pulse instead of a spin
- [x] Wow detail: the liquid squash
- [x] A11y: real `<button>`, keyboard (Space/Enter also squash), visible focus ring with a gap, `aria-disabled`, `aria-busy`, 48×48 tap area on mobile, AA contrast in all 12 themes
- [x] Works in every theme and mode (checked: Violet dusk light, Neon night dark + pill)
- [x] **Surface style** (decided 2026-12-02): it's a theme setting, not something the Button decides. Button has no surface options of its own; it only uses theme roles, so whatever the theme's surface does to those roles reaches it automatically
- [x] **Icons** inside buttons (2026-12-02): web `ds-button__icon`; Figma booleans **Icon before / Icon after** with an icon swap, color bound to the label's variable. (Figma keeps the same padding with an icon; the 4px trim is web-only for now)
- [x] **App (React Native)** version (2026-12-02): `<Button label variant size iconBefore iconAfter disabled loading success />`. Type-checked; not yet run on a phone
- [ ] **Storybook** + Code Connect: once Storybook is set up
- [ ] Not yet tested on a real phone or with a screen reader
- [ ] Used in a reference scenario (Phase 7)

## card

### Files
Web [`components/web/containers/card.css`](../web/containers/card.css) · App [`components/native/Card.tsx`](../native/Card.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: 3 variants, media, header, body, footer, clickable card with hover, press and focus
- [x] Bold cards (2026-12-04): Glow, Tinted, Inverse, Photo; accent color, big number, icon tile. App type-checked, not yet run on a phone
- [ ] Selectable card (pick one plan, like a big radio): when a scenario needs it
- [ ] Figma paused · [ ] real phone and screen reader test

## chart

### Files
- Web: [`components/web/content/chart.css`](../web/content/chart.css), [`chart.js`](../web/content/chart.js) (`renderBarChart`)
- App: [`components/native/BarChart.tsx`](../native/BarChart.tsx)
- Colors: [`scripts/build-chart-colors.mjs`](../../scripts/build-chart-colors.mjs), report in `tokens/themes/chart-report.md`
- Figma: paused

### Definition of Done (2026-12-04)
- [x] Web: one series with highlight, grouped, stacked, horizontal; legend, tooltip, keyboard, table view, growing bars
- [x] App: the same variants, tap for values, table view; type-checked, not yet run on a phone
- [x] Chart colors per theme, light and dark, generated and tested (colorblind, contrast, lightness, chroma)
- [x] Line chart: see [line-chart](../line-chart/README.md) · [ ] sparkline (later)
- [ ] Figma paused · [ ] real phone and screen reader test

## checkbox

### Files
- Web: [`components/web/forms/choice.css`](../web/forms/choice.css) (shared with Radio)
- App: [`components/native/Checkbox.tsx`](../native/Checkbox.tsx)
- Figma: paused

### Definition of Done (2026-12-02)
- [x] Web and app: every state, self-drawing check, indeterminate, hint, 48px rows on mobile
- [ ] Figma: paused · [ ] real phone and screen reader test

## dialog

### Files
Web [`components/web/overlays/dialog.css`](../web/overlays/dialog.css), `dialog.js` (`openDialog`, `closeDialog`) · App [`components/native/Dialog.tsx`](../native/Dialog.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: dialog, bottom sheet on phones, drawer, icon, scrolling body, actions, focus in/out, Esc, backdrop
- [x] 2026-12-04: header with icon · title · ✕ on one line, optional description, ✕ standard
- [x] 2026-12-04: Fullscreen variant (web `data-variant="fullscreen"`, app `fullscreen`)
- [ ] Figma paused · [ ] real phone and screen reader test

## divider

### Files
Web `components/web/atoms/feedback.css` · App `components/native/Feedback.tsx` · Figma paused

### Definition of Done (2026-12-02)
- [x] Web + app: horizontal, vertical, strong, inset, label

## empty-state

### Files
Web [`components/web/content/empty.css`](../web/content/empty.css) · App [`components/native/EmptyState.tsx`](../native/EmptyState.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: four kinds, two sizes, icon or illustration · used in Activity (no results)
- [ ] On-brand illustrations per theme (a theme asset, later) · [ ] Figma paused · [ ] real phone and screen reader test

## footer

### Files
Web [`components/web/layout/footer.css`](../web/layout/footer.css) · App: not needed · Figma paused

### Definition of Done (2026-12-03)
- [x] Web: full and simple, responsive, used in the Landing page
- [ ] Figma paused · [ ] screen reader test

## form-field

### Files
- Web: [`components/web/forms/field.css`](../web/forms/field.css) and `field.js` (error timing, counter, submit check), in the Form controls preview and the sandbox
- App: [`components/native/FormField.tsx`](../native/FormField.tsx)
- Figma: paused

### Definition of Done (2026-12-02)
- [x] Web + app: label, optional, hint, error with icon, counter, groups (fieldset)
- [x] Error timing from the plan's rule: after leaving a touched field or on submit, cleared while fixing, first error focused
- [ ] Figma: paused · [ ] real phone and screen reader test

## header

### Files
Web [`components/web/overlays/header.css`](../web/overlays/header.css), `header.js` (scroll line, large title) · App [`components/native/Header.tsx`](../native/Header.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: app, large title that flows into the bar, website with phone menu, scroll line
- [ ] Figma paused · [ ] real phone and screen reader test

## heading

### Files
- Web: [`components/web/typography/heading.css`](../web/typography/heading.css)
- App: [`components/native/Heading.tsx`](../native/Heading.tsx)
- Figma: paused (the text styles already exist there)

### Definition of Done: where Heading stands (2026-12-02)
- [x] Web: level and size separate, defaults by level, balanced wrapping
- [x] App: same props, header role, type-checked
- [ ] Figma: paused
- [ ] Not yet tested on a real phone or with a screen reader

## icon

### Files
- Web: [`components/web/icon/`](../web/icon/): `icon.css`, `preview.html`. Needs `build/web/icons.css` (generated)
- App: [`components/native/Icon.tsx`](../native/Icon.tsx), drawn with react-native-svg from `build/native/icons.js`. The app has no "color from the text", so components pass their label color
- Figma: **Icon** page, one component set per icon (`Icon/<name>`) with `Style = Outline | Filled`. Swap icons with the instance swap property
- Build script: `scripts/build-icons.mjs` (`npm run icons`)

### Definition of Done: where Icon stands (2026-12-02)
- [x] Platform type: **Same**
- [x] Figma: 45 component sets, Outline + Filled, scalable vectors, color bound to a variable, description on each
- [x] Web code: theme roles only (lint passes), 4 sizes, theme-wide style switch plus per-icon override
- [x] A11y: decorative by default, high-contrast fallback
- [x] Used inside Button (icon before / after)
- [x] App (React Native) component (2026-12-02). Type-checked; not yet run on a phone
- [ ] Storybook + Code Connect: once Storybook is set up
- [ ] Motion: none on purpose. Icons move only as part of a component (e.g. a check that draws itself)

## icon-button

### Files
- Web: [`components/web/icon-button/`](../web/icon-button/): `icon-button.css` (on top of `button.css`), `preview.html`. Uses `button.js` for the squash and loading
- App: [`components/native/IconButton.tsx`](../native/IconButton.tsx)
- Figma: paused for now. When it comes back, the plugin in `figma-plugins/icon-button/` builds it

### Definition of Done: where Icon button stands (2026-12-02)
- [x] Platform type: **Resize**
- [x] Web code: theme roles only, every Button state, plus Selected; reuses Button's behavior
- [x] App (React Native): type-checked, not yet run on a phone
- [x] A11y: required name, decorative icon, `aria-pressed` toggle, 48×48 tap area on mobile
- [ ] Figma: **paused** (free plan limits). A plugin that builds it is ready in `figma-plugins/icon-button/` for later
- [x] Tooltip on hover and focus (2026-12-03)
- [ ] Storybook + Code Connect: once Storybook is set up
- [ ] Not yet tested on a real phone or with a screen reader

## input

### Files
- Web: [`components/web/forms/input.css`](../web/forms/input.css), preview `components/web/forms/preview.html`, `forms.js` (textarea growing in all browsers)
- App: [`components/native/Input.tsx`](../native/Input.tsx) (`<Input>` and `<Input multiline>`)
- Figma: paused

### Definition of Done (2026-12-02)
- [x] Web: sizes, icons, prefix/suffix, trailing action, every state, textarea that grows
- [x] App: same, type-checked
- [x] Form field (label, hint, error message): done 2026-12-02
- [ ] Figma: paused · [ ] real phone and screen reader test

## line-chart

### Files
- Web: [`components/web/content/chart.css`](../web/content/chart.css), [`chart.js`](../web/content/chart.js) (`renderLineChart`)
- App: [`components/native/LineChart.tsx`](../native/LineChart.tsx)
- Figma: paused

### Definition of Done (2026-12-04)
- [x] Web: one series with wash and pill, several series with legend and end names, gaps, axis range, crosshair, tooltip, keyboard, table view, draw-in
- [x] App: the same, touch to read, screen reader adjustable, table view; type-checked, not yet run on a phone
- [x] Checked in light, dark and on a phone (web)
- [ ] Sparkline (later)
- [ ] Figma paused · [ ] real phone and screen reader test

## link

### Files
- Web: [`components/web/typography/link.css`](../web/typography/link.css)
- App: [`components/native/Link.tsx`](../native/Link.tsx)
- Figma: paused

### Definition of Done: where Link stands (2026-12-02)
- [x] Web: inline + standalone, inherit tone, hover, pressed, focus, external
- [x] App: inline (inside Text) + standalone, opens web links in the browser, type-checked
- [ ] Figma: paused
- [ ] Not yet tested on a real phone or with a screen reader

## list-item

### Files
Web [`components/web/containers/list.css`](../web/containers/list.css) · App [`components/native/List.tsx`](../native/List.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: leading icon/avatar/checkbox, 1–3 lines, trailing meta/badge/switch/chevron, interactive, current, disabled, inset dividers
- [x] Section header with meta, action and sticky option (2026-12-03), used in Activity and Settings
- [ ] Swipe actions on phones (archive, delete): when a scenario needs it
- [ ] Figma paused · [ ] real phone and screen reader test

## menu

### Files
- Web: [`components/web/forms/popover.css`](../web/forms/popover.css) (shared with Select), [`popover.js`](../web/forms/popover.js)
- App: [`components/native/Menu.tsx`](../native/Menu.tsx) (an action sheet)
- Figma: paused

### Definition of Done (2026-12-02)
- [x] Web: button or icon-button trigger, icons, hints, dividers, group label, radio choices, destructive, disabled, keyboard, action sheet on phones
- [x] App: action sheet, type-checked
- [ ] Submenus (only if needed) · [ ] Figma: paused · [ ] real phone and screen reader test

## pagination

### Files
Web [`components/web/navigation/pagination.css`](../web/navigation/pagination.css), [`pagination.js`](../web/navigation/pagination.js) (`renderPagination`, `pageItems`) · App [`components/native/Pagination.tsx`](../native/Pagination.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: numbers with gaps, previous/next, disabled ends, phone status · used in Activity
- [ ] Figma paused · [ ] screen reader test

## progress

### Files
Web [`components/web/atoms/progress.css`](../web/atoms/progress.css) · App [`components/native/Progress.tsx`](../native/Progress.tsx) (`ProgressBar`, `Steps`) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: bar (determinate, indeterminate, tones, sizes, label and value), steps (labels, compact, done/current/todo)
- [ ] Figma paused · [ ] real phone and screen reader test

## radio

### Files
- Web: [`components/web/forms/choice.css`](../web/forms/choice.css) (shared with Checkbox)
- App: [`components/native/Radio.tsx`](../native/Radio.tsx) (`<RadioGroup>`)
- Figma: paused

### Definition of Done (2026-12-02)
- [x] Web and app: group with legend, every state, liquid fill, hints, 48px rows on mobile
- [ ] Figma: paused · [ ] real phone and screen reader test

## search

### Files
Web [`components/web/forms/search.css`](../web/forms/search.css), `search.js` (`attachSearch`) · App [`components/native/Search.tsx`](../native/Search.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: clear, recent searches, suggestions with matching part in bold, no results, loading, shortcut hint, keyboard, live count
- [ ] Figma paused · [ ] real phone and screen reader test

## segmented-control

### Files
Web [`components/web/navigation/segmented.css`](../web/navigation/segmented.css), `segmented.js` · App [`components/native/SegmentedControl.tsx`](../native/SegmentedControl.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: 2–5 options, labels and icons, sizes, fill width, sliding stretchy thumb, keyboard
- [ ] Figma paused · [ ] real phone and screen reader test

## select

### Files
- Web: [`components/web/forms/popover.css`](../web/forms/popover.css) (shared with Menu), [`popover.js`](../web/forms/popover.js)
- App: [`components/native/Select.tsx`](../native/Select.tsx) (a bottom sheet)
- Figma: paused

### Definition of Done (2026-12-02)
- [x] Web: field, panel, options with icon/hint/check, keyboard, typeahead, flip up, bottom sheet on phones, Form field states
- [x] App: field + bottom sheet, type-checked
- [ ] Search inside (with Search) · [ ] picking several (multi-select) when needed
- [ ] Figma: paused · [ ] real phone and screen reader test

## skeleton

### Files
Web `components/web/atoms/feedback.css` · App `components/native/Feedback.tsx` · Figma paused

### Definition of Done (2026-12-02)
- [x] Web + app: text, circle, rectangle, sweep, reduced motion

## spinner

### Files
Web `components/web/atoms/feedback.css` · App `components/native/Feedback.tsx` (the phone's own `ActivityIndicator`) · Figma paused

### Definition of Done (2026-12-02)
- [x] Web + app: 4 sizes, color from text, reduced-motion pulse, status label

## stat

### Files
Web [`components/web/content/stat.css`](../web/content/stat.css), [`stat.js`](../web/content/stat.js) · App [`components/native/Stat.tsx`](../native/Stat.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: four sizes, center alignment, change badge, counting animation with reduced-motion fallback · used in Dashboard and Landing page
- [ ] Figma paused · [ ] real phone and screen reader test

## summary-list

### Files
Web [`components/web/content/summary.css`](../web/content/summary.css) · App [`components/native/Summary.tsx`](../native/Summary.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: side by side, stacked, dividers, action, total · used in Send money and Activity detail
- [ ] Figma paused · [ ] real phone and screen reader test

## switch

### Files
- Web: [`components/web/forms/switch.css`](../web/forms/switch.css)
- App: [`components/native/Switch.tsx`](../native/Switch.tsx)
- Figma: paused

### Definition of Done (2026-12-02)
- [x] Web and app: on/off, liquid stretch, spring slide, label before/after, every state
- [ ] Figma: paused · [ ] real phone and screen reader test

## tab-bar

### Files
Web [`components/web/overlays/tabbar.css`](../web/overlays/tabbar.css) · App [`components/native/TabBar.tsx`](../native/TabBar.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: 3–5 items, filled icon + pill for current, count badge, safe area, hides on desktop
- [ ] Figma paused · [ ] real phone and screen reader test

## tabs

### Files
Web [`components/web/navigation/tabs.css`](../web/navigation/tabs.css), `tabs.js` · App [`components/native/Tabs.tsx`](../native/Tabs.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: labels, icons, counts, liquid indicator, scroll or fill, keyboard
- [ ] Figma paused · [ ] real phone and screen reader test

## tag

### Files
Web `components/web/atoms/tag.css` · App `components/native/Tag.tsx` · Figma paused

### Definition of Done (2026-12-02)
- [x] Web + app: filter, removable, static, every state
- [ ] Figma: paused · [ ] real phone and screen reader test

## text

### Files
- Web: [`components/web/typography/text.css`](../web/typography/text.css), preview `components/web/typography/preview.html`
- App: [`components/native/Text.tsx`](../native/Text.tsx)
- Figma: paused (the text styles already exist there)

### Definition of Done: where Text stands (2026-12-02)
- [x] Web: theme roles only, every role and tone, lines, tabular numbers, readable width
- [x] App: same props, type-checked, follows the phone's text size
- [ ] Figma: paused
- [ ] Not yet tested on a real phone or with a screen reader

## toast

### Files
Web [`components/web/messages/toast.css`](../web/messages/toast.css), `toast.js` (`showToast()`) · App [`components/native/Toast.tsx`](../native/Toast.tsx) (`ToastProvider` + `useToast()`) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web + app: message, icon, one action, close, auto-hide with pause, replace, phone layout
- [x] 2026-12-04: no side bar; top right / top center under the header; timing from length; Undo stays; slower exit
- [ ] Figma paused · [ ] real phone and screen reader test

## tooltip

### Files
Web [`components/web/messages/tooltip.css`](../web/messages/tooltip.css), `tooltip.js` · App [`components/native/Tooltip.tsx`](../native/Tooltip.tsx) · Figma paused

### Definition of Done (2026-12-03)
- [x] Web: hover with delay, instant on focus, Esc, flip, hoverable, used by Icon button (`data-tooltip`)
- [x] App: long-press
- [ ] Figma paused · [ ] real phone and screen reader test

## Scenario gaps (build notes, not shown on the site)
Found while building each reference scenario; the struck-through ones are done.

### dashboard
- **Photo scrim:** with a lot of content (a progress bar mid-card), a fade only at the bottom left the middle text on a bright sky. The Photo card's fade is now never fully clear (fixed in the component, web and app).
- **Bank card on dark mode:** the old card art used the pale primary under "on primary" text, which was dark-on-dark in dark mode. It's now filled with the primary itself.
- **Charts:** ~~the bars are hand-made~~ → now the **Bar chart** component (2026-12-04): tinted bars with this period highlighted, chart color tokens per theme, tooltip, keyboard and a Table view.
- ~~Progress bar~~ → spending is now real **Progress bars** against a budget, turning warning/red when close or over (done 2026-12-03).
- ~~Header and phone navigation~~ → now the real **Header** and **Tab bar** (done 2026-12-03). The desktop side navigation is made of List items, which works well.
- **Icons:** "users" (split bill) and "bus" (transport) were missing from the set; added. The set needs to grow with real screens.
- **Stat / big number:** "Total balance + change badge" repeats in many products; worth a **Stat** pattern.

### landing
- ~~Site header with a phone menu~~ → now the real **Header** (website variant) with a **Drawer** menu (done 2026-12-03).
- **Footer** (Phase 6).
- **Quote / testimonial** and **Stat** patterns are hand-made.
- **Real images:** the gradients stand in for photos; image handling (aspect ratios, loading, captions) needs a **Media** pattern.

### list-detail
- **List section header:** the "Today / Yesterday" group labels are hand-made; they belong in List.
- ~~Search~~ → now the real **Search**, with the ⌘K shortcut (done 2026-12-03).
- **Description list:** the details (Date, Category…) are hand-made, as in Send money.
- **Shared-element transition:** opening an item could morph from the row into the detail (the plan's "morph" motion job) once there's a page-transition pattern.

### onboarding
- **Card preview:** the card on the left is built for this screen; if it shows up in a second place it should become a component.
- **Visually hidden legends** were needed for a single checkbox's error; Form field could support a single checkbox without a visible label.

### send-money
- ~~Search~~ → the real **Search** (done 2026-12-03).
- ~~Stepper~~ → the real **Steps** (done 2026-12-03).
- ~~Description list~~ → the new **Summary list** (done 2026-12-03).
- ~~App bar~~ → the real **Header** (done 2026-12-03).
- Amount formatting (thousands, currency symbol) belongs in a **Currency input** variant.

### settings
- ~~Dialog~~ → "Close your account?" is now a real **Dialog** (a bottom sheet on phones) that traps focus and puts it on the safe button (done 2026-12-03).
- **Section header** for grouped lists ("Notifications", "Security") is hand-made.
- Settings save on change: a **"Saved" inline state** on the row (instead of a Toast every time) would be calmer.
