# Spacing

*Same on every theme · 4px grid*

Space groups related things and separates unrelated ones. Everything sits on a 4px grid.

## Overview
Space tells people what belongs together: things that sit close read as one group, things further apart read as separate. Everything sits on a **4px grid**, and spaces are tokens named for their job, so nobody types a number.

<div class="sp-demo" aria-hidden="true">
  <div class="sp-card">
    <div class="sp-row"><b>Card title</b></div>
    <div class="sp-row">A line of text that belongs to the title above it.</div>
    <div class="sp-buttons"><span class="sp-row">Cancel</span><span class="sp-row sp-primary">Save</span></div>
  </div>
</div>

The tint is the space. Around the edge is **inset**, between the rows is **stack**, and between the two buttons is **inline**.

| Kind | What it is | Example | Steps |
|---|---|---|---|
| **inset** | Padding inside a container | A card's edge to its content: `inset/lg` (24) | 4 · 8 · 16 · 24 · 32 |
| **stack** | Space between things stacked vertically | A title and its text: `stack/md` (16) | 4 · 8 · 16 · 32 · 64 |
| **inline** | Space between things side by side | Two buttons, an icon and its label: `inline/sm` (8) | 4 · 8 · 12 · 16 · 24 |

**Choosing a step:** the more related two things are, the smaller the step. Start with the smallest that still looks like two things. The scale below shows each step; the Spacing rules tab says which to use where.

<div data-specimen="spacing"></div>

## Layout grid
| Screen | Width | Columns | Margin | Gutter |
|---|---|---|---|---|
| Mobile | under 600 | 4 | 16 | 16 |
| Tablet | 600–1023 | 8 | 24 | 24 |
| Desktop | 1024+ | 12 | 32 | 24 (max width 1280) |

## Sizes
| Size | Desktop | Mobile | Use |
|---|---|---|---|
| Control small | 32 | 40 | Small buttons, inputs, tags |
| Control medium | 40 | 48 | Most buttons and inputs |
| Control large | 48 | 56 | Hero actions |
| Touch target | — | 48 | Every tappable thing on mobile, even when it looks smaller |
| Icon | 16 · 20 · 24 · 32 | same | See Icons |
| Avatar | 24 · 32 · 40 · 56 · 80 | same | See Avatar |

Mobile controls are taller because fingers are bigger than cursors.

## Spacing rules
The closer two things are, the more people read them as one group. So the space between things says how related they are.

| Between | Space | Token |
|---|---|---|
| A label and its control · a control and its hint or error | 4 | `stack/xs` |
| Buttons side by side · an icon and its label | 8 | `inline/sm` |
| **Related fields** in the same section (name and IBAN; amount and currency) | 16 | `stack/md` |
| Fields side by side (a row) | 16 gutter, stacked on phones | `stack/md` |
| A section title and its first field | 16 | `stack/md` |
| **Sections that aren't related** (payment details vs. notes) | 32 | `stack/lg` |
| The last field and the buttons that finish the form | 32 | `stack/lg` |
| A card's edge and its content | 24 (16 on phones) | `inset/lg` |
| Page sections (a landing page's blocks) | 64 | `stack/xl` |

**In practice:** a form is made of sections (`ds-form` → `ds-form__section`); the components set these gaps, so you don't add margins by hand. If two groups of fields feel equally far apart, they need either a section title or more space between them. Never use the same gap inside a group and between groups.


## Grouping
Things that sit together read as belonging together, so group on purpose. Inside a group, use the smaller steps (16 or less). Between groups, use 32.

| Rule | Example |
|---|---|
| A search or filter sits **directly above what it filters**, inside the same group. | "Search name or IBAN" is at the top of the Saved recipients card, not above everything. |
| A group reads **title, then tools, then content**. | Saved (5) → search → the list. |
| An action that **creates something new** sits outside the group it doesn't filter: before it, or in the group's header. | "New recipient" is its own row above the Saved card, not wedged between the search and the list. |
| Actions on **one item** live on that item. | Edit and Remove sit on each recipient row. |
| When a search finds nothing, offer the **next step right there**. | The empty result has a "New recipient" button, with the name already filled in. |

## Page templates
Pages snap every block to one of five templates on the grid above. Nothing gets its own width.

| Template | Desktop columns | Use for |
|---|---|---|
| **A · Statement** | Text spans 1–10 (or 1–12 for one huge line) | A section's opening sentence, a big number, a quote. Lots of air around it |
| **B · Label + reading** | Label 1–3 · text 4–10 · columns 11–12 empty (or a margin note) | Paragraphs, lists, explanations. The label column carries the chapter number and topic |
| **C · Split** | Text 1–5 · media 6–12 (or mirrored) | A feature: one sentence + one screen or video. Alternate sides down the page |
| **D · Wide** | Media 1–12, or full bleed past the grid | Prototypes, dashboards, before/after, flows. The page's breathing moments |
| **E · Grid of things** | 2, 3 or 4 equal cards across 1–12 | Stats, decisions, options, next case studies |

Rules:
- **About 6 alignment lines at most** across the page (the audit counts them). Many more than that and the page feels unstructured.
- **No more than 2 sections in a row with the same template mix.** Vary A → B → C → D down the page.
- **A section is a sequence of templates**, usually: A (the point) → B or C (the explanation) → D or E (the proof).
- **Overlaps and breaking the grid** are allowed only on purpose, at most twice per page (see "Making the wow").
- **Phones:** every template becomes one column in reading order. The label from B goes above the text.
- **Top of the page:** every page starts 64 (`stack/xl`) under the header, on desktop and phones.
