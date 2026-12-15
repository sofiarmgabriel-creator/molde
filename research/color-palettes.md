# Color palettes

*Phase 0, step 2, point 7. Your palette picks (shared 2026-12-02). Names are yours or the source's; the numbers come from a contrast script, not from opinion. Nothing here is decided yet: these feed the primitive colors in Phase 1.*

---

## Your palettes

| # | Nickname | Colors |
|---|---|---|
| 1 | **Violet dusk** | `#242038` Midnight Violet · `#725AC1` Slate Blue · `#8D86C9` Soft Periwinkle · `#CAC4CE` Pale Slate · `#F7ECE1` Linen |
| 2 | **Sunset heat** | `#F2F3AE` Vanilla Custard · `#EDD382` Light Gold · `#FC9E4F` Sandy Brown · `#F4442E` Fiery Terracotta · `#020122` Prussian Blue |
| 3 | **Electric blue** | `#5465FF` Electric Sapphire · `#788BFF` Cornflower · `#9BB1FF` Baby Blue Ice · `#BFD7FF` Periwinkle · `#E2FDFF` Light Cyan |
| 4 | **Neon night** | `#0D0241` deep navy · `#A84AD3` orchid · `#BAD936` lime · `#512AFA` electric violet |
| 5 | **Indigo & olive** | `#353E9A` indigo · `#6B73CC` soft indigo · `#D1D4EF` mist · `#867E27` olive |
| 6 | **Blue & orange** | `#4464AD` Smart Blue · `#A4B0F5` Powder Blue · `#F58F29` Dark Orange · `#7D4600` Raw Umber · `#466995` Baltic Blue |

*Nicknames are only for talking about them; rename freely.*

---

## What they have in common

1. **Blue-violet is your home color.** 5 of 6 palettes are built on blue, indigo or violet. Together with the moodboard, this is a clear signal.
2. **…and you pair it with its warm opposite.** 4 of 6 add a warm accent: orange, terracotta, gold, lime or olive. Blue-violet + a warm complementary pop is a *stronger combination* than the pastel moodboard alone.
3. **This answers "bright or soft?": both.** Soft light tints for surfaces (linen, mist, cyan, periwinkle), and one or two saturated colors for energy (electric violet, terracotta, lime, orange).
4. **Deep, almost-black darks instead of black.** Midnight violet, Prussian blue, deep navy. Great for dark mode and for text, and warmer than pure black.

**Originality note:** blue-violet alone is close to the AI default. The **warm opposite** (especially lime on navy, or orange on blue) is what can make it yours. Keep that in mind when choosing.

---

## Readability check (contrast)
*The rule (WCAG AA): normal text needs **4.5**, large text and icons need **3.0**. Higher is easier to read.*

**Works well**
- **The darks with almost anything light:** e.g. Midnight violet on Linen **13.5**, Prussian blue on Vanilla **17.7**, lime on deep navy **11.9**.
- **White text on:** Slate Blue `#725AC1` **5.3**, electric violet `#512AFA` **6.9**, indigo `#353E9A` **9.1**, Smart Blue `#4464AD` **5.7**, Raw Umber `#7D4600` **7.6**.

**Needs care**
| Color | With white text | With dark text | So… |
|---|---|---|---|
| Electric Sapphire `#5465FF` | 4.5 (only just passes) | 4.7 | Fine for buttons, but no lighter |
| Orchid `#A84AD3` | 4.6 (only just) | 4.6 | Same: right on the edge |
| Fiery Terracotta `#F4442E` | **3.7** ✗ | 5.5 ✓ | Use dark text on it |
| Sandy Brown / Dark Orange | **2.1–2.4** ✗ | 8.8–10.1 ✓ | Use dark text on it |
| Lime `#BAD936` | **1.6** ✗ | 13.1 ✓ | Use dark text on it |
| Olive `#867E27` | **4.2** ✗ for small text | 5.0 | Large text or icons only with white |
| Soft Periwinkle, Cornflower, Powder Blue | **2.1–3.3** ✗ | ✓ | Backgrounds and tints, not button fills with white text |

**A pattern worth noticing:** your warm accents only work with **dark text on top** (dark on orange, dark on lime). That's unusual and could become a signature: most AI-made UIs put white text on violet buttons.

**Palette 3 has no dark color**, so it can't carry text alone. It would need a dark from another palette (e.g. Midnight Violet or Prussian Blue).

---

## Watch-outs for a fintech theme
- **Red and green already mean things with money.** Terracotta reads as "loss / error" and lime can read as "gain / success". You can still use them as brand colors, but then the error and success colors must look clearly different (shape, icon, motion, not just color).
- **Glass lowers contrast.** These numbers are on solid colors. Over translucent glass, text loses contrast, so plan for the "Reduce transparency" fallback.

