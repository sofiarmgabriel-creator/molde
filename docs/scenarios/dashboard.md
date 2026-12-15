# Dashboard

*Home screen with numbers that change*

A balance, a chart, your card, three stats, a savings goal, recent activity and budgets, with the app's navigation around it.

**Recomposed 2026-12-04** from the Dribbble board (Healthy, Silv, Seto, Luma AI, Swap) using the new bold Card variants:
- **Bento layout:** a wide hero, one tall column on the right, a row of three stats, then calm content. Recent activity spans two rows.
- **Hero = Glow card** (Luma AI, Seto): the balance in the display font; the chart's current bar is highlighted and carries its value in a pill (Healthy).
- **Your card = Inverse card** (Swap, Seto): the one dark card, with the Accent button.
- **Stats = Tinted cards** (Healthy): each with its own wash, an icon tile and a big number. On phones they become a row you swipe sideways.
- **Savings goal = Photo card** (Silv, Luma AI): a real picture inside a data card, with a Progress bar.
- **Calm content stays Outlined:** activity and budgets are busy, so the bold cards around them do the talking.

## Notes
### What it tests
- **Density and hierarchy:** big numbers, small labels, many cards on one screen, in a 3-column grid that becomes 1 column on phones.
- **Loading:** Recent activity shows skeleton rows first, then the real list.
- **Small interactions:** the period switch (Segmented control) animates the chart; freezing the card (Switch) greys it and offers Undo in a Toast; the alert can be dismissed; the avatar opens a Menu; the bell has a count Badge.

### Components used
Card, List item + Avatar + Badge, Segmented control, Switch, Alert, Toast, Menu, Icon button + Badge + Tooltip, Button, Link (standalone), Skeleton, Heading, Text.

### Gaps found
- **Photo scrim:** with a lot of content (a progress bar mid-card), a fade only at the bottom left the middle text on a bright sky. The Photo card's fade is now never fully clear (fixed in the component, web and app).
- **Bank card on dark mode:** the old card art used the pale primary under "on primary" text, which was dark-on-dark in dark mode. It's now filled with the primary itself.
- **Charts:** ~~the bars are hand-made~~ → now the **Bar chart** component (2026-12-04): tinted bars with this period highlighted, chart color tokens per theme, tooltip, keyboard and a Table view.
- ~~Progress bar~~ → spending is now real **Progress bars** against a budget, turning warning/red when close or over (done 2026-12-03).
- ~~Header and phone navigation~~ → now the real **Header** and **Tab bar** (done 2026-12-03). The desktop side navigation is made of List items, which works well.
- **Icons:** "users" (split bill) and "bus" (transport) were missing from the set; added. The set needs to grow with real screens.
- **Stat / big number:** "Total balance + change badge" repeats in many products; worth a **Stat** pattern.
