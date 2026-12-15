# Settings

*Many small controls on one page*

Profile, notifications, appearance, region, security and closing the account.

## Notes
### What it tests
- **Rows that toggle:** every notification is a whole-row Switch (big tap target), saving straight away with a short Toast.
- **Choices:** a Radio group for the app theme (it really switches light and dark), Selects for language and currency.
- **Navigation rows:** › chevrons for pages that open, a count Badge on "Signed-in devices".
- **A destructive action** confirmed in a Dialog (a bottom sheet on phones).

### Components used
Header, Tab bar, Dialog, Card, List item (toggle rows, link rows), Switch, Radio group with hint, Select, Avatar with status, Badge, Button (destructive), Divider, Toast, Heading, Text.

### Gaps found
- ~~Dialog~~ → "Close your account?" is now a real **Dialog** (a bottom sheet on phones) that traps focus and puts it on the safe button (done 2026-12-03).
- **Section header** for grouped lists ("Notifications", "Security") is hand-made.
- Settings save on change: a **"Saved" inline state** on the row (instead of a Toast every time) would be calmer.
