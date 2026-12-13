---
id: TASK-102
title: Reconcile owner decisions and organize engineering-first release milestones
status: Done
assignee:
  - '@worker'
created_date: '2026-12-13T02:37:23Z'
updated_date: '2026-12-13T03:00:52Z'
labels: []
milestone: m-0
dependencies: []
priority: high
type: chore
ordinal: 204000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The owner accepted their ISED confirmation without further proof, directed keeping repository history, and waived outstanding manual device checks unless bugs are reported. Existing owner gates, stale docs, and duplicate mirrors obscure the remaining engineering work. Reconcile tracking honestly and organize existing work into milestone-based epics without performing release actions or weakening automated validation.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Record the dated owner decisions and superseded requirements without inventing permission reference details or manual test results; close only completed or explicitly waived/canceled scope.
- [x] #2 Remaining engineering, release qualification/delivery, and post-v1 work are grouped into clear milestones and epic-style parents using Backlog CLI, preserving existing task IDs, dependencies, active task branches and known blockers.
- [x] #3 Release/status documentation distinguishes accepted owner risk from automated validation and unperformed publication, with remaining engineering work clearly prioritized.
- [x] #4 Documentation links and Backlog structure validate; changes receive independent review and are delivered through the normal PR workflow; no upload, deployment, visibility change, history rewrite, policy-block workaround or Apple suite is performed.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Record the owner decisions of 2026-12-13 UTC (conversation began 2026-12-12 local) as a Backlog decision: ISED permission accepted on owner attestation without reference/date/scope proof; repository history kept (no purge, no fresh repository); manual physical-device acceptance waived unless bugs are reported. Wording is explicit: owner attestation, manual acceptance waived (not performed), history purge canceled; no permission identifiers invented and no manual results claimed.
2. Search for existing work, then add at most the narrowly scoped engineering follow-ups: aligning the executable release-permission gate with owner attestation (gate left unchanged here) and a bounded external-boundary follow-up for the recurring duplicate GitHub mirror issues.
3. Organize milestones with the CLI: add Engineering complete, rename m-0 to Release qualification and delivery, keep Post-v1; assign open tasks without reparenting (CLI has no parent edit) and without touching active TASK-96.1/96.9/96.20 branches.
4. Reconcile tasks: amend ACs to dated owner-approved waivers where physical checks were waived (TASK-1.1, 29, 14.3, 14.5, 14.6, 54), close only genuinely accepted scope (TASK-1.1, 29, 14.3, 14.5, 14.6, 15), archive canceled TASK-1.8 and drop it as TASK-1.7 dependency; keep TASK-1, 1.6, 1.7, 65, 65.1, 95 and automated failures open.
5. Add concise docs: docs/release/readiness.md (linked from README), dated supersession banners in licensing, owner-gates, release-checklist, accessibility, watch testing docs, web-deploy and submission notes; historical evidence stays and is labelled historical; no executable gate, test or app source changes.
6. Validate with pnpm check:links, git diff --check, backlog doctor, milestone/task readback and the release-permission checker self-test; no Apple suites.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementation 2026-12-13 (worker, branch task-102-release-closure). Recorded the owner decisions as decision-1 (OWNER ATTESTATION of ISED permission with no reference number/date/scope supplied or invented; HISTORY PURGE CANCELED; MANUAL ACCEPTANCE WAIVED, i.e. not performed). No manual test result, permission identifier or device observation was claimed.
Closed with explicit dispositions: TASK-1.1 Done (owner attestation; original written-record ACs superseded, not checked); TASK-29, TASK-14.3, TASK-14.5, TASK-14.6 Done as owner-waived (original physical ACs reworded to explicit waivers; labels owner-waived); TASK-15 Done as engineering scope only; TASK-1.8 canceled and archived, dependency removed from TASK-1.7.
Kept open: TASK-1, 1.2, 1.3 (now also depends on TASK-103), 1.4, 1.6, 1.7, TASK-54 (retitled to triage the four failing Duo-simulator tests; hardware ACs waived), TASK-65, TASK-65.1, TASK-95 (no release action; Mac delivery unresolved per committed records), TASK-34 and TASK-63 (Post-v1), TASK-96 tree.
New follow-ups (searched first, none duplicated): TASK-103 aligns scripts/check-release-permission.mjs and its self-test with the owner attestation; the executable gate and permission-record table are unchanged, so the deploy-web workflow still fails closed and deployment stays technically blocked until TASK-103. TASK-104 tracks the recurring duplicate GitHub mirror issues; TASK-83 is Done and the root fix is external (djensenius/backlog-sync#114), so no GitHub or backlog-sync change was made.
Milestones: added m-2 Engineering complete (TASK-103, 104, 54, 65, 65.1); renamed m-0 to Release qualification and delivery (TASK-1 tree, TASK-95); m-1 Post-v1 (TASK-34, 35, 63, Advanced work). Backlog has no re-parent command, so existing parent IDs were preserved. The m-0 description text predates the decisions and the CLI cannot edit it; docs/release/readiness.md supersedes it. TASK-96, 96.2, 96.10 were not assigned a milestone and TASK-96.1/96.9/96.20 were not touched: they are active on their own branches/worktrees, so assign the TASK-96 tree after those branches reconcile. TASK-96.20 draft PR #1434 remains policy-blocked; nothing was retried, rephrased or worked around.
Docs: new docs/release/readiness.md (linked from README) plus dated supersession notes in content-licensing, owner-gates, release-checklist, accessibility, the three watch testing docs, web-deploy and app-store submission-notes. Historical text and the permission-record table were left intact; scripts, tests, workflows and app source are unchanged. README and licensing text still call the repository private while GitHub reports it public (TASK-1.7); that is flagged, not changed.
Checks: pnpm check:links passed; git diff --check passed; backlog doctor reported no duplicate IDs, self-dependencies or cycles; milestone and task readback done; node scripts/check-release-permission.mjs --self-test passed and the real checker still exits 1 (unchanged fail-closed gate). No Apple suites, builds, uploads, deployments, App Store Connect or credential access, visibility changes, history rewrites or GitHub metadata changes. AC #4 stays unchecked: independent review and the normal PR workflow are coordinator steps not yet done.

Independent review 2026-12-13 of 381b83681f903a88839d2ed6272485757a8ba0d5: APPROVE WITH NOTES. Fixes in this round (docs and CLI-managed Backlog only; no executable gate, app, test or workflow change; no release action):
- Medium: the content-licensing banner now supersedes only the pending/awaiting-reply/proof wording, the canceled history-purge and waived manual requirements and stale "private" statements. Decision 2A, the public-release gate, the official-sheet exclusion from public/default builds and the unchanged checker are stated as still in force. TASK-103 was extended to reconcile the attestation with the gate prose, the "Release review status" field and decision 2A through an explicit owner decision, without asking the owner for new proof and without inferring reference-sheet or public-distribution authorization; TASK-1.7 now also depends on it. Readiness has a row for the remaining gate engineering and release-review action.
- Low: release-checklist scope/history items are marked owner-accepted risk (TASK-1.6 AC #4 disposition) and the stale "still private" item is marked superseded; decision-1 status set to accepted via the CLI; readiness no longer says dependencies are unchanged; a prominent AC-renumbering map was added to readiness with pointers from the affected docs and per-task notes; TASK-14.5 gained criterion #7 preserving the Reduce Motion / no-flashing-beacon / stop-on-exit product policy, and TASK-105 tracks the real automated coverage gap (a source grep found no watch Reduce Motion handling or test); README no longer asserts the repository is private and AGENTS.md has one narrow dated bullet that keeps every upload, distribution, audit and no-network rule; epic-style parents (label epic) are TASK-1, 11, 65 and 96, with m-2 described as a milestone, not an epic; TASK-96, 96.2 and 96.10 moved to m-2 while TASK-96.1, 96.9 and 96.20 (active branches) were not touched and are mapped to the engineering stage in readiness for assignment on integration.
- CLI capability verified: task edit has no parent option and milestone commands cannot edit a description, so the natural hierarchy is kept and the stale m-0 description is superseded by its title and docs/release/readiness.md. decision edit supports status, so that was done through the CLI.
No build, upload, ASC or credential access; no newer-build claims. AC #4 stays unchecked: coordinator review of this round, PR and CI remain.

Coordinator 2026-12-13: final independent review APPROVE WITH NOTES on 23d1703708551481642388c7a082eed076739744; every committed-diff page was reviewed (9/9), no high or medium findings remain. Reviewed implementation delivered as PR #1454: https://github.com/djensenius/canadian-ham/pull/1454. Nonblocking notes: TASK-103 explicitly owns the transitional gate-prose contradiction; minor Markdown delimiter/source-citation polish remains. Worker checks were worktree checks: coordinator base-to-head git diff --check additionally reports a CLI-generated blank line at EOF in decision-1. This is a whitespace-only CLI serialization note, not a false clean committed-diff claim; no direct Backlog file edit was made. CI and Copilot review are still required before merge. No Apple suites or release actions performed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reconciled tracking with the owner decisions of 2026-12-13 (decision-1): OWNER ATTESTATION of ISED permission (no reference, date or scope recorded), HISTORY PURGE CANCELED (history kept), MANUAL ACCEPTANCE WAIVED (not performed). Closed TASK-1.1, 29, 14.3, 14.5, 14.6 and 15 with explicit owner-waived or engineering-only dispositions, canceled and archived TASK-1.8, and kept the release umbrella, RC pass, TASK-1.7, TASK-54 simulator failures, TASK-65/65.1 timeouts and TASK-95 open. Added TASK-103 (reconcile the unchanged release-permission gate; deployment stays technically blocked until then) and TASK-104 (external mirror-duplicate recurrence). Organized three milestones, engineering first, and added docs/release/readiness.md plus dated supersession notes. Validation: link check, diff check, backlog doctor and readbacks; no Apple suites. Pending: independent review and PR delivery (AC #4).

Final reviewed result also includes TASK-105 (preserved watch accessibility policy coverage gap), the accepted decision status, epic labels, TASK-96/main leaf engineering milestone assignments, explicit dependency changes and the AC-renumbering map. PR #1454 delivers the independently approved branch; normal CI/Copilot merge gates remain. Committed-diff whitespace check notes a CLI-generated decision-file EOF blank line.
<!-- SECTION:FINAL_SUMMARY:END -->
