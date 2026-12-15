# Toast

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

A short message that pops up after an action and usually goes away on its own: "Payment sent", "Copied", "Ana removed. **Undo**".

## Specs
- `body-sm`, elevation 4, the theme's control radius (capped so it stays a soft rectangle), 360px wide at most. Fixed width; it grows taller with the text, **two lines at most**.
- **Position** (changed 2026-12-04):
  - **Desktop:** top right.
  - **Phones:** top center, full width.
  - Always **just under the header**, never on top of it, so Back, the profile and the menu stay usable. On phones it also stays below the notch and status bar.
- **Motion:**
  - It drops in from the top in about 400ms (about the time it takes to shift attention), with the theme's liquid feel.
  - It leaves with a slower 700ms fade, so people notice it go.
  - Reduced motion: fade only.
- **Timing:**
  - It stays **50ms per character**, at least 4 seconds and at most 7. "Copied" stays 4s; a 100-character message stays 5s.
  - It **stays until closed** when it has an action (Undo) or more than 140 characters.
  - It **pauses while pointed at or focused**, so nobody loses it mid-read.
- One at a time; a new toast replaces the old one. No stacks.

## Tones
The same tones as the **Alert** banner, so a message looks the same whether it stays (banner) or goes (toast).

| Tone | Looks | Icon | Use it for |
|---|---|---|---|
| **Neutral** (default) | `background/inverse` · `text/inverse` | optional, any | Plain confirmations: "Copied", "Ana removed. **Undo**" |
| **Success** | `background/success-subtle` · `text/success` + outline | ✓ check-circle | Something important worked: "€250.00 sent to Ana Silva". Replaces a success screen |
| **Info** | `background/info-subtle` · `text/info` + outline | info | News that needs no action: "New statement ready" |
| **Warning** | `background/warning-subtle` · `text/warning` + outline | warning | It worked, with a catch: "Saved offline. We'll sync when you're back online" |
| **Error** | `background/error-subtle` · `text/error` + outline | warning-circle | Something failed that people can simply retry: "Couldn't send. **Try again**" |

- Tones get the banner's **faint tone outline** and their own icon, always shown, so the tone is clear without color. (The colored side bar was removed on 2026-12-04.)
- Errors that need fixing (a form field, a blocked account) stay on the page as an Alert or a field error, never only a toast.
- Code: web `showToast({ message, tone: 'success' })` · app `toast.show({ message, tone: 'success' })`.

## Anatomy
Optional icon · message · optional **one** action ("Undo") · ✕ to close.

## Usage: when to use a toast
A toast is for **small, passive news** that people can safely miss.
- **Use it for** results people can't see from where they are: "Payment sent" after a screen closes, "Ana removed. **Undo**", "Link copied", "Saved offline".
- **First, try showing it where it happened.** If the result is visible on screen, change the thing itself instead of popping a toast:
  - the button turns into "Saved ✓";
  - the row updates or highlights;
  - a field shows its message.
  Feedback next to the action is the easiest to notice; a toast is far from where people clicked.
- **Don't use it for:**
  - **Errors that need fixing**: use an **Alert** banner or a **Form field** error, which stay while people fix things.
  - **Anything critical** or that people must read or act on: use an **Alert** or a **Dialog**.
  - **Frequent updates**, like saving every toggle in a settings list: show it inline instead ("Saved" next to the setting), or nothing if the switch itself shows the change.
  - **Long messages**: over two lines, use an Alert banner.
- At most **one action**, and it's never the only way to do something important: Undo is also in the menu or history.

## Rules: placement
- **Desktop: top right. Phones: top center.** Same place every time, so people learn where to look.
- **Never cover what people need next**: it sits under the header (Back, profile, menu) and below the phone's notch.
- One at a time. If something new happens, the new toast replaces the old one.

## Rules: timing
- **Long enough to read**: 50ms per character, between 4 and 7 seconds. Count about 500ms per word, plus a little for people reading in a second language.
- **With an action (Undo), it stays until closed.** People need time to decide, and to reach it with a keyboard.
- **Pauses on hover and focus**, and ✕ always closes it.
- Important or long news doesn't time out at all. That's a sign it should be an Alert instead.

## Content
- A few words about what just happened: "Payment sent", not "Your payment has been sent successfully".
- **Two lines at most.** Lead with the result; skip "Successfully".
- The action is one verb: "Undo", "View", "Try again".

## Accessibility
- Announced by screen readers without moving focus: politely (`role="status"`) for neutral, success and info; right away (`role="alert"`) for warnings and errors.
- **Timing (WCAG 2.2.1, Timing adjustable):** it stays at least 4 seconds and pauses on hover and focus. With an action it never times out, so keyboard and screen-reader users can reach it.
- Toasts don't take focus, so the action is also available somewhere else on the page.

## Sources
Research summary: [`research/toast-placement.md`](../../research/toast-placement.md). It draws on Jay Kumar, "Toast notifications — how to make it efficient" (Bootcamp, 2023), and Vitaly Friedman, "Toasts and Snackbars UX Guidelines" (2025).

## Files
Web [`components/web/messages/toast.css`](../web/messages/toast.css), `toast.js` (`showToast()`) · App [`components/native/Toast.tsx`](../native/Toast.tsx) (`ToastProvider` + `useToast()`) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: message, icon, one action, close, auto-hide with pause, replace, phone layout
- [x] 2026-12-04: no side bar; top right / top center under the header; timing from length; Undo stays; slower exit
- [ ] Figma paused · [ ] real phone and screen reader test
