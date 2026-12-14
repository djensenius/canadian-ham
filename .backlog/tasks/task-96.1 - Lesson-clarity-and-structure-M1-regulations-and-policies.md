---
id: TASK-96.1
title: 'Lesson clarity and structure: M1 regulations and policies'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:14Z'
updated_date: '2026-12-14T14:45:51Z'
labels:
  - content
milestone: m-2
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
- [x] #1 Every lesson in content/lessons/m1-regulations-policies is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review all six M1 lessons and index against teaching guide, rubric and B-001 bank answers (including true statements inside NOT-correct items).
2. Fix unclear wording, jargon-before-definition (PEP/SSB/final RF stage), misleading headings and gaps; split overloaded tables where it reduces load; move misplaced paragraphs (for example mock-exam rehearsal into exam-day section).
3. Keep L-001-01 headings and round count stable (Apple UI tests pin Round 1 of 4 and its anchors).
4. Where a section is split or renamed, update the quiz round (sectionAnchor + EN/FR title) and hint lessonLink anchors only; no hint/explanation prose edits.
5. Review round titles EN/FR (NBSP before colon) for changed sections; conceptChecks stay empty per M1 policy.
6. Run typecheck, test, check:schemas, import:check, check:links, check:hints, check:figures, coverage/quizzes/originality and swift test in packages/content-swift.

Integration maintenance (2026-12-13): 7. Normal merge of current main dc3cfe78e93541f4a2405335e6a2434928599e8c into this branch (no rebase/force-push). 8. In B-001-019-004/005/006 hints keep main's TASK-96.2.1 neutral single-level hint and singleLevelReason, taking only this task's renamed lessonLink.sectionAnchor; keep main's About/status and TASK-96.2.2 rationale changes and this task's M1 lesson/quiz/test changes unchanged. 9. Verify preservation and anchors, rerun typecheck, pnpm test, schemas, import, links, hints, figures, coverage, quizzes, explanations, originality, build:web + URL/CSP audit and content-swift swift test. Apple figure/M1 audits and the full iOS merge-batch suite stay pending gates, not rerun here.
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

