# Benchmark: Desk Research

*Phase 0, step 1. Researched 2026-11-28, updated 2026-11-28.*

**How to use this file**
- AI filled in the **factual** parts and the **Wow** assessment. These are marked *(AI)*. Treat them as a starting point and adjust them.
- **You** fill in the **experiential** parts: **Usability & a11y** and **Atomic structure**. Use the "Try this" list for each system: click, scroll, swipe and feel it yourself. You can also override any AI score.
- Facts marked ✓ were checked against current sources (listed at the end). The rest come from general knowledge, so verify them while you explore.
- Remember: take the *idea*, never the *look*.

---

## One-page summary
*The hands-on review was skipped (2026-11-28): the AI scores, including Wow, were accepted as they are. Usability & a11y and Atomic are left unscored.*

| System | Wow | In one line | Take (the idea) | Leave |
|---|---|---|---|---|
| **Material 3 Expressive** ⭐ | 4 | Bold, emotional, spring-based motion | Spatial vs effects springs, fast/default/slow; a full theme from one seed color | Its look, which is becoming the Android default |
| **Apple HIG / Liquid Glass** ⭐ | 4 | The reference for native, fluid, gesture-driven mobile | Interruptible gestures, Dynamic Type, one language adapting per platform | Glass/translucency and its legibility problems |
| **IBM Carbon** | 2 | Best framework for when motion is quiet vs loud | Productive vs expressive motion; duration scales with distance | Corporate neutrality |
| **Adobe Spectrum 2** | 3 | One token source feeding 100+ apps on every platform | Semantic naming, tokens as open data, readable by AI | Huge-company complexity |
| **Salesforce SLDS 2** | 2 | Structure strictly separated from theme | The white-label foundation; theming a non-developer can do | Brand = color only |
| **Shopify Polaris** | 2 | Content guidance and a big tech lesson | Components independent of any one framework | Being tied to a single framework |
| **Atlassian** | 2 | Mature tokens with light/dark | Elevation tokens (surface, raised, overlay) | Generic product look |
| **GitHub Primer** | 2 | Themes built for accessibility | High-contrast and color-blind themes as standard modes | Low wow |
| **GOV.UK** | 2 | The usability gold standard | Research behind every pattern; "one thing per page" on mobile | Zero delight |
| **Spotify Encore** | 4 | Bold consumer brand, "system of systems" | Foundation → web/mobile systems → product-specific systems | — (internal, not reusable) |
| **Duolingo** | 5 | Personality and motion drive the product | Celebration moments; Rive state-machine animations; motion + haptics + sound | Mascot/cartoon style |
| **Uber Base** | 3 | One stark identity across very different products | Serving different users (like your portfolio vs app) | — |
| **Twilio Paste** | 2 | Clear component docs | "When to use / when not to use" page structure | Neutral, web-only |
| **Tamagui** | N/A | Technical model for web + React Native | Shared tokens and themes across web and native | — (tool, not a system) |
| **Porsche** | 3 | Motion tokens tied to component types | "This duration is for hovers, this one for modals" | No reduced-motion guidance |
| **LocalTapiola Duet** | 2 | Two brands running on one system | A brand changes color, font *and* shape, set by one theme setting | Almost no motion |
| **Wonderflow Wanda** | 2 | Practical motion accessibility | Its reduced-motion checklist | Principles without numbers |

⭐ = primary reference

### Opportunity map: where your system can be original
| | **Neutral** | **Bold** |
|---|---|---|
| **Single brand** | Carbon, Polaris, Atlassian, Primer, GOV.UK | Duolingo, Encore, Apple, Material 3 Expressive |
| **Multi-brand / white-label** | SLDS, Duet, Paste, Spectrum | **Empty. This is your space** |

Your system's unique position: **multi-brand *and* bold, with motion documented for every component, clear desktop ↔ mobile rules, and public docs.** Nothing in this benchmark covers all of these.

---

## Primary references (chosen 2026-11-28)
These two are the main references for the system. **Study them, don't copy them:** take the qualities, never the look (principle #1).

