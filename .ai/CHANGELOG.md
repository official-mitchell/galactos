<!-- Created 2026-11-03: add-only dated log of agent revisions. Newest date first.
     2026-12-15: Rebased the motion branch onto main after contact-path events landed. Lighthouse ceilings unchanged.
     2026-12-13: Logged seven CI Lighthouse runs for PR #6 in .ai/lighthouse-findings.md; gate looks flaky.
     2026-12-13: Dropped content-visibility and scroll-gated motion from PR #6. Repeated CI runs showed CI Lighthouse is noisy and content-visibility made it worse. Findings in .ai/lighthouse-findings.md.
     2026-12-11: Motion in src/styles/index.css now animates only opacity and transform (highlights are ::before layers), to keep it off the main thread in CI Lighthouse.
     2026-12-11: Rebuilt the motion branch on main. Motion is CSS only, replay buttons are wired by the lazy PageTrace chunk (ReplayButtons.tsx), sections below the case use content-visibility, hero baseline updated.
     2026-12-11: Split the /method page, sample handoff, header hash links, and CI Lighthouse trace upload out of the motion branch. Motion stays on PR #6.
     2026-12-14: Lighthouse in scripts/lighthouse.mjs retries twice with a higher TBT and long-task ceiling, then stops at a hard cap.
     2026-12-14: Merged main into the contact-path branch. Deliverables keeps the handoff link and deliverables_view.
     2026-12-09: Logged MAX-1542, v2 page text moved into copy.ts.
     2026-12-09: Logged the form Worker deploy and the 60-second rate-limit window.
     2026-12-08: Logged Release 0 removal of the 37% panel and the form spam trap.
     2026-11-03: MAX-998 type-scale bullet.
     2026-11-03: MAX-1003 dark mode wiring bullet.
     2026-11-03: MAX-994 dev-only preview bar and style guide.
     2026-11-03: noted MAX-991 tooling check (Node 22, Playwright 1.64.1, Chromium).
     2026-11-03: noted MAX-990 asset decisions (hero plate cancelled, G favicon, OG, mocks). -->

# Galactos agent changelog

Add-only. Newest date at the top. Do not edit or delete older bullets.

Format:

```
## YYYY-MM-DD
- [agent] summary of additions / changes / removals (Linear IDs if any)
```

---

## 2026-12-29
- [Codex] Centered the walkthrough and decision, moved scope and email copy, and updated practitioner and handoff actions.
- [Codex] Paired reported steps with independently revealed checks and simplified the completion outcomes.

## 2026-12-28
- [Codex] Staggered case verification and rotated case tabs after the hold. Refined hero and recognition typography and clarified the evidence panel.
- [Codex] Applied browser feedback to the hero clocks and trace, case playback and typography, sample handoff, and cycling recognition cards.
- [Codex] Refined the hero, case replay and record checks, sample handoff, recognition, and the evidence fallback diagram. Fixed a capture-only hydration warning.
- [Codex] Removed the arrow from the hero’s Describe your workflow button.

## 2026-12-21
- [Codex] Built the v0.6.0 landing and method pages with illustrated traces, C-184 exhibits and files, scoped offers and direct contact. Updated navigation, motion, responsive and handoff checks plus the phone baseline.

## 2026-12-20
- [Codex] Rebuilt the homepage against the v0.5.0 Figma sequence with interactive cases, animated record checks, sample files, a printable self-check, practitioner and contact paths. Updated mobile and desktop coverage and fixed blank local mock comparisons.
- [cursor] Phone method steps move one by one, the method reading names each station, engagement captions are shorter, artifact rows animate, and the footer wordmark drops the mark.
- [cursor] Phone hero reveals each step with a thicker rail, warning marks on the failure lines, proof stages use line drawings, and the phone deliverables list stays one table.

## 2026-12-18
- [cursor] Follow-Through and Change and Visibility stay title case in the source copy so reduced-motion and no-JS checks still find them.
- [cursor] Phone recognition diagrams show the failure, the corner replay mark is gone, and the phone header is one row with a real menu mark.
- [cursor] The mechanism diagram keeps horizontal swipes for scenario changes and still allows vertical scrolling.
- [cursor] Phone verification: the terminal arrow draws into the open question, Verified sits above that evidence, and the six concepts use two columns with failure and fix marks.
- [cursor] Mobile story pass: centered hero rail, cancel-only case outcome, typed mechanism slides, and a centered verification column. Updated the 390px hero final-state baseline.

