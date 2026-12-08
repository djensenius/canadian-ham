---
id: TASK-96.17
title: Original reference sheet clarity
status: Done
assignee:
  - '@codex'
created_date: '2026-12-08T02:41:03Z'
updated_date: '2026-12-08T06:56:00Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 196000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original study-aid reference sheet content/reference-sheet/basic.md for clarity, flow and gaps. The official ISED reference sheet (content/reference/official-basic-exam) is out of scope.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 content/reference-sheet/basic.md is reviewed; formulas, units and notes are clear, accurate and follow docs/teaching-guide.md notation
- [x] #2 Any reference-sheet section anchors used by hints or apps still resolve
- [x] #3 pnpm import:check, pnpm check:hints, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review content/reference-sheet/basic.md against docs/teaching-guide.md, the matching lessons and sources (RIC-1 s7.2, SI, IEC 60062 colour code).
2. Keep title, disclaimer, all seven headings (anchors) and checker formula substrings verbatim; edit only notes/labels for clarity: define symbols and units, state applicability limits, reciprocal inversion, dB power-vs-voltage, 143/f is total first cut, prefix case and micro-to-pico gap, colour reading direction and nominal vs tolerance.
3. No checker/test changes unless a check requires it; official sheet untouched.
4. Run pnpm import:check, check:hints, check:links, test, typecheck, check:schemas and the reference-sheet unit tests; no Apple simulator lanes.

5. Review revision: replaced the inaccurate 'exam provides' disclaimer with RIC-1 s7.2 permitted-use wording, updated check-reference-sheet.ts and its tests to enforce it, and updated the coupled iOS UI assertion (exact label predicate after the 128-character query failure). Headings, hint keys and checked formula text are unchanged.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Code commit 0307cf60b2da380e27c2dacab6f7eed726335b69 edits only content/reference-sheet/basic.md: notes that define E, I, R, P, λ and f with their units; where Ohm's law and power apply (DC or purely resistive AC); the parallel reciprocal step and the two-resistor-only limit; dB is a power ratio (10 dB exact, 3 dB approximate, voltage doubling is about +6 dB); 300 / f rounding; 143 / f is the total dipole first cut, not each leg; M/m case and the micro-to-pico gap (nano skipped); resistor reading direction, nominal value versus tolerance, worked 27 kilohm example. Added closed-book note from RIC-1 s7.2 (checked 2026-12-08). Title, disclaimer, all 7 headings (anchors) and the 34 checked formula substrings are unchanged; the official sheet was not touched. Examples were checked against the Basic bank text so they do not repeat it. Checks: import:check (34 entries), check:hints (984 files), check:links, reference-sheet tests 6/6, typecheck, check:schemas 61/61, pnpm test exit 0. No Apple lanes.

Review fix commit b0d1663fc37b4e203a7f0d9dec96c5b7be7f4ed7: disclaimer now follows RIC-1 s7.2 (closed book; only the ISED-approved sheet may be used) instead of claiming the exam provides the sheet. check-reference-sheet.ts requires the new disclaimer and rejects exam-provision claims (2 new focused tests). The iOS UI assertion in verifyMockExamReferenceSheet was updated to the new string; it has not been run (no simulator lanes). The PR body needs a test-guard approval marker, because the guard flags edits to a function containing performAccessibilityAudit and its regex accepts only task-<integer> or an owner decision. Also added: RMS values and average power for resistive AC (not peak), repeated 3 dB steps treated as approximate (1.995, 3.98), and the two-or-more-resistors, each-greater-than-zero condition for the series/parallel checks. Checks: reference-sheet tests 8/8, import:check, check:hints, check:links, typecheck, check:schemas 61/61, pnpm test exit 0.

