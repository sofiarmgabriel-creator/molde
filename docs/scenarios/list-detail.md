# Activity: list → detail

*Browsing a list, then opening one item*

Search and filter transactions, open one to see its details and act on it.

## Notes
### What it tests
- **Two panes on desktop, two screens on phones:** the list stays on the left and the detail on the right; on phones the detail replaces the list with a back button, and focus moves to the detail's title (and back to the row when you return).
- **Live search and filters:** typing filters the list; Tabs switch between All, Income and Spending; an empty result explains what to do.
- **Selected row:** the open item is highlighted in the list (this scenario added the "selected" look to List item).
- **Actions:** a ⋯ Menu with a destructive item, buttons that confirm with a Toast, and a failed payment that shows an error Alert.

### Components used
List item + Avatar + Badge, Tabs, Input (search), Card, Menu, Icon button + Tooltip, Button, Alert, Toast, Text (code for references), Heading.

### Gaps found
- **List section header:** the "Today / Yesterday" group labels are hand-made; they belong in List.
- ~~Search~~ → now the real **Search**, with the ⌘K shortcut (done 2026-12-03).
- **Description list:** the details (Date, Category…) are hand-made, as in Send money.
- **Shared-element transition:** opening an item could morph from the row into the detail (the plan's "morph" motion job) once there's a page-transition pattern.