- [cursor] Updated the project Impeccable skill from v4.8.0 to v4.13.16.
- [cursor] MAX-1600, MAX-1585, MAX-1599, MAX-1601, MAX-1591: the hero success track grows with the visible steps, the contact entrance keeps the shared footer surface solid, waiting marks are dashed open squares, and Method draws a route from each execution step to its divergence.
- [cursor] Aligned the desktop Verification concept rows while retaining the keyboard-operable waiting control and compact layout.
- [cursor] Fixed sticky-header anchor landings, kept the prerendered hero through hydration, and improved three text contrast pairs.
- [cursor] Visual re-audit: reduced the phone hero’s top gap and paired Deliverables diagnostic marks with visible Yes/No labels (MAX-1582).

## 2026-12-17
- [cursor] Fixed the inherited tablet header overflow with the compact navigation and added width, keyboard, and touch regression checks.
- [cursor] MAX-1579: integrated the v3 desktop layout, shared icons and motion, preserved the earlier verification and archive checkpoints, and documented the review evidence and gaps.
- [cursor] MAX-1589 and MAX-1594: separated the evidence routes, framed the diagram, and folded the six existing failure concepts into Verification without adding motion.
- [cursor] MAX-1581 and MAX-1582: archived Approach and the Deliverables contract, removed the live Approach anchor, and simplified Deliverables to one headline and a bottom table caption.
- [cursor] MAX-1549, MAX-1026, MAX-1573: added the sample diagnostic-artifact exhibit under Engagement and restored the wide Approach diagram without its eyebrow rule. Approach keeps section-credibility.
- [cursor] MAX-1549: the engagement section is the diagnostic and the optional sprint, with the seven illustrations and no production-code promise.
- [cursor] MAX-1548, MAX-1547, and MAX-1545: the method steps play while in view, the failure groups enter once, and each recognition signal keeps a closed example.
- [cursor] MAX-1548: the method section is a midnight exhibit with the seven station images and a manual step choice.
- [cursor] MAX-1547: the failure map is three groups of two, each with its diagram, question, example, and control.
- [cursor] MAX-1570, MAX-1575, MAX-1021, and MAX-1546: outcomes reveal with their calls, the mechanism title and tabs move into the diagram, the proof warning stays on the label, and the contract marks are centered.
- [cursor] MAX-1546: the deliverables section is a midnight band. File icons share one column axis, one word in each answer is bold, and Diagnostic Yes cells are checks.
- [cursor] MAX-1570 and MAX-1021: the refund board fades once and then reveals its five steps in order, with a neutral line from each call to its own outcome. The proof sentence moves under the cards, and both verification rows say they are not verified.
- [cursor] MAX-1021: the cross-system proof is the Revenue and Knowledge illustration board. Empty canvas around each drawing is framed in CSS. The PNG files are unchanged.
- [cursor] MAX-1570: the cancel-and-refund case is the illustrated workflow and outcome board. The eight supplied drawings stay transparent and keep their proportions.
- [cursor] MAX-1546: the deliverables contract marks completion in green and non-proof in red, and the file rows enter one at a time under a centered heading.
- [cursor] MAX-1021 and MAX-1546: the proof cards return to page scale, and the deliverables sample is a plain-language contract with a numbered file table.
- [cursor] MAX-1575 and MAX-1022: the mechanism no longer auto-cycles, and recognition diagrams no longer loop. Connector labels are pills, System of Record is centered, terminal misses keep their own icons and X marks, and each recognition picture stays on one readable frame.
- [cursor] MAX-1022 and MAX-1021: the recognition close is gone, and the cross-domain cards grow, drop their corner numbers, and reveal one row at a time.
- [cursor] MAX-1020 and MAX-1022: verification labels and the blue route are tightened, and the six recognition diagrams scale up and move one story at a time.
- [cursor] MAX-1575: the mechanism trail is a two-row sequence with a quiet auto-cycle control, room for the connector labels, and a separate terminal assessment.
- [cursor] MAX-1570, MAX-1575, and recognition: the refund case is an execution track plus a business-outcome band, the mechanism cycles three distinct workflows on a dotted sequence, and recognition is a six-signal diagram grid. The left spine and seam dots are no longer painted.

