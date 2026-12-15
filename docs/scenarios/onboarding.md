# Onboarding

*First impressions and motion*

Open an account: one welcome, then three steps that each ask for one thing, then a clear end.

## Notes
### What it tests
- **One flow with one goal:** every step asks for something the account needs (who you are, how to protect it, first money), and the card on the left shows what each answer changed. The welcome says what you get and how long it takes, instead of a tour before people can start.
- **Buttons that never move** (the rule in Button → "Buttons in a flow with steps"): one footer (`ds-actions`) for the whole flow. Back is on the left, hidden-but-kept on the first screen (`data-reserve`); the main action is always on the right with the same width, and only its label changes. **Later** appears only on the one optional step.
- **Steps:** the compact Steps bar (3 steps), only while you're inside the setup.
- **Controls that fit the question:** text fields for details, Switches for on/off settings, a Segmented control for one amount out of three.
- **A form in a step:** errors appear only after people act; the terms box must be ticked. The footer sits outside the form and sends it.
- **Focus:** each step's heading gets focus, so screen readers hear the new content.
- **The end:** the footer goes away, a Success toast confirms the account and one next action is offered.
- **Phones:** the card moves on top, the steps below.

### Components used
Button, Actions footer, Steps (compact), Heading (large), Text, Form field, Input, Checkbox, Switch, Segmented control, Icon, Link, Toast.

### Gaps found
- **Card preview:** the card on the left is built for this screen; if it shows up in a second place it should become a component.
- **Visually hidden legends** were needed for a single checkbox's error; Form field could support a single checkbox without a visible label.
