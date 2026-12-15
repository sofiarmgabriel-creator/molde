# Send money

*Form & checkout flow · 2 steps on desktop, 3 on phones, + done*

Pick a recipient, enter an amount, check and send. The flow every money app lives or dies by.

## Notes
### What it tests
- **Forms under real rules:** the amount field validates as you leave it (empty, wrong format, more than your balance, less than €1.00). The main button stays disabled until the required fields are filled; pressing it anyway shows what's missing.
- **Choices in place:** currency (Select changes the € sign), speed (Segmented control changes the fee, the arrival time, and shows a warning right under Speed for instant transfers).
- **Managing recipients:** New recipient sits on its own above the Saved card; the search lives inside the Saved card, right above the list it filters. Each row has Edit and Remove (red) icons on desktop, a ⋯ sheet on phones. Remove gives a Toast with Undo. An empty search offers "New recipient" with the name filled in.
- **Desktop vs phone:** on desktop the highlight summary card beside the form *is* the review, so there are 2 steps and the button reads "Send €X". On phones there's no room for it, so a Review step is added. The buttons sit **right below the form**: only one step has buttons on desktop, so nothing jumps (Button → "Buttons in a flow with steps"). It's one footer for the flow: Back on the left, the main action on the right, only its label changes (Review → Send €250.00). On phones it's the bar fixed to the bottom. Step 1 has no buttons (picking a person moves on), so the footer is hidden there.
- **No success screen:** once sent, a **Success toast** says "€250.00 sent to Ana Silva. Arrives tomorrow." with Share receipt as its action, and the flow starts over (in the app it would close and go back).
- **Surfaces:** fields, buttons and cards all take the theme's surface material (glass, clay, soft, skeuo).

### Rules this scenario set (now in the docs)
- Buttons in one group are the same size; the most important is on the right; phones stack them with the most important on top → Button README, "Groups of buttons".
- Steps: 3–5 steps only; no Review step when a summary is already visible; never on the result screen; warnings live on the step where the choice is made → Progress README.
- Spacing: label 4 · related fields 16 · sections 32 · last field to buttons 32 → Spacing, "Spacing rules".
- Disabled until required fields are filled → Form field README.
- Destructive actions are always red (Danger tone) → Button README.
- Row actions: 1–2 as icons, 3+ or phones in a ⋯ menu → List item README.
- Related things live together (search with its list) → Spacing, "Grouping".

### Components used
Button, Icon button + Tooltip, Input (search, amount, IBAN, note), Form field + Form layout, Checkbox, Select, Segmented control, List item + section header + Avatar, Menu, Card (highlight), Summary list, Empty state, Dialog, Alert, Toast, Steps, Actions bar, Header.

### Gaps found
- ~~Search~~ → the real **Search** (done 2026-12-03).
- ~~Stepper~~ → the real **Steps** (done 2026-12-03).
- ~~Description list~~ → the new **Summary list** (done 2026-12-03).
- ~~App bar~~ → the real **Header** (done 2026-12-03).
- Amount formatting (thousands, currency symbol) belongs in a **Currency input** variant.
