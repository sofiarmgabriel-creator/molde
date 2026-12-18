# How to write a component page

Every component has one `README.md`, and the docs site turns it into the same five tabs for every component. Write the page the same way each time, so people always know where to look.

| Tab | Put here | Type of content | Headings that send a section here |
|---|---|---|---|
| **Overview** | What it is, and when to use it or something else instead. The site adds a live example on top. | Short prose, 2 to 4 bullets | `## When to use` |
| **Specs** | Anatomy, variants, sizes, states, tones, colour roles used, options | Tables and facts, no opinions | Any other heading (Anatomy, Variants, Sizes, States…) |
| **Guidelines** | How to use it well: do and don't, wording, how many per screen, placement | Rules and examples | `## Usage`, `## Content`, `## Rules…` |
| **Accessibility** | Keyboard, screen reader, contrast, touch size | Checklist of requirements | `## Accessibility` |
| **Sandbox** | Try it with controls | Interactive | Comes from `docs/sandboxes.js` |

## The file, in order

```
# Name

*Atom · Platform type: **Resize***        ← the chips under the title

One or two sentences: what it is. (Shown as the page's lead, under the title.)

## When to use
- **Use it for** …
- **Use [Other component](../other/README.md) instead** for …

## Anatomy / Variants / Sizes / States …    ← Specs

## Usage                                      ← Guidelines
## Content

## Accessibility
```

## Rules
- **Write for people who use the system**, not for whoever builds it. Where the code lives and what is left to finish goes in `components/STATUS.md`, never in the README.
- **Overview points to neighbours.** Every "use X instead" links to that component.
- **Specs are facts** (sizes, tokens, states); **Guidelines are advice** (when, how many, how to word it).
- Check the pages with `npm run lint:docs`.