## 2026-12-16
- [cursor] MAX-1574, MAX-1570, and MAX-1575: hero copy is centered over a paired rail reveal, the refund sequence leads with numerals, and the mechanism diagram is a full-width local-versus-terminal stage with three illustrative workflows.
- [cursor] MAX-1574 and MAX-1570: hero cards are centered sentences, the stray seam is hidden from 768px to 1279px, and the refund sequence names each actor without repeated column labels.
- [cursor] MAX-1574: the hero diagram stays grouped from the phone through 959px, so the outcome heading is not above the first card.
- [cursor] MAX-1574: updated the 390 light hero screenshot baseline after the review rail.
- [cursor] MAX-1574 and MAX-1570 review: hero rail uses step glyphs with a separate check or X, and the refund case is a readable sequence instead of the table. Mechanism notes stay out of this pass.
- [cursor] MAX-1573: hybrid landing uses the twelve-section order, the shared 1200px container (Approach included), and spine/seam ids from that order. Removed the refund strip under the case table and the old output cards in Deliverables. The shot id check now expects twelve sections.

## 2026-12-15
- [cursor] Rebased PR #6 (`cursor/v2-motion-method-handoff`) onto main after MAX-1553. Deliverables keeps the handoff link, `deliverables_view`, and the one-shot sample highlight. Hero keeps `hero_cta` and the CSS trace. Lighthouse ceilings in `scripts/lighthouse.mjs` were not changed.

## 2026-12-14
- [cursor] Merged main into the contact-path branch. Deliverables keeps the illustrative handoff link and fires deliverables_view once when the section enters view. MAX-1553.

## 2026-12-12
- [cursor] Added `.ai/lighthouse.md`, an add-only record of Lighthouse budget attempts and the CI misses that did not justify a page change. Noted on MAX-1031.

## 2026-12-11
- [cursor] MAX-1552 checks the v2 page at 320 and 390 for sideways scroll, confirms motion does not loop or lock scrolling, and requires every v2 phrase under reduced motion and with JavaScript off. Contrast, tokens, and the type floor already passed.
- [cursor] MAX-1553 sends five Plausible contact events: hero_cta, deliverables_view, form_open, form_sent, form_failed. Events carry no form fields.

## 2026-12-09
- [cursor] MAX-1542 moved the v2 page text from Hero, CaseSection, Recognition, Deliverables, FailureMap, Method, Engagement and the FinalCta lede into `homeCopy` in `src/content/copy.ts`. The prerendered page text is identical before and after. FinalCta form labels and states, and the legal pages, were not part of the rewrite and stay where they are.
- [cursor] Deployed galactos-form. Cloudflare rejects a 600-second rate-limit window, so FORM_LIMIT is 1 post per IP per 60 seconds. The repo now matches the deployed Worker.
- [cursor] Plausible loads after the page load event and an idle moment, not as an async tag in the head. It showed up as a 115-130 ms task in a 4x CPU-throttled Lighthouse run. Tried a first-render transition for the 255 ms CI task: CI got worse (TBT 457 ms), so both commits were reverted.
- [cursor] Replaced the landing page with the v2 static sections: hook, case, recognition, deliverables, failure map, method, engagement, invitation. Trust stays off the page. MAX-1520, MAX-1521, MAX-1543–MAX-1551 except MAX-1550.
- [cursor] Hero nodes name pass and fail in text. The deliverables table scrolls inside itself on a narrow screen. DrawSVG and MotionPath no longer load with the first page.
- [cursor] The scroll trace loads after the first paint so its animation code is not in the first script. Development still registers that code before the first render so the pause check can reach it.
- [cursor] The theme toggle check waits until the border rule has applied.
- [cursor] The pause checks wait until the development motion harness has registered.