Review fixes (commit b100cf01):
1. Legacy anchor: only one heading anchor was retired (L-001-04 reference-facts-automatic-signals-still-need-clean-control; L-001-02's both-sides anchor still exists, L-001-01's new ### adds an anchor). Apple has no persisted/inbound section routes (LearnRoute is not persisted; anchors come only from current hints and a test launch argument), so the alias lives in the web router: apps/web/src/data/lessons.ts legacyLessonSectionAnchors + resolveLessonSectionAnchor, used for currentLessonAnchor in App.tsx. No raw HTML in Markdown. Tests: data/lessons.test.ts (alias targets are live headings, retired keys are not) and App.test.tsx old-hash-focuses-renamed-heading (verified it fails without the resolver).
2. L-001-01 authority intro now describes top-down layers (Act -> Regulations, which define the service and require ISED operating standards -> RBR-4 -> certificate and call sign), matching the stacked figure and its text equivalent; basis: Radiocommunication Regulations amateur conditions reflected in B-001-006-005 options (comply with RBR-4, maintain to ISED performance standards). Figure unchanged.
3. docs/lesson-review/m1-principles-taught-facts.md: the six 'Amateur service boundaries' baseline rows now point to reference-facts-amateur-permission-covers-only-the-amateur-service.
4. App.test.tsx adds a QZ-L-001-02 walk: checks round 1 = six B-001-005 items and round 2 = six B-001-006 items with headings/checkpoints, leaves mid-round 2 to L-001-01 and resumes at the same question, completes any review round and submits exactly one attempt covering all 40 official IDs.
Checks: pnpm typecheck pass; pnpm test first run had 1 failure in an unchanged timing test (App accessibility and flows > announces timer start, pause, and resume) under host load average ~208; it passed alone and the full web suite rerun passed 287/287 (flaky, unrelated); other pnpm test packages 250/250, 23/23, 127/127. Targeted new web tests 4/4. pnpm build:web pass; web audit:urls 'dist URL and CSP audit passed'; check:schemas 61/0; import:check exit 0; check:links OK; check:hints 984; check:figures pass; coverage 100/100; quizzes 521 refs; originality 0 issues/0 stale; swift test content-swift 27 tests 0 failures.
Blocked: M1 figure plan (CanadianHamLessonFiguresUITests testModule1LessonFiguresLightPart1/Part1NextLesson/Part2/Part3/Part4/Part4NextLesson and testModule1LessonFigureDarkSample) is triggered because all six M1 lesson Markdown files with figure directives changed (directive blocks unchanged). scripts/run-figure-plan-quiet.sh hard-codes 'iPhone 17 Pro', which is not installed on this host (only 'iPhone 17' exists), and host load averages were 208-311 so the quiet gate would not start anyway. Not run; did not create simulators or edit the script.

Review round 2 fixes (eb5be760c0135fc61d183e43b812c3c766165b4d): (1) Verified Radiocommunication Act s. 5(2) on laws-lois.justice.gc.ca: (b) written notice plus a reasonable opportunity to make representations for contravention/misrepresentation; (c) written notice only for unpaid fees or interest; consent route in (a). L-001-01 enforcement row now states this; taught-facts doc updated. B-001-003-005 keyed answer unaffected. (2) Web: LessonPage section-focus effect now also depends on the raw route hash (targetFocusKey), so history moves between the legacy L-001-04 alias and its current anchor refocus the section after route focus moves to main. New App tests cover back/forward between old and current hashes and a same-lesson hint jump from the old link; both fail without the fix and pass with it. Checks: pnpm typecheck, check:schemas (2071 targets), import:check, check:links, check:hints (984), check:figures, lesson coverage 100/100, originality 0 issues, check:quizzes 37 files, build:web + audit:urls passed, content-swift swift test 27 tests 0 failures. pnpm test: first run had 1 failure in the unrelated 'keeps helped state across the lesson link in review-later mode' (1097 ms waitFor timeout at load avg ~170); it passed alone 3/3 and on full reruns (web 289/289, pnpm test exit 0). Treated as flaky under load, not clean evidence. Figure-plan audit still blocked; status stays In Progress.

Review round 3 fix (45c353bdcfdd9d42cbcb09614741851e8017468d): re-verified Radiocommunication Act s. 5(2)(c) on laws-lois.justice.gc.ca (written notice without representations 'where the holder has failed to comply with a request to pay fees or interest due under paragraph 6(1)(l)'). L-001-01 suspension row now says written notice alone suffices if the holder has not paid fees or interest after a request to pay; consent exception kept; taught-facts doc matched. Checks: lesson coverage 100/100, originality 0 issues, check:quizzes 37 files, check:links verified, check:schemas 2071 targets, m1-principles test 10 pass 0 fail, content-swift swift test 27 tests 0 failures. Figure audit still blocked; status stays In Progress.

M1 quiet figure plan: dark sample 222.995s, light part 1 209.992s, part 2 189.096s, part 3 200.911s, part 4 192.071s and next lesson 188.990s passed. Part 1 next lesson failed with accessibilityAudit Code=-56 after 207.002s and passed isolated in 226.006s; cause unproven, tracked #1257. First run peak load 319.27/151.56/85.45; artifacts canadian-ham-figures-20261208T051957Z/ and 20261208T054636Z/. Earlier web timer and lesson-link tests failed then passed and are tracked in task issue #1263, not clean first-pass evidence. Full iOS suite remains required in the Apple merge batch.

Integration maintenance 2026-12-13: merged current main dc3cfe78e93541f4a2405335e6a2434928599e8c into task branch (from 9e2fd796077155481bde84047fbf4c532a7d9218) with a normal merge commit 61009808567836fd16f783f531f50013c83a9966; no rebase, reset or force-push. Git auto-merged all paths with no textual conflicts. Overlapping paths: content/hints/b-001/b-001-019-004/005/006.json and apps/web/src/App.test.tsx. Each 019 hint equals main (TASK-96.2.1 / PR #1473 neutral single-level hint and non-null singleLevelReason) in every field except lessonLink.sectionAnchor = reference-facts-repeaters-and-signal-quality from this task. App.test.tsx carries main's added lines and this task's M1 legacy-anchor/history/split-round tests verbatim (hunk-level diff comparison against both sides). Every other branch path equals the branch blob; every non-branch path equals main (content/explanations incl. PR #1476 rationales 007-007/013-006/022-005 and 019-004/006, content/sources, content/generated, content/reference-sheet, scripts, apps/apple/CanadianHam incl. AboutView/Localizable.xcstrings, apps/web/src/lib/i18n.ts). The 14 relinked M1 hints and all 25 QZ-L-001 round anchors resolve via lessonReaderHeadingAnchors; the retired L-001-04 anchor appears only in the web alias and its tests. No authored copy edited; pnpm-lock.yaml unchanged (no install). Checks on merge commit: pnpm typecheck pass; pnpm test exit 0 (content-tools 253/253, morse 23/23, calculator 127/127, web 320/320; first run, no failures); check:schemas 61/61; import:check exit 0; check:links OK; check:hints 984; check:figures pass (39 SVG); lesson coverage 100/100; check:quizzes 37 files/521 refs; check:explanations 984/984; originality 0 issues/0 stale; build:web pass; audit:urls dist URL and CSP audit passed; content-swift swift test 27 tests 0 failures (ContentLibraryTests, MarkdownLessonContentTests). Not run here: xbuild, M1 figure plan, M1 round audits and any Apple suite. The earlier Part1NextLesson accessibilityAudit Code=-56 result (#1257) and the full iOS merge-batch suite remain open gates; this merge is not merge qualification and Node/Darwin package checks do not cover them. Status set back to In Progress (milestone m-2 Engineering complete) while those gates are pending.

Coordinator integration review APPROVE WITH NOTES on61c82501fab1f14ca16149ddd21f8682345baa10: all7main-relative and36incremental diffpages/log/showoutputs read. Normalmerge preserved M1authoredchanges/mainAbout/guards/banks/explanations and1473neutral019004/005/006hintbodies/reasons withONLYintendednewanchor. Node/content/Darwin27checks passed, noApple invocation. Cross-reference rootTASK65: oldd765batch alsofailedM1FrenchLargestLight/DarkfirstauditCode56 withunproven cause, oneassociationwith1472; laterqualifiedreducedbatchespass theseunchangedtests butdonoteraseoldfailure. This branch changesM1roundtitleliteral/quiztitles, so judgefutureautomatedresultsagainstbothfigure andround-audithistory, notmanualQA. Originalfiguretimeoutstillopen; fullbatch+requiredfigureplan notcleared. TaskInProgress/allhistoricalACstates preserved; no parentfullreview/1434work.

Fresh owner-authorized integratedM1/M5 qualification cf95ef4c ran full48figureplan once:46PASS2Code56FAIL0SKIP; STOPPED, no subsequentfullplatforms. Failed M5LightPart3NextLesson(L00504changed)93.264s andM6LightPart1NextLesson(L00602unchanged)141.291s; historicM1Part1NextLesson/M5LightPart4 passedthisrunonly. No causality/fix/mergeclaim; helper/testplan/sourceunchanged andbudgetconsumed. Static/web/Darwin27passed; actualApple4fullsuites NOTRUN, Watch/titleplansnotaffected. Source/code review sound, resultreview REQUEST CHANGES forfailedgate, no newretry/sourcefix/exceptionauthorized. Task65.1.1 recordscompleteartifacts; manualQA remainsnonblockingengineeringbutautomatedgateNOTwaived.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Deeper clarity and structure pass over all six M1 lessons and index. Split L-001-02's authority section so service-scope facts have their own section and quiz round; renamed L-001-04's last section to 'Repeaters and signal quality'; split crowded tables (L-001-01 exam arrangements and enforcement, L-001-05 visit arrangements); defined power quantities, land-use authority and proponent before use; taught missing true facts from bank options (suspension grounds, occupant duty, RBR-4 compliance and maintenance, courtesy, siting duties, Safety Code 6 quantities). FR round titles now use U+00A0 before ':' and ISED 'compétences'. All anchors updated in quizzes, hints, tests and the M1 taught-facts audit; Apple UI test literal updated and the targeted M1 round UI tests pass. Risks: QZ-L-001-02 now has 5 rounds (saved in-progress round state for that quiz may reset); full iOS suite left for the merge batch.

Integrationmaintenance2026-12-14: normalmergecurrentmain61009808 andindependentpreservationreviewpassed. Feature/copyworkstillimplemented, automatedfigure/merge-batchgatesremainopen; Node/Darwin success isnotCode56fix ormergeclearance. No manual/device/legal/RC/releaseapprovalclaimed.
<!-- SECTION:FINAL_SUMMARY:END -->
