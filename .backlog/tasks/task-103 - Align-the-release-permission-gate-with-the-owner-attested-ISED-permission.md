---
id: TASK-103
title: Align the release-permission gate with the owner-attested ISED permission
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T02:44:36Z'
updated_date: '2026-12-13T04:17:40Z'
labels:
  - release
  - tooling
milestone: m-2
dependencies: []
priority: high
ordinal: 205000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The owner accepted their ISED permission confirmation without a reference number, date or scope (decision-1, 2026-12-13; TASK-1.1 closed on owner attestation). The owner's attestation is accepted as sufficient for the old proof gate: this task must not ask the owner for a reference number, date, scope or other new proof, and must not invent any permission metadata. scripts/check-release-permission.mjs and its self-test, which .github/workflows/deploy-web.yml runs before any deployment, still require a granted status, reference number, ISO date, scope, covered artifacts, evidence location and a cleared review in docs/content-licensing.md, so the deployment workflow still fails closed and deployment stays technically blocked until this task lands. Closing TASK-1.1 does not enable deployment.

Beyond the checker, other release prose still conflicts with or is silent about the attestation: the public-release gate section and permission-record rules in docs/content-licensing.md, the "Release review status" field (currently "Blocked until reference number/date/scope are recorded ... and the scope covers the official reference sheet"), and decision 2A (public release stays blocked until written permission covers the official reference sheet; the official sheet is excluded from public/default web and Apple builds). The attestation is accepted, but it is not new permission metadata and does not establish reference-sheet, Advanced-bank or public-distribution scope; no blanket reference-sheet or public-distribution authorization may be inferred. This task gives those items a tracked disposition so there is no hidden deadlock: the owner's trust is sufficient for the old proof gate, and the reference-sheet and public-distribution conditions are resolved only by an explicit owner decision recorded here.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A design decision records how an owner attestation (owner, date, explicit statement that no reference number, date or scope was supplied) is represented in the permission record and accepted by the checker, without fabricating permission details, asking the owner for new proof, or treating the attestation as written permission scope
- [x] #2 The application of owner decision-1 (the accepted attestation) is recorded in Backlog (decision-2, a coordinator design decision under the owner's instruction to implement TASK-103, not a new owner decision) and docs/content-licensing.md, stating how the public-release gate prose, the Release review status field and decision 2A (official reference sheet) apply given the attestation, and that the official reference sheet stays excluded from public/default web and Apple builds unless the owner separately and explicitly decides otherwise
- [x] #3 scripts/check-release-permission.mjs, its embedded self-test and docs/content-licensing.md are updated so a valid owner-attestation record passes, while pending, partial, malformed or unattested records still fail closed, with new negative and positive self-test cases and no change to the official-reference-sheet build exclusions
- [x] #4 Deployment stays gated by the other release gates, no workflow is triggered, no deployment, upload, submission or visibility change is performed, and docs/release/web-deploy.md, docs/release/release-checklist.md and docs/release/readiness.md describe the final gate behaviour and the release-review action
- [ ] #5 The change is independently reviewed and passes node scripts/check-release-permission.mjs --self-test, pnpm test and pnpm check:links
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Research (done): checker accepts only written-grant fields; decision-1 supplies owner attestation (owner, 2026-12-13, no reference/date/scope/evidence).
2. Add explicit Permission basis (written-permission | owner-attestation) to the permission record; absent basis keeps the legacy written path. Attestation basis requires a strict structured Owner attestation row (attested by = Permission holder, accepted decision-1, decision date 2026-12-13, explicit statement), exact unknown-metadata sentinels for reference/date/scope/evidence, "Not established by attestation" for artifacts/app-data/official-sheet coverage, and a non-granted status; Release review status stays independent and must be Cleared.
3. Add positive and negative self-tests, including live-record invariant (live record keeps review Blocked so the real gate fails closed).
4. Update docs/content-licensing.md (record, gate prose, 2A, release checklist), web-deploy, release-checklist, readiness and decision-2 to describe exact behaviour; no workflow, sheet switch or build exclusion changes.
5. Run self-test, pnpm test, pnpm check:links, guard checks; record evidence, check ACs, commit.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementation (worker): scripts/check-release-permission.mjs gains an explicit "Permission basis" row (written-permission | owner-attestation; no basis row = legacy written path) with a strict, structured "Owner attestation" row (attested by = Permission holder; accepted decision-1 dated 2026-12-13 from a closed list; explicit statement attesting ISED permission was obtained, no negating/conditional wording). Attestation records require exact "Not supplied by owner" (reference, permission date, scope, evidence location) and "Not established by attestation" (artifacts, app-data, official-sheet coverage), and a Request status starting "Owner attestation accepted (decision-N)" with no written grant. Release review status is independent and must still be Cleared. Design and application of decision-1 recorded in decision-2 (no new owner approval invented; the owner is not asked for proof).
Live record in docs/content-licensing.md now uses the owner-attestation basis; Release review status stays Blocked, so the real gate fails closed (exit 1, only "Release review status must be recorded as cleared, not blocked."). Self-test adds written-basis, attestation positive/negative, partial, duplicate, mixed, unknown-basis and live-record invariant cases (the live record can fail only on review; passes with a cleared fixture review). Workflows, official-sheet build switches/exclusions, app/UI untouched.
Checks (all in worktree, commit 1b5f3b57): node scripts/check-release-permission.mjs --self-test PASS; pnpm test exit 0 (content-tools 253, morse 23, calculator 127, web 314, release-permission self-test); pnpm check:links PASS; git diff --check clean; test-guard self-test PASS. Expected real-gate result: node scripts/check-release-permission.mjs exits 1 (blocked-release, intended). No Apple suites (docs/script-only).
Open: AC #5 independent review pending (coordinator). Task left In Progress until review.

