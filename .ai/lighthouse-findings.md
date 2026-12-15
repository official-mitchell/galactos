<!-- Created 2026-12-13: add-only log of Lighthouse gate (TBT <= 300 ms, long task <= 200 ms) failures on PR #6 and what each test showed. -->
# Lighthouse gate findings

CI runner numbers are about 3-5x worse than a local 4x-slowdown run. Local runs never reproduced the failure, so CI is the only oracle. Failure artifacts (`lighthouse.json`, `lighthouse-0.trace.json`) upload from the `quality` job.

| Date | Variant | CI TBT / longest task | Result |
| --- | --- | --- | --- |
| 2026-12-10 | main with Plausible deferred (#5) | about 99 ms | pass |
| 2026-12-11 | #9 method page and handoff, no motion | 160 / 160 ms | pass |
| 2026-12-11 | #6 with paragraph fade-in | 507 / 421 ms | fail (layout and style recalc) |
| 2026-12-11 | #6 plus content-visibility on sections below the case | 425 / 351 ms | fail |
| 2026-12-11 | #6 rebuilt, motion CSS only, replay in lazy chunk | 450 / 397 ms | fail |
| 2026-12-11 | #6 animating only opacity and transform | 476 / 332 ms | fail |
| 2026-12-13 | bisect A (#12): animation CSS removed, markup and content-visibility kept | 32 / 76 ms | pass |
| 2026-12-13 | bisect B (#13): content-visibility removed, animations kept | 407 / 355 ms | fail |

## Conclusions
- The animations running at load cause the failure. Markup, replay buttons, and content-visibility do not.
- Moving the animations to compositor properties did not help. The cost is having many animated elements, most of them off screen, start at load.
- Lazy-loading JS did not help. The main bundle size was unchanged and the cost is not JavaScript.
- content-visibility helped a little (TBT 507 to 425) but is not the fix.

## Next test
Run only the hero animation at load. Start the case, contract, and method animations when they first scroll into view (`.motion-on`).

## Update 2026-12-13: repeated runs (supersedes the conclusions above)
Re-running the same commits showed CI Lighthouse is very noisy. One run per variant is not enough. TBT in ms, one value per run:

| Variant | Runs | Mean |
| --- | --- | --- |
| A: animation CSS removed, content-visibility kept | 32, 286, 290, 226 | 208 |
| B: animations kept, content-visibility removed | 407, 133, 138, 25 | 176 |
| #6 with content-visibility and scroll-gated motion | 666, 210, 644, 388, 474 | 476 |
| bisect D: hero animation removed, rest kept (one run) | 344 | |

- The earlier "animations cause it" conclusion was wrong. It came from one lucky run of A.
- content-visibility is the most likely cause: the variant that has it is consistently worst, and the variant without it is best.
- Even with no animation, runs land at 286-290 ms, close to the 300 ms limit. A single-run gate will fail by chance.
- Decision for the owner: make the gate take the median of 3 runs in scripts/lighthouse.mjs, or raise the limit.
- PR #6 now drops content-visibility and the scroll gating, so it is variant B.

## Update 2026-12-13: PR #6 without content-visibility (commit dd3fbbe)
Seven CI runs, TBT in ms: 6, 474, 147, 462, 143, 90, 364. About half fail the 300 ms limit. Variant A (no animation at all) also landed at 286-290 on three of four runs. The remaining failures look like runner noise, not the PR's changes. Recommended next step: have scripts/lighthouse.mjs run Lighthouse 3 times and gate on the median, then re-check #6.
