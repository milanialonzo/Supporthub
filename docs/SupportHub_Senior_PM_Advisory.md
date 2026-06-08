# SupportHub — Senior PM Advisory & Design Audit

**Author lens:** Senior Product Manager
**Scope:** Phase 1 — research synthesis, design critique, UI-craft audit, brand/copy review, prioritized roadmap, knowledge architecture
**Evidence base:** Project PRD; iterated post-sign-up user flow (image 1); high-fidelity unmoderated usability test, n=5 (image 2)
**Not yet accessible:** The live HIFI Figma prototype screens (Dev Mode MCP not connected). Where a finding needed the actual screens, I've flagged it as *inferred from feedback* rather than *observed*.

---

## 0. Executive Summary

SupportHub has **validated desirability** — every participant praised the look and the average rating was **4.6/5** — but it has **not yet validated usability for its actual persona**. The product is being judged "beautiful" by people who, by their own admission, don't do this kind of work; the one job that defines the product's value (assign and dispatch a service request fast) is where the friction clusters.

Three problems will cap activation and retention if shipped as-is:

1. **The date/time field is a dead end on touch.** 2 of 5 users tried to type into it or tapped it expecting it to be interactive, and it did nothing. This sits on the critical path of every core task.
2. **Affordance depends on hover.** Buttons read as "unclickable" until they darken on hover — but this is a tap-only prototype, and hover does not exist on phones. The signal that an element is interactive is invisible to the real user.
3. **Add-member is welded to task creation.** 2 of 5 users were confused that adding a teammate forced them to also create a task, and several reported entering "repeat information." This is a structural flow problem, not a cosmetic one.

Two PM-level integrity issues also need correcting before this becomes a case study or ships to stakeholders: the headline metric **"6 → 3 clicks" is unsubstantiated** by the included research, and the testimonial quote is **unattributed**. Both are easy to fix and both matter for credibility.

**Top 3 priorities:** (P0) make the date/time field a real input; (P0) replace hover-dependent affordance with always-on visual affordance; (P1) decouple "add member" from "create task."

---

## 1. Research Synthesis

**Method:** Unmoderated high-fidelity usability test · **Participants:** 5 · **Tasks:** Add a team member; Submit a job request; Handle a delay (write report + reassign) · **Measure:** task time + 1–5 satisfaction + open feedback

### Executive summary
Satisfaction is high (4.6/5) and the visual design is a consistent strength. Task times are workable but **highly variable**, and the variance is driven by repeatable friction points — not by individual user differences. The same two or three issues surface across independent participants, which is the strongest possible signal that they are real and worth fixing.

### Task performance (observations, not interpretations)

| Task | P1 | P2 | P3 | P4 | P5 | Mean |
|------|----|----|----|----|----|------|
| 1 — Add team member | 15s | 38s | 15s | 26.5s | ~50s | **~28.9s** |
| 2 — Submit job request | 12s | 23s | 40s | 18s | 35s | **~25.6s** |
| 3 — Handle a delay | — | 37s | 10s | 22s | 45s | **~28.5s** |
| Satisfaction (1–5) | 5 | 4 | 4 | 5 | 5 | **4.6** |

The spread on Task 1 (15s to ~50s — more than 3×) is the clearest quantitative red flag: a task that should be uniform is not, which points to a structural snag rather than noise.

### Key themes

**Theme 1 — The date/time field breaks the mental model.** *Prevalence: 2 of 5 (P2, P5), plus 1 PRD echo.*
P2: "expected to type the date (mm/dd/yy) instead of searching and clicking the calendar icon." P5: "the non-clickable date/time text field" and "kept clicking the date field instead of using the calendar, which didn't work here either." Users reach for the field directly; the field rejects them.
**Implication:** This is on the critical path of every core flow. It is the single highest-leverage fix.

**Theme 2 — Affordance is invisible until hover.** *Prevalence: 1 explicit (P2), 1 architectural.*
P2: "the pale buttons seemed unclickable, but I realized they darken on hover, indicating interactivity," and recommended "slightly darkening button colors for better readability."
**Implication:** Hover is a desktop affordance. On a tap-only mobile product, the "is this clickable?" signal is simply absent for the real user. This is a correctness bug disguised as a styling preference.

**Theme 3 — Add-member is coupled to task creation and feels redundant.** *Prevalence: 2 of 5 (P2, P4).*
P2: "I put repeat information in the form, making me double-check I hadn't already done so." P4: "adding a member also requires creating a task… it didn't feel like both actions were required upfront, and too many steps might lead to delays. Flexibility is key."
**Implication:** Forced coupling adds steps to the most-repeated workflow and risks the exact outcome the product exists to prevent — delays.

