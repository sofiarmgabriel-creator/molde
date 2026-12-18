# Alert

*Molecule · Platform type: **Resize** · Status: draft 1 (2026-12-03)*

A message **inside the page** about something that matters there: "Your card expires next month", "We couldn't load your statements". It stays until it's fixed or dismissed. For a quick confirmation after an action, use a **Toast**.

## When to use
- **Use it for** a message that matters on this page and stays until it's fixed or dismissed.
- **Use [Toast](../toast/README.md) instead** for a quick confirmation that goes away on its own.
- **Use [Form field](../form-field/README.md) instead** for an error on a single field.
- **Use [Dialog](../dialog/README.md) instead** for something that needs an answer before people carry on.

## Tones
| Tone | Use | Colors |
|---|---|---|
| **Info** | Something worth knowing | `background/info-subtle` · `text/info` |
| **Success** | Something finished well and needs to stay visible | `success-subtle` · `text/success` |
| **Warning** | Something may go wrong; people can act now | `warning-subtle` · `text/warning` |
| **Error** | Something went wrong and needs action | `error-subtle` · `text/error` |

Every pair is contrast-checked (4.5) in all 12 themes. There's no colored bar on the side (removed 2026-12-04): a faint outline in the tone frames it, and each tone's own icon is always shown, so the tone is clear even in grayscale and never color alone.

## Anatomy
Tone icon · optional **title** (label weight) · message (`body-sm`) · optional **Show more** · optional **action** · optional ✕ to dismiss.

| Part | Where | Rules |
|---|---|---|
| **Action** | On the right, then a thin divider, then ✕. Both are centered on the banner's main row (title + message) and don't move when details open | **One** text action (Ghost, in the banner's color, tinted hover), like "Order card". On phones it moves under the message so the text keeps its width. Destructive? Then Danger tone. |
| **Show more** | Under the message, where links used to be | A text button with a ⌄ chevron. It opens extra details **below everything else**, the action included (desktop: a full row under the message, action and ✕; phones: under the action). The label becomes "Show less" and the chevron turns. Use it when the details help but most people won't need them. |
| **✕ Dismiss** | Top right, always last | Only for alerts that are safe to ignore. |

Keep the message itself to one or two lines; anything longer goes into Show more.

## Usage
- Lead with what happened and what to do: "Your card expires on 31 Jan. **Update card**".
- One alert per area at a time; don't stack them.
- Error alerts for whole-page problems (couldn't load, couldn't save). Errors in a single field belong in its **Form field**.
- Only let people dismiss alerts that are safe to ignore.

### Alert banner or Toast?
| | Alert banner | Toast |
|---|---|---|
| Stays? | Until fixed or dismissed | Usually goes after 4–7s |
| Where | Inside the page, near what it's about | Top right (desktop) or top center (phones), under the header |
| Use for | Errors, warnings, anything people must read or act on | Small passive news people can safely miss: "Payment sent", "Ana removed. **Undo**" |
| Length | Title, message, Show more | Two lines at most |

If you're unsure, use the banner: a message that might be missed shouldn't be a toast. More in **Toast → Usage**.

## Accessibility
- Show more is a real button with `aria-expanded` and `aria-controls`; screen readers hear "Show more, collapsed".
- An alert that **appears** after something happens uses `role="alert"` (error, warning) or `role="status"` (info, success), so screen readers announce it. One that's there when the page loads needs no role.
- The dismiss button is named "Dismiss" and focus moves sensibly after dismissing (to the next element).
