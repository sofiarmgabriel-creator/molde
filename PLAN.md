# Molde Design System Plan

A white-label, atomic design system for **(1) my portfolio** and **(2) my app**, built in Figma and code, on desktop and mobile. Built with AI in a way that wastes as little as possible.

---

## Principles

| # | Principle | What it means in practice | How I'll check it |
|---|---|---|---|
| 1 | **Bold & original** | The UI must have a WOW factor and stand out, with a clear point of view that doesn't look like any existing system (especially not AI defaults). Bold, interactive motion is part of the identity | The "AI-default blocklist" test (below) + "could this be mistaken for another product?" + "would someone screenshot or record this?" |
| 2 | **Wow that works** | Wow and usability carry equal weight. The wow never costs usability, and usability is never an excuse for blandness. Simple, elegant solutions with care for every small detail. Build **Minimum Lovable Products**, not MVPs. People should like it, feel safe, trust it, and understand it without a manual. Accessibility is built in from the start | WCAG 2.2 AA, keyboard + screen reader tested, 48×48 touch targets, reduced-motion version works, real usage in portfolio/app |
| 3 | **Atomic & evolving** | Start with the smallest pieces, compose upward, and keep iterating, improving and scaling. Grow only when a real need appears | Nothing gets built without a use case in a reference scenario (see Phase 7) |
| 4 | **Motion signals state, not just style** | Motion shapes the experience, not just the visuals: it guides attention and keeps users from second-guessing an action | For every animation: "which state or change does this communicate?" If the answer is "none", it's decoration and must justify itself as a signature moment |

**Vision:** *Global Design System meets Adaptive Themes.* One global system (shared structure, behavior and quality) with adaptive themes that let very different products feel like themselves: a bold retail fintech app, a portfolio that sells your work, and future products.

### Staying original: the AI-default blocklist
AI-generated UIs gravitate to the same choices. Treat these as **banned unless chosen on purpose**:
- Inter / system-ui as the only font, or the usual geometric sans pairings
- Indigo/violet/purple gradients as the default accent
- Uniform `rounded-2xl` cards with soft grey shadows
- Emoji or generic outline icons as decoration
- Centered hero + 3 feature cards + CTA layouts
- Evenly spaced, low-contrast, "safe" type scales
- The same "fade up on scroll" on every element, and a uniform 300ms ease-in-out everywhere

### Exploring on purpose: surface styles
You chose to explore **Glassmorphism, Aurora UI, Skeuomorphism, Neumorphism and Claymorphism**, plus **brighter colors and stronger combinations**. These are allowed as deliberate explorations, with rules so they stay original and usable:

| Style | Strength | Watch out for | Rule |
|---|---|---|---|
| **Glassmorphism** | Layering and depth; content stays visible behind panels | Text on blur can become unreadable; heavy blur slows down mid-range phones; it's now Apple's signature look | Text always passes contrast on its worst-case background; a solid fallback for "Reduce transparency"; make the glass your own (tint, edge, grain), not Apple's |
| **Aurora UI** | Atmosphere and warmth; works well with ambient motion | One of the most common AI-generated looks | Your own colors and shapes, never the default purple/blue blobs; used for backgrounds and moments, not everywhere |
| **Skeuomorphism** | Real-world cues make things obvious ("I can press this"), which helps "no manual needed" | Can feel dated or heavy | Modern and selective: physical cues on interactive elements only (e.g. a toggle that looks pressable) |
| **Neumorphism** | Soft, tactile, calm | Known accessibility problems: very low contrast, and buttons don't look clickable. This conflicts with "understand everything" | Only for non-essential decoration, or with added contrast and clear borders; never the only signal for an interactive element |
| **Claymorphism** | Playful, friendly 3D; good for illustrations, icons and empty states | Can look childish, which is risky for "safe and trustworthy" in fintech | Best for illustration and reward moments, not core controls |
| **Brighter colors, stronger combinations** | Energy and boldness | Bright colors often fail contrast with white text | Use OKLCH and wide-gamut (P3) colors for extra vividness on modern screens; each bright color gets tested text pairings |

**Decided (2026-11-28): surface style is a theme setting.** Each theme picks its own surface, so one theme can be glass and another clay. Nothing in the benchmark does this, so it claims the empty "bold + multi-brand" space.

**Rule:** AI never chooses the aesthetic. You make the creative decisions (concept, type, color, shape language, motion personality). AI does the systematic work: generating scales, checking contrast, writing boilerplate, auditing.

---

## Architecture: white-label from day one

White-label works because components only ever use **semantic tokens**. A brand is a swappable set of values underneath them.

```
Primitives (per brand)      →  Semantic tokens (shared contract)  →  Components
brand-a/color/coral-500         color.bg.accent                       Button
brand-b/color/lime-500          color.text.primary                    Input
                                space.inset.md                        Card
```

