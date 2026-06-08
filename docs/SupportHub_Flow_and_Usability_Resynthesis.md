# SupportHub — Flow & Usability Re-synthesis

**Author lens:** Senior PM
**Evidence:** Iterated Post-Sign-Up user flow (diagram), high-fidelity unmoderated usability test (n=5), and direct inspection of all ~35 live HIFI screens.
**Purpose:** Reconcile what the flow intends, what testers experienced, and what the screens actually do — then prioritise.

---

## A. User-Flow Analysis

The Post-Sign-Up flow runs **Open App → Dashboard →** three branches: Team management, Assign task, Delay & resolve. Reading it against the live screens surfaces five structural findings.

### Finding 1 — Add-member is coupled to scheduling/task creation 🔴
The flow funnels "Add new team member" into *Create Team Support → Add Members + Scheduling*, and the live Add-Member screen's progress bar shows **member → calendar** as if the second step is mandatory. Two testers hit this (P2 "repeat information"; P4 "adding a member also requires creating a task… too many steps might lead to delays").
**Recommendation:** Let "Add member" complete on its own. Offer "Assign a task" as an optional follow-up, not a forced step. The progress bar should not imply a required second stage.

### Finding 2 — Assign-task is a long linear chain 🟡
Date → time → select member → client details (name, email, address, phone) → save-for-recurring → confirm. P2 and P4 reported entering repeat information.
**Recommendation:** Group client fields into one step, pre-fill known values, and keep "Save for recurring" as an explicit optional toggle. The recurring loop-back itself is good logic — keep it.

### Finding 3 — Decision nesting vs. the real IA 🟡
The diagram models the dashboard as nested Y/N decisions; the built product uses three clear "Manage Operations" tiles — which is better.
**Recommendation:** Re-draw the flow as Dashboard → {primary actions}, not decision diamonds. It matches the build and is easier to reason about and test.

### Finding 4 — Duplicate terminal states ⚪
"Confirmed Assigned task" appears as three separate end nodes.
**Recommendation:** Converge to one confirmation pattern (a single Confirmation component).

### Finding 5 — Delay path is sound ✅
Notify → delay info → write report → auto-route → confirmation. Logical. P4's "make assign-later optional, not upfront" applies here too.

---

## B. Usability Re-synthesis (n=5)

**Satisfaction avg: 4.6/5.** Task times below; the spread (not the average) is the signal.

| Task | P1 | P2 | P3 | P4 | P5 | Mean |
|------|----|----|----|----|----|------|
| Add team member | 15s | 38s | 15s | 26.5s | ~50s | ~28.9s |
| Submit job request | 12s | 23s | 40s | 18s | 35s | ~25.6s |
| Handle a delay | — | 37s | 10s | 22s | 45s | ~28.5s |
| Rating | 5 | 4 | 4 | 5 | 5 | 4.6 |

### Themes — validated against the real screens, with fix status

| # | Theme | Evidence | Confirmed on screen | Status |
|---|-------|----------|---------------------|--------|
| 1 | Date field rejects typing | P2, P5 | Chevron/dropdown-styled, non-typeable | ✅ Fixed (masked input + calendar icon) |
| 2 | Affordance hidden until hover / pale buttons | P2 | One hardcoded `#ba8eff` button, white text ≈1.9:1 | ✅ Fixed + cascaded to all screens via token |
| 3 | Fonts too small | P3 | 12–13px labels/names | ◑ Type scale sets 16px floor; applied on key screens |
| 4 | Add-member forces task creation | P2, P4 | Progress bar couples the steps | ○ Open — needs flow change (A·1) |
| 5 | Progress bar helps | P4, P5 | Present on multi-step flows | ✅ Keep — standardise as component |
| 6 | Tasks feel undifferentiated | P4, P5 | Similar form screens | ○ Open — add per-step context |

### Insights → Opportunities
- Typeable date + calendar (done) → removes the single biggest friction on the critical path.
- Solid token-bound buttons (done, cascaded) → fixes affordance *and* contrast everywhere at once.
- Decouple add-member (open) → fewer steps on the most-repeated workflow; directly reduces the delay risk P4 warned about.
- 16px type floor (in progress) → resolves "too small" and lifts the 44/100 accessibility score.

### User segments
| Segment | Who | Signal |
|---------|-----|--------|
| Target operator (Emma-type) | P5, P2-"if needed" | Would use for real; wants speed/fewer steps |
| Curious non-user | P3, P4 | Loves the look; doesn't do this work |
| Generalist | P1 | Completes tasks competently |

### Methodology caveats (most important)
- **Sample isn't the persona.** Most participants don't use software like this, so 4.6/5 reads as *desirability*, not *task-fit*. Re-test with 4–5 persona-matched small-team service leads.
- **"6 → 3 clicks" is unsubstantiated** by this test (clicks were never measured). Instrument click-count next round or reframe as design intent.
- **P1 has no Task-3 time** — confirm whether it was attempted.

---

## C. Prioritised Recommendations (flow + usability merged)

**P0 — done / cascaded**
- Typeable date input + calendar affordance ✅
- Solid token-bound buttons + accessible secondary text, across all screens ✅

**P1 — next**
- Decouple add-member from task creation (Flow A·1) — make step 2 optional.
- Enforce 16px body floor everywhere (bind type to the `font-size` scale).
- Standardise the progress bar and confirmation as components.

**P2 — quality**
- Group/pre-fill client fields; reduce assign-task steps.
- Add per-step context so tasks differentiate.
- Re-draw the flow to match the tile-based IA; converge duplicate confirmations.

**Validation gate (parallel):** re-run usability with persona-matched users and instrument clicks before quoting efficiency metrics.

---

## D. Addressed vs Open (snapshot)

| Area | State |
|------|-------|
| Date field | ✅ Fixed |
| Pale buttons / contrast | ✅ Fixed + cascaded to all screens |
| Secondary-text contrast (WCAG) | ✅ Cascaded (115 nodes) |
| Type floor | ◑ In progress (tokens set; binding next) |
| Add-member decoupling | ○ Open (flow change) |
| Component swap across all screens | ○ In progress (tokens + Button + Input built; more to come) |
| Persona-matched re-test | ○ Recommended, not yet done |
