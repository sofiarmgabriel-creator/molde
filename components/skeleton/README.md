# Skeleton

*Atom · Platform type: **Same** · Status: draft 1 (2026-12-02)*

Grey placeholder shapes that show the layout of content that's still loading, so the page doesn't jump when it arrives and the wait feels shorter.

## Variants
- **Text lines:** as tall as the text they stand in for; the last line of a paragraph is shorter.
- **Circle:** for avatars, same sizes as Avatar.
- **Rectangle:** for images and cards, same radius as the real content.

## Specs
- Color: `background/subtle`, with a lighter sweep (`background/surface-raised`), so it works in light and dark themes.
- **Motion:** a soft light sweeps across every 1.6s, with the liquid easing. **Reduced motion:** no sweep; it stays still.

## Usage
- Copy the real layout: same sizes, spacing and number of items, so nothing moves when the content arrives.
- Show it only if loading takes longer than about 300ms, otherwise it just flickers.
- For short actions (saving, sending), use a **Spinner** or the Button's loading state instead.

## Accessibility
The shapes are hidden from screen readers. The area that's loading says so once (`aria-busy="true"` and a label like "Loading transactions"); then the real content replaces it.

## Files
Web `components/web/atoms/feedback.css` · App `components/native/Feedback.tsx` · Figma paused

## Definition of Done (2026-12-02)
- [x] Web + app: text, circle, rectangle, sweep, reduced motion