**Theme 4 — Small type / accessibility.** *Prevalence: 1 explicit (P3), 1 supporting (P2 readability).*
P3: "it could be more accessible, as the fonts seem very small."
**Implication:** Type sizing likely fails comfortable-reading and possibly WCAG minimums; cheap to fix and broadly beneficial.

**Theme 5 — The progress bar works.** *Prevalence: 2 of 5 (P4, P5) — positive.*
P5: "The progress bar on top is very helpful each time to know which step of process we are in." Keep it, standardize it, extend it.

**Theme 6 — Tasks feel undifferentiated.** *Prevalence: 2 of 5 (P4, P5).*
P4: "the task felt pretty similar to the first one." P5: "tasks looked the same, not sure if there was a difference." Worth watching — may indicate weak per-screen context, not necessarily a defect.

### Insights → Opportunities

| Insight | Opportunity | Impact | Effort |
|---------|-------------|--------|--------|
| Users type into / tap the date field and it fails | Make it a real text input with inline mask **and** a picker affordance | High | Low |
| Affordance relies on hover, absent on touch | Give buttons always-on solid affordance; reserve state change for press, not discovery | High | Low |
| Add-member forces task creation | Decouple the two; let "add member" stand alone, offer "assign a task" as an optional next step | High | Med |
| Fonts read as too small | Adopt a type scale with a 16px body floor | Med | Low |
| Progress bar praised | Standardize and reuse across all multi-step flows | Med | Low |
| Tasks feel identical | Strengthen per-screen headers/context so each step announces itself | Med | Low |

### User segments identified

| Segment | Characteristics | Needs | Rough size |
|---------|-----------------|-------|------------|
| **Target operator** (e.g. Emma) | Runs a small mobile service team, time-poor, would use this for real | Speed, fewer steps, trustworthy dispatch | P5, and P2 "if needed" |
| **Curious non-user** | Likes the design, doesn't do this work | Aesthetic appeal only | P3, P4 |
| **Generalist** | Neutral, completes tasks competently | Clarity | P1 |

### Recommendations
1. **(High)** Fix the date/time input and the hover-affordance problem first — they are on the critical path and confirmed across independent users.
2. **(Med)** Decouple add-member from task creation; make the second action optional.
3. **(Lower)** Raise base type size; standardize the progress bar; add per-step context.

### Questions for further research
- **Sample validity:** Most participants said they don't use software like this. Re-run with 4–5 people who match the Emma persona (small-team service leads). The current 4.6/5 is encouraging but is largely a *desirability* signal, not a *task-fit* signal.
- **The "6 → 3 clicks" claim:** This metric does not appear anywhere in the test data. Either instrument click-counts in the next round or remove the claim (see §4).
- **Delay flow:** P1 has no Task 3 time recorded — confirm whether the task was attempted.

### Methodology notes / limitations
Small n (fine for finding usability problems, not for statistics). Unmoderated, so we have outcomes but not the moment-to-moment "why." Sample skews away from the target persona, which is the most important caveat for any decision made from this round.

---

## 2. Design Critique — Iterated User Flow

*Critiqued: the post-sign-up flow diagram (image 1) and UI behaviour inferred from feedback. Live screens not yet accessible.*

### Overall impression
The flow captures real product logic and the iteration intent is clear, but as an artifact it's hard to read in the first few seconds, and the diagram's structure mirrors the product's biggest usability problem: the coupling of member-creation with task/scheduling.

### Usability (of the product, as expressed in the flow)
| Finding | Severity | Recommendation |
|---------|----------|----------------|
| Date/time selection sits on the critical path but is non-interactive on touch | 🔴 Critical | Make it a real input (mask + picker) |
| "Add new team member" branch funnels into create-team-support + scheduling | 🟡 Moderate | Let add-member terminate on its own; scheduling optional |
| "Confirmed Assigned task" appears as 3 separate terminal nodes | 🟢 Minor | Converge to one confirmation state |

### Visual hierarchy (of the diagram itself)
- **What draws the eye first:** the green circles top-right — but the entry point ("Open App") is bottom-left. Reading order fights the layout. Reposition so the eye starts where the flow starts.
- **Reading flow:** the long dashed recursion line crossing the whole canvas is hard to trace. Curve it cleanly or label it ("← repeat for next recurring task").
- **Emphasis:** decision diamonds and process steps compete; the actual decisions don't stand out.

