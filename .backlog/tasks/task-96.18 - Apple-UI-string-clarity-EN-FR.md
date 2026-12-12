---
id: TASK-96.18
title: Apple UI string clarity (EN/FR)
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:41:05Z'
updated_date: '2026-12-12T04:24:29Z'
labels:
  - apple
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 197000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review original Apple UI text (apps/apple/CanadianHam/Resources/Localizable.xcstrings, the watchOS InfoPlist.xcstrings and SwiftUI literals) for clarity and consistency. Official ISED text shown in the app stays verbatim. UI tests may match strings, so changes need targeted UI test runs.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 All English and French UI strings are reviewed; unclear, inconsistent or awkward wording is fixed and terms match the web app
- [ ] #2 French follows docs/french-style.md
- [ ] #3 pnpm check:apple-l10n and node scripts/check-apple-text-sources.ts pass
- [ ] #4 Affected Apple UI tests are updated and pass with targeted xbuild runs; results are recorded in the notes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Audit all 671 Localizable.xcstrings keys (EN source/explicit EN + fr/fr-CA), watchOS InfoPlist.xcstrings and SwiftUI literals on iOS/macOS, watchOS, tvOS and visionOS.
2. Fix the misleading reference-sheet claims (StudyViews/LearnViews/About/tvOS/visionOS): RIC-1 §7.2 permits the approved Basic sheet; it is not promised to be supplied. Harmonize wording with the open web PR (task-96.19).
3. Make surgical copy fixes: jargon (unseen excluded, claims readiness, blocking signal, user-initiated), plural variants (copy-check errors, quiz summary, review seconds), French typography (NBSP before colons), glossary terms (Résultat, Bonne réponse), watch slow-cadence French, Morse fail-rule wording; keep placeholders, plural forms, legal English text, official content and behaviour unchanged.
4. Rename catalogue keys in place where English source changes; keep fr and fr-CA identical.
5. Update directly related exact-string unit/UI tests; run lightweight text-source checks only. Apple xbuild validations stay pending until the coordinator releases the shared lock.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Writing phase committed in 71f78682d8e9a4bf0baec092ea85b0fb4e4c974a. Reviewed all 671 Localizable.xcstrings keys in EN/FR and watchOS InfoPlist.xcstrings (no change). Fixed the reference-sheet wording in StudyViews/LearnViews/About/tvOS/visionOS: RIC-1 7.2 allows the approved Basic sheet; it is not promised. Merged the two Advanced reference-sheet keys into one. Clarified readiness, due review, mock intro, score thresholds, reset/export, outline, no-explanation and Morse fail-rule copy, and added EN/FR plurals for copy-check, review-time and quiz-summary strings. Fixed French NBSPs and terminology (Résultat actuel, Bonne réponse, Zoom avant/arrière, watch Morse and mots/min). Updated exact-string tests and added testClarifiedPluralAndReferenceSheetCopyInEnglishAndFrench. Lightweight checks passed: check-apple-text-sources (self-test and run), git diff --check, catalogue placeholder and fr/fr-CA parity script, and local check-test-guard. Pending (build lock): pnpm check:apple-l10n and targeted iOS, macOS, tvOS, visionOS and watchOS tests.

Follow-up commit d65b8abd2858c35c67e15a30bff3249202bf0bc1. Audited every user-facing literal in CanadianHamTVApp.swift, TVAboutCardText.swift and CanadianHamVisionApp.swift (category grid, practice, hints, answer feedback and labels, lesson, Morse preview, About, and error/empty states) against the catalogue in EN/FR. Localized the tvOS/visionOS PlatformLessonUnavailableError detail (FR: Le contenu de la leçon est indisponible.) and reworded the Morse fail rule to 'more than 5 errors result in a score below the required 100%'. Reviewed the app's LocalizedError types (MorseOutputError, ProgressStoreError, QuestionBankLoadError) and all 25 import-related catalogue strings; left them unchanged so diagnostics stay stable. The French missing-resource string already uses NBSP in the catalogue and tests, so no change was needed (the earlier report was wrong). Not changed: DEBUG-only verbatim hooks, the 'Content library unavailable for testing.' simulation error, and English-only technical details from engine/content package errors (package scope). Checks: text-source self-test and run, git diff --check, catalogue parity (671 keys, bad 0), and local test guard passed. Apple builds and tests still pending.

