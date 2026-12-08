---
id: TASK-96.1
title: 'Lesson clarity and structure: M1 regulations and policies'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:14Z'
updated_date: '2026-12-08T03:07:56Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 180000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m1-regulations-policies and the original text in its quizzes (QZ-L-001-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m1-regulations-policies is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review all six M1 lessons and index against teaching guide, rubric and B-001 bank answers (including true statements inside NOT-correct items).
2. Fix unclear wording, jargon-before-definition (PEP/SSB/final RF stage), misleading headings and gaps; split overloaded tables where it reduces load; move misplaced paragraphs (for example mock-exam rehearsal into exam-day section).
3. Keep L-001-01 headings and round count stable (Apple UI tests pin Round 1 of 4 and its anchors).
4. Where a section is split or renamed, update the quiz round (sectionAnchor + EN/FR title) and hint lessonLink anchors only; no hint/explanation prose edits.
5. Review round titles EN/FR (NBSP before colon) for changed sections; conceptChecks stay empty per M1 policy.
6. Run typecheck, test, check:schemas, import:check, check:links, check:hints, check:figures, coverage/quizzes/originality and swift test in packages/content-swift.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Main changes per lesson:
- L-001-01: intro previews the five parts; authority intro explains Act -> Regulations and standards (RBR-4); qualifications table split with a ### 'Exam fees, examiners and accommodations' subtable and clearer accommodation wording; records intro tightened; trust section split into transmission rules and enforcement steps, adding suspension grounds (B-001-003-005) and the occupant's duty to give information (B-001-003-006); 'ISED publishes the sheet'; mock-exam rehearsal moved into the exam-aids section; objective updated.
- L-001-02: 'Both sides need authority' now holds only B-001-005 work-for-others rows (clearer Advanced row); new '## Reference facts: Amateur permission covers only the amateur service' holds B-001-006 rows plus RBR-4 compliance and maintenance to ISED performance standards (B-001-006-005); special-work definition is a bulleted list; courtesy row added (B-001-007-003).
- L-001-03: grammatical harmful-interference definition; life-safety intro names the three situations; interference exception restated plainly and moved next to own-distress row; message-handling intro explains the two separate rules.
- L-001-04: matrix intro defines DC input, PEP, SSB and carrier power before the numbers; output and RF-exposure verification rows merged; section renamed 'Reference facts: Repeaters and signal quality' with a repeater row and clearer intro.
- L-001-05: visit-arrangements table split into 'Visitors operating in Canada' and 'Canadians operating abroad' with a clearer intro.
- L-001-06: defines land-use authority and proponent; federal-authority row first; antenna-change row teaches B-001-023-001 true duties; limit-quantities row lists E/H field strength (own units), induced and contact currents, SAR (B-001-024-008/010).
- index.md: learner-facing module intro.
- Quizzes: QZ-L-001-02 gains a round 2 for the new section (5 rounds); QZ-L-001-04 round 5 renamed; all 25 M1 FR round titles use U+00A0 before ':' and ISED 'compétences' wording; conceptChecks remain [] (M1 policy).
- Anchors: reference-facts-both-sides-need-authority (B-001-006 only) -> reference-facts-amateur-permission-covers-only-the-amateur-service; reference-facts-automatic-signals-still-need-clean-control -> reference-facts-repeaters-and-signal-quality. Updated quizzes, 14 hint lessonLinks, m1-principles.test.ts mapping, docs/lesson-review/m1-principles-taught-facts.md; no explanations/apps/web references. Apple UI test FR title literal updated to U+00A0.

Checks (commit 934cd154 content): pnpm typecheck pass; pnpm test pass (250/250, 23/23, 127/127, 283/283); pnpm check:schemas 61 pass 0 fail; pnpm import:check exit 0; check:links OK; check:hints 984 files; check:figures pass (39 SVG); lesson coverage 100/100; check:quizzes 37 files/521 refs; check:explanations 984/984; check:lesson-originality:all 0 issues, 0 stale allowlist; swift test content-swift 27 tests 0 failures. xbuild iOS (iPhone 17; iPhone 17 Pro sim not installed) -only-testing CanadianHamExamToolsUITests testM1QuizRoundsFrenchLargestTypeLightAndFullAccessibilityAudits passed (226 s) and testM1QuizRoundsLightAndFullAccessibilityAudits passed (189 s). Facts checked against questions.json B-001-003-005/006, 005-001, 006-005/006, 007-003, 011-010, 017/018/019, 023-001, 024-008/010.

Reopened after internal review REQUEST CHANGES on 0e8820d7: legacy anchor aliases, Act/standards relationship consistency with figure, taught-facts doc section refs, QZ-L-001-02 round-flow test coverage.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Deeper clarity and structure pass over all six M1 lessons and index. Split L-001-02's authority section so service-scope facts have their own section and quiz round; renamed L-001-04's last section to 'Repeaters and signal quality'; split crowded tables (L-001-01 exam arrangements and enforcement, L-001-05 visit arrangements); defined power quantities, land-use authority and proponent before use; taught missing true facts from bank options (suspension grounds, occupant duty, RBR-4 compliance and maintenance, courtesy, siting duties, Safety Code 6 quantities). FR round titles now use U+00A0 before ':' and ISED 'compétences'. All anchors updated in quizzes, hints, tests and the M1 taught-facts audit; Apple UI test literal updated and the targeted M1 round UI tests pass. Risks: QZ-L-001-02 now has 5 rounds (saved in-progress round state for that quiz may reset); full iOS suite left for the merge batch.
<!-- SECTION:FINAL_SUMMARY:END -->