---

## Your answers (2026-12-02)
1. **Blue-violet + a warm opposite:** yes ✓
2. **The system's own palette:** *maybe* **Violet dusk** or **Indigo & olive** (not final).
3. **Palettes to drop:** none. **Keep all six** for now.
4. **Your idea: a palette selector.** Each palette becomes a theme you can switch live. Added to Phase 2 in PLAN.md as a theme selector (palette × light/dark × surface style).

**What that implies (Claude's reading, check it):** the two you picked are the **calmest, most muted** ones. The louder ones (Sunset heat, Neon night, Electric blue, Blue & orange) would then become **product themes**. That fits *Global Design System meets Adaptive Themes*: a calm, trustworthy core, with bold themes on top.

**Each pick is missing something the other has:**
- **Violet dusk** has a deep dark (Midnight Violet) and a warm light neutral (Linen), but **no warm accent**.
- **Indigo & olive** has a warm opposite (olive), but **no deep dark and no warm light**.
- **One option:** take the base of Violet dusk and borrow olive as its warm accent. Midnight Violet for text, Slate Blue or indigo as the main color, Linen and mist for surfaces, olive for accents. *This is a suggestion only; you decide in Phase 1 when we build the color scales.*
- **Reminder:** olive with white text is 4.2, so it's fine for large text, icons and fills with dark text, but not small white text.

---

## Where this goes next
These don't need to merge into one palette. Your system has **adaptive themes**, and Phase 2 needs **2–3 contrasting demo themes**. Different palettes can become different demo themes, sharing the same components.

**Questions for you**
1. Is **blue-violet + a warm opposite** the right reading?
2. Which palettes feel most like **"the system"**, and which feel like **one product's theme**?
3. Any palette you'd drop?

---

## New palettes from your Dribbble references (2026-12-04)
*Built as themes 7–9, so you can compare them live in the docs' theme picker. Nothing was removed or replaced.*

| # | Nickname | From | Colors | Roles |
|---|---|---|---|---|
| 7 | **Solar** | Solar Foods | `#F44A04` orange · `#EB2E07` red-orange · `#D72784` magenta · `#C31C5A` raspberry · `#490E37` plum · `#200A55` deep violet · `#FDF9FA` off-white | primary **magenta**, accent **orange**, neutral from deep violet + off-white |
| 8 | **Bluechip** | Bluechip26 | `#070D10` ink · `#314E5B` deep steel · `#4C758B` steel · `#689BB5` · `#90B6C9` · `#ACCEDE` sky · `#DDEEF7` ice | primary **steel**, accent steel (no warm opposite), neutral from ink |
| 9 | **Ember** | Swap | `#040405` black · `#5F3121` brown · `#E64F20` ember orange · `#B98A70` clay · `#A9AFAD` grey · `#E8E4E1` greige | primary **ember orange**, accent **clay**, neutral from black, grey and greige |

### Readability (white text / dark text)
- **Solar:** raspberry `#C31C5A` takes white text (**5.8**), magenta `#D72784` only just (**4.7**). Orange `#F44A04` fails with white (**3.6**), so the build darkens the button step. Deep violet `#200A55` is a great text color (**16.3** on off-white).
- **Bluechip:** only steel `#4C758B` (**5.0**) and darker take white text. Sky `#ACCEDE` and lighter need dark text (**11.8** with ink), like the reference's pill button.
- **Ember:** orange `#E64F20` fails with white (**3.8**) but works with black (**5.4**): dark text on orange, as in your other warm palettes.
- **All 18 themes pass** after the build adjusted steps (`tokens/themes/contrast-report.md`), and all component pairs pass.

### Watch-outs
- **Solar is close to "error" red.** Its orange and raspberry sit near the error color, so the build moved error 20° away; the icon and wording still do most of the work. Same for **Ember**'s orange.
- **Bluechip has no warm opposite.** It's the calmest palette you have. If you want your blue + warm signature, it could borrow Ember's orange as the accent.

### Replace or add? (Claude's recommendation; you decide)
- **Bluechip → replace Electric blue.** Same family (cool blue), but Bluechip has the deep dark Electric blue was missing and feels more grown-up. Keeping both would give you two very similar blue themes.
- **Solar → add as new.** Nothing else has magenta. Its orange overlaps Sunset heat a little, but the orange → magenta → violet gradient is its own thing.
- **Ember → add as new.** It's your only **neutral-led** palette (greige + one hot color). Nothing it replaces; Blue & orange shares the orange but is led by blue.
