---
id: TASK-96.16
title: 'Explanation and hint clarity: B-008'
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:51Z'
updated_date: '2026-12-09T14:53:19Z'
labels:
  - content
dependencies:
  - TASK-96.15
parent_task_id: TASK-96
ordinal: 195000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-008) and hints (content/hints/b-008) for B-008 for clarity. This depends on the M8 interference and suppression lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every explanation in content/explanations/b-008 is reviewed and clarified where needed without changing quoted official answer text
- [x] #2 Every hint in content/hints/b-008 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [x] #3 Explanation and hint lesson links match the current lesson anchors
- [x] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Dump all 55 B-008 questions (EN/FR stems and choices), explanations and hints; read L-008-01 and L-008-02 in full.
2. Review each subsection (001, 002, 005 against L-008-01; 003, 004 against L-008-02): clarify correct-answer teaching and make every distractor note technically accurate, keeping quoted official choice text, sourceIndex format and citations unchanged.
3. Review every hint against all four choices in EN and FR (single and combined levels); rewrite leaking hints or reduce them to neutral single-level pointers with singleLevelReason; verify lesson anchors teach the topic and French typography.
4. Focus items: B-008-001-010, B-008-005-009, B-008-004-010, out-of-band vs spurious wording (keep B-008-004-004 pinned phrases).
5. Run check:explanations, check:hints, check:schemas, check:links, import:check, originality, typecheck and pnpm test; no Apple/xbuild/swift runs.
6. Commit with required trailers and record results in notes.

7. Address reviewer findings for 004-006 keying speed and clicks, 002-009 speaker-lead RF pickup, and 001-011 intermodulation and filtering; preserve official quotations and run focused checks.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision (relayed by coordinator 2026-12-08): B-001 and B-003 to B-008 explanations remain English-only with the existing fallback (body.fr null) for now; hints must stay equivalent in EN and FR.

Content commit 99b3999662d84f643cc84b8685d0f32a03991e8e: 54 explanations revised (B-008-004-004 unchanged; wording pinned by lesson-faded-practice.test.ts; all body.fr stay null per owner decision) and 12 hints revised (001-010, 002-005, 002-007, 003-004, 003-011, 004-005, 004-006, 004-008 FR typography, 004-007, 004-010, 005-009 adds ref wavelength-dipole-length; 004-004 anchor -> spurious-emissions-and-intermodulation). Checks: check:explanations --category B-008 55/55, 165 notes; check:hints --category B-008 --require-complete 55 files pass; check:hints 984 pass; hints self-test passed; check:schemas pass 61 fail 0; check:links ok; import:check exit 0; lesson-originality:all issues 0; coverage 100/100; typecheck pass (after pnpm install --frozen-lockfile in fresh worktree); pnpm test exit 0 (251+23+127+306 pass, 0 fail); git diff --check clean; FR NBSP scan clean. Not run: Apple/xbuild/swift test (coordinator suite active). Human review still needed for subtle leakage and bilingual equivalence. Note: some lesson-link headings name answers (003-009, 002-001/008/010/011, 005-005/006), left unchanged as out of scope.

Review round 1 (internal reviewer on 3732a50f): fixed in 0337470dc177e7752dc2914e4083ccf55237b7ef. (1) 004-005/004-007 hints now single-level neutral pointers with singleLevelReason; removed whole-number multiplier/ratio method that identified harmonic option. (2) 004-004 explanation no longer infers modulation origin from proximity; states stem gives only the location, spurious products can be close, out-of-band is the term for that region; pinned test in lesson-faded-practice.test.ts updated (fallback fr null kept, still guards umbrella/spurious-excludes-OOB wording, now also rejects the removed claim). (3) 001-006 spurious note acknowledges transmitters can mix separate signals; 003-001 distinguishes single-signal harmonics from intermodulation and notes both are spurious emissions when transmitted outside necessary bandwidth. (4) 005-007 band-reject note qualified: notch is a narrow band-reject response. (5) 004-010 crystal note: not physically impossible, but frequency unspecified; band harmonic is the calculable intended answer. Checks: lesson-faded-practice test 62/62 pass; check-explanations B-008 55/55, 165 notes; all 984; check-hints B-008 --require-complete pass; self-test pass; check:hints, check:schemas (61 pass 0 fail), check:links, import:check, typecheck, pnpm test (251+23+127+306 pass) all exit 0; originality issues 0; git diff --check clean. No Apple/xbuild/swift test run (iOS train active).

