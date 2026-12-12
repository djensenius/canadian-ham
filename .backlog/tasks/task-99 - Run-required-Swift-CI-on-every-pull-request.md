---
id: TASK-99
title: Run required Swift CI on every pull request
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T13:22:17Z'
updated_date: '2026-12-12T13:23:47Z'
labels:
  - ci
dependencies: []
references:
  - https://github.com/djensenius/canadian-ham/pull/1094
  - https://github.com/djensenius/canadian-ham/pull/1292
priority: high
type: bug
ordinal: 201000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Main requires Swift package tests to succeed. CI currently skips that job on npm-only and Backlog-only changes, so otherwise mergeable work cannot satisfy the gate. Run the existing four real tests on every PR after successful change classification, without weakening the check, changing branch protection, or affecting the separate Node/content fast path.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every PR with successful change classification schedules the existing Swift package tests, regardless of paths; a failed classification still blocks downstream testing.
- [ ] #2 The current four Swift test commands, job/check name, PR and push triggers, and Node/content Backlog-only fast path are preserved; README describes the new check.
- [ ] #3 Workflow lint and Test guard pass, and the prerequisite PR runs and passes each of the four real Swift test steps on its exact head.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Make Swift package tests depend on classification success, not on changed paths; remove the obsolete path output.
2. Clarify the existing CI quickstart wording and validate the actual classifier, job, and lint. Preserve the required check and its real test commands.
3. Deliver the small prerequisite and rerun the affected PRs on the fixed workflow.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Source eb98bbea0b7d2b72e08727dd79fbe369b44f131c removes only the obsolete Swift path predicate/output and updates the README so every successful classification runs the four existing Linux Swift tests. Local actionlint 1.7.12, diff check and base Test guard self-test/candidate check passed. The actual classifier passed 8 cases: Backlog-only, Backlog-only newline name, npm-only, Apple, empty diff, push, bad base and bad head. Invalid refs exited 128 with no outputs; Node/content outputs remained correct and the four Swift commands are unchanged. Remote test steps and exact-head reviews pending. No Apple suites for this workflow-only change.
<!-- SECTION:NOTES:END -->
