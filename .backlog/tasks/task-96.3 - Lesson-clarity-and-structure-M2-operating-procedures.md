---
id: TASK-96.3
title: 'Lesson clarity and structure: M2 operating procedures'
status: Done
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:19Z'
updated_date: '2026-12-08T18:37:22Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 182000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m2-operating-procedures and the original text in its quizzes (QZ-L-002-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every lesson in content/lessons/m2-operating-procedures is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review index.md and L-002-01..04 against teaching-guide, rubric and bank coverage; list confusing sentences, compressed rules, undefined jargon, ordering and missing steps.
2. Rewrite only where it helps learners; keep every existing heading (and anchor) so hints, quizzes and explanations stay valid; keep Try-it counts/answers and faded-practice structure; leave figure directives and illustration briefs unchanged.
3. Verify safety/regulatory claims (distress/urgency/safety ladder, great-circle long path, offsets, UTC) against the active bank and authoritative sources (ITU RR, ISED RIC-3); do not invent rules.
4. Review QZ-L-002-01..04-A concept checks (EN; FR is null throughout M2 and adding translations is out of scope) and fix unclear prompts/feedback, keeping official IDs and correct answers.
5. Run focused content checks (coverage, quizzes, originality, explanations, links, hints, figures, schemas, import, watch alphabet, faded-practice and try-it tests), swift test in packages/content-swift, pnpm typecheck and pnpm test.
6. Record per-lesson notes and the figure-plan selections triggered (lesson Markdown with figure directives changed); leave In Progress until the coordinator runs the figure plan.

