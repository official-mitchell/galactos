<!-- Created 2026-12-12: add-only record of Lighthouse budget attempts. Newest date first. -->

# Lighthouse attempts

Add-only. Newest date at the top. Do not rewrite an older entry when a later run disagrees with it. The gate lives in `scripts/lighthouse.mjs`: total blocking time over 300 ms fails, and any long task over 200 ms fails. It runs headless Chrome against `vite preview` with `--no-sandbox` and no CPU throttle. A local pass and a CI miss on the same commit are both recorded.

## 2026-12-12

- Pull request 11, commit `982cba4`, GitHub Actions run 48910972784. The diff is tests and this changelog only. End-to-end passed. Lighthouse failed: total blocking time 1155 ms, longest task 494 ms.
- The same production app passed Lighthouse on pull request 10. A local preview of this commit the same day reported total blocking time 10 ms and a longest task of 62 ms.
- No page change. The CI number moved on its own. Do not answer a single CI miss by changing the first paint.

## 2026-12-09

- Plausible loaded as an async script in the head. Under a 4× CPU throttle it was a 115–130 ms task. Kept change: load the script after the `load` event and an idle callback (`6b51620`). Events sent earlier wait in `plausible.q`.
- The scroll trace, spine, and seams, plus the animation library they need, were taken out of the first script and loaded after the first paint (`43b33f9`). Kept.
- Tried wrapping the first paint in a transition so no task passed 200 ms (`b330eb2`). CI total blocking time rose to 457 ms. Reverted in `3dc7b66`.
- Tried waiting for the header call-to-action to settle before measuring its height (`8ec5824`). Reverted in `82841a5` with the transition attempt. Both were reverted because CI got worse, not because the local number looked bad.

## 2026-11-04

- The budget script and the CI step were added with the motion performance rules (MAX-1009). The checklist item for a real-user alert when LCP p75 exceeds 2.5 s is still open on MAX-1031.
