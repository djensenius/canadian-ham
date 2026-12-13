# Release readiness

Status as of 2026-12-13 (UTC), after the owner decisions below (Backlog `decision-1`, TASK-102). Backlog is the source of truth for task status; this page is the short, dated summary. Older release documents keep their original wording as historical evidence and carry a dated note that points here.

## Owner decisions of 2026-12-13

These are owner risk decisions. They say what the owner accepts; none of them is a test result, a legal opinion or a permission record.

| Decision | Exact meaning | What it is not |
| --- | --- | --- |
| **Owner attestation** of ISED permission (TASK-1.1) | The owner says ISED permission was obtained and asked that it be accepted without further proof. No reference number, permission date, scope or evidence location was supplied, and none is recorded in this repository. | Not a written-permission record. It does not establish what the permission covers (official reference sheet, Advanced bank, public release, any artifact). The [permission record](../content-licensing.md#permission-record) table is unchanged and still reads Pending. |
| **History purge canceled** (TASK-1.8) | Repository history stays as it is. No `git filter-repo` purge, fresh repository or force-push is authorized or was performed. The English Basic reference PDFs stay in history; the owner accepts that risk. | Not a decision about repository visibility. The repository was already public when this was written (TASK-1.7 notes); nobody changed that, and agents still must not. |
| **Manual acceptance waived** (TASK-29, TASK-14.3, TASK-14.5, TASK-14.6, TASK-54 hardware items) | Physical-device checks are assumed acceptable unless the owner reports bugs. A bug report reopens the matching work. | Not performed and not passed. No Apple TV VoiceOver listening, watch haptic, watch install, watch VoiceOver or iPhone Duo hardware result exists, and none may be claimed. |

## Still open (unchanged by those decisions)

| Area | Status | Tracked in |
| --- | --- | --- |
| Web deployment gate | `scripts/check-release-permission.mjs` (run by `deploy-web.yml`) still demands a reference number, date, scope and review status, so the workflow still fails closed. Deployment is technically blocked until the gate is reconciled with the attestation in a reviewed change. Closing TASK-1.1 does not enable deployment. | TASK-103 |
| iPhone Duo simulator failures | Four automated tests fail on the iPhone Duo simulator (iOS 27.1 and 27.2); the same tests pass on iPhone and iPad. The hardware checks were waived; the failing tests were not. | TASK-54 |
| Audit flakes and timeouts | Residual heading-wait and figure-audit `Code=-56` timeouts are unresolved; audits must not be retried, narrowed or weakened without a separate decision. | TASK-65, TASK-65.1 |
| Release-candidate pass | CI, all Apple suites, the consolidated checklist and accepted-failure records on one commit have not been done. | TASK-1.6 |
| Making the repository public | GitHub reports the repository as public, but the release gates are not met and the owner has not approved public release. | TASK-1.7, TASK-1 |
| Mac internal build | The November 8 iOS/watch, tvOS and visionOS builds are recorded as verified; the corrected Mac build is export-only and not uploaded. This page does not re-check App Store Connect. | TASK-95 |
| Mirror noise | The duplicate GitHub issue mirror can recur; the root fix is in the external `djensenius/backlog-sync` repository. | TASK-104 |

## Not authorized by any of this

Uploads, TestFlight or Xcode Cloud actions, web deployment, App Store submission, repository visibility changes, history rewrites, and external distribution each need their own explicit owner authorization and the gates in the [release checklist](release-checklist.md) and [distribution](distribution.md). The no-network, no-data-collection and internal-testers-only rules are unchanged.

## Milestones

Work is grouped in three Backlog milestones, engineering first. Existing task IDs, parents and dependencies are unchanged; Backlog has no command to re-parent a task, so milestones are the grouping.

1. **Engineering complete** (`m-2`): open engineering and bug work, including TASK-103 (permission gate), TASK-54 and TASK-65/TASK-65.1 (automated failures) and TASK-104.
2. **Release qualification and delivery** (`m-0`, renamed from "v1 release"): TASK-1 and its release subtasks, the release-candidate pass and delivery records such as TASK-95. The stored milestone description predates the owner decisions and the CLI cannot edit it; this page supersedes it.
3. **Post-v1** (`m-1`): later features and gated work such as Advanced content and the DebugCloudKit device checks (TASK-34).

TASK-96 (content clarity) subtasks TASK-96.1, TASK-96.9 and TASK-96.20 are active on their own branches and were deliberately not edited here; assign the TASK-96 tree to a milestone after those branches merge.

The older owner-gate checklist, [owner gates](owner-gates.md), is historical (2026-11-03).
