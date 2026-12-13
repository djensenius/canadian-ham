---
id: TASK-96.2.1
title: Remove answer-revealing detail from three B-001 recall hints
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T15:06:11Z'
updated_date: '2026-12-13T15:09:31Z'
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify B-001-019-004/005/006 questions, all four options, current hints, explanations, and README self-test.
2. Replace each hint ladder with one neutral EN/FR level-1 topic pointer (no option naming, paraphrase, or elimination) plus the standard B-001 pure-recall singleLevelReason; keep id/questionId/bankId/status/lessonLink/referenceSheetSection/licenseClass byte-identical.
3. Add the 100%/envelope-just-reaches-zero/no-clipping rationale only to the "Why the correct answer is right" paragraph of the 019-004 and 019-006 explanations; keep distractor quotes, citations and body.fr null unchanged.
4. Verify outside-field identity by script, run self-test against all four options in EN/FR, then run check:hints (+self-test), check:explanations, check:schemas, import:check, check:links, content-tools tests, typecheck, pnpm test, build:web/URL audit as appropriate, and macOS swift test for packages/content-swift.
5. Record notes incl. parent TASK-96.2/96.1 integration caution; commit on task branch; leave review/CI/batch ACs unchecked.
<!-- SECTION:PLAN:END -->
