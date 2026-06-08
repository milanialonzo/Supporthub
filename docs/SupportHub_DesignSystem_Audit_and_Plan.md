# SupportHub — Design System Rebuild, Flow & Usability Re-synthesis

**Author lens:** Senior PM / Design Systems
**Figma file:** HIFI PROTOTYPE (`YwGgM63nmWHDZq8Z7lW6xm`)
**Status:** Token foundation built and verified in-file. Components + binding are the next build phase.

---

## 1. Design-System Audit (baseline)

Automated health audit of the file before the rebuild:

| Pillar | Score | Read |
|--------|-------|------|
| Overall | **65 / 100** | Needs work |
| Token Architecture | **42** | Weakest. ~no real tokens; values hardcoded across screens |
| Accessibility | **44** | Contrast + touch failures, systemic |
| Coverage | 50 | ~half the UI is ad-hoc frames/groups, not components |
| Naming & Semantics | 75 | OK |
| Component Metadata | 83 | Good — components exist with metadata |
| Consistency | 88 | Strong |

**Diagnosis.** The visual design is consistent and the components that exist are documented — but there was effectively **no token layer** (25 vars, mostly prototype time-strings; 5 ad-hoc colours), so every value was hardcoded. That single gap drove the pale-button problem (one hardcoded `#ba8eff` repeated everywhere), the contrast failures, and the per-screen rework. Fixing tokens is the highest-leverage move; it also lifts Accessibility and Consistency at once.

---

## 2. Token Architecture (built ✅)

A new **`SupportHub Tokens`** collection now exists with a proper two-tier structure (primitives → semantic aliases). Semantics are what screens should bind to; primitives are the raw palette.

**Colour — primitives:** `primitive/purple/{50,100,500,600,700}`, `primitive/navy/900`, `primitive/green/{100,400,500,600}`, `primitive/amber/600`, `primitive/red/600`, `primitive/neutral/{0,50,100,200,400,500,700,900}`

