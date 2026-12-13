---
id: TASK-96.2.1
title: Remove answer-revealing detail from three B-001 recall hints
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T15:06:11Z'
updated_date: '2026-12-13T15:08:35Z'
labels:
  - content
  - hints
milestone: m-2
dependencies: []
parent_task_id: TASK-96.2
priority: medium
type: bug
ordinal: 209000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Read-only TASK-96.2 discovery identified answer-revealing second-level hints for B-001-019-004, B-001-019-005 and B-001-019-006. Fix only those current-main hint ladders and preserve useful modulation reasoning in the original post-answer explanations. No new M1 lesson wording or anchor is required; existing lessonLink fields must remain untouched. Parent TASK-96.2 retains its dependency on TASK-96.1 for the full review and final anchor reconciliation. This independent hint-policy bugfix does not claim the parent review complete.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 For the three identified IDs, hints in EN/FR are equivalent neutral recall pointers that neither name/paraphrase the correct option nor eliminate options; use a justified single-level ladder where another hint would reveal the answer.
- [ ] #2 Where useful, the non-clipping/100-percent modulation rationale is retained or added only in the two original post-answer explanations; official text, quoted options, IDs, indices, source banks, and all lesson links/anchors remain unchanged.
- [ ] #3 Hints/explanations/schema/import/link and relevant tests pass, including macOS content-swift tests required for hint changes; exact changed fields and EN/FR equivalence are independently reviewed.
- [ ] #4 The parent M1/full-review dependency and normal CI/Copilot/affected-platform merge-batch gates remain, manual QA is nonblocking, and no original audit/test is weakened or bypassed.
<!-- AC:END -->