Owner decision 2026-12-08 supersedes step 4: translate all missing French original concept-check prompts, choices, feedback and explanations in QZ-L-002-01..04-A from this branch’s final English, preserving correctness and official text. Verify completeness and run focused quiz/schema and affected tests; preserve fallback coverage.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Content commit f7d66f98e4711bae2c9107aff9dd940aea54defa. No headings renamed: every hint/quiz/explanation anchor unchanged. Figure directives, illustration briefs, Try-it counts/answers and faded-practice blocks unchanged.
Per lesson:
- index.md: replaced author-facing 'Teach ...' sentence with a learner-facing module intro.
- L-002-01: split repeater paragraph into relay/input-output/offset steps; defined offset direction (positive/negative); defined access tone before CTCSS and explained sub-audible; moved 'before calling' setup after the terms it uses; gave frequency coordination a purpose sentence; explained how to check a direct path on the input (reverse function) and why a quiet repeater input is still unsafe for simplex; defined 'over', time-out timer purpose; distress break-in contrasted with ordinary join; fixed wrong 'next lesson' pointer (priority traffic is L-002-03, not L-002-02); defined 10-codes; reordered directed-call vs CQ explanation and clarified repeater use; turned tuner-adjust rule into numbered steps; defined dummy load and net; split propagation/power advice.
- L-002-02: defined CW plainly; reordered QRL? (define, send, listen, act); DE now taught as 'from'; reason-first speed advice; clarified K vs R; explained full break-in; RST parts as a list; explained why voice has no tone digit; S-meter and 'S9 plus' explained; repeater report reasoning clarified; 6 dB/S-unit power model split into three steps with conditions; Q-signal definition and question-mark rule clarified; noted Q signals are Morse-origin.
- L-002-03: replaced compressed distress/emergency/urgency paragraph with a three-level priority table plus a note that the middle level is named urgent, urgency or emergency (consistent with bank B-002-008-002/-010 and French 'message d'urgence'; ITU Radio Regulations order distress > urgency > safety); distress signals in their own paragraph; break-in procedure written from the caller's and the routine station's viewpoints; defined 'maintaining a watch'; record-keeping as a list; outage/battery paragraphs reordered with units defined.
- L-002-04: defined QSL card; log fields as a list; Canadian optional-log wording; explained 4 vs 6 character locators and that a locator is not a bearing; defined bearing; defined great circle and short/long path before the reciprocal rule; UTC conversion as numbered steps (Canadian zones are UTC minus); clarified CHU/WWV/WWVH use.
- Try-it intros now say 'before you reveal each answer' (answers are hidden).
Quizzes (EN; FR is null for all M2 concept checks, so no FR text was present to review; translating is out of scope): QZ-L-002-01-A C1 prompt split into short sentences; C3 prompt clarified. QZ-L-002-03-A C1 prompt ('relay stations', 'next station in the relay chain'), correct choice and its feedback clarified. QZ-L-002-04-A C2 reciprocal-distractor feedback now describes reciprocal as half a turn from the same centre (as for long path), removing the reversed-path ambiguity. QZ-L-002-02-A reviewed, no change needed. Official IDs 44/33/11/11 unchanged.
Checks (all pass): check-lesson-coverage 100/100; check-quizzes 37 files, 521 official refs, 92 concept checks; check-lesson-originality --all 0 issues, 0 stale; check-explanations 984/984; faded-practice + try-it tests 78/78; pnpm check:hints 984 files; pnpm check:figures 39 SVG/39 refs in sync; pnpm check:links; pnpm check:schemas 61 pass; pnpm import:check verified; pnpm test:watch-alphabet-reference 26/26; pnpm typecheck exit 0; pnpm test exit 0 (250, 23, 127, 283 tests pass); swift test packages/content-swift 27 XCTest pass incl. MarkdownLessonContentTests. Originality checker flagged two intermediate drafts (numeric reuse with B-002-001-011 and B-002-006-008); both were reworded before commit, no allowlist change.
Blocked: figure plan not run. All four M2 lessons contain figure directives, so CanadianHamLessonFiguresUITests (M2 specs L-002-01..04) via scripts/run-figure-plan-quiet.sh is required; coordinator to schedule when simulator/load gate clears.

Figure selections triggered (not run; gate blocked): CanadianHamUITests/CanadianHamLessonFiguresUITests/testModule2LessonFiguresLightPart1, testModule2LessonFiguresLightPart1NextLesson, testModule2LessonFiguresLightPart2, testModule2LessonFiguresLightPart2NextLesson, testModule2LessonFigureDarkSample, via scripts/run-figure-plan-quiet.sh on iOS. Ohm's-law figure audits are not affected (no M5 change).

Review fix (P2): L-002-03 'Match the priority to the danger' no longer treats emergency as universally equal to urgency. Table row is now 'Urgent'; text scopes the distress > emergency > safety ranking to the Basic exam (B-002-008-010 answer 'an emergency message'; B-002-008-002 'Urgent'; FR bank 'message d'urgence'; official text unchanged) and notes that other systems use emergency differently. Source checked: ARRL FSD-218 (1/04) defines NTS EMERGENCY precedence as 'any message having life and death urgency'. ITU Radio Regulations order distress > urgency > safety (from reference knowledge; not fetched). Life-threatening calls still come first; MAYDAY/SOS guidance and figure/text equivalent unchanged and consistent. Content commit made after this check run: originality --all 0 issues/0 stale; coverage 100/100; quizzes 37/521/92; faded+try-it 78/78; check:figures 39/39 in sync; check:hints 984; check:links pass; explanations 984/984; swift test content-swift 27 pass incl. MarkdownLessonContentTests. Figure plan still pending (same Module2 selections).

Owner explicitly chose to add the missing French original quiz translations; previous statements that translation was out of scope are superseded. The M2 figure plan passed all five selected audits on 2026-12-08; full per-test evidence is recorded on PR #1283. French translations and their validation remain pending.

Owner-approved French translations completed and reviewed for all M2 original concept checks; the completeness regression verifies required French fields. On head 282fc9ccab82571b5fc5a4947049bf356f220bb4, pnpm typecheck/test (284 web tests), check:schemas, import:check, check:links, check:hints, check:figures, build:web, and URL/CSP audit passed; content-swift macOS 27 tests passed. Vite emitted its existing chunk-size warning. All five M2 figure audits passed; per-test results are in PR #1283. Apple French quiz rendering was independently exercised by the M5 real-bundled French quiz accessibility tests; no full Apple suite is required for this content/web-test-only change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Improved clarity and teaching flow across all M2 lessons and concept checks, preserved official question text and existing anchors, and translated the original French quiz text. Reviewed content accuracy and tested all required content, web and macOS renderer checks plus targeted iOS figure audits; details and per-test results are recorded in PR #1283. Existing Vite chunk-size warning remains.
<!-- SECTION:FINAL_SUMMARY:END -->