**Colour — semantic (bind to these):**
| Token | Resolves to | Use |
|-------|-------------|-----|
| `color/bg` | neutral/50 | App canvas |
| `color/surface` | neutral/0 | Cards, inputs |
| `color/text-primary` | navy/900 | Headings, names |
| `color/text-secondary` | neutral/500 (#6B7280, 4.8:1) | Metadata, captions |
| `color/text-on-primary` | neutral/0 | Text on filled buttons |
| `color/border` | neutral/200 | Dividers, input borders |
| `color/primary` | purple/600 (#6D28D9) | Primary actions |
| `color/primary-hover` | purple/700 | Pressed/active |
| `color/accent` | green/500 | Brand accent, success bars |
| `color/success` | green/600 | Success text/status |
| `color/warning` | amber/600 (#B45309) | Delay / needs-attention |
| `color/danger` | red/600 | Destructive |

**Spacing (8pt):** `space/1`=4 · `2`=8 · `3`=12 · `4`=16 · `6`=24 · `8`=32 · `12`=48 · `16`=64
**Radius:** `sm`=8 · `md`=12 · `lg`=16 · `pill`=999
**Type scale (1.2):** `xs`=12 · `sm`=14 · `md`=16 (body floor) · `lg`=20 · `xl`=24 · `2xl`=32

**WCAG baked in:** every text/icon semantic was chosen to pass AA on its intended background — `text-secondary` is the darker #6B7280 (not the old #8f8e8e that failed at ~3:1); `warning`/`success`/`primary` all clear 4.5:1 for text and 3:1 for UI.

---

## 3. Component Inventory — to build next

Coverage is 50 because these repeat as ad-hoc frames/groups. Componentising them (with variants, bound to the tokens above) is the next phase and is what makes "each screen" consistent automatically:

| Component | Variants | Replaces today's |
|-----------|----------|------------------|
| **Button** | primary / secondary(outline) / ghost / destructive · default/pressed/disabled | the hardcoded `#ba8eff` frames |
| **Input field** | text / masked(date,phone) / dropdown · default/focus/error · with label | the pale `#f1eff9` field frames |
| **Stat / KPI card** | neutral / success / warning | the dashboard tiles (now manually rebuilt) |
| **List row** | member / task · with avatar, primary+secondary text, metadata | the loose Team-Member groups |
| **Progress bar** | on-track / at-capacity | the Task-Status group rectangles |
| **Nav tile** | default/active | the dashboard "Manage Operations" tiles |
| **Confirmation panel** | success / sent | the purple illustration screens |

Once these exist, the Task-Status "%" labels (which broke earlier because the rows are loose groups) become trivial — the row becomes a proper auto-layout component with a slot for the metric.

---

## 4. Usage Rules (the "fully redone" rulebook)

1. **Never hardcode a colour, radius, spacing, or font size** — bind to a semantic token. Primitives are not used directly in screens.
2. **One primary action per screen section.** Primary = `color/primary` fill + `color/text-on-primary`. Secondary = outline (`color/border` or `color/primary` stroke). Never rely on hover to reveal that something is tappable (touch product).
3. **Body text floor = `font-size/md` (16px).** Labels `sm` (14). Captions `xs` (12) only for dense chart ticks. Max 4 sizes per screen.
4. **Touch targets ≥ 44px.** Inputs and buttons share a height scale (44/48px).
5. **Status = colour + label/icon, never colour alone** (`warning` always paired with text like "Needs attention").
6. **Spacing on the 8pt grid only.** Internal padding ≤ gap between components.
7. **Repeated primitive (used 2+ times) → component instance**, not a copied frame/group.

---

## 5. Prototype & User-Flow Recommendations

Reading the iterated Post-Sign-Up flow against the live screens:

- **Dashboard branches via nested Y/N decisions** in the diagram, but the actual product uses three clear "Manage Operations" tiles — which is better. *Recommendation:* model the flow as Dashboard → {Team management | Assign task | Delay & resolve} primary actions, not nested decision diamonds. It matches the build and is easier to reason about.
- **Add-member is funnelled into "Create Team Support → Add Members + Scheduling."** This is the coupling testers flagged (P2, P4). *Recommendation:* let "Add member" complete on its own; offer "Assign a task" as an optional follow-up, not a forced step. The progress bar should not imply the second step is mandatory.
- **Assign-task is a long linear chain** (date → member → client details → save-recurring → confirm). P2/P4 reported repeated info. *Recommendation:* collapse client fields into one grouped step, pre-fill known values, and keep "Save for recurring" as an explicit optional toggle (the loop-back is good logic).
- **Three separate "Confirmed Assigned task" terminal nodes.** *Recommendation:* converge to one confirmation pattern (the `Confirmation panel` component).
- **Delay path is sound** (notify → report → auto-route). P4's note — make "assign later" optional rather than upfront — applies here too.

---

## 6. Usability Test — Reconsidered (with the real screens in hand)

Now that the actual screens have been inspected, the Phase-1 themes are confirmed *and* sharpened:

- **Date field (P2, P5):** Confirmed — it was a chevron/dropdown-styled field that rejected typing. **Fixed** (masked `DD/MM/YYYY` input + calendar icon).
- **Pale buttons (P2):** Confirmed — a single hardcoded `#ba8eff` button component, white label ≈ 1.9:1 (fails). **Fixed** on key screens; the token+component pass makes it systemic.
- **Small fonts (P3):** Confirmed — 12–13px labels/names. **Partially fixed**; the `font-size` scale now sets a 16px floor to enforce going forward.
- **Add-member ↔ task coupling (P2, P4):** Confirmed in the progress bar. **Open** — needs the flow decision in §5.
- **Sample validity:** Still the top methodological caveat — most participants don't do this work, so 4.6/5 is desirability, not task-fit. Re-test with persona-matched users and instrument click-count (the "6→3 clicks" claim remains unsubstantiated by the data provided).

**New, systemic insight:** the recurring failures (pale buttons, weak contrast, small text) were all symptoms of the missing token layer (Audit: Token Architecture 42, Accessibility 44). The rebuild treats the cause, not just the screens — binding components to the new semantic tokens is what will move both scores up materially.

---

## 7. Sequenced Plan From Here

1. ✅ Token foundation (done — `SupportHub Tokens`, 50 vars).
2. Build the component set in §3 (Button, Input, List row, Stat card, Progress bar, Nav tile, Confirmation), bound to tokens.
3. Swap ad-hoc frames for component instances across screens (raises Coverage from 50; enables the Task-Status %).
4. Re-run the audit to confirm Token/Accessibility/Coverage gains.
5. Phase 4 — generate code from the tokenised components (the `CLAUDE.md` rules file governs this).