**Theme = Brand × Mode × Platform**
- **Brand:** any product. It starts with 2–3 contrasting **demo themes** that prove the system adapts; real products (portfolio, fintech app, others) plug in later as their own themes
- **Mode:** `light`, `dark`
- **Platform/density:** `desktop`, `mobile-web`, `app` (type scale, spacing, touch targets, radius can differ)

In Figma, each axis is a Variable collection with modes. In code, each axis is a `data-*` attribute or class:
```html
<html data-brand="portfolio" data-theme="dark" data-platform="mobile">
```

### Desktop vs mobile: every component has a mobile version
Tokens are shared, but **components are not identical across screen sizes.** Each component is designed in both versions, and its differences fall into one of three types:

| Type | What changes | Example | How it's handled |
|---|---|---|---|
| **1. Resize** | Only sizes: text, padding, touch target | Button, Badge, Checkbox | Platform tokens switch automatically, so one design with a `Platform` property shows both |
| **2. Reshape** | Same component, different layout or anatomy | Card (horizontal → stacked), Table (columns → list rows), Tabs (full row → scrollable), Form (2 columns → 1) | One component with a `Platform = Desktop / Mobile` variant, each with its own layout |
| **3. Swap** | A different component does the same job | Modal → Bottom sheet, Top nav → Tab bar / drawer, Dropdown → Action sheet, Hover tooltip → Tap / inline hint, Side panel → Full-screen page | Two components documented as an **adaptive pair**: one usage page explains when each one appears |

**Mobile covers both the mobile website and the app.** They share the mobile design; the app only adds native behaviors (gestures, haptics, safe areas).

**In Figma:** every component has a `Platform` property (Desktop / Mobile), even type 1, so designers always pick the right version deliberately. Swap pairs sit next to each other on the same page.

**Starting classification** (to be reviewed as each component is designed):
| Resize | Reshape | Swap |
|---|---|---|
| Button, Icon button, Link, Text, Heading, Badge, Tag, Avatar, Checkbox, Radio, Switch, Spinner | Input & Form field, Card, List item, Tabs, Pagination, Toast/Alert position, Footer, Case-study block, Gallery, Table | Modal ↔ Bottom sheet, Header nav ↔ Tab bar/drawer, Select/Menu ↔ Action sheet/native picker, Tooltip ↔ Inline hint, Breadcrumb ↔ Back button |

### Motion system: bold and interactive
Motion is a core part of the system's identity, not decoration added at the end. Every component has its motion designed and specified.

**Three levels of motion**
| Level | What it is | Where | Character |
|---|---|---|---|
| **1. Feedback** | Instant reactions to input: press, hover, toggle, focus, drag | Every atom | Fast, physical, satisfying: the "feel" of the system |
| **2. Transitions** | Things appearing, leaving, changing state, moving between screens; shared elements that travel from one screen to the next | Molecules, organisms, navigation | Clear and directional: shows where things came from and went |
| **3. Signature moments** | The WOW: hero animations, scroll-driven storytelling, cursor-reactive elements, gesture-driven interactions, success celebrations | Key moments in the portfolio and app | Bold and memorable, used deliberately. If everything is a signature moment, nothing is |

**What makes motion feel bold and interactive (not just decorative)**
- **It responds to the user.** Elements follow the cursor or finger, react to speed, and can be interrupted mid-animation. This is the difference between "animated" and "alive".
- **It uses springs** (physics-based movement with bounce and weight) for interactive things, and timed easing curves for simple fades.
- **It has choreography:** elements move in a deliberate order (stagger), not all at once.
- **It has its own personality,** defined in Phase 0 next to the visual concept (e.g. "snappy and elastic", "heavy and precise").

**Motion tokens**
- **Duration:** `instant`, `fast`, `base`, `slow`, `dramatic`
- **Easing:** `standard`, `enter`, `exit`, `expressive` (with overshoot)
- **Springs:** `snappy`, `bouncy`, `heavy` (stiffness + damping values)
- **Choreography:** `stagger.short`, `stagger.long`, plus distance and scale amounts
- Each brand can have its own motion personality (part of white-label).

**Desktop vs mobile motion**
| Desktop | Mobile (web + app) |
|---|---|
| Hover states, cursor-reactive effects, scroll-driven scenes | No hover: press states, swipe and drag gestures that follow the finger |
| Larger, more cinematic transitions | Shorter distances and durations (small screens make big moves feel slow) |
| — | **Haptics** (small vibrations) paired with key motions in the app |

**Motion spec for each component** (documented in Figma and the docs)
Trigger → what moves → from / to → duration or spring token → easing token → desktop vs mobile difference → haptic (app) → reduced-motion version

**Bold but responsible**
- **Reduced motion:** when someone turns on "Reduce motion" on their device, big movement becomes a simple fade or instant change. Feedback never disappears completely.
- **No flashing** more than 3 times per second, and no large parallax that can cause motion sickness without a reduced version.
- **Performance:** animations move and fade elements rather than resizing them, so they stay smooth (60 frames per second), even on a mid-range Android phone.

