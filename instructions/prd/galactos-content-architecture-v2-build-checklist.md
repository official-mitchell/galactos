<!-- 2026-12-07: Added Content Architecture v2 build checklist. Standalone brief, copy, layouts, and pass criteria. Overrides section mocks when this file changes a section. -->

# Galactos: Content Architecture v2 Build Checklist

Version 2.0 · 7 December 2026 · Written against `main` at `e14ac2c`

This file stands alone. It holds the brief, the page copy, the layouts and the pass criteria. It replaces the earlier "Build checklist" and "Page copy" drafts.

**Tags on every box**

- `[AGENT]` build and verify in code
- `[OWNER]` a decision or action only Mitchell can take
- `[READER]` test with a real person

**Mock rule.** For any section this file changes, this file overrides `instructions/design/mocks/` and the Mock Rule in `DESIGN.md`. Tokens, type and diagram grammar in `DESIGN.md` still apply.

---

## 1. Brief

**Page goal:** a reader can decide whether to have a conversation about one workflow.

**Headline:** Your AI workflow can say "done" before the real work is done.

**Promise:** Galactos checks whether one critical workflow produces its intended business outcome, then shows your engineers what to test and fix.

| Reader (all skeptical) | Their doubt | Answered in |
| --- | --- | --- |
| Technical founder (primary) | "My engineers could do this." | Sections 2, 4 |
| Engineering lead (secondary) | "What do you need, what will you touch, is this just evals?" | Sections 4, 6, 7 |
| Product manager (third) | "Which customer outcomes are going wrong unnoticed?" | Sections 2, 3, 5 |

| Selling point | Proof on the page |
| --- | --- |
| Outcome, not activity | The refund case, section 2 |
| A handoff your engineers can use | A readable sample file, section 4 |
| Your stack stays | What changes and what does not, section 7 |

## 2. Claim rules

- No price, duration, guarantee or "read-only access" as a term of the offer until terms are decided.
- No percentages, invented metrics, client names, logos or testimonials.
- No claim of a proprietary method, a security audit or continuous monitoring.
- Every example is labeled illustrative.
- At most one outside citation on the homepage (section 6).

## 3. Page rules

- One idea and one visual per section. At most one animation. Nothing loops.
- One refund case runs through the page, with its data in `src/content/caseFile.ts`.
- All words are readable without hovering or clicking.
- Orange marks failure, green marks local success. Neither is used for body text.
- Every state has a word or icon as well as a color.
- Pause-motion and reduced-motion show the final frame.

## 4. Release plan

Ship in this order. Do not hold outreach for Release B or C.

| Release | What ships | Why first |
| --- | --- | --- |
| 0. Blockers | Fixes to the live site | These are wrong or missing today |
| A. Words and order | All nine sections, static | The argument improves with no new animation |
| B. Motion | Animations in sections 1, 2, 4 | Polish once the words hold up with readers |
| C. Depth | Method page, sample handoff | Proof for readers who want more |

## 5. Release 0: blockers

- [ ] `[AGENT]` Remove the 37% panel from `Recognition.tsx`. Its cited source does not contain the figure.
- [ ] `[OWNER]` Replace the placeholder at `/privacy`. The form collects name, company, email and workflow details, and Plausible analytics is installed. Get the wording from counsel or another qualified source.
- [ ] `[AGENT]` Add a hidden spam-trap field to the form, and reject filled traps in the form Worker.
- [ ] `[OWNER]` Redeploy the form Worker if not already done, then send a test from `www.galactos.io` and confirm it arrives.
- [ ] `[OWNER]` Choose `www.galactos.io` or `galactos.io` and redirect the other. The canonical link, sitemap and robots file name `galactos.io`.
- [ ] `[AGENT]` Set `VITE_SITE_URL`, `sitemap.xml` and `robots.txt` to the chosen address.
- [ ] `[OWNER]` Decide whether your personal email should stay in `galactos-form/wrangler.jsonc` in a public repository.

## 6. Release A: code groundwork

