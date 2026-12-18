# Why Molde

*Foundation · Story and process · draft 2 · 2026-12-18*

Why this design system exists, and how it was made, from the first benchmark to the first real page.

## Why

### For my side projects

I made Molde because I want to build side projects, and for me having a good design system in place is **essential**.

The projects are very different: a portfolio that sells my work, a bold fintech app for iPhone and Android, and whatever comes next. Building each one from scratch means rebuilding the same buttons, forms and checks every time, with a different quality bar each time.

There are plenty of great design systems out there. I wanted to create one for my own projects.

### What I wanted

- **Wow that works.** Impact and usability weigh the same. Neither wins by default.
- **Minimum lovable products**, not minimum viable ones: simple, elegant solutions that take care of every small detail.
- **People feel safe**, trust what they see and never need a manual.
- **Motion that says something.** Motion signals what changed, not just style.
- **Original.** It shouldn't look like Material, Apple or a typical AI-generated interface.

### And to learn

It was also a way to learn how to work with AI as a designer, and how to do it sustainably: using it where it helps and replacing it with plain scripts wherever a job repeats.

## Process

### 1. Benchmark (no design yet)

- Studied the leading systems, with Material 3 Expressive and Apple's guidelines as the main references: what they do well, not how they look.
- Kept a list of AI-default looks to avoid unless chosen on purpose.

### 2. Concept

- Wrote down the vision, how people should feel and what the system must never be: boring, complex, hard to use, ugly or silent.
- Made a moodboard and six colour palettes, each checked for contrast.
- Explored surface styles (glass, aurora, clay, soft and flat) and decided not to pick one: **the surface is a theme setting**, so each project chooses its own.
- Found the motion personality in a motion playground: **liquid that knows where it's going**. It flows, then lands with a small bounce.

### 3. Foundations as tokens

- Turned every decision into **tokens**: named values for colour, type, spacing, shape and motion, written once and used everywhere.
- Split them into two layers. **Raw values** (a specific blue, 16px) and **roles** (main action, text on surface, space between groups). Components only ever use roles, which is what makes a new look possible without touching them.
- Made **roundness, motion, icons and surface theme settings**, alongside palette and light or dark mode.
- One script turns the tokens into styles for the website and for the app, so both always match.

### 4. Designed in code

- The system is designed and tested directly in code.
- The docs site is where I work: every component has a **sandbox** with live controls, desktop and phone views, and every theme.

### 5. Components, small to large

- Built about **40 components**, from atoms (button, checkbox, tag) to larger parts (header, dialog, tab bar, charts).
- Every component has a phone version, every state, motion with a reduced-motion version, and written guidelines: when to use it, when not to, and accessibility.
- **Accessibility target: WCAG 2.2 AA**, which European law also requires for banking products. Every colour pair is checked automatically each time the tokens are built, and the colours are fixed until they pass.

### 6. Tested on fictional products

- Every component was tested in **reference scenarios**: send money, onboarding, a dashboard, settings, a list and detail, and a landing page.
- These run in several contrasting themes, to make sure the same parts work for very different projects.

### 7. The first real product

- The portfolio became the pilot. It moves onto the system page by page, starting with one case study.
- That page showed what was missing: rules for **building whole pages**, not just components. So the system gained a page-building guide: one grid, five layout templates, how to show a lot of content and where the wow comes from, with measured checks.
- Fixes always happen in the system first, then flow into the portfolio, so every project gets them.

### 8. Name and identity

- Named **Molde**, Portuguese for *mould*: the form that stays the same while what you pour into it changes. Tagline: **One mould, every need**.
- The logo is an open mould on a rounded tile that takes each theme's main colour.

## How AI was used

| Me | AI | Plain scripts, no AI |
|---|---|---|
| Concept, moodboard, palettes, type, motion personality | Research drafts, generating scales, checks, documentation drafts | Building tokens for web and app |
| Every aesthetic and UX decision | Building components to the system's rules | Contrast check of every colour pair |
| Final review | Reviewing projects against the system | Catching hardcoded values in components |

- **Scripts over prompts.** Anything repeatable became a script that costs nothing to run again.
- **Rules written once.** Page building and project reviews became reusable instructions, so they never need re-explaining.
- **The look is always my call.** AI suggests options. It never picks an aesthetic.

## Where it is now

- **Molde today:** about 40 components, 9 palettes in light and dark, 4 roundness levels, 3 motion styles, 2 icon styles (outline and filled) and 5 surfaces. That's 2,160 looks from the same parts.
- **Live:** the portfolio, page by page.
- **Next:** more portfolio pages, then the app, built from the same tokens.
