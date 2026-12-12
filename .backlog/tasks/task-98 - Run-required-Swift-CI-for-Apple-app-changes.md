---
id: TASK-98
title: Run required Swift CI for Apple app changes
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T04:29:52Z'
updated_date: '2026-12-12T04:30:19Z'
labels:
  - ci
  - apple
dependencies: []
references:
  - https://github.com/djensenius/canadian-ham/pull/1292
type: bug
ordinal: 200000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Apple app-only changes currently skip Swift package tests even though main requires the job. On #1292 (b4b15e60881d1065d8b676e17958a44f9fb9aa4e), CI run 48013457406 skipped it. Native targets link these Swift packages. Make app changes run the real test job rather than weakening or bypassing the required check. Keep this prerequisite separate from UI copy.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 An apps/apple change, including a nested file deletion or rename, enables the existing Swift package test job; existing triggers keep working.
- [ ] #2 Web-only and Backlog-only classification stays unchanged; all existing Swift commands, job and branch rules remain in force.
- [ ] #3 Actionlint and tests of the actual classifier pass, and the prerequisite PR runs all four Swift test steps successfully on its exact head.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add apps/apple/* to the existing Swift package path case in CI; leave the job, triggers, and all other paths unchanged.
2. Run actionlint, exercise the YAML classifier against isolated synthetic Git commits, and check the diff.
3. Record the local evidence and leave AC3 open for all four Swift test steps on the exact PR head.
<!-- SECTION:PLAN:END -->
