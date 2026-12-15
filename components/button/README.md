# Button

*Atom · Platform type: **Resize** (same design on desktop and mobile; only sizes change) · Status: draft 1 (2026-12-02)*

A button starts an action. If it takes you somewhere else, it's a **Link**, even when it looks like a button.

## Variants
| Variant | Use it for | Colors (theme roles) |
|---|---|---|
| **Primary** | The main action on a screen. **One per view.** | `background/primary` · `text/on-primary` |
| **Accent** | A highlighted secondary action, or a moment you want to feel special (your warm opposite) | `background/accent` · `text/on-accent` |
| **Secondary** | Other actions next to a primary | outline `border/strong` · `text/primary` |
| **Ghost** | Low-emphasis actions: "Cancel", toolbars, actions inside cards | `text/primary`, no fill until hover |

### Danger tone (works with every variant)
Add `data-tone="danger"` (app: `tone="danger"`) to any variant for actions that delete, remove or can't be undone.

| Variant + Danger | Looks like | Use it for |
|---|---|---|
| Primary | Red fill · `background/error` · `text/on-error` | The final "Delete" / "Close account" in a confirmation dialog |
| Secondary | Red outline and text · `border/error` · `text/error` | A delete action that sits next to other actions, not the main one |
| Ghost / Icon button | Red text or icon, pale red hover · `text/error` · `background/error-subtle` | Row actions (🗑 Remove), toolbars |

- **Destructive actions always use the Danger tone**, in every place they appear: a button, an icon button, a menu item, a row action. That covers delete, remove, close account, cancel a payment, discard changes. The red warns people before they press.
- The other way round too: use red **only** for destructive actions, never just to mean "important".
- In a confirmation flow, the button that *opens* the dialog is Secondary + Danger, and the final button inside it is Primary + Danger. The safe choice ("Keep account") sits next to it and gets the focus.
- Not destructive, so not red: Log out, Cancel (closing a dialog), Back, Archive (it can be found again).
- If the action can be undone, prefer a plain Remove plus an Undo Toast over a confirmation dialog.
- `data-variant="destructive"` is the older name for Primary + Danger. It still works.

## Sizes
| Size | Desktop height | Mobile height | Use |
|---|---|---|---|
| **Small** | 32 | 40 (tap area still 48) | Dense UI, inside cards and tables |
| **Medium** (default) | 40 | 48 | Almost everything |
| **Large** | 48 | 56 | Hero actions, the last step of a flow |

Mobile is bigger because fingers are bigger than cursors. On mobile, every button's tappable area is at least 48×48, even the small one.

## States
| State | What changes | Motion (liquid-weighty) |
|---|---|---|
| Default | — | — |
| Hover *(desktop only)* | Fill one step deeper (`…-hover`) | Color fade, 150ms |
| Pressed | Fill two steps deeper (`…-pressed`) | **Liquid squash:** it flattens and widens a little, like a drop under your finger, then springs back with a small settle |
| Focus (keyboard) | 3px ring in `border/focus`, 2px away from the edge | The ring slides out from the edge, 150ms |
| Disabled | `background/disabled` · `text/disabled` | None. Doesn't react to presses |
| Loading | Label fades out and a spinner fades in. The width stays the same, so nothing jumps | Fade 150ms. Spinner turns; with reduced motion it pulses instead |
| Success *(optional)* | A check draws itself, then it goes back to the label | The check lands with a little bounce. Only when nothing else confirms it (a "Saved" on a settings row). If a success screen, message or toast follows, skip it |

**Reduced motion:** no squash, no bounce. Colors still change, so feedback never disappears.

## Content
- Labels are **verbs**, short and specific: "Send money", not "OK" or "Submit".
- Sentence case. No full stop.
- Optional icon **before** the label (adds meaning: "Add", "Download") or **after** it (shows direction: "Continue →", "Open ↗"). Use one, not both. Icons are 16px on small buttons, 20px on the others, and take the label's color. The icon side gets 4px less padding so the button looks balanced.
- Icon-only buttons are a separate component, *Icon button*, because they need a text alternative.

