# Building pages

*How to compose a page with the system · Draft 3*

These guidelines say **how** to build a page. They don't choose the **look**: theme, surface, hero style and imagery are picked per page, by you.

## Principles
1. **Story before screens.** Decide the 3–5 moments that matter before choosing any layout. Everything else can stay, but **not at the same volume**: the moments are loud, the details are quiet (see [Typography](#/styles/typography/on-a-page)).
2. **One idea per section.** Each section has a headline that says its point and one main visual. If it needs two visuals, it's probably two sections.
3. **Headlines carry the insight, labels carry the topic.** "People stop chasing paperwork", not "The problem". The topic goes in a small label above ("02 · Problem").
4. **Contrast makes rhythm.** Big next to small, dark band next to light page, dense next to airy. Avoid long runs of same-size sections.
5. **Real life in the frame.** Hands, people, places and objects next to the screens. Screens alone feel cold.
6. **System first.** Build with components and tokens. A custom part uses tokens only.
7. **Wow that works.** Every bold move still has to pass the [accessibility](#/foundations/accessibility) checks.
8. **Layout is decided before building.** Compare 2–3 layout directions on the hero and the hardest section, pick one, then build the whole page in it. Never improvise the layout section by section.

## The shape of a page
Most pages follow the same order: **hero** (what this is, one strong visual) → **proof** (facts, numbers) → **the body**, one idea per section → **ending** (the next step: a button, a contact, the next page).

A landing page goes hero, proof, what you do, selected work, a quote and contact. A product page goes hero, benefits (one per section), how it works, proof and the action.

**For long pages** (more than about 8 sections), add a **wayfinding device**: a contents list under the hero, numbered chapter labels ("01, 02…"), or a progress line.

## Making the wow
A toolkit for pages that should feel editorial, with motion and interaction:
- **Statement moments:** one sentence set very large across the grid (a Statement template, see [Page templates](#/styles/spacing/page-templates)), with the point in the accent or a heavier weight. 1–2 per page.
- **Scale jumps:** a huge number or word next to small labels and body text. The contrast is the wow, so the rest stays calm.
- **Asymmetry on purpose:** text in 1–5 and the image pushed to the right edge; a label column that runs down the page like a magazine.
- **Type and image overlapping:** the hero title crossing a screen or photo, built with grid areas.
- **Scroll stories:** pinned media with text steps scrolling past, chapter numbers that animate in, a progress line.
- **Interaction you can play with:** the prototype, tabs through real states, a before/after you can drag.
- **Motion that explains:** the steps collapse, numbers that count up, the kinetic title. They show a change, so they pass PLAN's "which state does this communicate?" test.

**Budget:** one wow moment every 2–3 sections, and every screen has **one focal point**. If two things shout on the same screen, one of them gets quieter.

## Phones
- **Stack order = reading order:** the headline, then the text, then the visual. The DOM order is the phone order.
- **Hero type scales down** with the type tokens. Check that the longest word fits at 320px wide.
- **Wide visuals** (dashboards, flows) get a phone-friendly version: a crop, a zoomed detail, or a horizontal scroller with a visible hint and keyboard access.
- **Facts row and stats** go to 2 columns. Overlaps get gentler or disappear.

## Writing
- **Headlines say the insight:** "Selling a number nobody can see yet" beats "Overview".
- **Scenes beat feature lists** when they fit: "Nine forty at night. You say yes."
- **Numbers with context:** "−38% support tickets in 3 months", not "−38%".
- **Short paragraphs:** 2–4 sentences. Use bold lead-ins for skimming.
