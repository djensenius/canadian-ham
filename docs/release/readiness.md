# Release readiness

Current engineering status as of 2026-12-14 (UTC) is in the first section below. The remaining sections are the 2026-12-13 (UTC) snapshot, written after the owner decision below (Backlog `decision-1`, TASK-102) and the coordinator's application of it (`decision-2`, TASK-103), and are kept as history except where the current section supersedes them. Backlog is the source of truth for task status; this page is the short, dated summary. Older release documents keep their original wording as historical evidence and carry a dated note that points here.

## Current engineering status — 2026-12-14 (after M1/M5 merge; TASK-111)

This dated summary is the current engineering status and supersedes the pending/not-run/
unmerged status wording in the "Engineering policy update" snapshot below, the
2026-12-13 "Status by area" table and the "Milestones" paragraph about TASK-96 branches and
worktrees. Accepted `decision-3` and the raw failed figure history
are unchanged. Detailed per-lane facts are in
[testing evidence](../testing/evidence.md#current-engineering-status-2026-12-14-after-m1m5-merge-task-111).

- **Merged to main:** tracking PR #1486, then M1 PR #1282, then M5 PR #1286, then closure PR
  #1487 (main `12e7d49ea74070f963dd5fa4c570455bdebccb1c`). Qualified source was the frozen
  `cf95ef4c9240292e8582f34dd28f48e41b7594dd` (main
  `61b0fbe515ca4e6b57628cb42cf29341ede3b028` + M1 `25e6ba14dfd8d62ebbcc74afeb2b5f52a01808ec`,
  then M5 `a4b0b5ba31bf5a7c09450ee2fbd791916d229d01`). The merged app, test, content,
  resource, fixture, package, workflow and test-plan inputs equal the frozen pin; only
  docs/Backlog metadata differ.
- **Results — engineering DEFERRED TIMEOUT, not all green:** 747 cases = 742 Passed + 2 raw
  Failed + 3 known Skipped. The four full-platform lanes (iOS Default 428 = 425 Passed +
  3 known Skipped; macOS 226; tvOS 26; visionOS 19) completed with raw 0 failures. The
  retained figure run (48 = 46 Passed + 2 Failed, raw `xbuild` exit 65) was not rerun; its
  two Failed tests (`testModule5LessonFiguresLightPart3NextLesson()`,
  `testModule6LessonFiguresLightPart1NextLesson()`) are exact audit-domain `Code=-56`
  timeouts and remain **unresolved validation**, not fixed, harmless or causally explained.
  The 46 passing figure methods are 45 audit-bearing plus 1 structural, not an individual
  audit count.
- **Tasks:** TASK-96.1, TASK-96.9 and TASK-65.1.1 are Done for engineering only. TASK-65 and
  TASK-65.1 remain open with unresolved accessibility validation. TASK-110 tracks the
  macOS unit-test host isolation follow-up. PR #1472 / TASK-96.10.1 stays held and draft PR
  #1434 / TASK-96.20 stays policy-blocked, both untouched.
- **Still uncleared:** release-candidate qualification, accessibility completion, manual,
  legal/privacy and release gates. No upload, deployment, Xcode Cloud, App Store Connect,
  submission, distribution, visibility or history action, retry, new skip or exception, or
  wider policy is authorized.
- **Content review and dependencies:** the lesson-clarity dependencies (TASK-96.1 and
  TASK-96.9) are Done, but that does not clear held PR #1472 / TASK-96.10.1 or policy-blocked
  PR #1434 / TASK-96.20. The B-001 review (TASK-96.2) and the B-005 review (TASK-96.10) are
  not yet fully reviewed: their narrow completed child tasks cover only specific hint and
  rationale fixes, and each parent's acceptance criteria stay open in Backlog.

## Engineering policy update — 2026-12-14

> **Historical snapshot (2026-12-14 policy implementation).** Its pending-lane, "NOT RUN /
> BLOCKED", "not yet qualified or merged" and open TASK-65.1.1 statements are superseded by
> the current status above. The policy text itself stays in force.

The owner explicitly approved Backlog `decision-3` (TASK-109): **fully evidenced XCTest
accessibility-audit Code=-56 timeouts may be DEFERRED TIMEOUT for engineering merges only**.
Use the exact fail-closed reconciliation and diagnostic requirements in
[AGENTS testing guidance](../../AGENTS.md#engineering-only-audit-timeout-disposition-owner-decision-2026-12-14).
Tests/plans/audits and raw failed outcomes remain unchanged; no retries, new skips/exceptions
or blanket figure-plan waiver are authorized. Actual accessibility findings, every other
failure and incomplete/unknown results still block and stop normal qualification.

The existing frozen M1/M5 figure run is **DEFERRED TIMEOUT for engineering, not passed**:
48 expected/observed, 46 passed, 2 failed, 0 skipped, raw `xbuild` exit 65. The
[existing-result reassessment](../testing/evidence.md#integrated-m1-m5-figure-reassessment-2026-12-14)
records both failures and evidence limits. The consumed figure run must not be repeated.
Pending iOS `CanadianHamDefault`, macOS, tvOS and visionOS full lanes may proceed under this
policy after review **only on frozen `cf95ef4c9240292e8582f34dd28f48e41b7594dd`**:
main `61b0fbe515ca4e6b57628cb42cf29341ede3b028`, then M1 PR #1282
`25e6ba14dfd8d62ebbcc74afeb2b5f52a01808ec`, then M5 PR #1286
`a4b0b5ba31bf5a7c09450ee2fbd791916d229d01`, in that order. Recreate the retained frozen
checkout if needed, not a train merged from current main/evolving refs. They remain
**NOT RUN / BLOCKED for engineering completion** until completed and reviewed.
Compiled/test/resource/fixture/plan input drift voids existing figure eligibility and needs
separately owner-authorized fresh figure qualification, never a silent rerun. Metadata-only
docs/Backlog progress may differ after recorded byte-identity verification of all build/test
inputs, without new Apple execution; a commit-SHA difference alone is not invalidation.
This policy implementation changes no frozen code. watchOS/title sweeps were not affected/
required for this qualification.

Coordinator/reviewer must record every deferred test/count/lane and aggregate audit coverage
in TASK-65/65.1, compare known base/history or explicitly state unavailable baseline, and
escalate material/systemic timeout increase or zero audit completion to the owner before merge.
Moving/new timeout names alone are not automatically new blockers; no numeric waiver or
scientific threshold is implied. Existing two-timeout/46-pass figure eligibility is unchanged,
not evidence of a causal fix, full audit completion or completed four-lane qualification.
TASK-65/65.1/65.1.1 remain open. PRs #1282/#1286 are not yet qualified or merged; current
CI/Copilot and independent result review remain required. PR #1472 remains held on its separate
gate (the earlier association is not causation), and draft #1434 stays policy-blocked/untouched.
No historical moving failure, profiling result or timeout cause is reinterpreted as fixed.

This supersedes only the engineering timeout stop/merge boundary in the **2026-12-13 snapshot
below** and TASK-65.1.1's stop-on-any-failure wording. The snapshot is retained, not a current
claim that all timeout-only engineering progress must stop. Release-candidate qualification,
accessibility completion, legal/privacy/artifact gates and final owner release-action approval
remain uncleared; `decision-1`'s manual waivers stay waivers, not performed checks. No upload,
deployment, Xcode Cloud, App Store Connect, submission, distribution, visibility or history
action is authorized. Engineering disposition is not a release accepted-failure waiver.

## Owner decisions of 2026-12-13

These come from the owner's `decision-1` (TASK-102). The later `decision-2` (TASK-103) is the **coordinator's application** of `decision-1` to the release-permission gate and prose, under the owner's TASK-103 authorization; it is not a new owner decision. They say what the owner accepts; none of them is a test result, a legal opinion or a permission record.

| Decision | Exact meaning | What it is not |
| --- | --- | --- |
| **Owner attestation** of ISED permission (TASK-1.1) | The owner says ISED permission was obtained and asked that it be accepted without further proof. The attestation is accepted as sufficient for the old proof requirement (reference number, date, scope); the owner is not asked for proof. No reference number, permission date, scope or evidence location was supplied, and none is recorded in this repository. | Not new permission metadata and not a written-permission record. It does not establish what the permission covers (official reference sheet, Advanced bank, public release, any artifact), and no blanket reference-sheet or public-distribution authorization is inferred from it. Public/default builds keep excluding the official reference sheet. The [permission record](../content-licensing.md#permission-record) now uses the `owner-attestation` basis and reads "Not supplied by owner" / "Not established by attestation" for what the attestation does not supply (TASK-103, `decision-2`). |
| **History purge canceled** (TASK-1.8) | Repository history stays as it is. No `git filter-repo` purge, fresh repository or force-push is authorized or was performed. The English Basic reference PDFs stay in history; the owner accepts that risk. | Not a decision about repository visibility. The repository was already public when this was written (TASK-1.7 notes); nobody changed that, and agents still must not. |
| **Manual acceptance waived** (TASK-29, TASK-14.3, TASK-14.5, TASK-14.6, TASK-54 hardware items) | Physical-device checks are assumed acceptable unless the owner reports bugs. A bug report reopens the matching work. | Not performed and not passed. No Apple TV VoiceOver listening, watch haptic, watch install, watch VoiceOver or iPhone Duo hardware result exists, and none may be claimed. |

## Status by area (open and completed; the decisions above do not change these)

> Historical 2026-12-13 snapshot. Where it conflicts with the 2026-12-14 current engineering
> status above (for example, the lesson-figure content path and the figure-audit timeouts),
> that status controls. Release-candidate, accessibility-completion and release rows are unchanged.

| Area | Status | Tracked in |
| --- | --- | --- |
| Web deployment gate | `scripts/check-release-permission.mjs` (run by `deploy-web.yml`) accepts the `owner-attestation` basis (an exact, pinned owner attestation and request status for decision-1 dated 2026-12-13; "Not supplied by owner" for reference number, date, scope and evidence location; "Not established by attestation" for artifacts and coverage) as well as the original written-permission basis. The live record's "Release review status" is Blocked, so the real gate exits 1 (fails closed) until it is recorded as `Cleared on YYYY-MM-DD for: <action>[, <action>]` naming `web-deploy` (the action the workflow checks); a clearance of another action does not open it. A passing check would authorize nothing by itself: the workflow is manual-only and every release action needs the owner's explicit approval. | TASK-103 (implementation complete, PR #1458; live release review still Blocked), TASK-1.6, TASK-1.7 |
| Release-review action and reference-sheet condition | Release review stays Blocked until the TASK-1.6 release-candidate pass, the history and artifact review and the owner's explicit approval of the specific release action are recorded; then the owner (or an authorized change) records it as Cleared in the permission record. Decision 2A stays an internal-TestFlight exception: the official sheet stays excluded from public/default web and Apple builds unless the owner separately and explicitly decides otherwise, and its written-ISED-coverage condition applies only if a public artifact would include the sheet (a sheet-free public build is not blocked by it and no proof is demanded for an absent sheet). `decision-2` is the coordinator's application of the owner's `decision-1` under the owner's TASK-103 authorization: no new owner decision, and no distribution or official-sheet inclusion was authorized. | TASK-103, TASK-1.6, TASK-1.7 |
| Watch Reduce Motion / no-flashing-beacon policy | **Automated guard complete** (TASK-105, PR #1460): `scripts/check-watch-motion-policy.mjs` runs in `pnpm test` and CI, and two existing watchOS cancellation tests passed once on the 27.2 simulator (0.003 s and 0.001 s). That is not a full watch suite, manual check or hardware result; the manual verification stays waived and unperformed (`decision-1`). The guard is a bounded token heuristic, not a Swift AST, control-flow or universal flash proof; regex-literal lexing is tracked as Post-v1 TASK-107. The product policy is unchanged. | TASK-105 (done), TASK-107 (Post-v1) |
| iPhone Duo simulator failures | Four automated tests fail on the iPhone Duo simulator (iOS 27.1 and 27.2); the same tests pass on iPhone and iPad. A standalone probe (PR #1461, [report](../testing/task-54-duo-input-isolation.md)) narrows sheet, runtime and back-button exposure, but delivery-time focus, element-target and presentation confounds remain, so the failures are not explained. The hardware checks were waived; the failing tests were not. | TASK-54 (open) |
| Audit flakes and timeouts | Residual heading-wait and figure-audit `Code=-56` timeouts are unresolved; audits must not be retried, narrowed or weakened without a separate decision. The first TASK-65.1 profiling attempt was invalid (no trace; [record](../testing/task-65-1-preentry-profile.md)), and the latest attempt waited 901 s for a quiet host (five-minute load stayed above the threshold) and launched nothing, so there is no M5 data ([blocked note](../testing/task-65-1-preflighted-profile/README.md)). No audit was retried. | TASK-65, TASK-65.1 (open) |
| Lesson-figure content path | Blocked behind the unresolved audits above: M1 (PR #1282) and M5 (PR #1286), then the dependent B-001 and B-005 editorial tasks. Draft PR #1434 stays policy-blocked and untouched. | TASK-65, TASK-65.1 |
| Release-candidate pass | CI, all Apple suites, the consolidated checklist and accepted-failure records on one commit have not been done. | TASK-1.6 |
| Making the repository public | GitHub reports the repository as public, but the release gates are not met and the owner has not approved public release. | TASK-1.7, TASK-1 |
| Mac internal build | The November 8 iOS/watch, tvOS and visionOS builds are recorded as verified; the corrected Mac build is export-only and not uploaded. This page does not re-check App Store Connect. | TASK-95 |
| Mirror noise | A mirror snapshot was recorded (PR #1462). The root fix lives in the external `djensenius/backlog-sync` repository (upstream #114); that external repair was not performed here and is not a prerequisite for the v1 app release. | TASK-104 |

## Not authorized by any of this

Uploads, TestFlight or Xcode Cloud actions, web deployment, App Store submission, repository visibility changes, history rewrites, and external distribution each need their own explicit owner authorization and the gates in the [release checklist](release-checklist.md) and [distribution](distribution.md). The no-network, no-data-collection and internal-testers-only rules are unchanged.

## Acceptance-criteria renumbering (historical notes and docs use the old numbers)

Reworded or replaced criteria changed some Backlog AC numbers. Older task notes, evidence docs and [owner gates](owner-gates.md) refer to the **old** numbers. Where a task note or document says "AC #n" from before 2026-12-13, use this map. Original wording is preserved in each task's dated notes; no old criterion was checked as passed.

| Task | Old AC | Now |
| --- | --- | --- |
| TASK-1.1 | #2, #3 (record reference number/date/scope; scope covers verbatim question text) | #2 owner attestation recorded; #3 "superseded, not satisfied". Checked only as recorded facts: board counts of 3/3 do not mean the original criteria passed |
| TASK-29 | #1, #2 (VoiceOver listening), #3 (suite) | #1 waiver (old #1 and #2 together, not performed); #2 structural evidence documented; #3 suite 26/26 (old #3 evidence) |
| TASK-14.3 | #2 (hardware fidelity) | #2 reworded to a waiver; numbering unchanged |
| TASK-14.5 | #4 (Reduce Motion, flashing beacon, manual checks); #5 audits; #6 l10n | old #4 removed and replaced by new #6 (waiver of the manual checks only); old #5 is now #4; old #6 is now #5. The product requirements in old #4 stay in force and are recorded as new #7 (a policy statement, not a verification); automated coverage is TASK-105 |
| TASK-14.6 | #4 (processed upload plus physical install); #5 docs | old #5 is now #4; the old #4 is replaced by new #5 (committed upload records plus waiver of the physical install) |
| TASK-54 | #2, #4-#7 (hardware); #3 (hardware classification) | #2 waiver of all hardware items; #3 simulator-failure triage (open); #1 unchanged |
| TASK-63 | #1 (real-device findings) | #1 reworded to use available evidence |
| TASK-1.7 | #1 (permission recorded) | #1 reworded to the owner-attested position; #2-#4 unchanged |

## Milestones

Work is grouped in three Backlog milestones, engineering first. A milestone is a grouping, not an epic: the epic-style parents are ordinary parent tasks labelled `epic`. Task IDs and existing parent/child hierarchy are preserved. Dependencies changed only deliberately: TASK-1.7 no longer depends on the canceled TASK-1.8 (an archived non-Done task cannot satisfy a dependency), and TASK-1.3 and TASK-1.7 now depend on TASK-103. The Backlog CLI (`task edit`, `milestone`) has no option to re-parent a task or to edit a milestone description, so the natural parent hierarchy is kept.

1. **Engineering complete** (`m-2`, first in sequence): TASK-103 (permission gate and prose reconciliation, done), TASK-54 (Duo simulator failures), TASK-65 and TASK-65.1 (flakes and timeouts), TASK-104 (mirror duplicates), TASK-105 (watch Reduce Motion guard, done), and the open content-clarity work under TASK-96 (below).
2. **Release qualification and delivery** (`m-0`, renamed from "v1 release"): TASK-1 and its release subtasks, the release-candidate pass and delivery records such as TASK-95. The stored description of `m-0` ("... gated on ISED permission") predates the owner decisions and cannot be edited with the CLI; the milestone title and this page supersede it.
3. **Post-v1** (`m-1`): later features and gated work such as Advanced content and the DebugCloudKit device checks (TASK-34).

Epic-style parents (label `epic`): TASK-1 (release, `m-0`), TASK-65 (test-flake investigation, `m-2`), TASK-96 (content clarity, `m-2`) and TASK-11 (Advanced course, `m-1`).

> Historical 2026-12-13 wording: since 2026-12-14, TASK-96.1 and TASK-96.9 are Done on main and their worktrees are removed (see the current status above). The sentence below is retained as history.

TASK-96 leaf work on main (TASK-96.2, TASK-96.10) is assigned to `m-2`. TASK-96.1 and TASK-96.9 are active on their own branches/worktrees and TASK-96.20 exists only on its own branch (its draft PR stays policy-blocked); none was edited here. They belong to the Engineering complete stage: apply `m-2` to them when those branches integrate, so their branch task snapshots are not overwritten.

The older owner-gate checklist, [owner gates](owner-gates.md), is historical (2026-11-03).
