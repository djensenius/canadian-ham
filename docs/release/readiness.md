# Release readiness

Status as of 2026-12-13 (UTC), after the owner decisions below (Backlog `decision-1`, TASK-102; `decision-2`, TASK-103). Backlog is the source of truth for task status; this page is the short, dated summary. Older release documents keep their original wording as historical evidence and carry a dated note that points here.

## Owner decisions of 2026-12-13

These are owner risk decisions. They say what the owner accepts; none of them is a test result, a legal opinion or a permission record.

| Decision | Exact meaning | What it is not |
| --- | --- | --- |
| **Owner attestation** of ISED permission (TASK-1.1) | The owner says ISED permission was obtained and asked that it be accepted without further proof. The attestation is accepted as sufficient for the old proof requirement (reference number, date, scope); the owner is not asked for proof. No reference number, permission date, scope or evidence location was supplied, and none is recorded in this repository. | Not new permission metadata and not a written-permission record. It does not establish what the permission covers (official reference sheet, Advanced bank, public release, any artifact), and no blanket reference-sheet or public-distribution authorization is inferred from it. Public/default builds keep excluding the official reference sheet. The [permission record](../content-licensing.md#permission-record) now uses the `owner-attestation` basis and reads "Not supplied by owner" / "Not established by attestation" for what the attestation does not supply (TASK-103, `decision-2`). |
| **History purge canceled** (TASK-1.8) | Repository history stays as it is. No `git filter-repo` purge, fresh repository or force-push is authorized or was performed. The English Basic reference PDFs stay in history; the owner accepts that risk. | Not a decision about repository visibility. The repository was already public when this was written (TASK-1.7 notes); nobody changed that, and agents still must not. |
| **Manual acceptance waived** (TASK-29, TASK-14.3, TASK-14.5, TASK-14.6, TASK-54 hardware items) | Physical-device checks are assumed acceptable unless the owner reports bugs. A bug report reopens the matching work. | Not performed and not passed. No Apple TV VoiceOver listening, watch haptic, watch install, watch VoiceOver or iPhone Duo hardware result exists, and none may be claimed. |

## Still open (unchanged by those decisions)

| Area | Status | Tracked in |
| --- | --- | --- |
| Web deployment gate | `scripts/check-release-permission.mjs` (run by `deploy-web.yml`) accepts the `owner-attestation` basis (an exact, pinned owner attestation and request status for decision-1 dated 2026-12-13; "Not supplied by owner" for reference number, date, scope and evidence location; "Not established by attestation" for artifacts and coverage) as well as the original written-permission basis. The live record's "Release review status" is Blocked, so the real gate exits 1 (fails closed) until it is recorded as `Cleared on YYYY-MM-DD for: <action>[, <action>]` naming `web-deploy` (the action the workflow checks); a clearance of another action does not open it. A passing check would authorize nothing by itself: the workflow is manual-only and every release action needs the owner's explicit approval. | TASK-103 (implementation), TASK-1.6, TASK-1.7 |
| Release-review action and reference-sheet condition | Release review stays Blocked until the TASK-1.6 release-candidate pass, the history and artifact review and the owner's explicit approval of the specific release action are recorded; then the owner (or an authorized change) records it as Cleared in the permission record. Decision 2A stays an internal-TestFlight exception: the official sheet stays excluded from public/default web and Apple builds unless the owner separately and explicitly decides otherwise, and its written-ISED-coverage condition applies only if a public artifact would include the sheet (a sheet-free public build is not blocked by it and no proof is demanded for an absent sheet). Coordinator application of `decision-1` via `decision-2` under the owner's TASK-103 authorization; no new owner decision, and no distribution or official-sheet inclusion was authorized. | TASK-103, TASK-1.6, TASK-1.7 |
| Watch Reduce Motion / no-flashing-beacon policy | The product policy (Reduce Motion removes ornamental animation; Morse never requires a flashing beacon; output stops on exit/inactivity) is unchanged and documented; only its manual verification was waived. Automated coverage of the policy is a tracked gap. | TASK-105 |
| iPhone Duo simulator failures | Four automated tests fail on the iPhone Duo simulator (iOS 27.1 and 27.2); the same tests pass on iPhone and iPad. The hardware checks were waived; the failing tests were not. | TASK-54 |
| Audit flakes and timeouts | Residual heading-wait and figure-audit `Code=-56` timeouts are unresolved; audits must not be retried, narrowed or weakened without a separate decision. | TASK-65, TASK-65.1 |
| Release-candidate pass | CI, all Apple suites, the consolidated checklist and accepted-failure records on one commit have not been done. | TASK-1.6 |
| Making the repository public | GitHub reports the repository as public, but the release gates are not met and the owner has not approved public release. | TASK-1.7, TASK-1 |
| Mac internal build | The November 8 iOS/watch, tvOS and visionOS builds are recorded as verified; the corrected Mac build is export-only and not uploaded. This page does not re-check App Store Connect. | TASK-95 |
| Mirror noise | The duplicate GitHub issue mirror can recur; the root fix is in the external `djensenius/backlog-sync` repository. | TASK-104 |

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

1. **Engineering complete** (`m-2`, first in sequence): TASK-103 (permission gate and prose reconciliation), TASK-54 (Duo simulator failures), TASK-65 and TASK-65.1 (flakes and timeouts), TASK-104 (mirror duplicates), TASK-105 (watch Reduce Motion guard), and the open content-clarity work under TASK-96 (below).
2. **Release qualification and delivery** (`m-0`, renamed from "v1 release"): TASK-1 and its release subtasks, the release-candidate pass and delivery records such as TASK-95. The stored description of `m-0` ("... gated on ISED permission") predates the owner decisions and cannot be edited with the CLI; the milestone title and this page supersede it.
3. **Post-v1** (`m-1`): later features and gated work such as Advanced content and the DebugCloudKit device checks (TASK-34).

Epic-style parents (label `epic`): TASK-1 (release, `m-0`), TASK-65 (test-flake investigation, `m-2`), TASK-96 (content clarity, `m-2`) and TASK-11 (Advanced course, `m-1`).

TASK-96 leaf work on main (TASK-96.2, TASK-96.10) is assigned to `m-2`. TASK-96.1 and TASK-96.9 are active on their own branches/worktrees and TASK-96.20 exists only on its own branch (its draft PR stays policy-blocked); none was edited here. They belong to the Engineering complete stage: apply `m-2` to them when those branches integrate, so their branch task snapshots are not overwritten.

The older owner-gate checklist, [owner gates](owner-gates.md), is historical (2026-11-03).
