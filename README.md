# Molde

A white-label design system for web and app. The structure, behaviour and accessibility stay the same; the look changes per brand through themes (palette, surface, roundness, motion, icons).

## Run the docs

```bash
npm install
npm run serve
```

Then open http://localhost:8123/docs/.

## The docs online

The docs are published with GitHub Pages at https://sofiarmgabriel-creator.github.io/molde/ every time `main` is pushed (`.github/workflows/pages.yml`). `npm run build:pages` builds the same site into `_site/` to check it locally.

## What's inside

- `docs/` the documentation site
- `components/` web and native components, each with a README
- `tokens/` and `build/` design tokens and what is built from them
- `scripts/` build and lint scripts (`npm run build`)
- `research/` and `PLAN.md` the thinking behind it
