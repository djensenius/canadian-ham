---
id: TASK-110
title: Isolate the macOS unit-test host from existing app progress
status: To Do
assignee: []
created_date: '2026-12-14T23:19:40Z'
labels:
  - apple
  - testing
  - privacy
milestone: m-2
dependencies: []
priority: medium
type: chore
ordinal: 213000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Independent M1/M5 engineering qualification review noted the documented macOS unit-test command launches the host app against the developer existing sandbox Progress.store before XCTest cases. The pre-existing unknown-model migration warning also occurred in earlier qualified runs; lesson changes do not modify storage code. Prevent future unit-test host launches from touching existing user progress by designing isolated test-owned storage. No personal store content, deletion/reset, schema alteration or claim that existing progress is corrupt is authorized by this task.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A focused test-host storage design uses test-owned temporary/in-memory state without changing normal app storage, importing personal progress, or weakening migration tests.
- [ ] #2 Automated coverage verifies the test host cannot open/write/delete the normal sandbox progress store during unit runs, while production startup and existing migration fixtures remain intact.
- [ ] #3 Relevant targeted macOS checks pass with private fixture data only, and existing personal data/archives/symbols are untouched; no full-suite run or cleanup is performed merely to erase a startup warning.
<!-- AC:END -->
