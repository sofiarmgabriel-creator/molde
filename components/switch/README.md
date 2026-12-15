# Switch

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

Turns one setting **on or off immediately**, like a light switch: notifications, dark mode, Face ID. If the change only happens after pressing "Save", use a **Checkbox** instead.

## Anatomy
Track (40×24) · thumb · label (and optional hint). The label can sit **after** the switch (default) or **before** it, stretched across the row, as in settings lists.

## States
| State | Looks | Motion |
|---|---|---|
| Off | `border/strong` track (passes 3:1), surface thumb | — |
| On | `background/primary` track, `text/on-primary` thumb | **The thumb slides with a liquid ease** (on the app, with the theme's spring) |
| Pressed | The thumb **stretches** like a drop toward where it's going | Liquid stretch |
| Focus | System focus ring around the track | Ring slides out |
| Disabled | `background/disabled` track, `text/disabled` label | None |

**Shape:** follows the theme's roundness: a pill in round and pill themes, a softer rectangle in sharp ones.

## Content
- The label names the setting, not the action: "Notifications", not "Turn on notifications".
- Don't add "On/Off" text next to it; the position and color already say it, and screen readers announce it.

## Accessibility
- `role="switch"` (web) / `switch` role (app): announced as "Notifications, switch, on".
- On and off differ by **position**, not only color.
- Mobile: the row is at least 48px tall. Reduced motion: it jumps instead of sliding.

## Files
- Web: [`components/web/forms/switch.css`](../web/forms/switch.css)
- App: [`components/native/Switch.tsx`](../native/Switch.tsx)
- Figma: paused

## Definition of Done (2026-12-02)
- [x] Web and app: on/off, liquid stretch, spring slide, label before/after, every state
- [ ] Figma: paused · [ ] real phone and screen reader test
