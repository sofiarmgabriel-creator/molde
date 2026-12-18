# Spinner

*Atom · Platform type: **Same** (the app uses the phone's own spinner) · Status: draft 1 (2026-12-02)*

Shows that something is loading when you can't predict how long it takes, and it's short.

## When to use
- **Use it for** a short wait (under about 3 seconds) when you can't tell how long it will take.
- **Use [Skeleton](../skeleton/README.md) instead** for a whole screen or card loading its content.
- **Use [Progress](../progress/README.md) instead** for a wait where you know how far it has got.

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