Review hardening (worker, after independent review APPROVE WITH NOTES): (1) attestation cell, Permission holder and Request status are now pinned exactly to the decision-1 entry in the checker (no word-list heuristics); attestation mode allowlists table rows; case/spacing variant rows are rejected (also in written records). (2) Attestation-mode Release review status must be exactly "Cleared on YYYY-MM-DD for: <action>[, <action>]" with a real date and known distinct actions, and must name the checked action (default web-deploy, --action selects another) so a clearance for one action does not open the web deploy gate; the looser original predicate stays only for written-permission records and is documented as legacy. (3) Provenance: decision-2 and all derived 2A/public-gate statements are relabelled as the coordinator's application of decision-1 under the owner's instruction to implement TASK-103; no new owner decision, no distribution or official-sheet authorization. (4) Remaining checklist wording offers owner-approved attribution / explicit risk acceptance instead of recorded-scope matches; no app About copy changed. (5) Self-tests added: unknown/lowercase/near-duplicate rows, suffix injection, invented metadata, conditional/negated/homoglyph statements, review format and action binding, CLI exit codes through temporary fixtures. Live record unchanged in effect: review still Blocked, real gate exits 1.
AC #2 reworded (old text: "An explicit owner decision, recorded in Backlog and docs/content-licensing.md, states how the public-release gate prose, the Release review status field and decision 2A (official reference sheet) apply given the attestation, and states that the official reference sheet stays excluded from public/default web and Apple builds unless the owner separately and explicitly decides otherwise"). Reason: no new explicit owner decision exists beyond decision-1; the criterion now requires the recorded application of decision-1 (coordinator decision-2) and keeps the sheet exclusion. AC #5 independent re-review still pending.

Coordinator sign-off 2026-12-13 on final independent review (56892ed3a3952758d999bf59f87ac0e4ce5ef8a1, APPROVE WITH NOTES, all eight diff pages read): the owner instruction to trust the permission attestation, followed by Do it for the Engineering milestone, authorizes TASK-103 implementation and the recorded AC #2 clarification. Decision-2 is a coordinator implementation/application of decision-1, not a new owner approval, inferred written scope, reference-sheet opt-in, or distribution authorization. Requiring new proof for an excluded official sheet would reinstate the explicitly superseded demand. Final RC and explicit per-action release approval remain required; live release review remains Blocked. Medium governance note N1 is answered by this confirmation. Low N2 is a header wording issue qualified by the explicit provenance paragraphs; low N3 concerns ignored Markdown table-header/separator/single-cell syntax, not an alternate attestation or clearance input, and cannot satisfy a missing required field or bypass Blocked review. Those nonblocking limitations are accepted for this narrowly scoped change; claims about unknown rows apply to parsed data fields. Optional date sanity bounds N4 are not required for this implementation; the decision date itself remains pinned and review dates must be real dates.

Copilot review on PR #1458 head587b97633192584b391e62d2ffb18a558b92cce9 found high-severity legacy written-mode validation gap: attestation placeholders Not supplied by owner / Not established by attestation are treated as concrete values after a record is switched to written mode. Accepted finding discussion_r4902122688; merge is blocked. Reopen AC5 pending placeholder rejection and regression fixtures plus re-review. Sole worker currently owns an independent bounded TASK65.1 profiling lane; schedule this fix after that worker finishes, preserving one-worker-at-a-time and no extra Apple lanes.

PR 1458 Copilot high finding (discussion_r4902122688) fixed in 691191ed: written-permission isConcreteValue accepted "Not supplied by owner" / "Not established by attestation" as a concrete reference, scope, artifacts and evidence. isConcreteValue now normalises (NFKC, zero-width removal, case, spacing) and rejects blank values, pending/TBD-style words, the attestation sentinels and equivalents (not supplied/established/provided/available/specified, unknown, placeholder, N/A, none, nil, bare punctuation, bare "attestation"); genuine values containing marker words still pass. Attestation branch values are unchanged and still exact. Regression runWrittenPlaceholderSelfTest converts a valid attestation fixture to written mode (drops attestation rows; granted status, valid date, app-data yes, cleared review) and asserts all four placeholders fail, each field independently across 28 placeholder variants, plus a positive control; verified it fails against the previous predicate. Low parser finding: docs/comment narrowed to parsed data rows (header and separator lines are skipped, other text ignored). Checks: --self-test, pnpm test exit 0, pnpm check:links, test-guard pass; live gate still exits 1. AC #5 remains unchecked/In Progress pending independent review.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Independent review APPROVE WITH NOTES on 56892ed3a3952758d999bf59f87ac0e4ce5ef8a1 after all eight diff pages; coordinator confirmed owner authority for the AC #2 implementation clarification and answered the low parser/provenance notes. Exact attestation/holder/status matching, parsed-field allowlist and action-bound strict cleared review prevent the reviewed malformed/conditional input cases. Live release review remains Blocked; no release action authorized or performed.
<!-- SECTION:FINAL_SUMMARY:END -->