**Tools (decided for you)**
| Use | Tool | Why |
|---|---|---|
| Designing and prototyping motion | **Figma** (prototyping and motion features) | You stay in your design tool. Claude can read the motion from Figma to code it |
| Signature, interactive animations (illustrations, characters, hero moments) | **Rive** | You design an interactive animation once with states (idle, hover, pressed, success…), and the **same file runs on the website and in both apps** |
| Component motion on the web | **Motion** (a code library) | The standard for spring and gesture animation on the web |
| Component motion in the app | **Reanimated** (the React Native equivalent) | Smooth, gesture-driven animation on iPhone and Android |

**What a brand is allowed to change:** color primitives, font families, radius, shadow/elevation style, motion personality, and **surface style**.

### Surface style as a theme setting
Every theme chooses a surface: **flat, glass, clay, skeuomorphic or soft (neumorphic)**, optionally with **aurora** backgrounds.
- **Surface tokens** describe the material: background opacity, blur, highlight/edge, inner and outer shadows, texture/grain, and depth.
- **Components never hardcode a material.** A card asks for `surface.raised` and the theme decides whether that's frosted glass, soft clay or a flat color. This is the same idea as semantic color tokens, applied to materials. Components get no per-surface variants or options (confirmed 2026-12-02 on the Button).
- **Each surface has a built-in safe fallback** for accessibility settings ("Reduce transparency", high contrast) and for low-power devices, so readability and performance never depend on the surface chosen.
- **The rules in the "Exploring on purpose" table apply to every surface,** e.g. soft/neumorphic surfaces always add clear borders on interactive elements.
- **Done check:** every component is tested on every surface, not just every color theme.
- **Status colors per palette (2026-12-03):** success, warning, error and info are generated per palette from the base set: lean ≤20° toward the main color, take its energy (chroma ×0.7–1.3; strengthened 2026-12-03 at your request), stay inside each status's color family, step ≥25° away from look-alike primary/accent colors inside their own color family. Status styles (classic, neon, soft, earthy) via `"statusStyle"`; Neon night = neon, others classic (confirmed 2026-12-03) (preview: `tokens/preview/status-styles.html`). Override per palette with `"status"` in `tokens/source/palettes.json`. Comparison on Color → Themes. Strength and look confirmed 2026-12-03.
- **Built 2026-12-03:** `data-surface` on `<html>` (web) and `surface` in the app's `ThemeProvider`; each palette has a default in `tokens/source/palettes.json` (all **flat** for now, to be decided). Roles in `components/web/surface.css`; used by Card, Dialog, Select/Menu panels, Header, Tab bar, Segmented thumb and the page (glass aurora). Docs: Surface switch in the Theme panel, live comparison on Elevation & surface. Reduce transparency / increase contrast → solid; forced colors → no blur. App: glass stays ≥90% solid unless a blur view is added. **Open:** which palette gets which surface; check reduced-transparency fallback on a real device.
**What stays fixed across brands:** semantic token names, component APIs, spacing grid, a11y rules, behavior.

---

## Phases

### Phase 0: Benchmark, concept & setup (no components yet)

#### Step 1: Benchmark analysis
**Goal:** learn what makes great systems work (and where they fail), so you can take the *thinking* without copying the *look*. Principle #1 still applies: benchmark the structure, process and behavior, not the visual style.

**Who to benchmark** (pick 8–12 across the groups, each one for a specific reason)
| Group | What to learn | Candidates |
|---|---|---|
| **Expressive & bold** | How systems create WOW and personality | Material 3 Expressive, Spotify Encore, Duolingo, Mailchimp, Nothing |
| **Motion leaders** | Motion principles, tokens, interactive motion | IBM Carbon (productive vs expressive motion), Material motion (springs), Apple HIG motion, Duolingo (Rive), Stripe, Linear |
| **Multi-brand / white-label** | Theming, token tiers, one system for many products | Adobe Spectrum, Salesforce Lightning (where design tokens began), Twilio Paste |
| **Desktop + mobile / native** | Adapting components across platforms | Apple Human Interface Guidelines, Material 3, Uber Base, Tamagui (web + React Native) |
| **Usability & accessibility rigor** | Clarity, content and a11y standards | GOV.UK Design System, Atlassian, Shopify Polaris, GitHub Primer |
| **Outside design systems** (for wow) | Fresh ideas no system has yet | Award-winning sites (Awwwards, FWA), game UI, motion graphics, editorial and poster design |