- [ ] `[AGENT]` Create Linear issues from this file before building, per `.ai/linear-execution-plan.md`.
- [ ] `[AGENT]` Update `PRODUCT.md` with the three readers and the nine-section order.
- [ ] `[AGENT]` Set `sections.ts` to: `section-hero`, `section-case`, `section-recognition`, `section-deliverables`, `section-failures`, `section-method`, `section-engagement`, `section-trust`, `section-cta`.
- [ ] `[AGENT]` Repoint `Spine.tsx`, which names `section-divergence` and `section-verification`.
- [ ] `[AGENT]` Move the `hero-s2` seam anchor to the new section 2. Remove the `s3-s4` seam with the sections that own it.
- [ ] `[AGENT]` Change header links from Diagnostic, Method, About to Deliverables, Method, Engagement. Keep the theme and pause-motion controls.
- [ ] `[AGENT]` Rewrite tests that name `section-diagnostic`, `section-intervention`, `section-proof` or `section-verification`.
- [ ] `[AGENT]` Retire the Failure state, Mechanism, New standard and Cross-domain components. Git history keeps them for the method page.
- [ ] `[AGENT]` Update `caseFile.ts` to the five steps in section 2, and add a `pending` status to the case type and `StatusPill`.
- [ ] `[AGENT]` Remove citations that lose their section, and keep the evidence check passing.
- [ ] `[AGENT]` Move all new page text into `copy.ts`. Add dated entries to `.ai/CHANGELOG.md`.

---

## 7. Sections

### Section 1. Hook

- **Job:** make a founder with agents in production recognize the risk quickly.
- **Takeaway:** "My workflow can report success and still be wrong."
- **Reading order:** headline, promise, button.

**Page copy**

> For teams already running AI agents
>
> # Your AI workflow can say "done" before the real work is done.
>
> Galactos checks whether one critical workflow produces its intended business outcome, then shows your engineers what to test and fix.
>
> Button: Walk me through the workflow
>
> Link: See what your engineers receive
>
> One workflow. Your stack. Your engineers stay in control.

**Layout**

```text
 Galactos    Deliverables  Method  Engagement   [Walk me through...]

 FOR TEAMS ALREADY RUNNING AI AGENTS
 Your AI workflow can say
 "done" before the real      (ok)--(ok)--(ok)--(ok)- - -(X)
 work is done.              model  API   job  ticket  outcome

 Promise
 [Walk me through the workflow]  See what your engineers receive
 One workflow. Your stack. Your engineers stay in control.
```

On a phone: text and button first, trace vertical below.

**Motion (Release B):** four nodes turn green, pause 0.6 s, the outcome node turns orange. Under 2 s, once.

**Limit:** 60 words.

- [ ] `[AGENT]` The trace has five nodes and no cards. The detailed cards move to section 2.
- [ ] `[AGENT]` Headline, promise and button show without scrolling at 1280×720 and 390×844.
- [ ] `[AGENT]` Header and hero buttons use the same words.
- [ ] `[READER]` After 5 seconds, 3 of 3 readers say it checks whether work really got done.

### Section 2. One case

- **Job:** prove the headline with a case a skeptic can follow line by line.
- **Takeaway:** "Green steps do not prove the customer got what they asked for."
- **Reading order:** headline, the failed rows, the definition of done.

**Page copy**

> ## Every step passed. The subscription is still active.
>
> A customer asks to cancel and get a refund. *Illustrative case.*
>
> | Step | Reported | Actually |
> | --- | --- | --- |
> | Request read | Cancel and refund | Confirmed: read correctly |
> | Policy check | Eligible | Confirmed: right rule |
> | Refund call | HTTP 200 | Pending: not yet settled |
> | Cancel call | Accepted | Failed: never applied |
> | Help desk | Ticket resolved | Wrong: customer will be charged again |
>
> Every report is green, and none checks what the customer asked for. Done means billing shows the subscription canceled and the refund succeeded. Until then, the case is pending.

**Layout**

```text
 Every step passed. The subscription is still active.
 STEP            REPORTED            ACTUALLY
 Request read    (ok) Cancel+refund  (ok) Confirmed
 Policy check    (ok) Eligible       (ok) Confirmed
 Refund call     (ok) HTTP 200       (..) Pending
 Cancel call     (ok) Accepted       (X)  Failed
 Help desk       (ok) Resolved       (X)  Wrong
 -------------------------------------------------------
 Done = canceled AND refund succeeded. Until then: pending.
```

