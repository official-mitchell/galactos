<!-- 2026-12-17: Track the v3 owner decisions, implementation evidence, and review gaps. -->

# Galactos v3 desktop review

Review candidate for [MAX-1579](https://linear.app/maximus-automaton/issue/MAX-1579). It starts at the reviewed [PR #19](https://github.com/official-mitchell/galactos/pull/19) checkpoint `9c77594c40422f304a3ecfc9cf3e09679799996c`; the [PR #18](https://github.com/official-mitchell/galactos/pull/18) checkpoint remains untouched. “Implemented” describes the candidate, not owner approval or a Linear status change.

## Decisions

[MAX-1580](https://linear.app/maximus-automaton/issue/MAX-1580) is a recorded decision, not an implementation ticket.

| Decision | Implemented by |
|---|---|
| A1/A2 | [MAX-1604](https://linear.app/maximus-automaton/issue/MAX-1604): real headline in the initial document, typing then one-off pill; ≤2px wobble and no pill loop. |
| A3/A4 | [MAX-1593](https://linear.app/maximus-automaton/issue/MAX-1593): 90px cap, 22px Fraunces subtitle, two lines each, wider measure and a 1280×720 first-screen check. |
| A5 | [MAX-1600](https://linear.app/maximus-automaton/issue/MAX-1600), [MAX-1598](https://linear.app/maximus-automaton/issue/MAX-1598), [MAX-1599](https://linear.app/maximus-automaton/issue/MAX-1599), [MAX-1601](https://linear.app/maximus-automaton/issue/MAX-1601), [MAX-1605](https://linear.app/maximus-automaton/issue/MAX-1605): maximum one loop per section, none under system reduced motion. |
| A6 | [MAX-1596](https://linear.app/maximus-automaton/issue/MAX-1596) supplies the one-shot 1.5px monochrome line family used by [MAX-1601](https://linear.app/maximus-automaton/issue/MAX-1601), [MAX-1602](https://linear.app/maximus-automaton/issue/MAX-1602), and [MAX-1603](https://linear.app/maximus-automaton/issue/MAX-1603). |
| A7 | [MAX-1597](https://linear.app/maximus-automaton/issue/MAX-1597) after [MAX-1584](https://linear.app/maximus-automaton/issue/MAX-1584): summary front, example back; hover, keyboard, touch; no Example pills. |
| A8 | [MAX-1598](https://linear.app/maximus-automaton/issue/MAX-1598) after [MAX-1588](https://linear.app/maximus-automaton/issue/MAX-1588): dot controls, hover/focus pauses, manual selection without rotation under reduced motion. |
| Wording and marks | Hero checks mean local success only; buffering means waiting. Six-ways checks mean an enforcement mechanism exists. Knowledge copy is “The model generated an answer using the knowledge base.” “Appeal” is the bottom table caption. Six ways stays under Verification. |

## Ticket and owner-note checklist

| Ticket | Notes | Candidate state and rendered evidence |
|---|---|---|
| [MAX-1580](https://linear.app/maximus-automaton/issue/MAX-1580) | A1–A8 | Recorded decision, mapped above; no spec or status change. |
| [MAX-1581](https://linear.app/maximus-automaton/issue/MAX-1581) | B1 | Implemented in checkpoint. Artifacts leads directly to Contact; the archived “One business outcome” has no live anchor. |
| [MAX-1582](https://linear.app/maximus-automaton/issue/MAX-1582) | E1–E4 | Implemented in checkpoint. “Plain files your engineers can read, compare, and keep.”; caption after last row and objection unchanged. Removed block remains archived. |
| [MAX-1583](https://linear.app/maximus-automaton/issue/MAX-1583) | T1, T2, T4 | Implemented. “Follow the outcome.”; six steps, no Pause/Play, τ-bench or citation rule. Citation is archived. |
| [MAX-1584](https://linear.app/maximus-automaton/issue/MAX-1584) | R1, R3 | Implemented. Six stable, equal desktop cells; “Any one of these is reason to check.” removed. |
| [MAX-1585](https://linear.app/maximus-automaton/issue/MAX-1585) | K1, footer/form audit | Implemented. Contact and footer share one surface with no seam; orbit/dot removed. Name, Company and Email have autofill hints. Form submission and analytics logic unchanged. |
| [MAX-1586](https://linear.app/maximus-automaton/issue/MAX-1586) | H6–H9 | Implemented for desktop. Customer request stands before and outside the Local Success bracket/bar; card 1 reads “The model reads a subscription cancellation and payment refund request.”; both bracket labels and CTAs preserved. Phone retains its existing vertical presentation. |
| [MAX-1587](https://linear.app/maximus-automaton/issue/MAX-1587) | C1–C2 | Implemented. “still active.” stays together; five marks, labels and descriptions align on their shared axes. |
| [MAX-1588](https://linear.app/maximus-automaton/issue/MAX-1588) | M1–M3 | Implemented. Subtitle retained; outlined exhibit makes the request context explicit, runs Model → Retrieval → API → Queue → System of Record, then Terminal Evidence below a rule. |
| [MAX-1589](https://linear.app/maximus-automaton/issue/MAX-1589) | D1–D3 | Implemented in checkpoint. Separate evidence routes, no intersecting text/route bounds, generous container and “Verification begins where local success ends.” intact. |
| [MAX-1590](https://linear.app/maximus-automaton/issue/MAX-1590) | G1, G2, G4–G6 | Implemented. Desktop break after “workflow”, thin ruled cells, centered Engineering Handoff, full-width tinted regular-weight footer strips; removed lines archived. |
| [MAX-1591](https://linear.app/maximus-automaton/issue/MAX-1591) | T3 | Implemented. Matching circle/diamond trace marks tie Payments API and Billing evidence to pending Refund and still-active Subscription, with programmatic descriptions. |
| [MAX-1592](https://linear.app/maximus-automaton/issue/MAX-1592) | Z1, Z3 | Implemented. Beyond-first-paint sections fade once on entry; initial viewport stays stable. Entry tokens: 460ms and `cubic-bezier(.16, 1, .3, 1)`. Reduced motion resets animation and transition delays; no-JS never hides content. |
| [MAX-1593](https://linear.app/maximus-automaton/issue/MAX-1593) | A3, A4, H2b | Implemented. 972px vs. 760px (+27.9%); two lines for each text block; 90px headline at 1440, 80px at 1280 and 22px Fraunces lede. At 1280×720 the lower CTA edge is y≈501, leaving ≈219px. This is the headline, promise and buttons criterion—not a claim the entire trace fits. |
| [MAX-1594](https://linear.app/maximus-automaton/issue/MAX-1594) | F1, F4 | Implemented in checkpoint. Definition, Authority, Judgment, Execution, Follow-through, Change and visibility stay in that order below the Verification exhibit. No standalone anchor/spine stop. |
| [MAX-1595](https://linear.app/maximus-automaton/issue/MAX-1595) | X1–X4 | Implemented. Both cards occupy 516px together at 1440. Artwork ≤100px tall, “Not verified” below images in neutral ink, two specified phrases in bold and Knowledge copy exact. |
| [MAX-1596](https://linear.app/maximus-automaton/issue/MAX-1596) | Z2, Z3, A6 | Implemented. Shared 32-unit 1.5px, current-ink SVGs, one-shot state change and static final frames. Dev Style Guide gallery inherits light/dark theme. |
| [MAX-1597](https://linear.app/maximus-automaton/issue/MAX-1597) | R2, A7 | Implemented. The six summaries are fronts, existing examples are backs. Hover/focus/tap, Escape dismissal, stable sizes and visible static no-JS examples. |
| [MAX-1598](https://linear.app/maximus-automaton/issue/MAX-1598) | M4, A8 | Implemented. One viewport-aware rotation, three labelled dots, pause control and hover/focus pause; reduced motion uses static manual selection, no-JS reads all three. |
| [MAX-1599](https://linear.app/maximus-automaton/issue/MAX-1599) | T2, T3 | Implemented using the ticket’s static option: steps and panel no longer run out of sync. Both requirement marks are shared static waiting squares. |
| [MAX-1600](https://linear.app/maximus-automaton/issue/MAX-1600) | H3–H5, A5 | Implemented. 220ms previous stagger ×3 exceeds the ceiling, so desktop beats use 500ms. One shimmer between Model and Ticket; the animated approach stays dashed and stops before Outcome. |
| [MAX-1601](https://linear.app/maximus-automaton/issue/MAX-1601) | F2, F3 | Implemented. Six line drawings and centered controls without “Control:”. Authority/Execution checks; other four use waiting marks. One in-view waiting loop with pause. |
| [MAX-1602](https://linear.app/maximus-automaton/issue/MAX-1602) | G3, Artifacts A1 | Implemented. Seven Engagement and five Evidence Map line icons. Artifacts audiences, authority labels, direct outcome-record text and caveat preserved. |
| [MAX-1603](https://linear.app/maximus-automaton/issue/MAX-1603) | K2, K3 | Implemented. Observe → Verify → Clarify → Repair in a ruled 2×2 table with four one-shot icons. |
| [MAX-1604](https://linear.app/maximus-automaton/issue/MAX-1604) | H1, H2, A1, A2 | Implemented for desktop. Real headline in prerender; two 420ms lines, then a 460ms one-shot eyebrow, then trace. Full headline/eyebrow are static in fallback. |
| [MAX-1605](https://linear.app/maximus-automaton/issue/MAX-1605) | Z4, §8 | Implemented and locally verified as below. No attachment or status writes to Linear in this pass. |

## Sources and unmapped items

- Not available in the reviewed checkout or `origin/main`, and not found as Linear Documents: `claude/galactos-desktop-design-revision-notes-2026-12-17.md`, `claude/galactos-three-build-visual-audit.md`, `claude/galactos-design-rulebook.md`. The recorded decision, issue text, and owner-supplied callouts governed this candidate; exact older audit/rulebook comparison is blocked by those missing files.
- The eight tracked mocks in `instructions/design/mocks/` predate this audit pass. Their previous structure and styling are reference material, not overrides for accepted decisions such as archived Approach or nested six ways.
- Unmapped: compressing the site to eight sections was not implemented, because it conflicts with the later section decisions. Broad audit observations without precise scope remain unverified against the missing originals. The page-wide existing green/orange contrast exceptions are not a blanket contrast pass; verification status and contact contrast are checked separately.
- The header’s 768px global horizontal overflow is inherited and not a PASS for the viewport. The ticket batch did not include redesigning the header or doing the separate phone/tablet approval pass.

## Verification

- Production build, typecheck, token lint, contrast, prerender and motion checks passed. Browser suites: 46 passed / 12 skipped at 390px; 94 passed / 10 skipped across 1440 light and dark, 1280×720 and 768px. This is the v3 regression matrix; the full desktop header suite has pre-existing analytics and ambiguous-header test failures.
- On the production build, horizontal overflow was 0px at 1440 (both themes), 1280 and 390. The 768 viewport had 182px document overflow entirely from the inherited header; all 11 page sections measured 0px internally. Verification’s preserved route geometry, nesting and anchor removal passed browser assertions.
- Headed Chrome read the native GTK reduced-motion preference in an isolated Linux desktop session with the browser override disabled. All 11 sections reported final visible opacity, zero CSS animation and transition delay, and no active CSS loop. Mechanism remained manually operable without its rotation control. Without JavaScript, the production build rendered all 11 sections, all three Mechanism scenarios and all six Recognition examples.
- Normal motion loop budget: Hero shimmer (1), Mechanism scenario autoplay (1), Verification waiting mark (1), all other sections (0 new loops). Method uses the static option. Typing, eyebrow and other entries are one-shots.
- Lighthouse passed the original first-run thresholds: TBT 69ms (≤300ms), longest task 181ms (≤200ms).
- Screenshots use the production build with motion settled only for capture. The 1280×720 headline, subtitle, and CTAs fit; the card row and rail extend to y≈792 and y≈878. The final review message supplies the exact SHA, protected preview and CI status.

## Tablet header follow-up

The initial checkpoint above is `d86ca80fa70df0a1b05d16da20c69221ab96daf9`. Mitchell’s live review confirmed its tablet overflow. The follow-up switches to the existing compact navigation below 1024px, retains the desktop header from 1024px, and leaves phone composition alone. The visible controls remain keyboard and touch reachable, Escape returns focus to the trigger, and opening the menu then resizing to desktop does not leave a stale panel. Tablet navigation links also remain available without JavaScript.

On the follow-up’s production build, document width matched the viewport at 390×844, 768×1024, 1280×720, and 1440×900. At 768px, the header CTA ended at x=744, with 24px to spare. The compact menu fit both closed and open, and its Engagement link scrolled to the section by touch. Desktop navigation was visible at both desktop sizes.

The 1280×720 result is still partial for the full illustration: both CTAs fit, but the trace extends below the first screen. The duplicate phone CTAs and large gap before the eyebrow remain phone composition work. This repair does not close or approve [MAX-1577](https://linear.app/maximus-automaton/issue/MAX-1577). Comparisons continue to use the owner notes supplied in the chat and the available older mocks, not the missing originals.

## Change log

- 2026-12-17: Added the v3 desktop handoff with all 26 ticket rows, owner-note mappings, and scope boundaries.
- 2026-12-17: Recorded the narrow tablet header follow-up and remaining phone composition scope.
