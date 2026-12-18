# Accessibility

*Foundation · Target: WCAG 2.2 level AA, on web and app · Based on the W3C's Web Content Accessibility Guidelines*

Everyone should be able to use what we build: with a screen reader, a keyboard, a switch, zoomed in to 400%, in bright sun, with shaky hands or a tired mind. The system does much of this for you; this page says what it does and what's still your job.

## Overview
### Our target
**WCAG 2.2, level AA**, for both the website and the app.

- **WCAG** (Web Content Accessibility Guidelines) is the international standard from the W3C. Version 2.2 (October 2023, updated December 2024) is the latest; meeting it also meets 2.1 and 2.0. It's the same text as the ISO standard **ISO/IEC 40500:2025**.
- In Europe, the **European Accessibility Act** applies to banking and e-commerce products, measured with the standard **EN 301 549**, whose 2026 version uses WCAG 2.2. So AA isn't a nice-to-have for a fintech product: it's the law.
- WCAG is written for the web, but **WCAG2ICT** explains how the same rules apply to native apps, so our app components follow them too.
- We go **beyond AA** where it's cheap and helps a lot: 48px tap areas on phones (AAA asks 44), Reduce motion respected everywhere (AAA), and a high-contrast fallback for Windows.

### How WCAG is built
**4 principles → 13 guidelines → testable success criteria**, each at level A (the basics), AA (our target) or AAA (the extra mile).

| Principle | In one line |
|---|---|
| **Perceivable** | People can see or hear everything, in whatever way works for them |
| **Operable** | People can use everything, with whatever they use to control a device |
| **Understandable** | People understand the content and how things work |
| **Robust** | It works with today's and tomorrow's assistive technology |

### Who does what
<span class="ds-badge" data-size="sm" data-tone="success">Built in</span> the components handle it; use them as documented and it's done.
<span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> the components make it possible; you need to use them right (a label, a heading level, alt text).
<span class="ds-badge" data-size="sm" data-tone="info">Your job</span> depends on your content and pages; the system can't decide it for you.

The **Checklist** tab goes through every AA criterion that applies to our kind of product.

## Principles
### 1 · Perceivable
**What the system does**
- **Contrast is checked for every theme.** The build checks 61 color pairs in each of the 18 themes (every pair a component puts together, 1,098 checks in all), 4.5:1 for text and 3:1 for icons, outlines and focus rings, and fixes failures automatically. Reports: `tokens/themes/contrast-report.md` (per theme, with every automatic fix) and `tokens/themes/component-contrast-report.md` (`npm run audit:contrast`). New palettes are checked the moment they're added.
- **Never color alone:** errors have an icon and words, links are underlined, selected tags get a ✓, alerts have a colored bar and their own icon, over-budget bars say "over".
- **Text resizes:** web font sizes are in rem, so they grow with the person's own browser text setting, and pages zoom to 200% and beyond; app text follows the phone's text size. Layouts reflow down to 320px wide without sideways scrolling.
- **Structure is real:** headings are headings, lists are lists, tables are tables, so screen readers can navigate them.
- **Windows high-contrast mode** is supported: components switch to system colors instead of disappearing.

**What you do**
- Write **alt text** for meaningful images ("Ana Silva", "Chart: spending rose in December"); use `alt=""` for decoration.
- Give **charts** a text alternative (a table or a sentence with the key numbers).
- Captions and transcripts for **video and audio**.
- Don't put text in images.

### 2 · Operable
**What the system does**
- **Everything works with a keyboard**, in a logical order, with the same visible **focus ring** everywhere (3px, with a gap, 3:1 contrast). Focus is never trapped, except inside an open Dialog, where it should be.
- **Focus is never hidden** behind the sticky Header or the phone Tab bar (WCAG 2.2).
- **Big enough targets:** at least 24×24px everywhere (the AA rule), and 48×48px on phones.
- **No dragging required** (WCAG 2.2): no component needs dragging, and future ones (sliders, reordering) will always offer buttons too. **No tricky gestures:** everything works with a single tap.
- **Motion is calm and optional:** Reduce motion turns off squash, bounce, sweeps and slides; nothing flashes.
- **Timing:** Toasts stay at least 5 seconds and pause while pointed at or focused, and they're never the only way to do something.
- Shortcuts use a modifier key (⌘K), so they can't fire by accident.

**What you do**
- One `h1` per page, then headings in order, and a **"Skip to content"** link on websites.
- **Page titles** that say where people are ("Send money · Liquid").
- Link text that makes sense on its own ("Read the pricing guide", not "click here").