## 2026-12-08
- [cursor] Recorded the v2 content order in the execution plan. Official address is https://galactos.io. The section issues already existed; the working order is on MAX-1521.
- [cursor] MAX-1562 removed the 37% panel from Recognition. MAX-1279 added a hidden form trap. The Worker rate limit uses Cloudflare's shared binding, not memory inside one instance. Canonical host, privacy copy, Worker redeploy, and the public email stay with the owner.

## 2026-12-07
- [cursor] Replaced four new color literals with `var(--on-accent)` and `var(--shadow-sm)` so `lint:tokens` can pass. Allowed icon size 26 so FailureState typechecks.
- [cursor] Final CTA posts to the form Worker and the footer uses hello@galactos.io. Worker source allows https://www.galactos.io and sends from hello@galactos.io (MAX-1027, partial). A direct Worker POST already returned ok.

---

## 2026-11-06
- [cursor] Widened the Approach section, centered the diagram on the copy, and joined the top rail to each stem (MAX-1026).
- [cursor] MAX-1029 §10.1: prerender `/`, `/privacy`, and `/terms`; canonical sentence in meta, Open Graph, JSON-LD, and the footer; OG 1200×630, favicon, robots, sitemap, 404. Share preview and Search Console stay open.
- [cursor] Enlarged the Approach diagram: wider gaps, larger icons, dashed links into the orange dots, and a longer arrow into the outcome (MAX-1026).
- [cursor] Rebuilt the Approach diagram as a fixed chain so the bracket, faults, and outcome match the mock (MAX-1026).
- [cursor] Rebuilt the Approach diagram on one rail so nodes, faults, and the verified outcome match the mock (MAX-1026).
- [cursor] Matched Approach line breaks and the column rule to galactos-section-8-approach.png (MAX-1026).

## 2026-11-05
- [cursor] Rebuilt S10 as Approach from galactos-section-8-approach.png (MAX-1026).
- [cursor-grok] Phase 8 closed. MAX-1023, MAX-1024, and MAX-1025 marked Done. Mock compare and owner visual sign-off stay open.
- [cursor] Enlarged the mechanism diagram, underlined both evidence labels, and aligned the orange caption under a rule.
- [cursor-grok] Recognition meter and accordion waits run 3× slower, and the card list keeps a fixed height while a card opens.
- [cursor] Put the mechanism diagram back beside the copy and sized the cards to that column.
- [cursor] Gave the mechanism cards one shared size so the labels and dashed joins fit, and matched failure-state card heights.
- [cursor] Widened the large-screen editorial frame and enlarged the failure-state and mechanism diagrams.
- [cursor] Rebuilt section-mechanism to the local-success mock: seven OK steps, dashed gaps, unresolved business obligation.
- [cursor-grok] Phase 8 started by owner override (MAX-1023, MAX-1024, MAX-1025): scope labels and probe on intervention, E4, output reader tags, method replay.
- [cursor-grok] Phase 7 gate: E10 is under the recognition lede, signal_active fires once per card, and the sticky column stays above the footer at 1440 and 1280.
- [cursor-grok] Hero at phone width uses a 32px headline and a vertical diagram rail, checked at 390px.
- [cursor-grok] MAX-1022 recognition rebuilt to galactos-mock-recognition.png: looping accordions and a meter that draws to the outcome X.
- [cursor-grok] Hero content grid stacks on narrow sections and splits at 960px. On mobile the section starts below the taller header and aligns to the top so the headline stays in view.
- [cursor-grok] Mobile `#section-divergence` diagrams are vertical timelines so each step stays connected to the next.
- [cursor-grok] Added the mock’s second band to `#section-divergence`: “Component success is not evidence of end-to-end completion,” with reported and verified lanes.
- [cursor-grok] Rebuilt `#section-divergence` to the component-success mock: left headline, five step cards, green local-success nodes, orange unresolved authoritative state.
- [cursor-grok] Phase 7 start: MAX-1022 recognition instrument, six signal states, fragmented glyph, and E10 under the lede.
- [cursor-grok] Verification: wider Reported/Verified column and larger headings, a long cobalt sweep, a longer terminal arrow, and the glossary note plus E1 aside removed.
- [cursor-grok] Verified sits on the terminal-evidence row, and the cobalt curve meets the independent-verification node.
- [cursor-grok] Verification diagram now forks at Case closed: a dashed arrow to self-reported completion and a cobalt curve into terminal evidence.
- [cursor-grok] Phase 6 gate: MAX-1020 and MAX-1021 marked Done. `?motion=final` specs passed, and 1440 and 390 shots exist for section-verification and section-proof. Owner visual sign-off is still unsigned. Compare maps section-verification to galactos-mock-done.png.
- [cursor-grok] Refined the verification diagram against a 1440 Playwright shot: bracket ticks, and the cobalt curve now meets the independent-verification node.
- [cursor-grok] Rebuilt `#section-verification` to match galactos-mock-done.png: left Reported/Verified definitions, one local-to-terminal diagram, closing line under the frame.
- [cursor-grok] Removed the Cross-domain legend row under the three plates (MAX-1021).
- [cursor-grok] MAX-1021 Cross-domain section now follows instructions/design/mocks/galactos-mock-show-proof.png, and compare maps section-proof to that file.
- [cursor-grok] MAX-1021 §6.2 started: cross-domain plates share Reported/Actual/Verified, Support has E9, Revenue has E7, Knowledge has no Evidence, and `?motion=final` settles the rows.
- [cursor-grok] MAX-1020: `s4_view` fires once, and the signature line uses the diagram-system style.
- [cursor-grok] MAX-1020 §6.1 started: New Standard lanes use diagram-system labels, a reported ghost node, a focusable authoritative-state footnote, E1, and a settled `?motion=final` state.

