<!-- 2026-12-09: v2 readers and eight-section order. Trust is omitted until the bio exists.
     2026-11-04: Impeccable init. Confirmed with the owner: reader, position, and evidence constraint. -->

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three skeptical readers. The technical founder asks whether their engineers could do this. The engineering lead asks what Galactos needs, what it will touch, and whether this is only evals. The product manager asks which customer outcomes go wrong unnoticed. Success is a reader who can decide whether to have a conversation about one workflow.

## Product Purpose

Galactos exists because an AI workflow can report completion while the underlying business outcome is still unresolved. The landing page makes that gap visible and offers a bounded diagnostic as the next step. Success is a reader who can tell whether that diagnostic applies to their workflow.

## Positioning

Galactos follows consequential AI-enabled workflows from trigger to verified business completion. A neighboring tool that only trusts a model's own "done" signal could not make that claim.

## Operating Context

The public surface is one long-form landing page. The reader moves from the false "done" through the failure, the mechanism, a different standard for done, whether it applies beyond one domain, whether it is their situation, what the engagement is, what they leave with, how it is done, why to trust it, and what to do next.

## Capabilities and Constraints

- Confirmed surface: a single marketing page, not a product application.
- Stack already in the repo: Vite, React 19, TypeScript. Do not treat the stack as undecided.
- Evidence gate: do not invent customers, metrics, testimonials, or case studies. Claims that ship must pass the existing evidence check.
- Open: the owner has not signed the section read-through. Section copy can still change under that review.

## Brand Commitments

The product name is Galactos. The confirmed sentence for what it does is: Galactos follows consequential AI-enabled workflows from trigger to verified business completion.

## Evidence on Hand

- Page copy and section sequence live in `src/content/sections.ts` and the section components.
- Mark and social image on disk: `assets/Galactos-G.png`, `assets/Galactos-OG.png`.
- No customer names, quotes, benchmarks, or case studies are approved. Do not fabricate them.

## Product Principles

- Done means the business outcome completed, not that the model said it did.
- The page helps one owner decide on a bounded diagnostic. It does not pretend to be the operating product.
- Proof is either real and checked, or absent. Missing proof stays missing.
- The mechanism is the claim. Do not replace it with a generic reliability slogan.
