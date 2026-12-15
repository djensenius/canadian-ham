---
id: TASK-96.10
title: 'Explanation and hint clarity: B-005'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:35Z'
updated_date: '2026-12-15T00:18:51Z'
labels:
  - content
milestone: m-2
dependencies:
  - TASK-96.9
parent_task_id: TASK-96
ordinal: 189000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-005) and hints (content/hints/b-005) for B-005 for clarity. This depends on the M5 basic electronics lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-005 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-005 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Reuse complete read-only audit89ec337d of all142 B005 pairs and M5 anchors on current main e1d81ca6; revalidate each hint finding against actual EN/FR official question/options and binding hint self-test. 2. Fix only four confirmed hint answer disclosures,18 French colon occurrences and one agreement typo, preserving completed precision hints and every ID/link/metadata/official question/explanation/lesson. Useful method hints stay two-level where the learner genuinely applies a method; pure recall may use neutral one-level pointers with specific reasons. 3. Record all142 coverage and explicitly exclude held PR1472 explanation IDs001011/009006/011003/011010; no held rationale edits or implicit parent completion. 4. Run relevant content tests/checks, web build+URL/CSP audit and Darwin content-swift tests; no Apple app suites in implementation. 5. Independent full-diff review and CI/Copilot, then combine only approved exact pins with B001 PR1490 in one serialized four-platform merge batch. No figure/title/watch suite for hint-only resources unless actual target scope changes; no automatic retries or release action.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Full read-only B005 audit142/142 artifact /Users/david/.pi/agent/sessions/--Users-david-Developer-canadian-ham--/subagent-artifacts/outputs/89ec337d-7f62-41a6-b68e-c7cafb9b2284/task-96.10-full-b005-audit.md. Reports four hint disclosures003007/003008/008001/008007,18 ASCII-space-before-colon field occurrences and one French agreement typo001010. No independent explanation edit assigned. HeldPR1472/TASK96.10.1 explanation IDs B005001011,009006,011003,011010 remain excluded/unqualified; do not transplant held source or mark fullparentDone from this hint work. Existing completed96.10.2 precision wording stays except scoped punctuation. Authoring worker must independently verify findings and method-vs-recall classification; this audit is not app-test qualification.
<!-- SECTION:NOTES:END -->
