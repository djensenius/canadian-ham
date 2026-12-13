---
id: TASK-96.2.1
title: Remove answer-revealing detail from three B-001 recall hints
status: Done
assignee:
  - '@worker'
created_date: '2026-12-13T15:06:11Z'
updated_date: '2026-12-13T22:40:53Z'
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
- [x] #1 For the three identified IDs, hints in EN/FR are equivalent neutral recall pointers that neither name/paraphrase the correct option nor eliminate options; use a justified single-level ladder where another hint would reveal the answer.
- [x] #2 Where useful, the non-clipping/100-percent modulation rationale is retained or added only in the two original post-answer explanations; official text, quoted options, IDs, indices, source banks, and all lesson links/anchors remain unchanged.
- [x] #3 Hints/explanations/schema/import/link and relevant tests pass, including macOS content-swift tests required for hint changes; exact changed fields and EN/FR equivalence are independently reviewed.
- [x] #4 The parent M1/full-review dependency and normal CI/Copilot/affected-platform merge-batch gates remain, manual QA is nonblocking, and no original audit/test is weakened or bypassed.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify B-001-019-004/005/006 questions, all four options, current hints, explanations, and README self-test.
2. Replace each hint ladder with one neutral EN/FR level-1 topic pointer (no option naming, paraphrase, or elimination) plus the standard B-001 pure-recall singleLevelReason; keep id/questionId/bankId/status/lessonLink/referenceSheetSection/licenseClass byte-identical.
3. Add the 100%/envelope-just-reaches-zero/no-clipping rationale only to the "Why the correct answer is right" paragraph of the 019-004 and 019-006 explanations; keep distractor quotes, citations and body.fr null unchanged.
4. Verify outside-field identity by script, run self-test against all four options in EN/FR, then run check:hints (+self-test), check:explanations, check:schemas, import:check, check:links, content-tools tests, typecheck, pnpm test, build:web/URL audit as appropriate, and macOS swift test for packages/content-swift.
5. Record notes incl. parent TASK-96.2/96.1 integration caution; commit on task branch; leave review/CI/batch ACs unchecked.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementation commit c2bbdb3f11b2a6d6838a5d09a95034cc1923833d (content only; Backlog metadata commits are separate).

Changed fields only:
- content/hints/b-001/b-001-019-004.json and -006.json: hints 2 levels -> 1. New level 1 EN "Review the modulation requirements that apply to voice transmissions from amateur stations." / FR "Revoyez les exigences de modulation qui s’appliquent aux émissions vocales des stations de radioamateur." Added singleLevelReason.
- content/hints/b-001/b-001-019-005.json: hints 2 levels -> 1. New level 1 EN "Review the general technical requirements for amateur stations." / FR "Revoyez les exigences techniques générales des stations de radioamateur." Added singleLevelReason.
- singleLevelReason in all three is the README-endorsed B-001 shape already used by 162 B-001 files: "Pure recall: any content hint identifies or eliminates an option; topic pointer and lesson link only." It is valid because the previous Hint 2 (and the 004/006 Hint 1 envelope-cutoff wording) named the frequency measurement or defined the 100% non-clipping depth. Any useful second hint would identify or eliminate an option.
- content/explanations/b-001/b-001-019-004.json and -006.json: only the "Why the correct answer is right" paragraph gained the reason. At 100% the RF envelope low points just reach zero; driving harder clips the envelope, distorting speech and spreading energy into nearby channels. This matches the L-001-04 Overmodulation/Voice modulation rows.

Self-test, checked against all four actual options:
- 004 (100/75/50/90) and 006 (100/90/75/50): the pointer names no value, limit, direction, ceiling or full-depth idea.
- 005 (Frequency/RF power/SWR/Modulation): the pointer contains none of those terms or synonyms, and no measure/band/location wording.
- EN and FR are equivalent.
- The FR text has no colon or percent sign, so no U+00A0 is needed. It uses the U+2019 apostrophe, consistent with neighbouring files.

A node script verified that every hint field other than hints/singleLevelReason is JSON-identical to base: id, questionId, bankId, status, lessonLink, referenceSheetSection and licenseClass. In the explanation files, every field except body.en is identical, body.fr stays null, and in body.en only the correct-answer paragraph changed. The distractor notes and their official quoted options are unchanged. The lessonLink lines do not appear in any diff hunk. 019-005 explanation unchanged.

Checks, all exit 0:
- pnpm install --frozen-lockfile --offline (no lockfile change)
- pnpm check:hints (984 files)
- pnpm check:hints:self-test
- check:explanations (984 files, 2952 notes)
- pnpm check:schemas
- pnpm import:check
- pnpm check:links
- check-lesson-coverage (100/100)
- pnpm typecheck
- pnpm test (content-tools 253, web 314, others pass)
- pnpm build:web plus the official-sheet gate
- web audit:urls (dist URL and CSP audit passed)
- DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer swift test --package-path packages/content-swift: 27 XCTest passed, 0 failed, including MarkdownLessonContentTests (Darwin renderer)

