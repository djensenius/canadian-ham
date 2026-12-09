---
id: TASK-96.6
title: 'Explanation and hint clarity: B-003'
status: In Progress
assignee:
  - '@copilot'
created_date: '2026-12-08T02:40:26Z'
updated_date: '2026-12-09T15:14:23Z'
labels:
  - content
dependencies:
  - TASK-96.5
parent_task_id: TASK-96
ordinal: 185000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-003) and hints (content/hints/b-003) for B-003 for clarity. This depends on the M3 station practice and safety lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-003 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-003 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review every B-003 explanation and bilingual hint against questions, current lesson anchors, and content guidance; preserve official text. 2. Correct clarity, accuracy, equivalence and leakage issues without translating explanations. 3. Verify links, focused content checks, required suites and diff; record evidence and remaining mapping risk.
<!-- SECTION:PLAN:END -->