Review round 2 (re-review on 5bac5f4b): fixed in 08a9473c9ef80ba9a045f707bbb59340106f2c35. 004-004 now states out-of-band is the intended ISED exam answer for the stem's wording and that location alone does not establish cause or classification (ITU: OOB results from modulation and is excluded from spurious; spurious includes harmonics, parasitics, IM and conversion products); removed both categorical 'region = out-of-band' phrases; distractor notes no longer claim distance decides. 003-001 and 001-006 now state OOB spectral regrowth from the modulated signal is excluded from spurious. Pinned test updated: asserts intended-exam-answer and location-alone qualification, rejects the removed categorical phrases, keeps fr null. Checks: lesson-faded-practice 62/62; check-explanations B-008 55/55, 165 notes, all 984; check-hints B-008 --require-complete pass; check:schemas (61/0), check:hints, check:links, import:check, typecheck, pnpm test (251+23+127+306 pass) exit 0; git diff --check clean. No Apple/xbuild/swift test.

Review round 3 (APPROVE WITH NOTES on 7bf7b1ce, low finding): restored test assertion that 004-004 defines out-of-band emission as energy immediately outside the necessary bandwidth resulting from the modulation or keying process, in 62a7b9bcba5c27d58b49cc6ee7d49fc930301aa0 (test-only; no source text change). Checks: lesson-faded-practice 62/62 pass; check-explanations B-008 55/55, 165 notes; check-hints B-008 --require-complete pass; pnpm typecheck exit 0; git diff --check clean. No Apple/xbuild/swift test.

Final verification at source head cfc99a258adf91dc3922c67868f714b564e845b2: coordinator reports internal reviewer APPROVE on this head; owner chose English-only explanations with existing fallback and equivalent bilingual hints. B-008 explanation checker: 55 files, 55 references, 165 per-choice notes, 55/55 present; hint checker: 55 files/55 questions with completeness enabled. The checkers validate quoted choices, lesson citations and hint anchors; no official source, generated bank or fixture files changed. pnpm check:hints: 984 files/984 questions; pnpm check:schemas: 61 passed, 0 failed (2071 validation targets); pnpm check:links: Markdown relative links verified; pnpm test: content-tools 251 passed/0 failed, Morse 23 passed, calculator 127 passed/0 failed, web 306 passed, plus script self-tests passed. git diff --check passed. Coordinator independently ran DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer swift test --package-path ../canadian-ham-task-96.16/packages/content-swift: 27 passed, including 10 Darwin renderer tests. No Apple build or suite run by this worker. Previously noted answer-bearing lesson headings remain out of scope; the web hint link uses a generic label before opening the lesson.

Reviewer d8f4368a-02ce-408f-a4f2-cdeb72a6a384 requests changes on b12ffde4f33511308216751c62d60fb852e713a6: qualify keying speed versus clicks, RF pickup versus lead length/routing/resonance, and nonlinear receiver mixing versus the effect of input filtering. Reopened pending fix and re-review.

Review fixes committed as 9cef4970e068171a101ef860c294e6821c715990: qualified keying speed and clicks, lead pickup and resonance, and receiver intermodulation/filtering. B-008 explanation checker: 55 files, 55 references, 165 notes, 55/55 present. Focused explanation validator tests: 16 passed, 0 failed. Comparison against b12ffde4f33511308216751c62d60fb852e713a6 confirmed all choice quotations, French null fallback, and citations unchanged in the three files; git diff --check passed. No Apple suites run. Blocked on commit metadata: both requested trailer lines appear in the source commit message, but a blank line separates them, so git interpret-trailers --parse recognizes only Copilot-Session, not Co-authored-by. History was not rewritten. Leave In Progress for reviewer and coordinator to decide how to handle metadata.

Final re-review: coordinator reports reviewer APPROVE on 9a087208ff46c57d2fdf1b80675bec6106f32af3 after the three teaching corrections, with independent B-008 explanation validation and 16 focused tests passing. Verification at that head: B-008 explanations 55/55, 55 references, 165 notes; focused explanation tests 16 passed, 0 failed; pnpm check:hints 984 files/984 questions; pnpm check:schemas 61 passed, 0 failed, 2071 validation targets; pnpm check:links verified; pnpm test content-tools 251 passed/0 failed, Morse 23 passed, calculator 127 passed/0 failed, web 306 passed, script self-tests passed; git diff --check clean. Earlier coordinator macOS content-swift result retained: 27 passed including 10 Darwin renderer tests. No Apple app suites run. Source commit 9cef4970e068171a101ef860c294e6821c715990 contains both requested attribution lines, but Git parses only Copilot-Session as a trailer because they are separated by a blank line; no history rewritten.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed B-008 explanations and equivalent bilingual hints, retained English-only explanation fallback and official quotations, aligned lesson references, and corrected the three reviewer-identified teaching inaccuracies. Reviewer approved head 9a087208ff46c57d2fdf1b80675bec6106f32af3. B-008 explanation validation, focused tests and all required hint/schema/link/test checks passed; coordinator reported macOS content-swift 27 passed including 10 Darwin renderer tests. Some linked lesson headings name answers after opening; unchanged and out of scope. Source commit trailer parsing limitation is recorded in the notes.
<!-- SECTION:FINAL_SUMMARY:END -->