No xbuild, simulator, or full Apple suite was run. Full affected-platform qualification joins the approved merge batch with the About fix and the four B-005 fixes.

Parent integration caution: when TASK-96.2 / TASK-96.1 (PR #1282) relinks B-001-019-004/005/006 lessonLink.sectionAnchor (expected reference-facts-repeaters-and-signal-quality), change only the anchor. Preserve this branch's non-revealing single-level hints body and singleLevelReason; do not reintroduce the old level-2 entries from either side of a merge. The parent worktree was not edited. Parent dependency on TASK-96.1 and the full B-001 review remain open.

Independent review APPROVE WITH NOTES on df41a11d3bf4abf4175c6a59ed9e049647fa7f1d: whole2-page diff, all5 content-commit pages and official options checked. EN/FR pointers neutral, no answer/elimination, approved single-level reason; exact fields/quotes/links preserved. Optional topic-word echo and implicit AM context are accepted Basic-level wording consistent with existing guidance; no new bank text or generalization claimed. Node/content validators and macOS content-swift27XCTest (including10Darwin renderer tests) passed. AC3 now supported. AC4 remains pending CI/Copilot and one approved five-platform merge batch with AboutPR1468 and B005PR1472; no manual QA prerequisite. Future M1 integration must preserve these hint bodies/reasons while updating only the three lessonLink anchors.

Coordinator approved this source for frozen three-PR batch d765f744bc40b2ec9212df921c55434785b47130 (About1468, B0051472, this1473), all exact-head CI/Copilot green. Full five-platform suites once; Darwin content-swift27XCTest already passed. No figure/title scope change or manual QA gate. Future M1 parent integration preserves neutral single-level body/reason when taking new anchors.

Frozen batch d765f744bc40b2ec9212df921c55434785b47130 failed iOS default qualification: xbuild exit65,428 total=423passed+2failed+3existing source-level skips; all222 unit tests passed. Failures are unchanged CanadianHamExamToolsUITests/testM1QuizRoundsFrenchLargestTypeDarkAndFullAccessibilityAudits (43.998s) and Light counterpart (43.906s), both first-round accessibility audit Code=-56 Audit failed to complete in time. No new exception/skip/retry; cause is not established as baseline or regression. macOS/tvOS/visionOS/watchOS full lanes NOT RUN after stop. Pre-Apple combined web/content/static/localization checks and macOS content-swift27XCTest all passed. Complete428 per-test JSON/Markdown, public xbuild logs/xcresult retained privately under subagent-artifacts/runs/product-batch-20261213. Independent evidence review approved accurate failure record, NOT merge qualification. AC4 stays unchecked and merges held; coordinator is isolating cause with targeted baseline analysis per merge-batch policy, not repeating the full suite or waiving automated failures. Owned iOS simulator removed, post-list equals baseline; DD/results preserved for diagnosis.

This source joins reduced About+Hints batch2fd7b615670c3ef68c5d8c4cf4637d2f94e86206; B005PR1472 held provisionally, not blamed as causal. Untested4fullplatforms first, then one iOS requalification on changed batch under normal policy, with unchanged fulltest/audit selection and no manualQA prerequisite. AC4 stays unchecked until valid complete automated results.

QUALIFYING reduced batch2fd7b615 (1468+1473 only,1472 absent) passed all5fullplatforms: macOS226,tvOS26,visionOS19,watchOS56 passes; iOS425passes/3existing skips/0fail.755leafresults reconcile; independent evidence review no high/medium, all4diffpages/sourcepins/per-platformresults checked. Fullresults/durations/commands/xcresults retained privately; everyidentifier/status in PRbody. Noaudit/test/plan/exception/skipchanges ormanualQA gate. Originalfailedthree-PR batch preserved; no1472 causalproof. Code unchanged from approved headb7318b78; later tasknotes only. AC4 now supported; merge in order1468then1473, parentfullreview/M1anchorworkstillopen.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Fixed three independent B001recall hint leaks with neutral single-level EN/FR pointers and approvedreason; preserved modulation reasoning onlyafteranswer in2originalexplanations. Officialquotes/metadata/indices/frnull/links/anchors unchanged, parentM1/fullreviewnotclaimedDone. Content/web/schema/importchecks and macOScontent-swift27tests passed; internalreview/currentheadCopilotCI approved. Qualifyingreduced1468+1473 batchpassed all5fullplatforms,755total752PASS3unchangedskips; allresultsreviewed. No manual/hardware/legalreleaseclaim. FutureM1merge mustpreserveourhintbody/reasonandtakeonlynewanchors. Noauditweakening/releaseactions.
<!-- SECTION:FINAL_SUMMARY:END -->