Review fixes in 1d12bf67185dc6ed0f2eb8db40b1dd98778ec666. (1) Confirmed StudyViews mock submission applies applyPracticeAnswer with -1 for unanswered items: they are saved as incorrect and due immediately. Due card, accessibility label, summary and empty state now say due questions come from saved practice or mock exam progress (EN/FR, plurals kept). Added HintSessionStateTests.testUnansweredMockExamQuestionBecomesDueFromSavedProgress and catalogue assertions. Web PR #1291 has no equivalent 'new questions not included' wording, so nothing to flag there. (2) Confirmed resetPersistentStoreFiles clears the progress and preferences stores, Morse course progress, the active bank, the language preference and the iCloud opt-in, but not MorseTrainerSettings. The recovery text and hint now say saved progress and app preferences, with Morse settings kept. Reset behaviour is unchanged; the Settings reset (which also clears Morse settings) is already accurate. Checks: text-source self-test and run, git diff --check, catalogue parity (671, bad 0), swiftc -parse, and local test guard passed. Apple tests still pending.

Review fixes: verified the progress save paths. Immediate practice saves after each answer (StudyViews ~1024). Review later saves answered questions when 'Submit for review' is pressed (~1040–1054). Mock exam submission saves all questions, with unanswered ones as incorrect (~1764). Lesson quiz submission saves only the official questions that were answered; concept checks are not saved (LearnViews ~1082). The practice summary and its spoken label now use mode-specific text, and the due empty state names lesson quizzes, in EN and FR. Added French catalogue assertions. Other save-related copy checked and still accurate: 'Review complete. Practice progress was saved.', the quiz summary on concept checks, and the course-switch note. Checks: text-source self-test and run, git diff --check, catalogue parity (672, bad 0), swiftc -parse, and test guard passed. Apple tests still pending.

Added CanadianHamPracticeUITests.testPracticeSaveSummaryMatchesModeInHeaderAnnouncement (commit 460e6b6df0ac488fde7c522b18422dd7f38ea1da). For both Immediate feedback and Review later modes it checks that the combined practice-category-title header label (the VoiceOver announcement) contains the due-review source sentence and that mode's save timing, and not the other mode's text. The visible practice-category-summary Text is accessibilityHidden, so XCUITest cannot query it directly. It shares the practiceSaveSummary property with the header label, so it can't diverge. Checks: swiftc -parse, text-source self-test and run, git diff --check, and test guard passed. Not run yet (build lock).

2026-12-11 macOS hosted-XCTest diagnosis: retained first and retry testmanagerd logs show control-session invalidation and timeout before CanadianHam launches; the cause remains unproven. A separate minimal app-hosted test passed once unsigned, once ad-hoc-signed, and once with normal Xcode ad-hoc signing and sandbox test entitlements (1/1 each); this establishes only that hosted XCTest works on this host now, not why the December 8 runs failed. An intentionally stricter sandbox-only signature failed to connect because it removed Xcode testmanagerd exceptions; that artificial failure is not evidence of the CanadianHam cause. Result bundles and logs are retained in the session macos-hosted-control and macos-sandbox-control directories. CanadianHam macOS targeted tests and all required full platform suites remain pending; only about 5 GiB is free on the shared host. Do not launch the real app against user data or delete shared artifacts.

2026-12-11 targeted macOS validation: free disk recovered. A fresh Debug app-hosted build of the PR source (b4b15e60881d1065d8b676e17958a44f9fb9aa4e; local tree differs only in task notes) used a unique app/executable identifier, separate sandbox and normal Xcode test entitlements. Verified no preexisting container, no production launch arguments, and unit-only selection. xbuild passed the focused bilingual copy test (1/1), then all 13 LocalizationCatalogTests plus HintSessionStateTests/testUnansweredMockExamQuestionBecomesDueFromSavedProgress (14/14; no skipped tests). Launch log identifies the separate sandbox. AppIntents/linkd warning appeared on passing runs; December 8 runner timeouts remain unexplained. Results: session files/macos-realhost-build-a15a6613-e0f9-4e04-bff6-fb63aaf6bb7d/{CandidateTest,TargetedMacOS}.xcresult. PR comment records targeted evidence. Full merge validation uses train d726ea58524a261c21d985c1114eec31e8733697 (origin/main eec1185d00ba71e8a47dc1a52a649e4812987cd4 plus reviewed PR head). Merge independently blocked: main ruleset 24319761 requires Swift package tests, but CI run 48013457406 skipped that job on this exact head by its intentional path filter. No check bypass, workflow change, or merge attempted.
<!-- SECTION:NOTES:END -->