| Reference | Why | Figma kit | What to study |
|---|---|---|---|
| [Material 3 Expressive](https://m3.material.io/) | Bold, springy, physics-based motion and expressive shapes | **Material 3 Design Kit** on Figma Community (search the name, then "Get a copy"). ✓ Updated with Expressive components and styles; check its changelog for the latest version | Spring motion (spatial vs effects, fast/default/slow), shape changes, how variants and variables are structured, how a theme is generated from one color |
| [Apple HIG / Liquid Glass](https://developer.apple.com/design/human-interface-guidelines/) | Fluid, gesture-driven, native mobile feel | ✓ Official kits for iOS 26 and **iOS 27** at [Apple Design Resources](https://developer.apple.com/design/resources/), plus an App Icon template. Main libraries are made in Sketch; the Figma versions are official but may be less complete | Sheets, tab bars and navigation (for your Reshape/Swap rules), interruptible gestures, Dynamic Type, component states |

**Write down what you like about each,** e.g. "the bounce when a switch toggles", "how a sheet follows my finger". These notes feed your Phase 0 motion personality.

---

## How the scores work

**A score measures how useful a system is as a reference for *your* goals, not how good the system is overall.** For example, GOV.UK scores low on motion on purpose: it's built for clarity, not delight.

**Rules**
- Scores run 1–5. A **2** has some of the "3" traits; a **4** has most of the "5" traits.
- **N/A** when information isn't public. Unknown is not the same as bad.
- Each system section gives a one-line reason for its Wow score.

### Wow *(AI)*: bold, disruptive, different
Three questions: **Bold:** how confident and strong are its choices? **Disruptive:** did it break conventions or change expectations in its category? **Different:** how far is it from the others in this list?

| Score | Meaning |
|---|---|
| 1 | Generic, interchangeable with others |
| 2 | Polished but familiar; safe choices |
| 3 | Distinctive in one area (e.g. color, illustration or motion) |
| 4 | Bold and recognizable without the logo; changed expectations in its category |
| 5 | Disruptive: set a new direction others copy, and is unmistakable across visuals, motion *and* interaction |

*Note: being widely copied makes a system less "different" over time. Material 3 Expressive is an example.*

### Free to use
| Mark | Meaning |
|---|---|
| ✅ Open | Open-source license: anyone can use the code in any project |
| ⚠️ Restricted | Code is available, but use is limited (e.g. only for apps on their platform) or some assets (icons, fonts) are restricted |
| ❌ Not available | Internal only, or only usable inside the company's own platform |

*Reading and learning from public docs is always fine, whatever the license. This column is about reusing their actual code and assets.*

### Public documentation
| Mark | Meaning |
|---|---|
| ✅ Full | Public site with foundations, components and guidance |
| ⚠️ Partial | Some public material (e.g. a code repository or articles only) |
| ❌ None | Only blog posts or talks about it |

### The other criteria (1 → 3 → 5)
| Criterion | 1 | 3 | 5 |
|---|---|---|---|
| **Tokens & theming** | Hardcoded values, one fixed look | Semantic tokens, light/dark | Clear primitive → semantic tiers, several brands, and brands can change more than color |
| **Desktop ↔ mobile** | One platform, or mobile is just shrunk | Responsive layouts and touch sizes | Documented rules for adapting, reshaping or swapping components, plus native behaviors |
| **Motion** | None or decorative | Duration/easing tokens + general guidance | Motion language: tokens incl. springs, levels, specs per component, interactive motion, reduced-motion versions |
| **Docs quality** | Component list only | Usage, variants, code examples | When/when not *and why*, a11y, content, do/don't, live demos |
| **Design ↔ code** | Figma and code drift | Same names, matched manually | One token source, Figma variants = code props, sync or checks keep them aligned |
| **Usability & a11y** *(you)* | Confusing or fails basics | Clear, meets WCAG AA | Effortless, research-backed, works with screen reader, keyboard and large text |
| **Atomic** *(you)* | Big one-off components | Clear small → large levels | Pieces combine cleanly with no duplicates; grows without breaking |

---

## Overview scorecard

| System | Wow *(AI)* | Free to use | Public docs | Usability & a11y *(you)* | Atomic *(you)* | Tokens & theming | Desktop ↔ mobile | Motion | Docs quality | Design ↔ code |
|---|---|---|---|---|---|---|---|---|---|---|
| [Material 3 Expressive](https://m3.material.io/) | 4 | ✅ | ✅ | | | 5 | 4 | 5 | 4 | 4 |
| [IBM Carbon](https://carbondesignsystem.com/) | 2 | ✅ | ✅ | | | 4 | 2 | 4 | 5 | 5 |
| [Apple HIG / Liquid Glass](https://developer.apple.com/design/human-interface-guidelines/) | 4 | ⚠️ | ✅ | | | 2 | 5 | 5 | 4 | 4 |
| [Adobe Spectrum 2](https://spectrum.adobe.com/) | 3 | ✅ | ✅ | | | 5 | 4 | 3 | 4 | 4 |
| [Salesforce SLDS 2](https://www.lightningdesignsystem.com/) | 2 | ⚠️ | ✅ | | | 5 | 2 | 2 | 4 | 4 |
| [Shopify Polaris](https://shopify.dev/docs/api/polaris) | 2 | ⚠️ | ✅ | | | 3 | 3 | 2 | 4 | 4 |
| [Atlassian](https://atlassian.design/) | 2 | ⚠️ | ✅ | | | 4 | 2 | 2 | 4 | 4 |
| [GitHub Primer](https://primer.style/) | 2 | ✅ | ✅ | | | 4 | 2 | 2 | 4 | 4 |
| [GOV.UK](https://design-system.service.gov.uk/) | 2 | ✅ | ✅ | | | 2 | 4 | 1 | 5 | 5 |
| [Spotify Encore](https://www.designsystems.com/how-spotifys-design-system-goes-beyond-platforms/) | 4 | ❌ | ❌ | | | 4 | 5 | 3 | N/A | 4 |
| [Duolingo](https://blog.duolingo.com/hub/design/) | 5 | ❌ | ❌ | | | N/A | 4 | 5 | N/A | 4 |
| [Uber Base](https://base.uber.com/) | 3 | ✅ | ✅ | | | 3 | 4 | 3 | 3 | 3 |
| [Twilio Paste](https://github.com/twilio-labs/paste) | 2 | ✅ | ⚠️ | | | 4 | 1 | 2 | N/A | 4 |
| [Tamagui](https://tamagui.dev/) | N/A | ✅ | ✅ | | | 4 | 5 | 4 | 3 | 3 |
| [Porsche Design System](https://designsystem.porsche.com/) | 3 | ⚠️ | ✅ | | | 3 | 2 | 4 | 4 | 4 |
| [LocalTapiola Duet](https://www.duetds.com/) | 2 | ? | ✅ | | | 4 | 2 | 2 | 4 | N/A |
| [Wonderflow Wanda](https://design.wonderflow.ai/) | 2 | ✅ | ✅ | | | 3 | 1 | 2 | 3 | 3 |

*Spotify Encore and Duolingo have no public system site, so their names link to the best public source. Twilio Paste's docs site now redirects to its code repository (✓ checked), so its docs quality is marked N/A until it's reviewed.*

*Porsche, Duet and Wanda were added from designsystems.surf after checking their sites (2026-11-28). Their Wow scores come from general knowledge, because the check read text only and saw no visuals, so confirm them yourself. "?" = license not stated.*

---

## Systems

### 1. [Material 3 Expressive](https://m3.material.io/) (Google): *motion leader, expressive*
**Why it's here:** the closest big system to your goals: bold, emotional, physics-based motion.
- **Wow (AI): 4.** Springs and expressive shapes were disruptive at launch (2025), but it's becoming the default look on Android, so it's getting less "different".
- **Free to use:** ✅ open source (Apache 2.0). **Docs:** ✅ full.
- **Tokens & theming:** full token system. **Dynamic color** generates a whole theme from one seed color.
- **Desktop ↔ mobile:** adaptive layouts across window sizes, with strongest support on Android.
- **Motion:** ✓ springs replace traditional easing curves (stiffness, damping). ✓ **Spatial springs** handle position and size, **effects springs** handle color and opacity, each with fast / default / slow speeds.
- **Steal:** the spatial vs effects split; fast/default/slow spring tokens; generating a full theme from one seed color (great for white-label).
- **Avoid:** its look, which is becoming the new default.
- **Gap:** no guidance for brand-specific signature moments.
- **Try this:** on an Android 16 phone or in demo videos, toggle switches, swipe notifications away, and use the volume slider. Notice the bounce and weight.

### 2. [IBM Carbon](https://carbondesignsystem.com/): *motion structure, docs quality*
**Why it's here:** the clearest *framework* for when motion should be quiet and when it should be loud.
- **Wow (AI): 2.** Very polished and consistent, but corporate and safe.
- **Free to use:** ✅ open source (Apache 2.0). **Docs:** ✅ full.
- **Tokens & theming:** 4 built-in themes (two light, two dark), with tokens for color, type, spacing and motion.
- **Desktop ↔ mobile:** mainly desktop / enterprise.
- **Motion:** ✓ two styles: **productive** (fast and subtle, for tasks) and **expressive** (visible, for significant moments like a new page or the primary action). ✓ Duration depends on the size of the movement and the style; tokens run from `fast-01` to `slow-02`.
- **Steal:** productive/expressive maps directly onto your Level 1–2 vs Level 3 motion. Durations scale with distance.
- **Avoid:** the neutral, corporate feel.
- **Gap:** expressive motion is still restrained, and there are no gesture or interactive guidelines.
- **Try this:** read the motion pages and compare the productive and expressive demos side by side.

### 3. [Apple HIG / Liquid Glass](https://developer.apple.com/design/human-interface-guidelines/): *mobile-native, bold platform move*
**Why it's here:** the reference for how iPhone users expect things to behave, and a recent example of a bold visual bet.
- **Wow (AI): 4.** Liquid Glass was a disruptive, platform-wide change, but glass is a widespread trend and early versions had legibility problems.
- **Free to use:** ⚠️ the guidelines are free to read, but the components only exist inside Apple's own development tools, for Apple devices. **Docs:** ✅ full.
- **Tokens & theming:** not white-label; one Apple look. Uses semantic system colors and Dynamic Type.
- **Desktop ↔ mobile:** ✓ Liquid Glass (2025) is the first single design language across iOS, iPadOS, macOS, watchOS and tvOS 26. Each platform has its own guidance.
- **Motion:** spring-based and interruptible by default; gestures are central. ✓ Liquid Glass is described as a "dynamic material" combining glass with fluidity.
- **Steal:** Dynamic Type (text scales with user settings); interruptible, gesture-driven motion; how one language adapts per platform.
- **Avoid:** glass/translucency. It's on your blocklist, and early releases were widely criticized for legibility. ✓ Even Apple's guidance asks for restraint with color in controls to keep them legible.
- **Gap:** custom brands are asked to "harmonize" with the system, which leaves little room for a strong identity.
- **Try this:** on an iPhone, swipe back halfway and let go, drag a sheet, and pull to refresh. Note what feels "expected".

### 4. [Adobe Spectrum 2](https://spectrum.adobe.com/): *multi-platform tokens, AI-ready*
**Why it's here:** one system serving 100+ apps across platforms, and very advanced in tokens.
- **Wow (AI): 3.** Friendlier and warmer than most enterprise systems, with distinctive illustration and color, but its interaction is conventional.
- **Free to use:** ✅ open source (Apache 2.0 for tokens and code libraries). **Docs:** ✅ full (✓ the site now introduces a "Spectrum Hub").
- **Tokens & theming:** ✓ semantic tokens describe purpose (e.g. `accent-background-color-default`). ✓ Tokens are published as open data (`@adobe/spectrum-tokens`) for any platform or tool.
- **Desktop ↔ mobile:** ✓ Spectrum 2 **deliberately looks different on each platform**, a change from the original, which aimed for consistency.
- **Motion:** documented, but not a highlight.
- **AI:** ✓ offers MCP servers so AI assistants can query its tokens and docs directly.
- **Steal:** semantic naming; one token source feeding many platforms; making the system readable by AI (efficient: AI reads your rules instead of guessing).
- **Avoid:** complexity. It's sized for a huge company.
- **Gap:** personality lives mostly in illustration and color, not interaction.
- **Try this:** open the S2 Tokens Viewer and follow how one token flows into components.

### 5. [Salesforce Lightning (SLDS 2)](https://www.lightningdesignsystem.com/): *white-label structure*
**Why it's here:** the system that introduced design tokens, and a strong model of separating structure from theme.
- **Wow (AI): 2.** Built for customization, so the default look is deliberately neutral.
- **Free to use:** ⚠️ ✓ code is open source (BSD 3-Clause), but ✓ icons and images are CC BY-ND (you can use them with credit, but not modify them), and the font has its own license. **Docs:** ✅ full.
- **Tokens & theming:** ✓ SLDS 2 separates **structure** from **theme** using "styling hooks" (CSS variables). ✓ Customers can make their own theme in settings **without code**.
- **Desktop ↔ mobile:** mainly desktop.
- **Motion:** minimal.
- **Steal:** a strict structure-vs-theme separation (exactly your white-label model); theming simple enough that a non-developer can do it.
- **Avoid:** ✓ component-level customization isn't supported yet in SLDS 2, so brands can only change global values. Your brands will need more control (shape, motion).
- **Gap:** brand = color only; no brand personality in motion or shape.
- **Try this:** read "Explore SLDS 2" on Trailhead and look at how a theme is defined.

### 6. [Shopify Polaris](https://shopify.dev/docs/api/polaris): *a lesson in technology choices*
**Why it's here:** strong content and UX guidance, and a recent big technology change worth learning from.
- **Wow (AI): 2.** Clear and dependable; personality comes from content more than visuals.
- **Free to use:** ⚠️ ✓ the license only allows building apps that integrate with Shopify. Stand-alone apps must look clearly different from Shopify, and icons have a separate license. **Docs:** ✅ full (✓ polaris.shopify.com now redirects to shopify.dev).
- **Tokens & theming:** tokens; one Shopify look.
- **Desktop ↔ mobile:** responsive admin, plus new surfaces such as Point of Sale.
- **Motion:** light.
- ✓ **Big change in 2025:** moved from a React library to **framework-agnostic web components** delivered from a CDN, now stable across Admin, Checkout, Customer Accounts and POS. ✓ The old React library no longer accepts contributions.
- **Steal:** content and voice guidelines; the lesson that **components independent of one framework last longer** (supports keeping your web components plain HTML/CSS).
- **Avoid:** the migration pain caused by being tied to one framework.
- **Try this:** read the "Polaris unified" blog post on why they switched.

### 7. [Atlassian Design System](https://atlassian.design/)
**Why it's here:** a mature, well-documented token system with light/dark themes, used across many products.
- **Wow (AI): 2.** Product-safe and consistent; recent brand refreshes are brighter but still familiar.
- **Free to use:** ⚠️ ✓ much of the component code is open source (Apache 2.0), but the overall design system license and the icons and logos are limited to products that integrate with Atlassian. ✓ Some components depend on the restricted icon package. **Docs:** ✅ full.
- **Tokens & theming:** semantic tokens for color, elevation and spacing; light/dark.
- **Motion:** basic.
- **Steal:** elevation tokens (surface, raised, overlay); clear token naming docs.
- **Avoid:** feels generic and product-safe.
- **Try this:** the token explorer and the light/dark switching.

### 8. [GitHub Primer](https://primer.style/): *accessible theming*
**Why it's here:** the best example of themes *for accessibility*, not just looks.
- **Wow (AI): 2.** Functional and developer-focused by design.
- **Free to use:** ✅ open source (MIT). **Docs:** ✅ full.
- **Tokens & theming:** Primer Primitives power multiple themes, including high-contrast and color-blind-friendly versions.
- **Steal:** accessibility themes as part of white-label (a "high contrast" mode for every brand).
- **Avoid:** visually restrained, low wow.
- **Try this:** switch GitHub's appearance settings between themes.

### 9. [GOV.UK Design System](https://design-system.service.gov.uk/): *usability gold standard*
**Why it's here:** every pattern is backed by user research, the benchmark for "works for everyone".
- **Wow (AI): 2.** Instantly recognizable in its plainness, which makes it different, but not bold or disruptive on purpose.
- **Free to use:** ✅ open source code (MIT), but the GOV.UK brand (crown, typeface) is only for government services. **Docs:** ✅ full.
- **Tokens & theming:** minimal, but **many departments (e.g. NHS) fork it** and re-skin it, an accidental white-label case study.
- **Motion:** almost none, on purpose.
- **Steal:** documenting *the research behind each pattern*; "one thing per page" for mobile forms; plain-language guidance.
- **Avoid:** zero wow. It's the opposite pole from your principle #1, which makes it useful as a usability check.
- **Try this:** fill in a GOV.UK form on your phone. Notice how effortless it is.

### 10. [Spotify Encore](https://www.designsystems.com/how-spotifys-design-system-goes-beyond-platforms/): *system of systems*
**Why it's here:** a bold consumer brand, and the structure is very close to what you need.
- **Wow (AI): 4.** Bold color drawn from album art, big confident type and a custom typeface (Spotify Mix). Recognizable without the logo.
- **Free to use:** ❌ internal. **Docs:** ❌ only articles and talks.
- **Structure:** ✓ a "family of systems": **Encore Foundation** (color, type, spacing, motion, a11y, tokens), required for everyone, plus **platform systems** (Encore Web, Encore Mobile), plus **local systems** for specific products.
- **Steal:** this layering maps directly onto your plan: Foundation = your tokens; platform systems = your web + native components; local systems = portfolio- or app-specific components.
- **Try this:** compare the Spotify desktop app and the mobile app. What's identical, and what was reshaped or swapped?

### 11. [Duolingo](https://blog.duolingo.com/hub/design/): *wow, character, celebration*
**Why it's here:** the strongest example of motion and personality driving a product.
- **Wow (AI): 5.** Unmistakable across visuals, motion, sound and interaction; its celebration and streak patterns are widely copied.
- **Free to use:** ❌ internal. **Docs:** ❌ only blog posts (✓ design.duolingo.com redirects to the design blog).
- **Motion:** ✓ characters animated in **Rive** using **state machines** that react to user input in real time. ✓ Separate states for poses and mouths make lip-sync possible.
- **Steal:** celebration moments (streaks, lesson complete) as signature moments; interactive animations as reusable system pieces; haptics + sound + motion together.
- **Avoid:** cartoon mascot style (too recognizable to borrow).
- **Try this:** complete a lesson and pay attention to the success moment, the button press feel and the haptics.

### 12. [Uber Base](https://base.uber.com/)
**Why it's here:** one brand across very different products (rider, driver, eats) and platforms.
- **Wow (AI): 3.** A stark, confident black-and-white identity, distinctive but minimal.
- **Free to use:** ✅ the web component library (Base Web) is open source (MIT). **Docs:** ✅ public site.
- **Steal:** how one system serves different users and contexts (like your portfolio vs app).
- **Try this:** compare the Uber and Uber Eats apps side by side.

### 13. [Twilio Paste](https://github.com/twilio-labs/paste): *documentation structure*
**Why it's here:** known for some of the clearest component docs anywhere.
- **Wow (AI): 2.** Clean and neutral.
- **Free to use:** ✅ open source (MIT). **Docs:** ⚠️ ✓ its docs site now redirects to the code repository, so check what's still public.
- **Tokens & theming:** themes via tokens, customizable per product.
- **Steal:** the docs page structure: "when to use / when not to use", accessibility notes, content guidance.
- **Avoid:** web-only, neutral look.

### 14. [Tamagui](https://tamagui.dev/): *web + React Native in one*
**Why it's here:** a technical reference for your exact setup (web + React Native sharing tokens and themes).
- **Wow (AI): N/A.** ✓ It's a UI toolkit, not a branded design system.
- **Free to use:** ✅ open source (MIT). **Docs:** ✅ full.
- **Steal:** themes and tokens shared across web and native; swappable animation engines.

### 15. [Porsche Design System](https://designsystem.porsche.com/): *motion tokens mapped to components*
**Why it's here:** a premium consumer brand with the clearest motion token system found outside Material and Carbon.
- **Wow (AI): 3.** Premium and confident but deliberately restrained (general knowledge; visuals not checked).
- **Free to use:** ⚠️ ✓ code is open source (Apache 2.0), but ✓ fonts, icons and the crest are Porsche-only, and outside apps must look clearly different from Porsche. **Docs:** ✅ full, with live configurators.
- **Tokens & theming:** ✓ Light / Dark / Auto (follows the device setting), right-to-left languages, and text zoom up to 200%. No multi-brand support found.
- **Desktop ↔ mobile:** ✓ web only (Web Components with wrappers for many frameworks).
- **Motion:** ✓ duration tokens **tied to component types**: short 0.25s (hover on buttons, checkboxes, switches), moderate 0.4s (modals, carousel slides), long 0.6s (notifications, flyouts), very long 1.2s (spinners, skeletons). ✓ Three easings (base, in, out), each with usage notes, and runnable motion examples. ✓ No reduced-motion guidance on the motion page.
- **Steal:** naming *which components use which duration*. It turns motion tokens into clear decisions instead of a list of numbers. Also the live motion examples in the docs.
- **Avoid:** missing reduced-motion guidance.
- **Note:** ✓ the version read was the older v3 docs; the newer site wasn't reviewed.
- **Try this:** open the motion page and play the examples, then compare a hover (0.25s) with a modal (0.4s).

### 16. [LocalTapiola Duet](https://www.duetds.com/): *multi-brand in practice*
**Why it's here:** the closest real example of your white-label model: a Finnish insurance group running two brands from one system.
- **Wow (AI): 2.** Conservative and trustworthy, as suits insurance (general knowledge; visuals not checked).
- **Free to use:** ? ✓ no license found for the main system. **Docs:** ✅ full: 100+ components, templates, tutorials, and even ✓ "Agent Skills" for AI.
- **Tokens & theming:** ✓ **two brands built in** (LocalTapiola and Turva). ✓ Every component takes a `theme` setting, and **a brand changes color, font and some corner radii**, so more than color, which is exactly what SLDS lacks. ✓ Tokens have status labels (ready, prototype, deprecated). Dark mode not found; "inverse" variants exist for dark surfaces.
- **Desktop ↔ mobile:** ✓ web, with a native-app template but no iOS/Android guidance.
- **Motion:** ✓ only two transition tokens ("quickly" 300ms, "slowly" 600ms). No motion guidelines or reduced-motion guidance.
- **Docs quality:** ✓ strong: when to use, when *not* to use, variation tables, WCAG 2.1 AA statement, live examples. ✓ The docs site itself has color-blind and low-vision viewing modes.
- **Steal:** brand as a single `theme` setting on every component; brands changing type and shape, not just color; status labels on tokens; AI skills shipped with the system.
- **Avoid:** almost no motion; unclear license.
- **Try this:** open a component and switch between the two brand themes. Notice what changes and what stays.

### 17. [Wonderflow Wanda](https://design.wonderflow.ai/): *motion accessibility*
**Why it's here:** a small open-source system with practical motion principles.
- **Wow (AI): 2.** Cool grey with a red accent; clean but familiar.
- **Free to use:** ✅ ✓ open source (Apache 2.0). **Docs:** ✅ designer and developer sections plus Storybook.
- **Tokens & theming:** ✓ semantic color themes (light/dark) shared as Figma and CSS/JSON. ✓ Themes are color only.
- **Desktop ↔ mobile:** web only.
- **Motion:** ✓ four principles (discreet, assistive, intuitive, "playful but self-aware") and a concrete accessibility checklist: respect "Reduce motion", avoid large or simultaneous movement, replace slides with fades, no autoplay. ✓ No durations, easings or per-component specs.
- **Steal:** the motion accessibility checklist. Use it as the base for your "bold but responsible" rules.
- **Avoid:** principles without numbers are hard to apply consistently.

---

## Wow references (outside design systems)
Not systems, but study them for originality and motion:
- **Linear:** micro-interaction craft, speed as a feeling
- **Stripe:** signature visuals and gradient storytelling (study the craft, not the gradients, which are on the blocklist)
- **Nothing (phone brand):** a bold, distinct identity built from a few strong rules (dot-matrix type, monochrome + one accent)
- **Mailchimp:** brand voice and illustration personality
- **Awwwards / FWA winners:** scroll-driven storytelling, cursor-reactive effects, kinetic type

---

## Guidelines from designsystems.com
[designsystems.com](https://www.designsystems.com/) is Figma's publication about design systems. These are its most useful guidelines for your system, mapped to the phases of your plan. They're summarized, so read the full articles too.

| Theme | Guideline | Applies to | Article |
|---|---|---|---|
| **Starting out** | Don't copy another system wholesale (e.g. Material); fit it to your brand and users. Small teams benefit too | Principle #1, Phase 0 | [Six myths holding you back](https://www.designsystems.com/six-myths-holding-you-back-from-embracing-design-systems/) |
| **Spacing & grids** | One base unit (8pt with 4pt half-steps); keep the scale small, since too many near-identical values cause inconsistency. Agree with engineering whether borders sit inside or outside sizes. Start with simple components like buttons | Phase 1 | [Space, grids, and layouts](https://www.designsystems.com/space-grids-and-layouts/) |
| **Spacing & grids** | Baseline grids work differently on the web (line-heights) than in native apps | Phase 1, desktop ↔ mobile | [Space, grids, and layouts](https://www.designsystems.com/space-grids-and-layouts/) |
| **Tokens & theming** | Tokens are named decisions that work on any platform. Variables with modes can drive light/dark, language and size. Variables can reference other variables and sync both ways with code | Phases 2–3 | [The future of design systems is semantic](https://www.designsystems.com/the-future-of-design-systems-is-semantic/) |
| **Layering** | Layer the system (tokens → utility styles → components) so teams can adopt just the lowest layer they need and move up over time | Architecture, white-label | [How Thumbtack structures their design system](https://www.designsystems.com/how-thumbtack-structures-their-design-system/) |
| **Components** | Agree on a component's *purpose* first; the purpose drives its name and behavior (e.g. modal vs prompt vs popover). Write a design rationale for each component and use it to decide when to split or extend | Phases 4–6, docs | [A collaborative approach to defining components](https://www.designsystems.com/a-collaborative-approach-to-defining-components-and-their-features/) |
| **Components** | Document the "happy path" prominently and the exceptions more quietly | Phase 8 | [How Thumbtack structures their design system](https://www.designsystems.com/how-thumbtack-structures-their-design-system/) |
| **Docs & content** | Avoid vague words like "sometimes" or "in general" in guidelines, so limits are clear | Phase 8 | [A collaborative approach to defining components](https://www.designsystems.com/a-collaborative-approach-to-defining-components-and-their-features/) |
| **Docs & content** | Set capitalization rules next to each component's visual guidelines; keep a glossary (e.g. "export" vs "download") with good/bad examples; empty states should tell users how to get unblocked | Phase 8, UX copy | [Guide to content strategy in design systems](https://www.designsystems.com/guide-to-content-strategy-in-design-systems/) |
| **Accessibility** | Build accessibility into the foundations (color, keyboard support, alternatives to drag-and-drop). Be wary of AI or overlay "fix-it" tools. Include people with disabilities in design and testing, and allow releases to be blocked if they worsen accessibility | Principle #2, Definition of Done | [The future of design systems is accessible](https://www.designsystems.com/the-future-of-design-systems-is-accessible/) |
| **Governance** | Track work with a component matrix and a phased checklist. Separate a "contribution" (good enough to ship) from a "compliant contribution" (documented and reusable) | Phase 9, component status | [Keeping design system contributions in check](https://www.designsystems.com/keeping-design-system-contributions-in-check/) |
| **Cross-platform** | Audit each platform's component needs first, agree on shared names, states and hierarchy (primary/secondary/tertiary), build a shared foundation first, then let platform systems specialize | Desktop ↔ mobile, Spotify model | [How Spotify's design system goes beyond platforms](https://www.designsystems.com/how-spotifys-design-system-goes-beyond-platforms/) |

**What the site doesn't cover:** ✓ there are no articles on **motion/animation** and none dedicated to **multi-brand theming**. That confirms two of your opportunities below. The site's Typography hub and Schema conference talks weren't reviewed yet and are worth a look.

---

## designsystems.surf
[designsystems.surf](https://designsystems.surf/) is a **directory and resource hub**, run independently (by Ilya Greben). It's useful for *finding* systems to benchmark, but it doesn't evaluate them. Reviewed 2026-11-28: the homepage, the [system directory](https://designsystems.surf/design-systems), [articles](https://designsystems.surf/articles) and [products](https://designsystems.surf/products). Not yet reviewed: individual system pages, the components and foundations libraries, guides, blueprints and glossary.

**What it offers**
- **Directory of ~100 public design systems,** each tagged only with Figma / Repository / Storybook and counts of documented foundations and components. **There are no tags for style, motion, theming, platform or license,** so each system page needs checking individually.
- **Libraries** of 2,500+ component and 1,000+ foundation references from different systems. Handy for comparing how others document one component (e.g. every Switch). Worth using in Phases 4–6.
- **Articles** (2025–2026), mostly about color, typography, elevation and making design systems AI-ready.
- **Paid products** (foundation templates, an AI audit tool, a Pro plan). Not needed: your plan already covers these, and the free articles are enough.

**Articles worth reading** (listed on the site; not yet read in full)
| Article | Why it matters for you |
|---|---|
| [How to create a design system with AI tools](https://designsystems.surf/articles/how-to-create-a-design-system-with-ai-tools) (Nov 2026) | Exactly your approach. Compare it with your AI workflow section |
| [AI-ready design systems](https://designsystems.surf/articles/ai-ready-design-system) (May 2026) | Its core idea: systems have the assets but lack the *context* for which decisions are current and safe to reuse. That supports keeping CLAUDE.md and decision records up to date |
| [Why AI sees your design system but doesn't understand it](https://designsystems.surf/articles/ai-design-system-context) (Jun 2026) | Same theme; relevant to sustainability (good context = fewer AI retries) |
| [Typography System 101](https://designsystems.surf/articles/typography-system-101-a-step-by-step-guide) (Feb 2026) | Phase 1 typography |
| [How design systems use color](https://designsystems.surf/articles/color-in-design-systems) (Aug 2025) | Phase 1 color |
| [Depth with purpose: elevation](https://designsystems.surf/articles/depth-with-purpose-how-elevation-adds-realism-and-hierarchy) (Oct 2025) | Phase 1 elevation |
| [11 best design system examples in 2026](https://designsystems.surf/articles/11-best-design-system-examples-in-2026) | More benchmark candidates |
| [Top 5 design systems you might've missed](https://designsystems.surf/articles/top-5-design-systems-you-might-ve-missed-but-shouldnt) | More benchmark candidates |

**Checked candidates: bold and multi-brand** (2026-11-28)
| System | Result | Why |
|---|---|---|
| Porsche Design System | ✅ **Added** (#15) | Best motion token system of the group, with durations tied to component types |
| LocalTapiola Duet | ✅ **Added** (#16) | Two brands from one system, where brands change color, font and radius |
| Wonderflow Wanda | ✅ **Added** (#17) | Practical motion accessibility checklist |
| [monday.com Vibe](https://vibe.monday.com/) | ⏸ Check in a browser | ✓ The docs site couldn't be read automatically. It has a Motion page and ✓ an MCP server for AI tools; worth a look by hand |
| [Audi](https://styleguide.audi.com/) | ⏸ Check in a browser | ✓ Couldn't be read automatically. Its listing mentions motion and theming |
| [Brainly Pencil](https://design.brainly.com/) | ⏸ Check in a browser | ✓ Couldn't be read automatically (its Storybook returned "access denied") |
| [Washington Post](https://build.washingtonpost.com/) | ❌ Not added | ✓ No motion or theming docs, and not updated since 2024. One idea worth noting: ✓ component settings can change for **reduced motion** the same way they change per screen size |
| [Kajabi Sage](https://sage.kajabi.com/pages/index) | ❌ Not added | ✓ No motion, theming or mobile guidance. Clear do/don't rules and open source (MIT), but outside your focus |

**Other candidates from the directory** (not yet checked)
| Interest | Candidates | Why it might fit |
|---|---|---|
| **Mobile-first** | [Samsung One UI](https://designsystems.surf/design-systems/samsung), [LINE](https://designsystems.surf/design-systems/line) | Mobile-native consumer products |
| **Open source with docs** | [Wikimedia Codex](https://designsystems.surf/design-systems/wikimedia), [Red Hat PatternFly](https://designsystems.surf/design-systems/redhat), [Esri Calcite](https://designsystems.surf/design-systems/esri), [Workday Canvas](https://designsystems.surf/design-systems/workday), [Radix](https://designsystems.surf/design-systems/workos) | Strong public docs and code; good for docs structure and accessibility, likely low on wow |
| **Motion** | [Michelin](https://designsystems.surf/design-systems/michelin) | Its system is listed as "Motion", which may be its *name* rather than a motion focus. Check before including |

**Confirms the opportunity:** across ~100 systems, the directory has no way to filter by motion, and its only motion resource is a paid reduced-motion guide. Bold, documented motion is still uncommon, which is opportunity #2 below.

---

## Early synthesis (to confirm with your hands-on review)

### Patterns worth adopting
1. **Layered structure** (Spotify Encore, Thumbtack): Foundation → platform systems → local systems.
2. **Structure separate from theme** (SLDS 2): the core of white-label.
3. **Two motion modes** (Carbon productive/expressive, Material spatial/effects springs): quiet for tasks, loud for moments.
4. **Spring tokens with speed variants** (Material 3 Expressive): fast / default / slow. **Durations tied to component types** (Porsche), so each token says where it's used.
4b. **Brand as one setting on every component** (Duet), where a brand changes color, font *and* shape.
5. **Accessibility themes** (Primer): high-contrast as a standard mode for every brand. **A motion accessibility checklist** (Wanda).
6. **Framework-independent web components** (Polaris): last longer.
7. **AI-readable system** (Spectrum MCP, Spotify): makes AI work cheaper and more accurate.
8. **Research-backed usability notes** for each pattern (GOV.UK), plus a written rationale per component (designsystems.com).

### Opportunities (what nobody does well yet: your originality)
1. **Bold *and* white-label.** The most bold systems (Duolingo 5, Encore 4, Apple 4) are all single-brand and mostly not free to use. White-label systems (SLDS, Paste, Atlassian, Duet) score 2 on wow. Duet proves brands can change more than color, but none of its brands are bold. A system where **each brand has its own personality in shape and motion, not just color**, is rare, and designsystems.com has no guidance on multi-brand either.
2. **Motion documented per component,** with live demos, desktop/mobile versions and a reduced-motion version. Most systems only have one motion foundation page, and designsystems.com has none.
3. **Explicit desktop ↔ mobile adaptation rules** (your Resize / Reshape / Swap). Most systems either split into separate platform teams or ignore it.
4. **Interactive animations (Rive) as official system components,** with states and tokens. Duolingo does this internally; no public system documents it.
5. **Reduced-motion versions that are still delightful,** not just "turn it off".
6. **Bold and open.** Every system scoring 4–5 on wow is either closed or limited to its own platform. A bold system with public docs would stand out, and it doubles as your portfolio piece.

### Things to avoid
- The Material 3 Expressive look (soon everywhere on Android)
- Glass / translucency (legibility, and already Apple's signature)
- Brand = color only (SLDS limitation)
- Tying components to one framework (Polaris lesson)
- Huge-company complexity (Spectrum, Carbon): build only what's needed, per your atomic principle
- Reusing restricted assets (Polaris, Atlassian and SLDS icons; GOV.UK branding)

---

## Sources (checked 2026-11-28)

**designsystems.com**
- [designsystems.com](https://www.designsystems.com/)
- [Six myths holding you back from embracing design systems](https://www.designsystems.com/six-myths-holding-you-back-from-embracing-design-systems/)
- [Space, grids, and layouts](https://www.designsystems.com/space-grids-and-layouts/)
- [The future of design systems is semantic](https://www.designsystems.com/the-future-of-design-systems-is-semantic/)
- [How Thumbtack structures their design system](https://www.designsystems.com/how-thumbtack-structures-their-design-system/)
- [A collaborative approach to defining components and their features](https://www.designsystems.com/a-collaborative-approach-to-defining-components-and-their-features/)
- [Guide to content strategy in design systems](https://www.designsystems.com/guide-to-content-strategy-in-design-systems/)
- [The future of design systems is accessible](https://www.designsystems.com/the-future-of-design-systems-is-accessible/)
- [Keeping design system contributions in check](https://www.designsystems.com/keeping-design-system-contributions-in-check/)
- [How Spotify's design system goes beyond platforms](https://www.designsystems.com/how-spotifys-design-system-goes-beyond-platforms/)

**designsystems.surf**
- [designsystems.surf](https://designsystems.surf/)
- [Design systems directory](https://designsystems.surf/design-systems)
- [Articles](https://designsystems.surf/articles)
- [Products](https://designsystems.surf/products)

**Systems**
- [9to5Google: Android 16 Material 3 Expressive redesign](https://9to5google.com/2025/05/13/android-16-material-3-expressive-redesign/)
- [Android Authority: Material 3 Expressive features](https://www.androidauthority.com/google-material-3-expressive-features-changes-availability-supported-devices-3556392/)
- [Carbon: Motion overview](https://carbondesignsystem.com/elements/motion/overview/)
- [Carbon: Motion code](https://carbondesignsystem.com/elements/motion/code/)
- [Wikipedia: Liquid Glass](https://en.wikipedia.org/wiki/Liquid_Glass)
- [Apple: Adopting Liquid Glass](https://developer.apple.com/tutorials/data/documentation/technologyoverviews/adopting-liquid-glass.md)
- [Apple WWDC25: Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/)
- [Spectrum: Design tokens](https://spectrum.adobe.com/page/design-tokens)
- [Adobe: Spectrum 2 announcement](https://blog.adobe.com/en/publish/2023/12/12/adobe-unveils-spectrum-2-design-system-reimagining-user-experience-over-100-adobe-applications)
- [Spectrum Design Data](https://opensource.adobe.com/spectrum-design-data/tools/)
- [Trailhead: Explore SLDS 2](https://trailhead.salesforce.com/content/learn/modules/salesforce-lightning-design-system-2-for-developers/explore-salesforce-lightning-design-system-2)
- [Salesforce: Styling hooks](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-custom-properties)
- [Salesforce: What is SLDS 2](https://www.salesforce.com/blog/what-is-slds-2/)
- [Shopify: Polaris unified and for the web](https://shopify.dev/blog/polaris-unified-and-for-the-web)
- [Shopify: Polaris web components are now stable](https://shopify.dev/changelog/polaris-unified-web-components-are-now-stable)
- [Spotify Engineering: Multiple layers of abstraction in design systems](https://engineering.atspotify.com/2023/5/multiple-layers-of-abstraction-in-design-systems)
- [Rive: Duolingo's AI video call brings Lily to life](https://rive.app/blog/duolingo-s-ai-powered-video-call-brings-lily-to-life)
- [Duolingo: World character visemes](https://blog.duolingo.com/world-character-visemes)

**Candidates checked from designsystems.surf**
- [Porsche Design System v3](https://designsystem.porsche.com/v3/), [motion](https://designsystem.porsche.com/v3/styles/motion/), [license](https://designsystem.porsche.com/v3/license/)
- [LocalTapiola Duet](https://www.duetds.com/), [tokens](https://www.duetds.com/tokens/), [button](https://www.duetds.com/components/button/)
- [Wonderflow Wanda](https://design.wonderflow.ai/), [motion principles](https://design.wonderflow.ai/get-started/documentation/design/motion/principles), [themes](https://design.wonderflow.ai/get-started/documentation/design/themes), [repository](https://github.com/wonderflow-bv/wanda)
- [Washington Post Design System](https://build.washingtonpost.com/)
- [Kajabi Sage](https://sage.kajabi.com/pages/index), [repository](https://github.com/Kajabi/sage-lib)
- [monday.com Vibe repository](https://github.com/mondaycom/vibe)

**Licenses**
- [Shopify Polaris: LICENSE](https://www.github.com/Shopify/polaris/blob/main/LICENSE.md)
- [Shopify Polaris: Legal / license](https://polaris.shopify.com/legal/license)
- [Salesforce Lightning Design System: README (license)](https://cdn.jsdelivr.net/npm/@salesforce-ux/design-system@2.30.4/README.md)
- [Salesforce Lightning Design System: icons and images license](https://www.github.com/salesforce-ux/design-system/blob/main/LICENSE-icons-images.txt)
- [Atlassian Design System: License](https://atlassian.design/license)
- [Atlassian Developer Community: Atlaskit licensing](https://community.developer.atlassian.com/t/atlaskit-licensing/59672)
- [Atlassian Developer Community: Usage of Atlaskit in non-Atlassian apps](https://community.developer.atlassian.com/t/usage-of-atlaskit-in-non-atlassian-apps/26944)