### Consistency
| Element | Issue | Recommendation |
|---------|-------|----------------|
| Shapes | Circles used for both the start node *and* mid-flow steps; diamonds used for both true decisions *and* non-decisions ("Team Management") | One shape per role: terminator, process, decision |
| Edges | Solid vs dashed lines used without a defined meaning | Add a legend; reserve dashed for one consistent meaning |
| Y/N labels | Placement is ambiguous at several forks | Put Y/N directly on the branch, consistent side |

### Accessibility (diagram + inferred UI)
- **Contrast:** pale orange nodes on white are low-contrast; node text is small.
- **Touch targets:** inferred from feedback — likely below the 44–48px minimum (see §3).
- **Color reliance:** green/orange carry meaning with no secondary cue.

### What works well
- The iteration is genuinely thought-through — the recursion for recurring tasks is a real product insight.
- The progress bar (validated in testing) shows good instinct for orientation in multi-step flows.

### Priority recommendations
1. **Re-lay-out for legibility** — start bottom-left/top-left, one shape per role, add a legend.
2. **Decouple add-member visually and functionally** — the flow will simplify the moment the product does.
3. **Converge duplicate terminal states** to one confirmation pattern.

---

## 3. UI Craft Audit

> **Visual Audit: SupportHub HIFI**
>
> **Score: 6.5/10** — strong aesthetic instincts undermined by affordance and accessibility fundamentals that testing already caught.
>
> *Scored from the flow, the usability feedback, and the PRD. Re-score once live screens are connected.*

**🔴 Critical (broken patterns)**
1. **Hover-dependent affordance on a touch product.** Buttons must read as interactive *at rest*. Use a solid primary fill (one primary per screen section), reserve the darken/press state for the tap itself, and never use hover to *reveal* interactivity. Target body/CTA contrast ≥ 4.5:1 (WCAG AA).
2. **Non-interactive date/time field.** Pattern: a labelled text input with an inline mask (`DD / MM / YYYY`) that *also* opens a picker via a trailing calendar icon. Both paths must work. Minimum field height 48px.

**🟡 Important (inconsistencies / friction)**
1. **Type scale.** "Fonts seem very small." Establish a scale (ratio ~1.2): body **16px floor**, captions ≥ 12–14px, line-height 1.5 for body / 1.2 for headings. Max 4 sizes.
2. **Touch targets.** All tappable elements ≥ 44×44px (48px preferred).
3. **Redundant form fields.** Ties to P2/P4 "repeat information" — collapse duplicate inputs; pre-fill known values.
4. **Color system.** Lock 60-30-10: neutral canvas (60%), surfaces (30%), one accent for primary actions (10%). Max 3 hues + neutrals; avoid pure #000/#FFF. Give green/orange explicit semantic roles (e.g. green = available/confirmed, used *with* a label/icon, never color alone).

**🟢 Polish (would elevate craft)**
1. 8pt spacing grid throughout; internal padding ≤ gaps between components.
2. One border-radius family (medium, 8–12px for friendly SaaS); children smaller radius than parents.
3. Define all interactive states: default, **press** (not hover), focus, disabled, loading, error, success.
4. Consider a considered dark mode (desaturated accent, lighter surfaces for elevation) rather than an inverted one.

**What's working well**
- Cohesive, "relaxing and professional" aesthetic — repeatedly praised.
- The persistent progress bar is a genuine craft win; standardize it as a component.

---

## 4. Brand & Copy Review — PRD + Microcopy

### Summary
The PRD communicates the vision but reads like a working draft, not a shippable artifact. Biggest strengths: a clear persona and a real problem statement. Most important fixes: one **unsubstantiated metric**, one **unattributed testimonial**, mixed spelling conventions, and a few broken sentences. These undercut credibility precisely where a PM/stakeholder reader is judging rigor.

### Detailed findings