**How to analyze each one: a scorecard mapped to your principles**
| Criterion | Question | Score 1–5 |
|---|---|---|
| Wow & originality | Is it memorable? Could you recognize it without the logo? | |
| Usability & a11y | Is it clear, easy to use and accessible? | |
| Atomic structure | Do small pieces build up cleanly into bigger ones? | |
| Tokens & theming | Could it be re-skinned for another brand? | |
| Desktop ↔ mobile | Do components truly adapt, or just shrink? | |
| Motion | Is motion specified, bold, interactive, and has a reduced version? | |
| Documentation | Could someone new use it correctly from the docs alone? | |
| Design ↔ code | Do Figma and code match? | |

For each system, also capture:
- ✅ **Steal (the idea, not the look):** 2–3 things that work, with screenshots or screen recordings
- ❌ **Avoid:** 2–3 things that don't work
- 💡 **Gap:** something it doesn't do that you could

**Outputs**
- [x] Desk research + pre-filled scorecards: [research/benchmark-desk-research.md](research/benchmark-desk-research.md) (AI, done 2026-11-28)
- [x] Primary references chosen: **Material 3 Expressive** and **Apple HIG / Liquid Glass** (study their Figma kits; don't copy the look)
- [x] ~~Your hands-on review~~: skipped; the AI scores (including Wow) were accepted
- [ ] *(Optional, later)* A benchmark board (FigJam or Miro) with screenshots and recordings, useful for the case study
- [x] A **one-page summary:** top patterns to adopt, top mistakes to avoid (in the research file)
- [x] An **opportunity map:** what no system does well yet. **This is where your originality comes from.** Result: multi-brand *and* bold is empty
- [ ] Each insight linked to a principle or phase in this plan
- [ ] *(Portfolio bonus: this becomes the "research" chapter of your design system case study)*

**AI's role (kept efficient)**
- **AI does:** desk research, reading each system's documentation and summarizing its token structure, theming, motion specs and platform guidance into the scorecard. One research pass, saved to a file, never repeated.
- **You do:** the experience. Click, scroll, swipe and *feel* the motion yourself. Wow can't be judged from a summary.

#### Step 2: Concept & setup
- [ ] Write a **one-paragraph concept** for the system's personality, in your own words: use [concept/CONCEPT.md](concept/CONCEPT.md)
- [x] Make a moodboard. *UI board + 6 palettes done (2026-12-02), see [moodboard-notes.md](research/moodboard-notes.md) and [color-palettes.md](research/color-palettes.md). Off-screen board skipped for now*
- [x] Motion exploration: done through the [Motion Playground](concept/MOTION-BRAINSTORM.md). Working direction: *"liquid that knows where it's going"*, to re-test on the first real components
- [ ] *Moved: **signature moments** are defined per product, when a real product plugs in as a theme (the system is product-agnostic, so there's nothing to anchor them to yet)*
- [ ] Name the system (it becomes the token prefix, e.g. `--sg-color-bg-primary`). *Later. Until then the prefix is a placeholder, `ds`, which is a one-line change to rename*
- [x] Naming convention: `{category}.{property}.{variant}.{state}` (technical call, made by Claude 2026-12-02)
- [ ] Set up the repo: Git, `CLAUDE.md`, folder structure (see the end of this file)
- [x] The app will be downloaded from app stores (iPhone + Android, via React Native). See Technical decisions

### Phase 1: Primitives
- [ ] **Color:** 1–2 brand hues, 1 neutral scale, 4 feedback hues. 11-step scales (50–950) built in **OKLCH** so lightness steps are perceptually even (this also separates you from AI-default HSL palettes). *First pass done 2026-12-02: all six palettes → 23 scales in `tokens/primitives/color.json`, made by `scripts/build_color_scales.py` from `tokens/source/palettes.json` (preview: `tokens/preview/color-scales.html`). Wide-gamut P3 versions come later. Feedback colors are a first proposal*
- [ ] **Typography:** 1 display face with character + 1 workhorse text face. *Your picks (2026-12-02), free fonts only: text = DM Sans or Inter; display = Clash Display, Cabinet Grotesk or Bebas Neue.* **Chosen 2026-12-04: display = Syne** (Google Fonts), replacing Clash Display. *Fonts are a theme setting, so all of them go in the theme selector and you choose by comparing.* *Draft 1 done 2026-12-02, see `tokens/` and the preview `tokens/preview/primitives.html` (rebuild: `python3 scripts/build_primitives_preview.py`)* Type scale with **separate desktop and mobile ratios** (e.g. 1.333 desktop / 1.2 mobile)
- [ ] **Spacing:** 4px base, scale 0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 *Draft 1 done 2026-12-02, see `tokens/` and the preview `tokens/preview/primitives.html` (rebuild: `python3 scripts/build_primitives_preview.py`)*
- [ ] **Radius, border width, elevation, opacity.** *Roundness is a theme setting (decided 2026-12-02): presets sharp, soft, round, pill.* *Draft 1 done 2026-12-02, see `tokens/` and the preview `tokens/preview/primitives.html` (rebuild: `python3 scripts/build_primitives_preview.py`)*
- [ ] **Surface primitives:** blur levels, translucency, highlights, inner/outer shadows, grain, for each surface style *Draft 1 done 2026-12-02, see `tokens/` and the preview `tokens/preview/primitives.html` (rebuild: `python3 scripts/build_primitives_preview.py`)*
- [ ] **Motion:** durations, easings, springs and stagger tokens, tested as small Figma/Rive prototypes until they feel right (see Motion system) *Draft 1 done 2026-12-02, see `tokens/` and the preview `tokens/preview/primitives.html` (rebuild: `python3 scripts/build_primitives_preview.py`)*
- [ ] **Breakpoints & grid:** mobile 4-col, tablet 8-col, desktop 12-col *Draft 1 done 2026-12-02, see `tokens/` and the preview `tokens/preview/primitives.html` (rebuild: `python3 scripts/build_primitives_preview.py`)*
- [x] **Iconography:** **Phosphor Icons** (technical call by Claude, 2026-12-02, from your brief: rounded, outline + filled, free). Free MIT license, 6 weights including regular (outline) and fill, works on web and React Native. Wrapped in our own Icon component, so it can be swapped later

### Phase 2: Semantic tokens & themes
- [x] Color roles: `bg`, `surface`, `text`, `border`, `accent`, `feedback`, `focus`, plus `hover`/`pressed`/`disabled` states. *Draft 1 done 2026-12-02: `tokens/semantic/roles.json` → `scripts/build_themes.py` → `tokens/themes/` + preview `tokens/preview/themes.html`*
- [x] Type roles: `display`, `heading-lg/md/sm`, `body-lg/md/sm`, `label`, `caption`, `code`
- [x] Spacing roles: `inset`, `stack`, `inline`
- [ ] Create **2–3 contrasting demo themes** (e.g. vivid and bold vs calm and minimal, possibly with different surface styles) × light/dark, and verify all text/UI pairs pass contrast. If the same components look right in very different themes, the system is truly adaptive. *Done as **all six palettes × light/dark = 12 themes**, 34 contrast checks each, all passing (report: `tokens/themes/contrast-report.md`). Still to do: your visual check*
- [ ] Add a **theme selector** (palette × mode × surface style) to Storybook and the reference scenarios, so anyone can switch themes live and compare. Starting palettes: the six in [research/color-palettes.md](research/color-palettes.md). *First version in `tokens/preview/themes.html`; moves into Storybook in Phase 3+*
- [ ] Platform tokens: `size.touch-target` ✓, mobile type scale ✓, density (still to do)

### Phase 3: Token pipeline (design ↔ code)
*In plain terms: connect your Figma variables to code so one change updates both. Claude does the technical setup; you review the result visually.*
- [x] Tokens live in **JSON (W3C DTCG format)**, the single source of truth (`tokens/`)
- [x] **Style Dictionary** (a free tool that converts the master file) generates CSS variables for the portfolio and React Native tokens for the app. *Done 2026-12-02: `npm run build` → `build/web/tokens.css` (switch with `data-theme`, `data-mode`, `data-roundness` on `<html>`) and `build/native/` (plain values for the app). Motion personality and roundness now reach web and app; letter spacing per type role added 2026-12-02 (`--type-<role>-letter-spacing`). Surface options added 2026-12-03 (`data-surface`). Fixed 2026-12-02: negative font-size steps (−1, −2) were overwriting steps 1 and 2 on the web, so small headings and large body text showed at 12–14px*
- [x] Figma Variables sync from the JSON via Figma MCP (2026-12-02). File: "Design System" in Figma. `scripts/build_figma_sync.py` writes the code; collections **Primitives** (334, named by hue) and **Theme** (63 roles grouped by background / text / border, see [tokens/NAMING.md](tokens/NAMING.md), one theme at a time: free Figma plan = 1 mode per collection). 20 text styles (desktop + mobile) and 5 elevation styles. To show another theme in Figma: `python3 scripts/build_figma_sync.py theme <palette> <light|dark> <roundness>` and Claude pushes it
  - [ ] Install **Syne** (Google Fonts), plus **Clash Display** and **Cabinet Grotesk** (Fontshare) as candidates, on your Mac so Figma can use them; display text styles use DM Sans as a placeholder until then
  - [ ] Later, if you upgrade Figma: add modes so themes switch per frame
- [x] A lint script that fails if a component uses a hardcoded value or a primitive: `npm run lint:tokens` (checks `components/`)

### Phase 4: Atoms
**Figma is paused (2026-12-02):** the free plan's limits blocked the work, so components are built in code first (web + app). Figma catches up later, from the code.

*Started 2026-12-02 with **Button**: draft 1 in Figma (page "Button") and web code (`components/web/button/`, preview via `npm run serve`). Status in [components/button/README.md](components/button/README.md). **Icon** draft 1 the same day: 45 Phosphor icons (outline + filled as a theme setting) in Figma (page "Icon") and web (`components/web/icon/`), now used inside Button. Status in [components/icon/README.md](components/icon/README.md). Add icons with `npm run icons`. **App versions** of Theme, Icon and Button in `components/native/` (React Native). **Icon button** draft 1: web, app, and a Figma plugin in `figma-plugins/icon-button/` (Figma's monthly MCP limit was reached, so Figma work goes through plugins you run). Status in [components/icon-button/README.md](components/icon-button/README.md). **Text, Heading, Link** and the **form controls** (Input/Textarea, Checkbox, Radio, Switch) draft 1 the same day, web + app; then the **small atoms** (Badge, Tag, Avatar, Divider, Spinner, Skeleton) and the Visually-hidden / Focus-ring utilities. Specs in `components/<name>/README.md`, previews in `index.html`. New tokens: `size/avatar`.*

Icon · Text · Heading · Link · Button · Icon button · Input · Textarea · Checkbox · Radio · Switch · Badge · Tag · Avatar · Divider · Spinner · Skeleton · Visually-hidden · Focus ring

### Phase 5: Molecules
*Started 2026-12-02 with **Form field** (label, optional, hint, error with icon, counter, groups; error timing from the form-error rule), web + app + docs sandbox. Then **Select** and **Menu** (shared dropdown panel; a bottom sheet / action sheet on phones). Fixed the same day: the sharp and soft roundness presets and the silky motion never applied (the default was attached to the page root and won); defaults now use `:where(:root)`. 2026-12-03: **Tooltip, Alert, Toast** (the Communication group), then **Card** and **List item**, then **Tabs** and **Segmented control**, then **Search** and **Progress** (bar + steps), found missing by the scenarios. Fixed the same day: Select showed the browser's own button border.*

Form field (label + input + hint + error) · Select · Search · Tooltip · Toast · Alert · Tabs · Segmented control · Breadcrumb · Pagination · Card · List item · Menu

*2026-12-03 (in progress): **Summary list, List section header, Stat, Empty state, Breadcrumb, Pagination** and **Footer** (Phase 6) built for the web, with READMEs, docs menu entries and sandboxes. **Still to do:** app versions (Summary, Stat, EmptyState, Pagination, list section header), swapping the hand-made stand-ins in the scenarios, browser check.*

### Phase 6: Organisms
*Started 2026-12-03 with **Dialog** (bottom sheet on phones, Drawer), **Header** (app, large title, website with phone menu) and **Tab bar**, web + app; the scenarios now use them instead of stand-ins.*

Header/Nav (desktop + mobile drawer/tab bar) · Footer · Modal/Sheet (bottom sheet on mobile) · Form · Data table / list · Empty state · Case-study block · Gallery/media viewer

### Phase 7: Reference scenarios
*Draft 1 of all six done 2026-12-03, in the docs under **Scenarios** (pages in `docs/scenarios/`, each with Preview on desktop/phone and Notes). Built only from the system via the new one-file bundles `components/web/ds.css` + `ds.js`. Gaps they found (each listed in its Notes): Search, Progress (bar + steps), Summary/description list, List section headers, Charts, Stat, Dialog/Bottom sheet, Header/Tab bar/Footer (Phase 6), Pager, Quote, Media; and two missing icons (added).*

The system isn't built for one product, so it's tested on **generic scenarios** that cover what most products need:
- **Landing / showcase page** (storytelling, scroll, hero moments)
- **Dashboard** (data, cards, numbers that change)
- **Form & checkout flow** (inputs, validation, confirming a serious action)
- **List → detail** (navigation, shared-element transitions)
- **Onboarding** (choreography, first impressions)
- **Settings** (density, toggles, many small components)

Each scenario is built on desktop and mobile, in every demo theme. If a scenario needs something missing, that becomes the next component. Real products (portfolio, fintech app) come later, and use these scenarios as their starting templates.

### Accessibility (all phases)
*2026-12-03, contrast audit: every color pair the components use is now checked and auto-fixed by the build (61 per theme, 732 in all, all passing; `npm run audit:contrast` runs in `npm run build`). Fixes: outlines and focus rings one shade stronger in most themes; primary moved in Sunset heat light (coral → deeper red, white text), Neon night dark (deep violet → periwinkle, dark text) and Indigo & olive dark (one shade lighter, dark text), so checked boxes, switches, tabs and progress bars stand out 3:1. **Decided (2026-12-03): keep the new primaries.** Figma's Theme variables still have the old values (Figma paused).*
*2026-12-03: guidelines in the docs under **Foundations → Accessibility**: target **WCAG 2.2 AA** on web and app (EN 301 549 / European Accessibility Act), the four principles, a checklist of every A/AA criterion marked Built in / Shared / Your job, a 10-minute testing routine and content rules. Fixed while writing them: web font sizes are now rem (text follows the browser's text setting), and the sticky Header / Tab bar no longer hide the focused element (2.4.11).*

### Phase 8: Documentation
- [x] A docs site (Storybook or a custom site). **Make it a portfolio piece:** the system is itself a case study. *Started 2026-12-02 as a custom site in `docs/` (open with `npm run serve`): organized like Material 3 (Styles, then Components by purpose), with Overview · Specs · Guidelines · Accessibility tabs read from each README, and a **Sandbox** per component (live controls, desktop/mobile viewport, copyable code), replacing Figma for testing while it's paused. Chosen over Storybook because our components are plain HTML/CSS and the site needs Material-style navigation; Storybook may still come for the app components.*
- [ ] For each component: purpose, when / when not to use, anatomy, **desktop and mobile side by side**, variants, states, **live motion demo + motion spec**, a11y, content guidance, do/don't, code + Figma link
- [ ] A **motion page** explaining the personality, tokens and the three levels, with interactive demos (a strong portfolio piece on its own)
- [ ] Decision records (ADRs) for big choices: *why* OKLCH, *why* this font

### Phase 9: Governance & releases
- [ ] Semantic versioning + changelog
- [ ] Component status: `draft → beta → stable → deprecated`
- [ ] Release checklist: design↔code match, a11y, tokens only, docs

---

## Component Definition of Done
A component is "done" only when it has all of the following:
- [ ] Mobile version **designed**, not just shrunk: classified as Resize, Reshape or Swap, and for Swap, its pair is documented
- [ ] Figma: `Platform` property (Desktop / Mobile), variants match the code props, bound to variables, auto layout
- [ ] Built for the platform that needs it now (web or app); the other is added when needed, with the same tokens and behavior
- [ ] Code: semantic tokens only, every state (default, hover, focus-visible, active, disabled, loading, error)
- [ ] **Motion:** a spec for every state change (Level 1 at minimum), desktop + mobile versions, haptic in the app, reduced-motion version, smooth on a mid-range phone
- [ ] **Wow check:** does it have a distinctive detail (in motion, shape or type) that makes it unmistakably part of this system?
- [ ] A11y: keyboard, ARIA (web) or screen-reader labels (VoiceOver/TalkBack in the app), visible focus, contrast, 48×48 touch target, text scaling, reduced-motion support
- [ ] Works in every demo theme, both modes and every surface style
- [ ] Form fields: helper text is neutral by default. Errors appear only after the person acts (pressing submit or leaving the field), never on an untouched field. An error uses outline + icon + message, never color alone, and clears as soon as it's fixed (rule added 2026-12-02)
- [ ] Story + docs + Code Connect mapping
- [ ] Used in at least one reference scenario, and looks right in every demo theme

---

## AI workflow: skills, agents, and sustainability

### Who does what
| You (creative + judgment) | AI (systematic + mechanical) | Plain scripts (no AI at all) |
|---|---|---|
| Concept, moodboard, type and color choices | Generating scales from your inputs | Building tokens (Style Dictionary) |
| Shape language, motion personality | Contrast checks, naming audits | Linting for hardcoded values |
| UX decisions, component behavior | Boilerplate: stories, tests, docs drafts | Visual regression, unit tests |
| Final review of everything | Figma ↔ code drift detection | Formatting |

### Sustainability rules (cheaper, faster, less energy)
1. **Scripts beat prompts.** Anything repeatable and deterministic (token builds, lint, contrast math) becomes a script. That costs zero tokens forever.
2. **Write context once.** Put rules in `CLAUDE.md` (naming, token tiers, "never hardcode", a11y bar) so you never re-explain them. Keep it short (under ~150 lines); it's loaded every session.
3. **Pick the smallest model that works.**
   - **Haiku:** renaming, formatting, simple docs, quick lookups
   - **Sonnet:** most component building and audits
   - **Opus:** architecture, tricky a11y and interaction logic, reviewing whole systems
   - Lower the **effort** setting for routine tasks
4. **One task per session.** Use `/clear` between unrelated tasks. Long sessions re-send a growing context on every message.
5. **Point, don't paste.** Reference files (`tokens/semantic/color.json`) instead of pasting them, and ask for edits, not full rewrites.
6. **Turn a task into a skill after the 3rd time,** not before. Skills are cheap (they load only when used); agents are expensive (each one starts from scratch).
7. **Use subagents rarely.** Only for genuinely independent, wide tasks (e.g. auditing all 40 components). Never for one component.
8. **Batch reviews.** Audit 5 components at once instead of 5 separate conversations.
9. **Measure.** Check usage occasionally (`/usage`, or ask "explain my usage") to see where tokens go.

### Tools you already have
| Need | Tool |
|---|---|
| Build Figma variables, components, variants | `figma:figma-generate-library` + `figma:figma-use` (needs Figma connected via `/mcp`) |
| Link Figma components to code | `figma:figma-code-connect` |
| Animate in Figma / turn Figma motion into code | `figma:figma-use-motion`, `figma:figma-implement-motion` |
| Audits | `design-system-ops:token-audit`, `naming-audit`, `accessibility-per-component`, `drift-detection`, `theme-audit` |
| Before releasing a component | `design-system-ops:release-check` |
| Record decisions | `design-system-ops:decision-record` |
| Usage docs | `design-system-ops:usage-guidelines`, `token-documentation` |
| Design feedback | `design:design-critique`, `design:accessibility-review` |
| UX copy | `design:ux-copy` |

### Custom skills to create (only when the need is proven)
| Skill | When to create | What it does |
|---|---|---|
| `/new-component` | After building ~3 atoms by hand | Scaffolds the folder, story, test and docs stub, and enforces the Definition of Done |
| `/add-brand` | When adding the app brand | Creates the primitive file for a new brand and runs a contrast check on all semantic pairs |
| `/component-docs` | After writing ~3 docs pages | Drafts docs from the component's code + Figma, in your voice |

### Agents (keep it to one or two)
- **a11y-reviewer** (Sonnet, read-only): reviews a component against the Definition of Done. Run it at release time, not on every edit.
- Optional later: a **docs-writer** on Haiku.

### Hooks (automatic and free)
- After editing a component file, run the token lint script. It catches hardcoded values without spending any AI tokens.

---

## Suggested folder structure
```
design-system/
├── CLAUDE.md                  # rules for AI, short
├── PLAN.md                    # this file
├── decisions/                 # ADRs
├── tokens/
│   ├── primitives/
│   │   ├── portfolio.json
│   │   └── app.json
│   ├── semantic/              # shared contract
│   └── platform/              # desktop.json, mobile-web.json, app.json
├── build/                     # Style Dictionary config + outputs
├── components/
│   ├── web/button/            # portfolio version: code, styles, story, docs
│   └── native/button/         # app version: same tokens and behavior
├── scripts/                   # lint, contrast checks
└── .claude/
    ├── skills/
    └── agents/
```

---

## Technical decisions (made for you, in plain language)
You don't need to know the technology for these. Each choice is the safe, flexible option, and none of them locks you in.

| Decision | Choice | Why, in designer terms |
|---|---|---|
| Where tokens live | One master file (JSON) | It's like a master Figma library: change a value once and it updates everywhere |
| How tokens reach the website | **CSS variables** | The "language" every website understands, including your current portfolio |
| Portfolio | **Keep it as it is** (plain HTML) | It works, and the design system plugs into it without a rebuild |
| Components in code | **Plain HTML + CSS first** | Works in the portfolio today and in any web app later. Interactive pieces (menus, modals) get a little JavaScript when needed |
| Component showcase | **Storybook** while building + a **case-study page in your portfolio** | Storybook is the industry-standard "living style guide"; the case study is what recruiters see |
| The app | **React Native (with Expo)**, downloaded from the App Store and Google Play | One codebase gives you both an iPhone and an Android app. It's the most common choice for small teams and works well with AI tools |
| Tokens for the app | Generated automatically from the **same master file** | Change a color once and it updates the portfolio, the iPhone app and the Android app |

### What "app store" means for the design system
- **Two families of components:** web components for the portfolio and native components for the app, both built from the **same tokens, names and behavior rules**. They look like one family but are built twice, the way a brand has both a website and printed materials.
- **Build order:** design each component once in Figma, then build it where you need it first (usually the portfolio), and the app version when the app needs it.
- **Bold, but respect the phone.** Your visual language can be fully your own, but people expect certain phone behaviors: swipe back, bottom tab bars, bottom sheets, safe areas (the notch and home bar), and system text-size settings. Breaking these hurts usability, which goes against principle #2.
- **Extra things to design for the app:**
  - Touch targets of 44pt on iPhone and 48dp on Android. Use 48 to cover both
  - Text that scales with the phone's accessibility text-size setting (Dynamic Type)
  - Haptics (vibration feedback) as part of your motion personality
  - App icon, splash screen, and keyboard behavior in forms
  - Light/dark mode that follows the phone's setting

---

## Suggested first 5 weeks
| Week | Focus | Outcome |
|---|---|---|
| 1 | Phase 0, step 1: benchmark analysis | Scorecards, summary and opportunity map |
| 2 | Phase 0, step 2: concept, moodboards (visual + motion), signature moments, name, repo, `CLAUDE.md` | A clear point of view written down |
| 3 | Phase 1: primitives for the first demo theme | Color, type, space, motion in JSON + Figma |
| 4 | Phases 2–3: semantic tokens, light/dark, pipeline | Tokens build to CSS; theme switching works |
| 5 | Phase 4 start: Text, Button, Link, Icon | First atoms meet the Definition of Done; you then create `/new-component` |
