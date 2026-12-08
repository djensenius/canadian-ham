---
id: TASK-96.19
title: Web UI string clarity (EN/FR)
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:41:07Z'
updated_date: '2026-12-08T06:44:11Z'
labels:
  - web
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 198000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review original web UI text (apps/web/src/lib/i18n.ts and component literals) for clarity and consistency. Official ISED text stays verbatim.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 All English and French web UI strings are reviewed; unclear, inconsistent or awkward wording is fixed and terms match the Apple app
- [x] #2 French follows docs/french-style.md
- [x] #3 pnpm typecheck, pnpm test and pnpm build:web pass, and the URL/CSP audit passes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Audit every EN/FR entry in apps/web/src/lib/i18n.ts plus literals in main.tsx, App.tsx, components and morse sections against docs/french-style.md and Apple Localizable.xcstrings terms.
2. Fix unclear/awkward wording, developer jargon (route, bundled, Leitner, sourceIndex), French grammar/NBSP gaps and 0/1/many plurals with small en/fr plural helpers; keep keys, interpolation arguments, official ISED text, legal footer/attribution English fallback and persisted values unchanged.
3. Correct referenceSheetNote/aboutReferenceSheetSource: RIC-1 s7.2 permits the Basic sheet but does not promise it is provided; keep licensing/distribution sentence.
4. Localize the startup Suspense fallback via a small startup-language helper (stored override, else browser locales) and add a localized summary (with lang=en details in French) for import validation errors without changing validator semantics.
5. Update affected tests and add focused i18n/startup tests; validation deferred until the coordinator says the quiet figure runner has finished.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Writing phase complete (validation NOT run: quiet M1 figure runner active; coordinator will authorize checks). Audited all EN/FR i18n catalogue strings screen by screen (Home/readiness, Learn/modules/lessons/lesson quizzes, Practice, Mock exam/results/timer, Advanced, Reference sheet, Exam day, Morse, Settings/import/reset, About, PWA status, error boundary, startup fallback). Changes: corrected the reference-sheet claim (RIC-1 s.7.2 permits, does not guarantee provision) in referenceSheetNote and aboutReferenceSheetSource, EN/FR, licensing sentence unchanged; EN/FR plural helpers for 0/1/many counts; FR NBSP fixes; Apple-aligned FR terms; Advanced-specific pass-ready readiness copy; localized invalid-import summary with English validator details marked lang=en in French; localized startup loading fallback (startupLanguage.ts); FR zoom percent NBSP; french-style.md plural rule and glossary rows. Legal attribution/footer English fallback and official ISED text untouched. Planned checks: pnpm typecheck; vitest for i18n.test.ts, startupLanguage.test.ts, ReferenceSheetTool.test.tsx, App.test.tsx; pnpm test; pnpm build:web plus URL/CSP audit. Follow-ups (out of scope): Apple Localizable.xcstrings repeats the 'ISED provides/you are given the reference sheet' claim; progressStore import validator messages remain English; morseAudio diagnostics are English inside FR messages; ExplanationPanel sourceIndex fallback label.

Validation (after quiet runner ended), on fix commit 4e2470893b0ad2fc913bd5c9c29bd6bbef041950: initial targeted run, App.test.tsx 2 failed | 127 passed (FR lesson-quiz checkpoint light/dark): getByText(t(...)) string matcher kept the new FR no-break spaces while Testing Library normalized DOM text; fixed test to match exact textContent (catalogue unchanged). Initial pnpm typecheck failed with 'tsc: command not found' (worktree deps not linked); pnpm install --frozen-lockfile --offline reported up to date, no lockfile change. Final: vitest i18n/startupLanguage/ReferenceSheetTool 3 files, 16 tests passed; App.test.tsx 129 passed; pnpm typecheck exit 0; pnpm test exit 0 (content-tools 250 pass, 23 + 127 pass, web 19 files 295 tests pass); pnpm build:web exit 0 (reference-sheet gate passed); audit:urls passed. No Apple lanes (no Apple files changed). Awaiting review.