| Issue | Location | Severity | Suggestion |
|-------|----------|----------|------------|
| "Reduced average clicks to assign a request from 6 → 3" presented as proven impact, but the included test never measures clicks | Impact (top & bottom) | **High** | Cite the source/method, or reframe as a design *intent*, or remove until instrumented |
| Testimonial "noticeable ease in navigating and managing daily tasks" has no attribution | Impact | **High** | Attribute (e.g. "— Participant 5, usability test") or remove the quotation marks and present as a paraphrased finding |
| "Tooltip hover states" cited as a benefit on a tap-only mobile product | Impact / Goals | **High** | Remove hover-based claims; describe the at-rest visual state instead |
| Broken sentence: "Streamline the app's navigation and features to perform their task promptly more intuitive for users" | Project Goals | Medium | Rewrite (see below) |
| Mixed US/UK spelling — "Maximise / centralised / optimisation / colour" vs "color-coded / Maximize" | Throughout | Medium | Pick one (UK or US) and apply consistently |
| Leftover template prompt "How did you evaluate references?" left in body | Mid-document | Medium | Delete |
| Entire "Impact" block duplicated verbatim | Top and bottom | Low | Keep once |
| Marketing filler: "energy and synergy in team collaboration" | UI Design | Low | Replace with a concrete benefit |
| Heading case inconsistent (title vs sentence) | Throughout | Low | Standardize to sentence case |

### Revised sections (before → after)

**Goal statement**
- *Before:* "Maximise Usability: Streamline the app's navigation and features to perform their task promptly more intuitive for users."
- *After:* "Maximize usability: streamline navigation so users complete routine tasks quickly and with minimal effort."

**Impact metric**
- *Before:* "Reduced average clicks to assign a request from 6 → 3"
- *After:* "Redesigned the assign-request flow with the goal of roughly halving the steps required. *(Click-count to be instrumented in the next usability round.)*"

**Testimonial**
- *Before:* Users reported a "noticeable ease in navigating and managing daily tasks"
- *After:* One participant described the app as noticeably easier for navigating and managing daily tasks (Participant 5, usability test, n=5).

### Legal / compliance flags
- **Unsubstantiated claim:** the "6 → 3 clicks" figure is the kind of quantified claim that needs a source. Substantiate or qualify.
- **Testimonial without disclosure:** attribute quotes and note the sample (n=5, unmoderated) so the reader can weight them correctly.

---

## 5. Prioritized PM Roadmap

This is the decision layer — what I'd actually sequence, and why, tying every item back to evidence above.

**P0 — Fix before any further testing (correctness, critical path)**
- Make the date/time field a real input (mask + picker). *Evidence: Theme 1, 2/5 + PRD.*
- Replace hover-dependent affordance with always-on affordance; press state on tap. *Evidence: Theme 2.*

**P1 — Fix before stakeholder/portfolio sign-off**
- Decouple add-member from task creation; make the second step optional. *Evidence: Theme 3, 2/5.*
- Correct the PRD's unsubstantiated metric and unattributed quote. *Evidence: §4 High-severity.*
- Raise base type size to a 16px floor. *Evidence: Theme 4.*

**P2 — Quality and consistency**
- Standardize the progress bar as a reusable component. *Evidence: Theme 5.*
- Add per-step context so tasks differentiate. *Evidence: Theme 6.*
- Re-lay-out the flow diagram for legibility. *Evidence: §2.*

**Validation gate (do this in parallel):** re-run the usability test with 4–5 *persona-matched* participants and instrument click-count. Without this, the headline metrics aren't defensible.

---

## 6. Knowledge Architecture — The Learning Loop

I've set up the structure the learning-loop skill prescribes, seeded with this project's findings, so future sessions build on this audit instead of restarting. See the separate `knowledge/` folder:

- `knowledge/INDEX.md` — routing
- `knowledge/supporthub-ux/knowledge.md` — confirmed facts/patterns from this round
- `knowledge/supporthub-ux/hypotheses.md` — needs more data (e.g. "decoupling add-member reduces confusion")
- `knowledge/supporthub-ux/rules.md` — confirmed, apply-by-default (e.g. "never use hover to reveal affordance on touch")

**Maintenance rule:** when a hypothesis is confirmed by 3+ independent observations, promote it to a rule; when a rule is contradicted by new data, demote it. Review this folder at the *start* of the next SupportHub session.

---

## What unlocks the next phases

To do Phase 2 (edit the Figma file directly) and Phase 4 (generate code from the live design), I need to reach your file. In the Figma **desktop** app:

1. Update to the latest version, open `HIFI-PROTOTYPE`.
2. Top-left Figma menu → **Preferences** → enable **Dev Mode MCP Server**.
3. Make sure the file/frames are selectable, then tell me it's on.

Once connected, I'll move straight into Phase 2: applying the P0/P1 fixes above to the actual screens, then Phase 3 (design-system audit → apply → rules) and Phase 4 (code).
