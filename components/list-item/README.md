# List item

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

One row in a list: a transaction, a contact, a setting, a menu of pages. Lists are the most common pattern in apps.

## Anatomy
**Leading** (optional): an icon, an Avatar, or a checkbox · **content**: title (`body-md`), optional supporting text (`body-sm`, secondary) and an optional overline (`caption`) · **trailing** (optional): meta text ("€42.50", "2 min ago"), a Badge, a Switch, or a › chevron when it opens something.

## Specs
| Rows | Min height |
|---|---|
| One line | 48 (56 on phones) |
| Two lines | 64 |
| Three lines | 80 |

- 16px side padding, 12px between leading, content and trailing; content is centered vertically (top-aligned when three lines).
- **Interactive rows** (open something): hover `background/hover`, pressed `background/pressed` with a gentle squash, focus ring inside the row.
- **Current** (in a navigation list): `background/primary-subtle` and `text/on-primary-subtle`.
- **Disabled:** `text/disabled`.
- **Dividers** (optional): inset to start after the leading element, so the line doesn't cut through avatars or icons.
- Amounts and times in the trailing slot use tabular numbers so they line up.

## Usage
- Keep rows in one list the same type (all with avatars, or all with icons).
- A › chevron means "opens another page"; don't add one to rows that toggle (use a Switch) or that do nothing.
- Lead with what people scan for: the name or title first, details second.
- Long lists: show a Skeleton row while loading; group by date or category with a **section header** (below).

## Section header
Groups rows under a heading: "Today", "Notifications". A real heading (`h2`/`h3`) in `label` style, secondary, 24px above and 4px below, aligned with the rows' text. Optional **meta** (a day's total, a count) and **action** ("See all"). `data-sticky` keeps it on top while its group scrolls (it takes the surface's bar background). Name the list with the heading (`aria-labelledby`), so screen readers say "Today, list, 3 items".

## Accessibility
- The list is a real list (`ul`/`li`), so screen readers say "list, 12 items".
- An interactive row is one link or button; its name is the title, and the supporting text is read as its description.
- A row with a Switch or checkbox: the whole row toggles it, and the control carries the name.

## Files
Web [`components/web/containers/list.css`](../web/containers/list.css) · App [`components/native/List.tsx`](../native/List.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: leading icon/avatar/checkbox, 1–3 lines, trailing meta/badge/switch/chevron, interactive, current, disabled, inset dividers
- [x] Section header with meta, action and sticky option (2026-12-03), used in Activity and Settings
- [ ] Swipe actions on phones (archive, delete): when a scenario needs it
- [ ] Figma paused · [ ] real phone and screen reader test

## Hover and a second action
- Hover and press use a **see-through tint** of the text color, not a solid grey, so rows look right on every surface and in dark mode.
- Hover, press and the selected row are all the **same rounded shape**, drawn behind the row with a 2px gap above and below, so it never touches or covers the container's outline. The keyboard focus ring uses that shape too.
- The shape follows the theme's roundness: in a plain list (page, side menu) it uses `radius/control`, like a button; inside a Card, Dialog or sheet it uses the container's radius minus 8px, so the corners run parallel. In a card where the list runs edge to edge, it's also pulled in 8px from the sides.
- App: the same rule. Card and Dialog tell the rows they're inside a container.

## Row actions (Edit, Remove…)
Actions on a row sit **inside** the row (`ds-list-item__actions`), so the hover covers the whole row.

| How many actions | Desktop | Phones |
|---|---|---|
| 1 | Show it as an icon button. No ⋯ menu for a single action. | Icon button, if the row has room; otherwise a ⋯ menu |
| 2 | Two icon buttons | A ⋯ menu (`data-collapse`), since there's rarely room |
| 3 or more | A ⋯ menu | A ⋯ menu |

- Also use the ⋯ menu on desktop when the row is too narrow for the icons (a side panel, a small card).
- Icon buttons always have a label (`aria-label`) and a tooltip, like "Edit Ana Silva".
- Keep the same order everywhere: Edit first, Remove last. In the menu, Remove is red and sits below a divider.
- Removing gives an **Undo** Toast instead of a "Are you sure?" dialog, unless it can't be undone.

## Dividers
- **Inset** (default): starts after the avatar or icon, ends at the row's padding.
- **Full**: the whole content width. In a card it runs from padding to padding.
- Dividers **never touch the card's edges**, on either side.
