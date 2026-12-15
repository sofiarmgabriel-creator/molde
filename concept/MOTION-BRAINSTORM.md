# Motion Brainstorm

*Phase 0, step 2, point 8. A menu of interaction and motion styles to react to. Mark each one: ❤️ love / 🤔 maybe / ✗ no.*

**Try them live:** [Motion Playground](https://claude.ai/artifact/PtjnRwUZBij9hhF9rsaPKN) has an interactive demo of every row in both tables (source: [motion-playground.html](motion-playground.html)). Mark your reactions there, then copy them back to Claude.

Your principle: **motion signals state, not just style.** So each style below lists what it's *good at communicating*, not just how it looks.

---

## Part 1: Motion styles (how things move)

| # | Style | What it is | Good at signaling | Examples to look at | Your reaction |
|---|---|---|---|---|---|
| 1 | **Physical / spring** | Things have weight and bounce; they overshoot slightly and settle | "This responded to you"; confidence | Material 3 Expressive, iPhone | ❤️ |
| 2 | **Snappy / precise** | Fast, no bounce, very exact | Speed, efficiency, "this is a professional tool" | Linear, Raycast | 🤔 |
| 3 | **Fluid / liquid** | Shapes flow, stretch and merge like liquid | Things joining or splitting (e.g. a button becoming a menu) | Apple Dynamic Island, Liquid Glass | ❤️ |
| 4 | **Morphing** | One element transforms into the next instead of disappearing (button → sheet, card → full page) | "Where did this come from / where did it go?" No user gets lost | iPhone app opening, Material container transform | ❤️ |
| 5 | **Shared element / continuity** | An element (a photo, an amount) travels from one screen to the next | Continuity between screens | Photo gallery → detail views | ❤️ |
| 6 | **Gesture-driven** | Things follow your finger, rubber-band at the edges, and can be thrown or caught mid-motion | Direct control: "I'm in charge" | Swipe to dismiss, pull to refresh, iOS sheets | ❤️ |
| 7 | **Choreographed / staggered** | Elements arrive one after another in a deliberate order | Hierarchy: "look here first, then here" | Onboarding flows, dashboards loading | ❤️ |
| 8 | **Ambient / living** | Slow, subtle, always-on motion (breathing gradients, drifting light) | Calm, "this is alive"; pairs naturally with Aurora UI | Weather apps, music players | ✗ |
| 9 | **Depth / 3D tilt** | Elements tilt and shift in layers as you move the cursor or phone | Tactility and premium feel; pairs with glass and clay | Apple Wallet cards, tilting credit-card designs | ❤️ |
| 10 | **Cursor-reactive / magnetic** *(desktop)* | Buttons pull toward the cursor; the cursor changes shape over elements | "This is interactive"; playful precision | Award-winning portfolio sites (Awwwards) | ✗ |
| 11 | **Scroll-driven storytelling** *(mainly desktop)* | Scenes play, pin and transform as you scroll | Narrative: great for portfolio case studies | Apple product pages | ❤️ |
| 12 | **Kinetic typography** | Text moves, assembles, scales or reacts | Emphasis and personality | Film titles, editorial sites | ❤️ |
| 13 | **Celebration / reward** | A burst of motion (and haptics) on success | "You did it", positive reinforcement | Duolingo lesson complete, Cash App payment sent | ❤️ |

---

## Part 2: State signals (where motion earns its place)
These are the moments where motion stops people from second-guessing an action. They're especially important for **fintech**, where people need to feel **safe**.

| State | What motion should make clear | Possible approach | Your reaction |
|---|---|---|---|
| **Pressed** | "I registered your tap" | Instant squash/scale + haptic | ❤️ |
| **Loading** | "I'm working on it, nothing is broken" | Skeletons, progress that shows real progress, optimistic UI (show the result right away, confirm quietly) | ❤️ |
| **Success** | "It's done, and it worked" | A clear confirmation moment, e.g. a check that draws itself, or a signature celebration for big moments | ❤️ |
| **Error** | "Something needs your attention here" | A small shake or a highlight that leads the eye to the problem, never just a red message somewhere | ❤️ |
| **Value change** | "This number changed, and by how much" | Numbers that roll or count to the new value (balances, prices) | ❤️ |
| **Irreversible action** | "Are you sure? This is serious" | Hold-to-confirm or swipe-to-confirm with progress, so a slip of the finger can't send money | ❤️ |
| **Focus / attention** | "Look here next" | Gentle highlight or movement toward the next step | ❤️ |
| **Disabled → enabled** | "You can continue now" | The button "wakes up" when the form becomes valid | ❤️ |
| **Navigation** | "You went deeper / came back" | Direction-based transitions (forward slides one way, back the other) | ❤️ |
| **Background update** | "Something new arrived" | A subtle arrival animation, never a sudden jump | 🤔 |

---

## Part 3: Questions to answer after reacting
1. Which **3–4 styles** felt most "you"?
2. Should the **fintech app and the portfolio move differently?** (e.g. the app is precise and reassuring, the portfolio is expressive and playful). Adaptive Themes makes this possible.
3. Where's the line between **"wow"** and **"safe"** in the fintech app? Which moments can be playful, and which must be calm?
4. Finish the sentence: **"It moves like ______."**

---

## What your reactions say (2026-11-28)

**Your picks:**
- **Love:** 10 of the 13 styles, and 9 of the 10 state signals.
- **Maybe:** snappy, and background update.
- **No:** magnetic cursor, ambient.

**Patterns Claude sees** (check them, they're a reading, not a decision):
1. **Nothing just appears or disappears.** You loved morphing, fluid, shared element and navigation direction. Things *become* other things and *travel* between places, so people never get lost.
2. **Weight over speed.** Spring got a love; snappy only got a maybe. Your motion has mass and bounce instead of being instant and clinical.
3. **Motion answers the person, it doesn't show off at them.** Your two "No"s, magnetic and ambient, are the only styles that move *without* you doing anything. Everything you loved reacts *to* you: a press, a drag, a tilt, a scroll, a success.
4. **Feedback is non-negotiable.** You loved almost every state signal, which matches your "never silent" rule.

**Loving 10 styles is fine, but they can't all be equal.** If everything is a signature moment, nothing is. Here's a suggested split (move things around):

| Layer | When it shows up | Styles |
|---|---|---|
| **Everyday language** (every component) | Every tap, change and screen | Spring · Morphing · Shared element · Gesture-driven |
| **Structure** (pages and flows) | When content arrives or you move between screens | Staggered · Navigation direction |
| **Signature moments** (rare, so they stay special) | A few times per product | Fluid/liquid · 3D tilt · Kinetic type · Scroll storytelling · Celebration |
| **Not in the system** | Never | Magnetic cursor · Ambient (always-on motion) |

---

## Draft motion personalities (pick one, mix, or rewrite)
*Claude's drafts from your reactions. The final sentence must be yours.*

**A. "It moves like a physical object in your hand."**
Everything has weight. It squashes when pressed, follows your finger, springs back when you let go and settles with a small bounce. *Feels:* tactile, trustworthy, real.

**B. "It moves like liquid that knows where it's going."**
Elements flow into each other. A button melts into a sheet, a card stretches into a page, and nothing pops in from nowhere. *Feels:* smooth, elegant, surprising.

**C. "It moves like a performer who never misses a cue."**
Calm and exact for everyday tasks, then a bold, choreographed moment when something matters (a payment sent, a case study opening). *Feels:* confident, expressive, in control.

> **Your motion personality:** It moves like ______________________________
>
> *Working direction: **B** (2026-11-28). Revisit with real components: once the first components exist, try "light and silky" against "heavy, lands with weight" on them, then lock the sentence and the motion tokens.*
>
> **Update 2026-12-02:** after comparing both in the primitives preview, you prefer **liquid-weighty**: *flows, then lands with a small bounce*. It is now the default motion personality (`tokens/options/motion-personality.json`); silky stays available as a theme option.

---

## Easiest way to decide
Reading about motion is hard. Seeing and *feeling* it is easier. Options:
- Look at the examples listed above on your phone and computer.
- Ask Claude for a **motion playground**: one interactive page where you can try every style and state signal side by side, and change speed and bounce. It's built once and reused later as a reference for your motion tokens.