## Usage: which button, or a link?
Decided 2026-12-03, based on common UX practice (see Lauren Waage, *The Definitive Guide to Buttons in UX*, 2024).

### 1. Does it *do* something, or *take you* somewhere?
| It… | Use | Examples |
|---|---|---|
| **Does something**: saves, sends, deletes, opens a dialog or menu, filters, toggles | **Button** (`<button>`) | Send money, Save, Add recipient, ⋯ More |
| **Takes you somewhere** and nothing else happens | **Link** (`<a href>`) | Forgot your password?, Read the terms, See all → |

- If a new page loads **after** an action, it's still a button. *Log in* logs you in first; the new page is the result.
- Navigation menus, tabs between pages, breadcrumbs and footer lists are **links**.
- A link can *look* like a button when it stands alone as an action (see step 3), but it stays an `<a href>` in code, so new tabs, copy link and the back button keep working.

### 2. Pick the emphasis
Ask these in order and stop at the first yes.

| Question | Use | Examples |
|---|---|---|
| Is it **the one thing this screen is for**? | **Primary** | Send money, Log in, Add to cart |
| Is it a **special moment** that should feel warm, not just important? | **Accent** | Claim reward, Upgrade, Start trial |
| Is it a real **alternative** to the main action, or important on its own? | **Secondary** | Create account (next to Log in), Save draft, Send another |
| Is it **low priority, frequent or a helper**? | **Ghost** | Cancel, Edit, Show more, See all →, card and toolbar actions |
| Is space tight and the icon **understood by everyone**? | **Icon button** (Ghost by default) | ✕ Close, ⋯ More, 🗑 Remove, ♡ Save |
| Does it **delete, remove or can't be undone**? | Add the **Danger tone** to whichever you picked | Remove (icon), Close account (Secondary), Delete (Primary, in the dialog) |

**The blur test:** blur the screen (or squint). The main action should still be the first thing you see. If two things fight for attention, one of them is too loud.

### 3. Link or Ghost button?
Both can take you somewhere. Pick by **where it sits**:
- **Inside a sentence or part of the content** (a paragraph, "Forgot your password?" under a field, a footer list) → **Link**.
- **On its own, as an action** in a card or section header, or next to other buttons ("See all →", "View details") → **small Ghost button**, written as `<a href>`. It gets the same tap area, hover shape and alignment as the buttons around it.

### Rules
- **One Primary per view** (per screen, dialog or card). Two equally important actions? Neither is Primary: use two Secondaries.
- **Never Primary and Accent in the same group.** Two loud buttons compete; pick one.
- **Accent is rare.** If it shows up on every screen, it stops feeling special. Use it for at most one moment per flow.
- **Ghost is never the only main action** of a screen. It's quiet by design, so people miss it. The main action needs a fill (Primary or Accent).
- **Ghost and Link need a calm background.** Over a photo or a busy pattern they lose contrast; put them on a solid surface or use Secondary.
- **Don't dress an action as a link.** "Play" or "Pay" written as plain text makes people wonder whether it will really happen. Actions look like buttons.
- **Don't use a button to navigate a menu.** Tabs between pages, nav bars and side menus are links.
- **Red only for destructive actions** (see Danger tone). Never for "important".
- **No floating action button.** On phones the main action of a flow goes in the sticky bar at the bottom (see Groups of buttons).

### Examples
| Place | Actions |
|---|---|
| Log in | **Log in** Primary · **Create account** Secondary · *Forgot your password?* Link |
| Send money, review step | **Send** Primary (lg) · **Back** Ghost (lg), far left |
| Card header | **See all →** small Ghost, `<a href>` |
| List row | ✏️ Edit Icon button · 🗑 Remove Icon button + Danger. 3+ actions: ⋯ with a Menu |
| Close account | Opener: Secondary + Danger · in the dialog: **Keep account** Secondary + **Close account** Primary + Danger |
| Dialog | **Cancel** Ghost or Secondary · **Save** Primary |