### 3 · Understandable
**What the system does**
- **Forms help people succeed:** visible labels, hints before typing, errors only after people act, messages that say how to fix it, and errors that clear as soon as they're fixed. Submit focuses the first problem.
- **Predictable:** focusing or changing something never jumps to another page by itself; Switches act immediately, Checkboxes wait for Save, and the docs say which is which.
- **Consistent:** the same component looks and behaves the same everywhere, in every theme.
- **Serious actions are confirmable:** destructive Dialogs focus the safe button; the Send money flow has a review step.

**What you do**
- **Plain language** and short sentences; explain jargon.
- Set the page **language** (`<html lang="en">`), and mark passages in another language.
- **Don't ask twice** for what people already gave you in the same flow (WCAG 2.2), and don't require memory puzzles to sign in: allow password managers and paste (WCAG 2.2).
- Keep **help** (chat, contact) in the same place on every page (WCAG 2.2).

### 4 · Robust
**What the system does**
- Built on **real elements** (`button`, `a`, `input`, `dialog`) and the ARIA patterns the W3C recommends (combobox, listbox, menu, tabs, switch), so assistive technology knows the **name, role and state** of everything.
- **Status messages are announced** without moving focus: toasts, result counts, errors, loading.
- On the app, every component sets its accessibility role, label, state and hint for VoiceOver and TalkBack.