## 2026-11-04
- [cursor-grok] Theme control is one borderless icon that swaps between sun and moon.
- [cursor-grok] Header: text lockup “Galactos | AI Workflow Reliability”, sun/moon theme icons, Pause Motion removed, CTA reads “Audit Your Workflow”.
- [cursor-grok] Removed the dev preview bar, fake case rail, section numbers, the S2 placeholder circle, the “A new standard” arrow, and unreadable output-card labels.
- [cursor-grok] `/impeccable document`: wrote `DESIGN.md` and `.impeccable/design.json` from the live tokens. Mocks win over the live page. No rebuild.
- [cursor-grok] Recorded code-first as the Impeccable build path in `.impeccable/config.json`.
- [cursor-grok] `/impeccable init`: wrote `PRODUCT.md` from the owner’s confirmed reader, position, and no-invented-proof rule, plus `.impeccable/live/config.json` (no CSP).
- [cursor-grok] Installed Impeccable into `.cursor` (skill, agents, design-check hook) and ignored ephemeral `.impeccable/` runtime files.
- [cursor-grok] Merged Phase 4 onto main: story sequence, spine, header, seams, evidence, and section intake (MAX-1011–MAX-1016). Owner read-through and live seam review stay open.
- [cursor-grok] MAX-1016: section intake protocol in `scripts/section-intake.mjs` and `npm run gate:section` (token lint, type floor, one `?motion=final` shot). Checklist §4.6 items 1–7 checked; Go when stays open.
- [cursor-grok] MAX-1013: sticky header reads Diagnostic, Method, About, workflow, and verification anchors from `sections.ts`; skip link, scroll border, mobile focus trap, and `nav_click`.
- [cursor-grok] MAX-1014 §4.4: dashed hero→S2 drop and S3→S4 arrow scrub between shared seam anchors; S7 and S11 use a 1px border-strong band edge. Playwright checks x within 2px at 1440, 768, and 390. Live motion review stays open. Placeholders stand in for the S2 node and S4 eyebrow.
- [cursor-grok] MAX-1011 §4.1: eleven reader questions and seam handoffs live on `src/content/sections.ts` and each section element. Owner read-through stays unsigned. §4.2–4.6 not started.
- [cursor-grok] MAX-1012: page-long scroll spine in the left margin, scrubbed with useScrollScrub, with Playwright clearance and final/reduced coverage. Seams stay untouched.
- [cursor-grok] MAX-1015: Evidence footnote for Appendix A rows with status OK. Build fails when an Evidence id is missing or not OK. Section placement stays with later tickets.
- [cursor-grok] Closed MAX-1010 and committed the Phase 3 motion system. Phase 4 shell starts with MAX-1011, MAX-1012, MAX-1013, and MAX-1015.
- [cursor-grok] MAX-1005 through MAX-1010 gaps: prerendered HTML for no-js, motion-lab loop proof, always-visible authoritative-state copy, web vitals, Lighthouse budget, style-guide rules aligned to v1.1.0.
- [cursor-grok] MAX-1006 through MAX-1010: reveal, trace, loop, and scrub hooks; pause toggle; hover/focus rules; transform/opacity limits; guidelines v1.1.0. Lighthouse CI stays with the later performance pass.
- [cursor-grok] MAX-1004 and MAX-1005: GSAP 3.15.1 registered once, `src/motion/tokens.ts` beside the existing CSS mirrors, `no-js` swap, bundle gzip budget in the build and CI summary.
- [cursor-grok] Phase 2 gate closed. Contrast exceptions recorded, connector can measure endpoints, style guide kit checked in dark. Inline `fontSize` and section rebuilds stay with Acts I–V. DrawSVG stays in Phase 3.

