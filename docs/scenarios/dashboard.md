# Dashboard

*Home screen with numbers that change*

A balance, a chart, your card, three stats, a savings goal, recent activity and budgets, with the app's navigation around it.

Built with the bold Card variants:
- **Bento layout:** a wide hero, one tall column on the right, a row of three stats, then calm content. Recent activity spans two rows.
- **Hero = Glow card** (Luma AI, Seto): the balance in the display font; the chart's current bar is highlighted and carries its value in a pill (Healthy).
- **Your card = Inverse card** (Swap, Seto): the one dark card, with the Accent button.
- **Stats = Tinted cards** (Healthy): each with its own wash, an icon tile and a big number. On phones they become a row you swipe sideways.
- **Savings goal = Photo card** (Silv, Luma AI): a real picture inside a data card, with a Progress bar.
- **Calm content stays Outlined:** activity and budgets are busy, so the bold cards around them do the talking.

## About
### What it tests
- **Density and hierarchy:** big numbers, small labels, many cards on one screen, in a 3-column grid that becomes 1 column on phones.
- **Loading:** Recent activity shows skeleton rows first, then the real list.
- **Small interactions:** the period switch (Segmented control) animates the chart; freezing the card (Switch) greys it and offers Undo in a Toast; the alert can be dismissed; the avatar opens a Menu; the bell has a count Badge.

### Components used
Card, List item + Avatar + Badge, Segmented control, Switch, Alert, Toast, Menu, Icon button + Badge + Tooltip, Button, Link (standalone), Skeleton, Heading, Text.
