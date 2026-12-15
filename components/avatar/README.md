# Avatar

*Atom · Platform type: **Resize** · Status: draft 1 (2026-12-02)*

A picture of a person or organization. When there's no photo, it shows **initials**; with no name either, a person icon.

## Sizes
xs 24 · sm 32 · **md 40** (default) · lg 56 · xl 80 (new `size/avatar` tokens).

## Details
- **Shape:** people are circles; organizations (a bank, a shop) use `data-shape="square"`, which follows the theme's roundness, so you can tell them apart.
- **Initials:** up to 2 letters. The background is picked from the name, so the same person always gets the same color: one of five theme tints (primary, accent, success, info, warning, each with its checked text color).
- **Broken photo:** falls back to initials automatically.
- **Status dot** (optional): online/busy, with a ring in the page color so it reads on any photo.
- **Group:** avatars overlap with a ring; after 4, a "+3" avatar.

## Usage
- People are circles, organizations rounded squares: keep it consistent so people can tell them apart at a glance.
- Use the same size for every avatar in a list.
- In groups, show at most 4 and summarize the rest ("+3").
- Don't use an avatar as the only way to identify someone: show their name too, or in the label.

## Accessibility
- Photo avatars have alt text (the name) unless the name is written right next to them; then the avatar is decorative (`alt=""`), so the name isn't read twice.
- The status dot also needs words ("Online") nearby or in the label.

## Files
Web `components/web/atoms/avatar.css` + `avatar.js` (photo fallback, initials color) · App `components/native/Avatar.tsx` · Figma paused

## Definition of Done (2026-12-02)
- [x] Web + app: 5 sizes, photo / initials / icon, square for organizations, status dot, group
- [ ] Figma: paused · [ ] real phone and screen reader test
