# Toasts: where they appear, and when to use them (2026-12-04)

**Decided (2026-12-04):** desktop top right and phones top center, both just under the header. The suggested rule changes below are in the Toast spec, and the colored side bar is gone from Toast and Alert.

Sources, paraphrased:
- **Jay Kumar**, "Toast notifications — how to make it efficient", Bootcamp / Medium, Sep 2023
- **Vitaly Friedman**, "Toasts and Snackbars UX Guidelines", LinkedIn, Jun 2025

## What each source says

### Kumar: a useful tool, if it's placed and timed well
- **What toasts are for:** short, low-attention updates such as success, error or "do this next". Never the main way to tell someone something, because toasts disappear.
- **Placement depends on the product.** Operating systems put them next to their status bar, so you link the two (law of proximity). Figma puts them at the **bottom center**, because a corner would cover the panels people work in.
- **The rule that matters most:** a toast must never cover an important part of the screen.
- **Timing:**
  - About 500 ms per word, plus 1 second of buffer for people reading in a second language. A 10-word toast stays about 5 seconds.
  - Over about 140 characters, don't let it disappear at all.
  - **A toast with an action shouldn't disappear on its own.**
  - Important toasts stay; minor ones go. Example: macOS hides Slack notifications but not the low-battery warning.
- **Motion:** about 400 ms to come in (the time it takes to shift attention) and a slow exit (about 1.8 s). It stays while the pointer is over it.
- **Size:** a fixed width that grows taller with the text. **Two lines at most.**
- **Looks:** a color and an icon per type help people recognize it.

### Friedman: often the wrong tool, so use them sparingly
- **Every common position has a problem:**
  - Top right is easy to miss.
  - Top center is distracting.
  - The bottom of the page is hard to focus on.
  - Wherever it sits, it is usually **far from where the person clicked**, and it can cover content and navigation.
- **Better options:**
  - Show the result **where the action happened**: inline, or a change to the thing itself, such as a "Saved ✓" state on the button.
  - Use a message at the top of the page, or a persistent status bar.
- **Never use toasts for:** errors (people need them while fixing things), anything critical, or frequent updates.
- **Good uses:** passive news such as "it worked", a state change, or a mild warning.
- **Timing:**
  - About 50 ms per character, kept between **2 and 7 seconds**.
  - Fade in over 200–400 ms; fade out over 0.7–1.5 s.
  - Disappearing toasts can fail **WCAG 2.2.1 (Timing Adjustable)**: people must be able to stop, change or extend time limits.
  - Passive messages are better kept until people close them or leave the page.
- **Keyboard:** toasts don't get focus, so they're hard to use with a keyboard. Stacking several at once is "no great solution".
- Neither article covers Undo in detail. Friedman doesn't cover styling at all.

## Where both agree
1. **Toasts are for small, passive news.** Errors and anything important belong in a banner (Alert) or inline.
2. **Placement is about not covering things,** and ideally being near what changed.
3. **Timing should depend on how long the text is,** and toasts with an action or a lot of text shouldn't disappear on their own.
4. **Show one at a time;** avoid stacks.

## How our Toast compares today
| Rule | Ours now | Matches? |
|---|---|---|
| Errors that need fixing go in Alert or inline | Yes, in the guidelines | ✓ |
| Doesn't cover key controls | Phones: sits above the bottom button bar and tab bar | ✓ |
| Bottom center on desktop (like Figma) | Yes | ✓, but Friedman says the bottom is hard to notice |
| Timing based on text length | Fixed: 5 s, or 8 s with an action | ✗ |
| A toast with an action doesn't disappear | It disappears after 8 s | ✗ (Kumar) |
| Pauses on hover and focus | Yes | ✓ |
| One at a time | Yes, a new one replaces the old | ✓ |
| Two lines at most | Not stated | ✗, easy to add to the guidelines |
| Exit slower than entry | Exit 200 ms, faster than entry | ✗ (both suggest a slower fade out) |

## Placement options to choose from
- **A. Bottom center, as now.**
  - Desktop: bottom center. Phones: full width, above the tab bar or bottom buttons. Same as Figma and Material.
  - Covers the least and lines up with the bottom tab bar on phones.
  - Downside (Friedman): easy to miss on large screens.
- **B. Bottom center, plus "feedback near the action" as a rule.**
  - Keep A, but add a guideline: when the result is visible on screen, change the thing itself instead, for example the button shows "Saved ✓" or the row updates.
  - Toasts are then only for results you can't see from where you are, such as "Payment sent" after the screen closes.
  - **Recommended.** It follows both articles and needs no new layout.
- **C. Top center.**
  - Near the page title and status area, like the iPhone's own alerts.
  - More noticeable, but more distracting, and it covers the header and back button.
- **D. Bottom right on desktop, bottom on phones.**
  - The operating-system style.
  - Stays out of the main content on wide screens, but is easy to miss (Friedman) and far from centered layouts.

## Suggested rule changes, whatever the position
- **Timing from length:** about 50 ms per character, between 4 and 7 seconds.
- **Toasts with an action** (Undo) stay until closed, or until the person moves on.
- **Two lines at most;** longer text belongs in a banner.
- **Slower fade out,** about 700 ms.