**What you do**
- Don't rebuild components with `div`s; if something's missing, it becomes a new component.
- Keep the name people **see** inside the name screen readers **hear** (a button that says "Send" shouldn't be called "Submit form").

## Checklist
WCAG 2.2 **A and AA** criteria for our kind of product, and who covers each. 🆕 marks what's new in 2.2.

### Perceivable
| Criterion | Level | Who | How |
|---|---|---|---|
| 1.1.1 Non-text content | A | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Icons are hidden or named; Icon buttons require a name. You write alt text for images |
| 1.2 Captions, audio description | A/AA | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | For any video or audio you publish |
| 1.3.1 Info and relationships | A | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Real headings, lists, fieldsets, labels. You pick heading levels |
| 1.3.2 Meaningful sequence | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Reading order follows the layout |
| 1.3.3 Sensory characteristics | A | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Don't write "press the round button on the right" |
| 1.3.4 Orientation | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Works in portrait and landscape |
| 1.3.5 Identify input purpose | AA | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Add `autocomplete` (email, name, transaction-amount…) to inputs |
| 1.4.1 Use of color | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Every state has a non-color cue |
| 1.4.3 Contrast (minimum) | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | 4.5:1 text, checked in all 18 themes |
| 1.4.4 Resize text | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Font sizes in rem follow the browser setting; zoom to 200% works |
| 1.4.5 Images of text | AA | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Use real text |
| 1.4.10 Reflow | AA | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Components reflow to 320px; keep your layouts flexible too |
| 1.4.11 Non-text contrast | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | 3:1 for outlines, icons, focus ring |
| 1.4.12 Text spacing | AA | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Components grow with their text instead of fixed heights; check your layouts with a text-spacing bookmarklet |
| 1.4.13 Content on hover or focus | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Tooltips can be pointed at, dismissed with Esc, and stay while needed |

### Operable
| Criterion | Level | Who | How |
|---|---|---|---|
| 2.1.1 Keyboard | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Every component works with the keyboard |
| 2.1.2 No keyboard trap | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Only an open Dialog holds focus, and Esc leaves it |
| 2.1.4 Character key shortcuts | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Shortcuts use ⌘ / Ctrl |
| 2.2.1 Timing adjustable | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Toasts pause on hover/focus and are never the only path |
| 2.2.2 Pause, stop, hide | A | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Loading animations stop when done; carousels you add need pause |
| 2.3.1 Three flashes | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Nothing flashes |
| 2.4.1 Bypass blocks | A | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Add "Skip to content" and landmarks (header, nav, main) |
| 2.4.2 Page titled | A | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Unique, descriptive titles |
| 2.4.3 Focus order | A | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Components keep order; Dialogs return focus to their button |
| 2.4.4 Link purpose | A | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Descriptive link text |
| 2.4.5 Multiple ways | AA | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Navigation plus search or a sitemap |
| 2.4.6 Headings and labels | AA | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Form fields always have labels; you write clear ones |
| 2.4.7 Focus visible | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | One focus ring everywhere |
| 2.4.11 Focus not obscured 🆕 | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Pages scroll so the sticky Header and Tab bar never cover focus |
| 2.5.1 Pointer gestures | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Single taps only |
| 2.5.2 Pointer cancellation | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Actions happen on release; sliding off cancels |
| 2.5.3 Label in name | A | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Keep visible words inside the accessible name |
| 2.5.4 Motion actuation | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | No shake-to-do-something |
| 2.5.7 Dragging movements 🆕 | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | No component requires dragging; future ones (sliders, reordering) will always have a button alternative |
| 2.5.8 Target size (minimum) 🆕 | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | 24px minimum (32px small controls on desktop, 48px on phones) |

### Understandable
| Criterion | Level | Who | How |
|---|---|---|---|
| 3.1.1 Language of page | A | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | `<html lang>` |
| 3.1.2 Language of parts | AA | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | `lang` on passages in another language |
| 3.2.1 On focus · 3.2.2 On input | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Nothing jumps away on its own |
| 3.2.3 Consistent navigation | AA | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Same Header/Tab bar order on every page |
| 3.2.4 Consistent identification | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Same icon and label for the same action |
| 3.2.6 Consistent help 🆕 | A | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Help links in the same place on each page |
| 3.3.1 Error identification | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Form field errors: outline, icon, words |
| 3.3.2 Labels or instructions | A | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Form field labels and hints; you write them |
| 3.3.3 Error suggestion | AA | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Write messages that say how to fix it |
| 3.3.4 Error prevention (financial) | AA | <span class="ds-badge" data-size="sm" data-tone="warning">Shared</span> | Review step before money moves; confirm or undo |
| 3.3.7 Redundant entry 🆕 | A | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Don't ask twice in one flow; pre-fill |
| 3.3.8 Accessible authentication 🆕 | AA | <span class="ds-badge" data-size="sm" data-tone="info">Your job</span> | Allow paste and password managers; no puzzles |

### Robust
| Criterion | Level | Who | How |
|---|---|---|---|
| 4.1.2 Name, role, value | A | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Real elements and W3C patterns |
| 4.1.3 Status messages | AA | <span class="ds-badge" data-size="sm" data-tone="success">Built in</span> | Toasts, counts, errors, loading are announced |

## Charts and data
- **Every mark that carries data** (bars, lines, dots, pie slices) needs **3:1** against what's behind it (the card), in every theme and mode.
- Never draw data with `*-subtle` backgrounds: those are for surfaces and measure about 1.1:1.
- Default chart colors until the Chart component lands:

| Mark | Role | Contrast on a card |
|---|---|---|
| Highlighted value (this month) | `background/primary` | 4.7–6.8:1 |
| Other values | `border/strong` | 4.0–6.2:1 |
| Axis labels | `text/secondary` | 6.9–9.2:1 |

- Don't rely on color alone: highlight the current value in a second way too (a bolder label, or the value written on it), and give the chart a text alternative (`role="img"` + `aria-label` with the takeaway).

## Testing
Test every new screen this way before calling it done. Most of it takes minutes.

### 1. Keyboard only (2 minutes)
Unplug the mouse. **Tab** through everything: can you reach and use it all, in a sensible order, always seeing where you are? **Esc** closes things; focus comes back where it was.

### 2. Zoom (1 minute)
Browser zoom to **200%** and **400%**, or the phone's largest text size. Nothing cut off, overlapping or scrolling sideways.

### 3. A screen reader (5 minutes)
- **Mac / iPhone:** VoiceOver (⌘F5 on Mac; Settings → Accessibility on iPhone).
- **Android:** TalkBack. **Windows:** NVDA (free).

Go through the page by headings, then by controls: does every element say what it is, its name and its state ("Notifications, switch, on")?

### 4. Settings people really use (2 minutes)
**Reduce motion**, **dark mode**, **Windows high contrast**, and **increased contrast** on iPhone. Everything should still work and be readable.

### 5. Automated checks
- `npm run lint:tokens`: components use theme roles only (so contrast holds in every theme).
- `npm run build`: re-checks contrast for every theme.
- A browser checker like **axe DevTools** (free) or Lighthouse catches the easy misses. Automated tools only find part of the problems, so the steps above still matter.

### Definition of Done
Every component's checklist has an **Accessibility** item. A component isn't done until it passes steps 1–4 on desktop and a real phone.

## Content
How we write affects accessibility as much as how we build.

- **Plain language:** short sentences, everyday words. Explain jargon ("IBAN, your account number").
- **Buttons say what happens:** "Send €250", not "Submit". Dialog buttons are verbs.
- **Links say where they go**, and make sense out of context.
- **Labels are short nouns** above the field; hints explain format; errors explain the fix.
- **Headings describe the section**, in sentence case.
- **Alt text** says what matters about the image, not "image of".
- **Don't rely on position or color** in instructions ("the green button").
- **Numbers and money:** write them the way people read them ("€1,200.50"); screen readers read tabular numbers fine.