On a phone: each step stacks Reported above Actually.

**Motion (Release B):** Reported fills top to bottom, pause 0.6 s, Actually appears. Replay button. This is the page's one large animation.

**Limit:** 110 words.

- [ ] `[AGENT]` Three distinct results: confirmed, pending, failed or wrong. Pending is neither green nor orange.
- [ ] `[AGENT]` No sideways scroll at 390 px.
- [ ] `[AGENT]` A screen reader hears each step with both its columns.
- [ ] `[READER]` A reader names the cancel failure without reading the closing paragraph.
- [ ] `[READER]` A reader can say why the refund is "pending" and not "failed".

### Section 3. Recognition

- **Job:** let readers sort themselves in or out.
- **Takeaway:** "At least one of these is us," or "this is not for us."
- **Reading order:** headline, six signals, who should not buy.

**Page copy**

> When this becomes a Galactos problem
>
> ## Any one of these is reason to check.
>
> For a workflow that touches customers, money or operations:
>
> - Misses happen and are hard to reproduce.
> - Someone still checks its work by hand.
> - One system says finished; the system of record disagrees.
> - Retries or handoffs duplicate or drop actions.
> - Rules or permissions change faster than the workflow.
> - Nobody can rebuild a bad case from start to finish.
>
> **You probably don't need us if** nothing is running yet, you want a company-wide AI program, or your team can already show from the system of record that each critical case finished correctly.

**Layout**

```text
 WHEN THIS BECOMES A GALACTOS PROBLEM
 Any one of these is reason to check.

 [icon] Hard to      [icon] Checked      [icon] Systems
        reproduce           by hand             disagree
 [icon] Duplicated   [icon] Rules        [icon] Case can't
        or dropped          moved               be rebuilt

 | You probably don't need us if ...
```

Icons, not checkboxes. This is not a quiz or a score.

**Motion:** fade in only.

**Limit:** 110 words.

- [ ] `[AGENT]` All six fit one desktop screen with no clicks.
- [ ] `[AGENT]` The self-cycling cards, the meter and the "99% of cases" example are gone.
- [ ] `[AGENT]` "You probably don't need us if" is as prominent as the signals.
- [ ] `[READER]` A product manager can answer at least one signal from their own work.

### Section 4. Deliverables

- **Job:** make the work concrete enough to judge before any conversation.
- **Takeaway:** "I know what we would get, and why we would not just write it ourselves."
- **Reading order:** headline, sample file, Diagnostic against Sprint, the objection.

**Page copy**

> What your engineers receive
>
> ## A definition of done, and the evidence for every gap.
>
> Plain files your engineers can read, compare and keep.
>
> ```yaml
> # Illustrative. Not a client file.
> workflow: cancel_and_refund
> done_when:
>   - billing.subscription.status == "canceled"
>   - billing.refund.status == "succeeded"
> proof_source: billing system of record
> not_proof:
>   - the agent's final message
>   - HTTP 200 from the refund call
>   - a closed support ticket
> if_unknown: keep_pending
> escalate_to: billing_ops
> ```
>
> | File | Answers | Diagnostic | Sprint |
> | --- | --- | --- | --- |
> | `completion-contract.yaml` | What counts as done? | Yes | Yes |
> | `evidence-map.md` | What proves each step? | Yes | Yes |
> | `findings.md` | What breaks, and what first? | Yes | Yes |
> | `test-cases.json` | What must keep passing? | Starter | Full agreed set |
> | `test_workflow.py` | Can we rerun the check? | No | Yes |
> | Handoff notes | What changed, who owns it? | No | Yes |
>
> **"Our team and eval tools already do this."** They may. Eval tools run tests. Someone still has to decide what done means for your business and which record proves it. If your team can already show that, you don't need us.

**Layout**