Review fixes (P2 x2) in 4f76d54025bf16ab80718c8c58d0bd388d2408de: (1) Advanced not-enough-data readiness copy (advancedReadinessNotEnoughCopy EN/FR) no longer promises Honours; Basic unchanged. (2) Malformed/unreadable JSON import shows localized importUnreadable summary plus a localized 'browser detail' label with the raw browser diagnostic in a span lang="" (language unknown); removed the now-unused errorImportJson key; validator details keep span lang=en in FR. No confirmation, no data change (tested). Checks: focused vitest i18n.test.ts + App.test.tsx 2 files 142 passed; pnpm typecheck exit 0; pnpm test exit 0 (250 pass/0 skipped; 23 passed; 127 pass/0 skipped; web 19 files 302 passed); pnpm build:web exit 0; audit:urls passed. No Apple lanes.

PR #1291 Copilot finding: morseDiffFailMark EN grammar fixed in 539030299941e4a4347eb9c6c1173d9a6b9fb578 ('more than 5 errors result in a score below the required 100%'); FR already grammatical, unchanged; regression assertion added. Checks: pnpm --filter @canadian-ham/web exec vitest run src/lib/i18n.test.ts src/morse/copyExam -> 1 file, 8 tests passed (no copyExam test files exist); pnpm --filter @canadian-ham/web typecheck exit 0. No Apple lanes.

Finalization evidence (head 273e491d67c797f872dc8db30b4ca01ed977ab63). AC1: all EN/FR web strings audited screen by screen (see writing-phase note); web FR terms aligned to Apple Localizable.xcstrings terms; Apple-side terminology harmonization lives in the separate, internally reviewed branch task-96.18-apple-ui-clarity (coordinator-reported; not re-verified here, no Apple files changed on this branch). AC2: French style per docs/french-style.md verified by i18n.test.ts (NBSP before : and % across all static FR strings, 0/1 singular plurals, existing French Morse term checks, legal English fallback parity), passing in the runs below. AC3: on code commit 4f76d54025bf16ab80718c8c58d0bd388d2408de (task-record head 553a79827d6f81ba8167b7485c1182bc1ce892c5): pnpm typecheck exit 0; pnpm test exit 0 (250 pass/0 skipped; 23 passed; 127 pass/0 skipped; web 19 files 302 tests passed); pnpm build:web exit 0 (reference-sheet gate passed); pnpm --filter @canadian-ham/web audit:urls 'dist URL and CSP audit passed.' After that head, only 539030299941e4a4347eb9c6c1173d9a6b9fb578 changed code: one-line EN morseDiffFailMark wording plus a bilingual regression assertion; on it ran pnpm --filter @canadian-ham/web exec vitest run src/lib/i18n.test.ts src/morse/copyExam (1 file, 8 tests passed) and pnpm --filter @canadian-ham/web typecheck (exit 0). Full pnpm test, build:web and URL/CSP audit were not rerun on 5390302/273e491. GitHub current-head gates for PR #1291 (Copilot review on current head, CI) remain pending and were not verified here.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed all English and French web UI text (i18n catalogue, App/main/component literals, startup fallback) for clarity and consistency, aligning French terms with the Apple app. Corrected the reference-sheet claim (RIC-1 s.7.2 permits the Basic sheet; it is not promised to be supplied) without changing licensing text; added 0/1/many plurals, French no-break spacing and docs/french-style.md plural/glossary rules; gave Advanced its own readiness copy with no Honours promise; localized the startup loading message and invalid/unreadable import summaries while keeping diagnostics (validator details lang=en in French, browser details lang unknown) and import safety unchanged; fixed Morse fail-mark grammar. Official ISED text and the English legal fallback are unchanged. Verification: pnpm typecheck, pnpm test (web 302 tests), pnpm build:web and URL/CSP audit passed on code commit 4f76d540; the later one-line Morse wording commit 5390302 passed focused i18n tests and web typecheck only. PR #1291 current-head GitHub gates remain pending. Follow-ups (not created): Apple xcstrings reference-sheet claim if not covered by task-96.18; English progressStore validator and morseAudio diagnostics; sourceIndex fallback label.
<!-- SECTION:FINAL_SUMMARY:END -->
