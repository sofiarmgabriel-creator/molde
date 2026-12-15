# Footer

*Organism · Platform type: **Reshape** · Status: draft 1 (2026-12-03) · web only*

The bottom of a website: who it is, where else to go, the legal links. Apps don't have one (their navigation lives in the Tab bar and Settings).

## Variants
| Variant | Contents | When |
|---|---|---|
| **Full** (default) | Brand + tagline · up to 4 link groups · bottom row (©, legal links, social icons) | Product and marketing sites |
| **Simple** (`data-variant="simple"`) | Bottom row only | Portfolios, one-page sites |

## Specs
- Desktop: brand on the left (1 part), link groups on the right (2 parts); bottom row across, above a line.
- Tablet (under 800px): brand above the groups. Phones: groups in two columns, bottom row stacked; every link gets a 44px tap height.
- Text `body-sm`, secondary; headings `label`, primary. Background is the page color with a `border/subtle` line on top.

## Usage
- Group headings are nouns ("Product", "Company"). Keep groups to 3–6 links.
- Social links are Icon buttons with names ("Instagram"), not bare icons.
- Don't repeat the whole header menu; the footer is for what people look for at the end (contact, legal, careers).

## Accessibility
- `footer` is a landmark ("contentinfo"); the link groups are a `nav` named "Footer", so it's different from the main navigation.
- Group headings are real headings (`h2`), so screen reader users can jump between them.

## Files
Web [`components/web/layout/footer.css`](../web/layout/footer.css) · App: not needed · Figma paused

## Definition of Done (2026-12-03)
- [x] Web: full and simple, responsive, used in the Landing page
- [ ] Figma paused · [ ] screen reader test