```text
 WHAT YOUR ENGINEERS RECEIVE
 A definition of done, and the evidence for every gap.

 completion-contract.yaml      FILE               DIAG   SPRINT
 +--------------------------+  contract           yes    yes
 | done_when:               |  evidence map       yes    yes
 |   subscription canceled  |  findings           yes    yes
 |   refund succeeded       |  test cases         start  full
 | not_proof: ...           |  runnable tests     -      yes
 | if_unknown: keep_pending |  handoff notes      -      yes
 +--------------------------+  (question under each name)

 | "Our team and eval tools already do this." They may. ...
```

On a phone: sample, then files as stacked rows, then the objection.

**Motion (Release B):** highlight `done_when`, then `not_proof`, once.

**Limit:** 120 words, not counting the sample file.

- [ ] `[AGENT]` The sample is real selectable text, marked illustrative, with no code scroll on desktop.
- [ ] `[AGENT]` The sample's conditions match the closing paragraph of section 2.
- [ ] `[AGENT]` No link to a sample handoff until that folder exists.
- [ ] `[READER]` An engineering lead restates the definition of done in their own words.
- [ ] `[READER]` A reader says what the Sprint adds without being prompted.

### Section 5. Failure map

- **Job:** show a repeatable way of looking, not a gut feel.
- **Takeaway:** "They check much more than model output."
- **Reading order:** headline, family names, questions, examples.

**Page copy**

> ## Six ways a finished workflow isn't finished.
>
> | Family | Ask | On a refund | Control |
> | --- | --- | --- | --- |
> | Definition | What counts as done? | A closed ticket counts as resolved | Written completion contract |
> | Authority | Who may act? | An injected message triggers a refund | Limits outside the model |
> | Judgment | What did it rest on? | An old policy is applied | Versioned policy and sources |
> | Execution | Did it happen, once? | A retry refunds twice | Safe-retry keys |
> | Follow-through | Did it hold? Who owns exceptions? | The subscription renews anyway | Later recheck, owned queue |
> | Change and visibility | Would you see it break again? | A prompt change skips a check | Trace and regression tests |
>
> The case above is both a Definition and an Execution failure. Not every workflow needs all six controls.

**Layout**

```text
 Six ways a finished workflow isn't finished.

 +- Definition -----+ +- Authority ------+ +- Judgment -------+
 | What counts as   | | Who may act?     | | What did it rest |
 | done?            | |                  | | on?              |
 | Example          | | Example          | | Example          |
 | Control: ...     | | Control: ...     | | Control: ...     |
 +------------------+ +------------------+ +------------------+
 +- Execution ------+ +- Follow-through -+ +- Change ---------+
```

On a phone: one card per row.

**Motion:** none.

**Limit:** 150 words.

- [ ] `[AGENT]` Six cards, three across, with no mini diagrams.
- [ ] `[AGENT]` Class numbers, divergence types and verification levels are not on the homepage.
- [ ] `[OWNER]` Confirm the six families as your public taxonomy. They group your 17 classes and are a proposal.
- [ ] `[READER]` An engineering lead can place one of their own incidents in one family.

### Section 6. Method

- **Job:** show how conclusions are reached.
- **Takeaway:** "Findings rest on evidence, and guesses are labeled as guesses."
- **Reading order:** headline, six steps, evidence order, research note.

**Page copy**