## Groups of buttons
Rules for buttons that sit together (decided 2026-12-03). Code: `components/web/layout/actions.css` (`ds-actions`).
- **Same size.** Every button in a group, and every button that finishes the same step, uses one size. If the main action is `lg`, Back is `lg` too.
- **Most important on the right** (at the end). Order by importance from left to right: ghost → secondary → primary. Example: *Share receipt* (ghost) · *Send another* (secondary). Back always goes on the far left, pushed away from the rest with a spacer.
- **One primary per group**, at most. If two actions are equally important, neither is primary: use two secondaries.
- **Phones:** a group stacks full width, most important **on top**. Back + Next stay side by side (Back keeps its size, Next fills the rest).
- **Phones, the buttons that move a flow forward** (Next, Review, Send) sit in a bar **fixed to the bottom** of the screen (`data-sticky`), always in reach of the thumb, with the surface's bar background. Leave about 96px under the content so nothing hides behind it. In that bar the buttons sit side by side, the most important **on the right**, same as everywhere else.
- **In a flow with steps, the buttons never move.** See "Buttons in a flow with steps" below.
- **Waiting for required fields:** the main button looks disabled until they're filled, but stays focusable and explains what's missing when pressed (see Form field).

## Buttons in a flow with steps
Rules for onboarding, checkout and any flow with Steps (decided 2026-12-03). People learn where Next is on the first step; if it moves, they have to look for it again on every step.
- **One footer for the whole flow.** The buttons live in one actions bar (`ds-actions`) at the bottom of the panel, *outside* the step's content. The content changes; the footer stays.
- **Fixed places.** Back is always on the far left, the main action always on the far right, with a spacer between them. Never put the buttons inside the content, where a longer text would push them down.
- **Back on step 1 keeps its place.** It's hidden (`data-reserve`), not removed, so the main action doesn't slide over when Back appears on step 2.
- **The footer doesn't move up and down** when several steps have buttons. In a panel with a fixed height (onboarding), it's pinned to the panel's bottom. In a long page that scrolls, use `data-sticky="always"`: it stays at the bottom of the screen on every size. On phones it's always the bar fixed to the bottom.
- **Short flows keep it simple.** When only one step has buttons (Send money on desktop: pick a person, then the amount), there's nothing to jump between, so the buttons sit **right below the form**, where people finish reading. On phones they're still the bar fixed to the bottom.
- **A step without buttons hides the whole footer.** When picking from a list moves you on (choose a recipient), there's nothing to press, so the footer stays hidden on that step. Buttons never show up somewhere else instead.
- **Give the main action a minimum width** on desktop, so a longer label (Send €1,250.00) doesn't move its left edge.
- **Same size on every step.** Back and the main action share one size (usually `lg`) from the first step to the last.
- **Only the label changes.** Next → Get started → Create account. The variant stays Primary; the button doesn't turn into another kind.
- **Skip** (optional) is a small Ghost button at the top right, away from the footer, so it's never pressed by mistake instead of Next. Hide it on the last step.
- **Prefer a toast to a success screen.** "€250.00 sent to Ana Silva" in a Success toast (with "Share receipt" as its action) is enough, and people go straight back to what they were doing. Use a result page only when it has real content of its own (a welcome, a receipt to keep).
- **A result page is not part of the form,** so it never uses the flow's footer: no Steps, no Back, and its own button sits in its content.

## Accessibility
- It's a real `<button>`, so Enter and Space work and screen readers announce it.
- Disabled buttons use `aria-disabled` so they stay focusable and screen readers can still explain them. Consider *not* disabling at all: let people press, then explain what's missing (see the form error rule).
- Loading sets `aria-busy="true"`, and the label stays available to screen readers.
- Text contrast passes AA (4.5) in all 12 themes (see `tokens/themes/contrast-report.md`).

## The wow detail
The **liquid squash**: pressed buttons deform like a drop of liquid, not just shrink. With the *weighty* motion personality, the bounce back has a little overshoot. Same component, different feel per theme.

## Files
- Web: [`components/web/button/`](../web/button/): `button.css`, `button.js`, `preview.html`
- App: [`components/native/Button.tsx`](../native/Button.tsx) (React Native, phone sizes, same variants, states and liquid squash)
- Figma: **Button** component set in the Design System file

## Definition of Done: where Button stands (2026-12-02)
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