## 2026-11-03
- [cursor-grok] Hero copy and `HeroDiagram` match `instructions/design/mocks/galactos-mock-hero.png` (local success cards, failed business outcome, timeline).
- [cursor-grok] MAX-1001: case file, copy, and evidence modules. The invented trace id is not shown.
- [cursor-grok] MAX-1000: diagram kit under `src/components/diagram/` plus a dev StyleGuide sample. Connector takes coordinates. DrawSVG stays in Phase 3.
- [cursor-grok] MAX-999: layout primitives in `src/components/layout/` and `npm run test:layout`.
- [cursor-grok] MAX-1002: owner deferred the 1440 focal review to production. Sub-issues MAX-1106–1109 closed on the shipped generator, Motif, crosshairs, and Icon wrapper.
- [cursor-grok] MAX-1002: seeded contour SVGs (`scripts/gen-contours.mjs`, seed 1002), `<Motif>` and `<Icon>` (lucide-react, stroke 1.5), `--motif-opacity: 0.08`, determinism test, prebuild check.
- [cursor-grok] MAX-1003: no-flash theme from `localStorage['galactos-theme']` else `prefers-color-scheme` (`?mode=` still wins). Header toggle persistence and dark first-paint e2e. Dev-only theme source log. Hero plate stays cancelled.
- [cursor-grok] MAX-998: type scale classes (lede, pull, diagram hierarchy), 62ch body measure, 12px floor, and `npm run test:type-floor`. Checklist §2.2 item 7 stays open — most section strings still use inline `fontSize`.
- [cursor-grok] MAX-997: token set in `src/styles/tokens.css`, self-hosted Fraunces/Inter, `npm run test:contrast`, CI summary row. Dark hex measurement (checklist §2.1 item 10) is still human-only.
- [cursor-grok] MAX-996: removed the one-off Linux snapshot workflow from main after the Ubuntu PNG was committed.
- [cursor-grok] MAX-996 follow-up: `npm run shot -- --section all` wrote 88 non-blank PNGs. Checklist §1.4 item 12 is checked. Shots stay gitignored.
- [cursor-grok] MAX-996: screenshot harness (`npm run shot`, `npm run compare`, dev `window.__galactos`, Playwright smoke at 390×844 light). CI e2e runs that one screenshot, not the 11×4×2 matrix. `.shots/` PNGs are gitignored; the first local shot copies `.shots/baseline/`. The committed `toHaveScreenshot` baseline was generated on macOS (`darwin`); Ubuntu CI will miss it until `npm run shot:update` is run on Linux.
- [cursor-grok] MAX-995: added `lint:tokens` with a pre-token baseline, seed tests, `typecheck`, and a PR workflow (typecheck → lint:tokens → test:lint-tokens → build → e2e placeholder for MAX-996).
- [cursor-grok] MAX-994: Preview bar and Style Guide render only when `import.meta.env.DEV`. Production keeps the theme class effect and always shows the landing page. Deleted unused `LandingPlaceholder.tsx`.
- [cursor-grok] Opened Phase 1 worktrees A and B for MAX-994 and MAX-995. Ignored `.worktrees/`. MAX-996 stays until those two merge.
- [cursor-grok] Added the parallel execution waves (MAX-994 through Phase 10) to `.ai/linear-execution-plan.md`.
- [cursor-grok] Owner closed the Phase 1 gate (MAX-993). Plan and checklist now name the four section mocks and unblock MAX-994–996.
- [cursor-grok] MAX-1049: added `.env.example` and local `.env.local` for the Vite site vars. `.env` stays gitignored.
- [cursor-grok] MAX-1048 marked Done: form endpoint confirmed, Plausible snippet in `index.html`, public address `hello@galactos.io`. MAX-990 stays open for MAX-1049.
- [cursor-grok] MAX-1048: owner confirmed the form test email arrived.
- [cursor-grok] MAX-1048: form Worker now sends to the verified personal destination. Test POST returned `{"ok":true}`.
- [cursor-grok] MAX-1048: Wrangler login succeeded and `galactos-form` deployed to `https://galactos-form.opatowsky77.workers.dev`. `VITE_FORM_ENDPOINT` set in `.env`. Site form still unwired (MAX-1027).
- [cursor-grok] MAX-1048: Plausible snippet in `index.html`. Worker destination set to `hello@galactos.io`. Deploy is waiting on `wrangler login`. `VITE_FORM_ENDPOINT` still unset. Form remains unwired (MAX-1027).
- [cursor-grok] MAX-1048: added `galactos-form/` Worker source. Not deployed. `VITE_FORM_ENDPOINT` is not set until a workers.dev URL exists. Site form stays unwired (MAX-1027).
- [cursor-grok] MAX-989 Done, D12 closed on the Fraunces default. MAX-1050 Playwright Chromium confirmed (1.64.1). MAX-1045 and MAX-1046 canceled. MAX-1047 Done. MAX-990 stays open for the form endpoint, Plausible, and env example. Public mail is hello@galactos.io forwarded to a personal inbox.
- [cursor-grok] MAX-991 Done, MAX-992 Done, MAX-993 In Progress. `docs/design-system.md` now points at `src/styles/index.css` and Figma style guide node `1:2506`. Mock layout check stays open.
- [cursor-grok] MAX-993: removed `instructions/context/Galactos • Figma Make - Landing Page/` and ported it to a root Vite app (`src/components/{sections,diagram,shell,primitives}`, `content/sections.ts`, `docs/design-system.md`). Visual compare at 1440 is still open.
- [cursor-grok] MAX-992 / MAX-993: recorded that the Make download is the scratch scaffold only; visual target is `instructions/design/mocks/` and Dev Mode file `iGhSTY4TzNtuGE3rDQNO3C` node `1:3`. Scratch `npm i && npm run build` succeeded (Vite 8.3.5).
- [cursor-grok] MAX-990: self-hosted variable fonts in `assets/fonts/` — Inter 4.1 and Fraunces 1.000 (opsz axis), plus their licenses.
- [cursor-grok] MAX-990: cancelled `design/refs/`. R1–R5 stay in Figma file `V2K9MFBI5DHBZPlnK0wag3` and are read with the Figma MCP.
- [cursor-grok] MAX-990 owner decisions recorded in the checklist and execution plan: hero plate cancelled; favicon is the G tile (no ring + Cobalt dot); 48×48 icon skipped; OG source `assets/Galactos-OG.png` (1733×908); mocks in `instructions/design/mocks/`.
- [cursor-grok] MAX-991 (§0.3 Tooling): `node -v` is v22.23.1; `npx playwright --version` is 1.64.1; Chromium installed via `npx playwright install chromium`. No project `package.json` yet (that arrives with §0.4).
- [cursor-grok] Added `.ai/` with this changelog, `README.md` (agent index), and `linear-execution-plan.md` from Linear project Galactos (P-MAX-21). Added `AGENTS.md`, `CLAUDE.md`, `GROK.md`, and `.cursor/rules/ai-workspace.mdc` so Cursor / Claude / Grok load the same plan.
MAX-996 follow-up: Linux Playwright snapshot from the Ubuntu runner. Removed the one-off workflow.