> ## Follow the business outcome, not the green checks.
>
> 1. **Define completion.** What must be true for the obligation to be met.
> 2. **Trace execution.** How real cases moved across models, systems and people.
> 3. **Verify actual state.** Compare the system of record with what was reported.
> 4. **Reconstruct divergence.** Find where intent and execution separated.
> 5. **Confirm causes.** Separate what logs and tests support from guesses.
> 6. **Prioritize repairs.** Rank by consequence, recurrence and difficulty, each with a test.
>
> Historical and read-only evidence comes first. Sandbox or controlled production testing is used only when appropriate to the engagement.
>
> *Research:* the τ-bench agent benchmark scores agents by comparing the final database state with the intended goal. [Source](https://arxiv.org/abs/2406.12045)

**Layout**

```text
 Follow the business outcome, not the green checks.

  1-------2-------3-------4-------5-------6
  Define  Trace   Verify  Rebuild Confirm Rank

 Historical and read-only evidence comes first. ...
 RESEARCH  τ-bench scores final database state. Source
```

On a phone: vertical path, text to the right.

**Motion:** keep the existing marker, once, with replay.

**Limit:** 120 words.

- [ ] `[AGENT]` All six descriptions are visible at rest.
- [ ] `[AGENT]` The research note is the only citation on the page and passes the evidence check.
- [ ] `[AGENT]` The note makes no claim about failure rates. The benchmark is a test design, not production data.
- [ ] `[READER]` An engineering lead does not describe this as "just running evals".

### Section 7. Engagement

- **Job:** make the commitment small and the choice clear.
- **Takeaway:** "I can buy the diagnosis alone, and I know what it asks of us."
- **Reading order:** headline, what you get, what changes, what we need.

**Page copy**

> ## One workflow. Diagnose it, then fix it if you choose.
>
> | | Reliability diagnostic | Fix-it sprint (optional) |
> | --- | --- | --- |
> | Question | Where does reported success differ from the outcome, and why? | Can we close the biggest gap and show it stays closed? |
> | You get | Contract, evidence map, findings, test plan | Smallest working control, runnable tests, handoff |
> | What changes | Nothing. We recommend. | Agreed code, reviewed and merged by your team |
>
> You can take the findings and make the fixes yourselves.
>
> We check whether limits on actions are enforced. This is not a security audit, ongoing monitoring or a new platform.
>
> **What we need from you:** `[OWNER: access]` · `[OWNER: engineer time]` · `[OWNER: where your data goes]`

**Layout**

```text
 One workflow. Diagnose it, then fix it if you choose.

 +- Diagnostic -----------+           + - Sprint (optional) - -+
 | Question               |   you     : Question               :
 | You get                | -decide-> : You get                :
 | What changes: nothing  |           : What changes: agreed   :
 +------------------------+           + - - - - - - - - - - - -+

 What we need from you:  access  |  time  |  data handling
```

On a phone: the two blocks stack, diagnostic first.

**Motion:** none.

**Limit:** 140 words.

- [ ] `[OWNER]` Answer the three "what we need" questions. The block ships only when all three are real.
- [ ] `[OWNER]` Confirm the client's team reviews and merges all Sprint code.
- [ ] `[AGENT]` The Sprint is marked optional in words as well as by a dashed outline.
- [ ] `[AGENT]` It does not look like pricing tiers.
- [ ] `[READER]` A founder says the diagnostic can be bought on its own.

### Section 8. Trust

- **Job:** put a person behind the claim without overselling.
- **Takeaway:** "A real, checkable person does this work."
- **Reading order:** name, experience, what is not claimed.

**Page copy**

> ## Who does the work.
>
> `[OWNER: name]`
>
> `[OWNER: two or three lines of checkable experience]`
>
> `[OWNER: LinkedIn or code link]`
>
> Your engineers know your system better than we will. What we bring is a defined way to test one outcome from start to finish, across every system it touches.

**Layout**

```text
 Who does the work.

 (photo,    Name
  optional) Experience, two or three lines
            Link

 Your engineers know your system better than we will. ...
```

**Motion:** none.

**Limit:** 80 words.

- [ ] `[OWNER]` Supply the lines. If they are not ready, ship eight sections and leave this one out.
- [ ] `[OWNER]` Choose "we" or "I" across the whole page to match who does the work.
- [ ] `[AGENT]` No logos, testimonials, team counts or placeholder text.

### Section 9. Invitation

- **Job:** make the first step easy and safe.
- **Takeaway:** "I can describe one workflow without handing over data."
- **Reading order:** question, what to send, button.

**Page copy**

> ## Have a workflow you don't completely trust?
>
> Tell us what it should do, where you're unsure and what you can see today. If a diagnostic isn't the right fit, we'll say so.
>
> Fields: Name · Company · Email · What should the workflow accomplish? · What makes you doubt it?
>
> Please leave out customer data and passwords. [Privacy](/privacy)
>
> Button: Send
>
> While sending: Sending…
>
> After a confirmed send: Thank you. We'll read this before we speak.
>
> If it fails: Your message did not send. Try again, or email hello@galactos.io.
>
> Footer: Galactos follows consequential AI-enabled workflows from trigger to verified business completion. · hello@galactos.io · Privacy · Terms

**Layout**

```text
 Have a workflow you don't completely trust?
 Tell us what it should do ...

 [Name]                 [Company]
 [Email]
 [What should the workflow accomplish?]
 [What makes you doubt it?]
 Please leave out customer data and passwords. Privacy
 [Send] -> Sending... -> Thank you.

 footer
```

**Motion:** the form moves from Send to Sending to Thank you only as the service responds. The side line may echo it but must not be the only signal.

**Limit:** 90 words, not counting error text and footer.

- [ ] `[AGENT]` The thank-you appears only after the service confirms.
- [ ] `[AGENT]` With the request blocked, typed text stays and the email address is offered.
- [ ] `[AGENT]` Works by keyboard alone. Focus moves to the first field and then to the result.
- [ ] `[AGENT]` No pop-up, scheduler or countdown.
- [ ] `[OWNER]` A test from the live page arrives in your inbox.

---

## 8. Whole-page checks

**People**

- [ ] `[READER]` Headlines only: a reader can retell the argument from these nine.
  1. Your AI workflow can say "done" before the real work is done.
  2. Every step passed. The subscription is still active.
  3. Any one of these is reason to check.
  4. A definition of done, and the evidence for every gap.
  5. Six ways a finished workflow isn't finished.
  6. Follow the business outcome, not the green checks.
  7. One workflow. Diagnose it, then fix it if you choose.
  8. Who does the work.
  9. Have a workflow you don't completely trust?
- [ ] `[READER]` A founder, an engineering lead and a product manager each answer: What does Galactos do? What would you get? What would stop you? The first two match the page, and the page addresses the third.
- [ ] `[OWNER]` After five outreach conversations, list the objections heard and whether the page answered each.

**Build**

- [ ] `[AGENT]` Type-size, contrast, evidence, search-preview, browser and speed checks pass.
- [ ] `[AGENT]` Add an automated accessibility check. The `@axe-core/playwright` library is installed, but no test or script uses it.
- [ ] `[AGENT]` No clipped or sideways content at 320 px and 390 px.
- [ ] `[AGENT]` Update the animation tests, since nothing on the page loops.

**Measurement**

- [ ] `[AGENT]` Send these to Plausible: hero button click, section 4 view, form open, send confirmed, send failed. Today only header link clicks reach it.
- [ ] `[AGENT]` No names, emails or message text in any event.

## 9. Release C: depth

- [ ] `[AGENT]` Method page: other-domain examples, divergence types, verification levels, the boundary diagram.
- [ ] `[AGENT]` Sample handoff folder for the made-up refund case, with tests that run.
- [ ] `[OWNER]` Add to the project the Prevention and Remediation framework that your planning sessions rely on.

---

## Appendix A. Changes from the first checklist

| Problem found | Revision |
| --- | --- |
| Words lived in a separate tab | Copy sits with each section |
| No order of release; one large rebuild | Blockers, static words, motion, depth |
| Missed the placeholder privacy page | Release 0 blocker |
| Section 2 treated an unsettled refund as a plain row | Three states, including pending |
| Founder's main doubt was answered only in section 6 | Objection moved to section 4 |
| Nothing told the engineering lead what is needed from them | New block in section 7, owner to answer |
| Section 5 mini diagrams could not show two of six families | Diagrams removed |
| Section 3 sketch looked like a checkbox quiz | Icons instead |
| Headlines 3 and 4 were labels, not takeaways | New headlines; old wording kept above them |
| Authority example sat beside "no security audit" | One sentence says what is and is not checked |
| Assumed analytics and accessibility checks existed | Added as work to do |
| Final signal depended on the side line | The form itself carries it |
| Tests such as "a stranger can say" had no pass mark | Reader tests tagged, with who answers |

## Appendix B. Not verified

- The layouts are text sketches. Nothing in this file has been rendered or tested with readers.
- Whether the form Worker was redeployed after the last change.
- Whether the live site has deployed `e14ac2c`.
- Word limits fit the copy above; they are editing guides, not research findings.
