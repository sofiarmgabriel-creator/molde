# Spinner

*Atom · Platform type: **Same** (the app uses the phone's own spinner) · Status: draft 1 (2026-12-02)*

Shows that something is loading when you can't predict how long it takes, and it's short.

## Specs
- Sizes sm 16 · **md 20** · lg 24 · xl 32. A 2px ring (3px on xl) with a gap, turning in 700ms.
- It takes the color of the text around it, like icons.
- **Reduced motion:** it gently pulses instead of spinning.
- The Button's loading state uses the same spinner.

## Usage
- For waits under about 3 seconds. For whole screens or cards loading their content, use **Skeleton**: it shows the shape of what's coming.
- Pair it with words when the wait is longer: "Checking your IBAN…".
- One spinner per area, never several at once.

## Accessibility
Announced once as "Loading" (`role="status"` with a label). Inside a button, the button carries `aria-busy` instead (see Button).

## Files
Web `components/web/atoms/feedback.css` · App `components/native/Feedback.tsx` (the phone's own `ActivityIndicator`) · Figma paused

## Definition of Done (2026-12-02)
- [x] Web + app: 4 sizes, color from text, reduced-motion pulse, status label
