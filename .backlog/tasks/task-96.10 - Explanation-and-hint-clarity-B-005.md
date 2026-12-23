---
id: TASK-96.10
title: 'Explanation and hint clarity: B-005'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:35Z'
updated_date: '2026-12-15T00:21:36Z'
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

Hint implementation commit c30b595b615ea00633b804084f0beb8b239f17b0 (base e1d81ca6): 21 content/hints/b-005 files only; no explanations/banks/questions/options/lessons/anchors/metadata/tests changed. Coverage: all 142 B-005 IDs (B-005-001-001..B-005-013-010) reviewed via audit 89ec337d plus independent revalidation of the 4 disclosures and 18 colon occurrences against actual EN/FR stems/options/keys. Held PR1472 explanation IDs B-005-001-011, B-005-009-006, B-005-011-003, B-005-011-010 are excluded and unqualified; held worktree/branch not touched; none of those four hint files changed; explanations unchanged. Disclosures: 003-007 (voltage/current) and 003-008 (volts/amperes) were pure recall, formula and operand named in both hints -> neutral one-level topic pointer + specific singleLevelReason. 008-001 stem already gives ratio 2, H2 was a lookup of the answer row -> one-level (H1 kept) + reason. 008-007 had a real (ratio then doublings) method, so kept two levels: H1 kept, H2 replaced with the accepted recall-dB-per-doubling/count-doublings method (no value, no step count, no row lookup); not mechanically collapsed. Colon: 18 ASCII-space-before-colon occurrences in 17 files -> U+00A0 only (006-007 punctuation only; completed 96.10.2 hints 008-003/009/010 untouched). 001-010 hints[0].fr grand->grande. Not changed (out of scope, noted): 001-010 hints[1].fr has an ASCII space before '?', which docs/french-style.md says to avoid. Checks (all exit 0; private logs in /Users/david/.pi/agent/sessions/--Users-david-Developer-canadian-ham--/subagent-artifacts/outputs/f24f00b4-945d-424b-8e75-0fac332e29fa/logs): check:hints (984 files), check:hints:self-test, check:explanations, check:schemas, import:check, check:links, check:coverage, check:quizzes, typecheck, pnpm test (content-tools 253, morse 23, calculator 127, web 321 passed), build:web, web audit:urls, macOS swift test packages/content-swift 27/27. No Apple xbuild/xcodebuild/simulators/figures. Remaining: independent review, CI/Copilot, and one serialized iOS/macOS/tvOS/visionOS merge-batch (hint resources; watch bundles none; no figure/title/string plans) with B001 PR1490. TASK-96.10 stays In Progress: held explanations and Apple qualification pending; ACs unchecked.
<!-- SECTION:NOTES:END -->
