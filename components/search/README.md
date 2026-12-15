# Search

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

A field for finding something by typing: a recipient, a transaction, a page. It can show **suggestions** while people type, and **recent searches** before they start.

## Anatomy
🔍 icon · the text · a **✕ clear** button (only when there's text) · optional keyboard hint on desktop (⌘K / Ctrl K) · optional spinner while results load · the **suggestions panel** (the same panel as Select): recent searches, then matches with the typed part in bold.

## Specs
- Same heights and outline as Input. Placeholder says **what** can be searched: "Search name, email or IBAN".
- Suggestions: up to 8; a small group label ("Recent", "People"); the part that matches is **semibold**.
- **No results:** the panel says so and suggests what to try.
- On phones the panel runs full width under the field, with 48px rows.

## Usage
- **Filter as people type** when the list is already on screen (like the Activity scenario); **suggest** when the results live elsewhere.
- Keep what people typed when they come back; offer recent searches.
- One search field per screen, at the top of what it searches.
- A shortcut (⌘K) is a bonus, never the only way in.

## Accessibility
- The field is `type="search"` with a visible or hidden label; with suggestions it's a `combobox` controlling a `listbox`.
- **Keyboard:** ↓ / ↑ move through suggestions, Enter picks, **Esc** closes the suggestions, and a second Esc clears the text.
- The number of results is announced politely ("5 results").
- The ✕ is a real button named "Clear search"; focus stays in the field after clearing.

## Files
Web [`components/web/forms/search.css`](../web/forms/search.css), `search.js` (`attachSearch`) · App [`components/native/Search.tsx`](../native/Search.tsx) · Figma paused

## Definition of Done (2026-12-03)
- [x] Web + app: clear, recent searches, suggestions with matching part in bold, no results, loading, shortcut hint, keyboard, live count
- [ ] Figma paused · [ ] real phone and screen reader test
