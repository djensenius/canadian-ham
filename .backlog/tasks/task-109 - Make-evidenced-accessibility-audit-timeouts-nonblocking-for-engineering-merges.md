---
id: TASK-109
title: Make evidenced accessibility-audit timeouts nonblocking for engineering merges
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-14T19:45:47Z'
updated_date: '2026-12-14T19:49:07Z'
labels: []
milestone: m-2
dependencies: []
priority: high
type: chore
ordinal: 212000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner explicitly approved changing engineering-only merge policy: retain all audit tests and separate plans, record XCTest accessibility-audit Code=-56 timeouts as unresolved/nonblocking engineering validation, and keep actual accessibility findings, all other automated failures, incomplete results, and final release qualification blocking. This replaces prior engineering stop/merge requirements only for fully evidenced audit timeouts. It is not test deletion, a test-pass claim, a catch/retry handler, blanket quarantine or release/upload/deployment authorization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A dated accepted owner decision and AGENTS/testing guidance specify the exact engineering-only Code=-56 timeout disposition; tests/plans/audit calls/assertions remain unchanged and results remain failures, not passes.
- [ ] #2 Qualification reviews require complete expected-test reconciliation and every failure to be an evidenced XCTest accessibility-audit domain Code=-56 timeout; actual findings, other failures/crashes, missing/truncated results and unknown diagnostics remain blocking.
- [ ] #3 Release-candidate/accessibility/manual/legal/distribution gates remain distinct and uncleared; no automatic retry, new skip/exception, test deletion, upload/deployment/workflow or visibility/history action occurs.
- [ ] #4 Existing M1/M5 qualification evidence is reassessed honestly under the new engineering policy, keeping 46-pass/2-timeout figure results and still-unrun platform suites explicit; no source PR is prematurely marked merged/qualified.
- [ ] #5 Documentation/Backlog validation and independent policy review pass; approved policy is delivered by normal CI/Copilot PR workflow and completed owned resources are safely cleaned.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the policy seams and existing public figure results; record the dated accepted owner decision through Backlog CLI.
2. Amend only current testing/merge and release/accessibility guidance, preserving historical results and all executable tests/plans.
3. Append the existing-run engineering reassessment and four-lane pending plan to validation tasks without replacing criteria or branch-owned snapshots.
4. Run links, Backlog doctor, readback and diff checks; check only evidenced TASK-109 AC1–4, leave AC5 and task In Progress for independent review/PR, and commit locally.
<!-- SECTION:PLAN:END -->