Targeted iPhone 17 Pro run (coordinator, PR #1290) failed deterministically in both CanadianHamExamToolsUITests/testMockExamOfficialReferenceSheetLightPreservesRunningExam and testMockExamOfficialReferenceSheetDarkPreservesPausedExam at CanadianHamExamToolsUITests.swift:1451. The staticTexts[...] subscript with the 208-character disclaimer raised NSInternalInconsistencyException: XCUIElementQuery identifier queries allow at most 128 characters. Fix commit 956202949fa978b8a1d062de2d9d99cb91374dd6 (assertion-only, owner decision 2026-12-08) queries staticTexts with an exact label == NSPredicate for the full string; audits are unchanged. I checked that the string equals the checker constant and the sheet, and swiftc -parse passes. The test guard passes with the marker Test-guard-approved: owner decision 2026-12-08. Not run yet (quiet figure lane active): both targeted UI tests above.

Targeted iPhone 17 Pro results on head 0050b3fc4bb8c08023f9a252d6c301e817adcc27 (run by the coordinator), with the existing accessibility audits included: CanadianHamExamToolsUITests/testMockExamOfficialReferenceSheetDarkPreservesPausedExam PASSED (222.999 s); CanadianHamExamToolsUITests/testMockExamOfficialReferenceSheetLightPreservesRunningExam PASSED (215.999 s). Result bundle: session files/task-96.17-reference-ui-repair.xcresult. These follow the deterministic NSInternalInconsistencyException failures on the previous head (128-character query limit) and the exact label predicate fix in 956202949fa978b8a1d062de2d9d99cb91374dd6. PR body approval marker: Test-guard-approved: owner decision 2026-12-08. AC verification (read-only, no new runs): git diff 027edfd5..HEAD shows no heading-line changes in basic.md and no changes under content/reference or content/hints; non-Backlog changes are limited to basic.md, check-reference-sheet.ts and its test, and one UI assertion. The pnpm checks (import:check, check:hints, check:links, pnpm test exit 0) ran at b0d1663; later commits change only one Swift UI assertion, and import:check plus the 8/8 reference-sheet tests were rerun at 9562029.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed and clarified the original study-aid sheet (content/reference-sheet/basic.md); the official ISED reference was not touched.

Changes:
- Symbols and units are defined (E, I, R, P, λ, f).
- Ohm's law and power apply to DC or purely resistive AC, using RMS values (P = I x E gives average power, not peak).
- Parallel resistance: take the reciprocal of the summed reciprocals; the two-resistor shortcut is pair-only; the series/parallel sanity checks need two or more resistors, each above zero ohms.
- dB: these are power ratios; 10 dB is exact, 3 dB steps are approximate and the error accumulates; doubling voltage is about +6 dB.
- 300 / f is rounded; 143 / f is the total dipole first cut, not each leg.
- Prefixes: M/m are case-sensitive, and the table skips nano between micro and pico.
- Resistor colour code: reading direction, and nominal value versus tolerance, with a worked example.
- The disclaimer no longer claims the exam provides the sheet; it now follows RIC-1 s7.2 (closed book; only the ISED-approved sheet may be used). check-reference-sheet.ts enforces this, with 2 new focused tests. The coupled iOS UI assertion uses an exact label predicate.

All headings and anchors, hint keys and the 34 checked formula strings are unchanged.

Verification:
- pnpm import:check, check:hints (984 files), check:links, typecheck, check:schemas 61/61 and pnpm test (exit 0) pass.
- Reference-sheet tests: 8/8.
- Test guard passes with "Test-guard-approved: owner decision 2026-12-08".
- iPhone 17 Pro targeted tests on 0050b3fc: testMockExamOfficialReferenceSheetDarkPreservesPausedExam PASSED (222.999 s) and testMockExamOfficialReferenceSheetLightPreservesRunningExam PASSED (215.999 s), audits included. These follow earlier deterministic failures caused by the 128-character query limit.

Pending: the full Apple merge-batch suites (iOS, plus any other platform the coordinator counts as changed) run in the merge train, not here.

Follow-up candidates (not created): the same "exam provides/gives the sheet" claim remains in docs/requirements.md:299/303, StudyViews.swift:1284 with its string-catalogue entry, and apps/apple/README.md:69/71.
<!-- SECTION:FINAL_SUMMARY:END -->
