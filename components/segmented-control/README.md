# Segmented control

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

A compact row of 2–5 options where **exactly one** is on: "Week · Month · Year", "List · Grid", "Buy · Sell".

## Anatomy
A track (`background/subtle`) with the options side by side · a **thumb** behind the current one (`background/surface-raised`, elevation 1) · each option: a label, an icon, or both.

## Specs
- Heights follow controls: 32 / 40 desktop, 40 / 48 phones. All options are the same width (the widest one sets it), or fill the width.
- Current option: `text/primary`, semibold; others `text/secondary`.
- **Motion:** the thumb **slides** to the new option with the theme's spring and **stretches** like a drop while it travels. Reduced motion: it jumps.
- Corners follow the theme's roundness (a pill in round and pill themes).
- Hover `text/primary`; focus: the system focus ring around the option.

## Usage
- **Segmented or Tabs?** Segmented changes **how** something is shown or picks one setting in place; Tabs switch between **different sections** of content.
- **Segmented or Radio?** Segmented for 2–5 short options that apply **immediately**; Radio for choices in a form, or with longer labels.
- One or two words per option, or icons (then each icon needs a name for screen readers).

## Accessibility
- Built from real radio buttons in a group (`radiogroup`), so screen readers say "Month, 2 of 3, selected".
- **Keyboard:** Tab reaches the group, ← → change the option.
- Icon-only options have an `aria-label`.

## Files
Web [`components/web/navigation/segmented.css`](../web/navigation/segmented.css), `segmented.js` · App [`components/native/SegmentedControl.tsx`](../native/SegmentedControl.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: 2–5 options, labels and icons, sizes, fill width, sliding stretchy thumb, keyboard
- [ ] Figma paused · [ ] real phone and screen reader test
