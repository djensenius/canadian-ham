---
id: TASK-96.18
title: Apple UI string clarity (EN/FR)
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:41:05Z'
updated_date: '2026-12-12T04:26:30Z'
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

2026-12-11 full macOS pre-merge suite on train d726ea58524a261c21d985c1114eec31e8733697: 226 passed, 0 failed, 0 skipped. xbuild verified the uniquely named sandboxed Debug host and ran all macOS unit tests (UI test target explicitly excluded); the result bundle is session files/train-20261211-apple-copy/Mac.xcresult. The suite completed in 21.116 s of test execution. Full iOS, tvOS, visionOS and watchOS runs remain pending; resolve the required Swift package CI check blocker before spending another full simulator batch. Per-test macOS outcomes:

- Passed `DuoLayoutPolicyTests/testCompactWidthIPhoneKeepsSheetPolicy()` (0.00094s)
- Passed `DuoLayoutPolicyTests/testForcedRegularIPhoneLandscapeKeepsSheetPolicyWhenVerticalIsCompact()` (0.00055s)
- Passed `DuoLayoutPolicyTests/testIPadInspectorRuleRemainsSizeClassDriven()` (0.00066s)
- Passed `DuoLayoutPolicyTests/testMacAndOtherIdiomsNeverUseIPhonePolicy()` (0.00057s)
- Passed `DuoLayoutPolicyTests/testNilVerticalSizeClassDoesNotBlockRegularWidthIPhonePolicy()` (0.00062s)
- Passed `DuoLayoutPolicyTests/testRegularWidthIPhoneUsesUnfoldedInspectorPolicyWhenVerticalIsNotCompact()` (0.00058s)
- Passed `ExamCalculatorViewModelTests/testCalculatorToolLayoutCanRepresentFittingContentWithAndWithoutHelp()` (0.00059s)
- Passed `ExamCalculatorViewModelTests/testCalculatorToolLayoutFittingCandidatesPreferLargeKeysBeforeMinimumKeys()` (0.00059s)
- Passed `ExamCalculatorViewModelTests/testCalculatorToolLayoutKeepsKeyHeightAtLeast44Everywhere()` (0.00062s)
- Passed `ExamCalculatorViewModelTests/testCalculatorToolLayoutUsesExplicitScrollingModeWithoutHeightThresholds()` (0.00054s)
- Passed `ExamCalculatorViewModelTests/testCalculatorToolLayoutUsesLargeMetricsOnlyForAccessibilitySizes()` (0.00058s)
- Passed `ExamCalculatorViewModelTests/testClearForNewExamResetsCurrentCalculationButKeepsRequestedLocale()` (0.00082s)
- Passed `ExamCalculatorViewModelTests/testFrenchLocaleUsesFrenchDecimalDisplayAndSpokenString()` (0.00054s)
- Passed `ExamCalculatorViewModelTests/testKeyHandlingProducesEngineDisplayAndSpokenResult()` (0.00058s)
- Passed `ExamCalculatorViewModelTests/testOfficialReferenceSheetGateAndBundledPages()` (0.0011s)
- Passed `ExamCalculatorViewModelTests/testQuestionCardFocusResetKeepsTextSelectionEnabled()` (0.0042s)
- Passed `ExamCalculatorViewModelTests/testReferenceSheetLoaderReturnsNilWhenBundledFileIsMissingAndLoadsBasicSheet()` (0.00082s)
- Passed `ExamCalculatorViewModelTests/testUpdateLocaleRefreshesDisplayAndSpokenStringImmediately()` (0.00054s)
- Passed `HintSessionStateTests/testApplyPracticeAnswerSubmitsAnsweredWithHelpToEngine()` (0.00069s)
- Passed `HintSessionStateTests/testHingePeekEligibilityAllowsPracticeReviewLaterButNeverMockExamOrScoredImmediateAnswer()` (0.00058s)
- Passed `HintSessionStateTests/testHingePeekEndsWhenPhoneFullyOpensOrCloses()` (0.00058s)
- Passed `HintSessionStateTests/testHingePeekFastUnfoldThroughBandNeverPeeks()` (0.00054s)
- Passed `HintSessionStateTests/testHingePeekLeavingToleranceDoesNotResetDismissalSuppression()` (0.00048s)
- Passed `HintSessionStateTests/testHingePeekPresentationAppearanceAllowsCurrentResetToClearSuppression()` (0.00049s)
- Passed `HintSessionStateTests/testHingePeekPresentationClosesPeekOpenedHintOnQuestionChangeAndRequiresFreshDwell()` (0.00055s)
- Passed `HintSessionStateTests/testHingePeekPresentationDismissalSuppressesReopenUntilReset()` (0.00058s)
- Passed `HintSessionStateTests/testHingePeekPresentationImmediateAnswerEndsEligibility()` (0.00049s)
- Passed `HintSessionStateTests/testHingePeekPresentationKeepsButtonOpenedHintOpenOnReset()` (0.00052s)
- Passed `HintSessionStateTests/testHingePeekPresentationLifecycleKeepsDismissalSuppressionAcrossDisappear()` (0.00054s)
- Passed `HintSessionStateTests/testHingePeekPresentationStartsOnlyOnceUntilPostureReset()` (0.00054s)
- Passed `HintSessionStateTests/testHingePeekRecheckPeeksWithoutNewSamples()` (0.00054s)
- Passed `HintSessionStateTests/testHingePeekRequiresStableDwellInSlightOpenBand()` (0.00052s)
- Passed `HintSessionStateTests/testHingePeekSlowCloseThroughBandNeverPeeks()` (0.00057s)
- Passed `HintSessionStateTests/testHingePeekStartsOnlyInsideRealBandAndDoesNotUseEdgeJitterBeforePeek()` (0.00052s)
- Passed `HintSessionStateTests/testHingePeekToleratesSmallJitterOnlyAfterPeekStarts()` (0.00055s)
- Passed `HintSessionStateTests/testHingePeekUnavailableSampleDoesNotResetDismissalSuppression()` (0.00051s)
- Passed `HintSessionStateTests/testHintQualificationMarksUnansweredQuestionAsQualifiedOnly()` (0.00053s)
- Passed `HintSessionStateTests/testHintVisibilityTimerCancelsShortPeekBeforeRecordingHelp()` (0.39s)
- Passed `HintSessionStateTests/testHintVisibilityTimerDoesNotQualifyShortPeekRoute()` (0.3s)
- Passed `HintSessionStateTests/testImmediateModeHintAfterScoredAnswerDoesNotRecordHelp()` (0.0014s)
- Passed `HintSessionStateTests/testReferencePointerRuleShowsOnlyWhenReferenceSheetIsAvailable()` (0.0014s)
- Passed `HintSessionStateTests/testReviewLaterHintAfterSelectionRecordsHelp()` (0.0014s)
- Passed `HintSessionStateTests/testSelectingAfterQualifiedHintRecordsHelpForReviewLaterSubmission()` (0.00087s)
- Passed `HintSessionStateTests/testUnansweredMockExamQuestionBecomesDueFromSavedProgress()` (0.00061s)
- Passed `HintSessionStateTests/testVisibilityTimerDoesNotRestartForSameQuestionAndCancelsOnQuestionChange()` (2s)
- Passed `LocalizationCatalogTests/testClarifiedPluralAndReferenceSheetCopyInEnglishAndFrench()` (0.02s)
- Passed `LocalizationCatalogTests/testConceptCheckAnswerStatusFrenchAndFallbackLanguageMetadata()` (0.0022s)
- Passed `LocalizationCatalogTests/testConceptCheckAnswerStatusLegacyChoiceAndNoDisclosureBeforeSelection()` (0.00076s)
- Passed `LocalizationCatalogTests/testConceptCheckAnswerStatusMapsShuffledSourceChoices()` (0.0011s)
- Passed `LocalizationCatalogTests/testConceptCheckFeedbackFocusRequestOnlyAfterChoosingNotPreviousOrNext()` (0.00074s)
- Passed `LocalizationCatalogTests/testEveryCatalogKeyHasFrenchTranslations()` (0.0082s)
- Passed `LocalizationCatalogTests/testFrenchMorseCopyUsesPointsAndTraitsInBothLocales()` (0.0017s)
- Passed `LocalizationCatalogTests/testFrenchRuntimeBundleLocalizesCompilerKeysAndPluralCatalogEntries()` (0.0016s)
- Passed `LocalizationCatalogTests/testLanguagePreferenceResolvesSystemAndOverrides()` (0.00068s)
- Passed `LocalizationCatalogTests/testLocalizedNullableTextAndLanguageFallsBackToEnglish()` (0.00052s)
- Passed `LocalizationCatalogTests/testQuestionBankLoadErrorDescriptionUsesFrenchLocale()` (0.0017s)
- Passed `LocalizationCatalogTests/testReviewHeadingMarksEnglishFallbackTitleInsideFrenchText()` (0.0013s)
- Passed `LocalizationCatalogTests/testTryItDisclosureLabelsStatesAndAnnouncementsLocalizeToFrench()` (0.0011s)
- Passed `MorseTrainerTests/testCompletedMorseCourseSessionIgnoresResubmittedAnswer()` (0.00077s)
- Passed `MorseTrainerTests/testFixedTimingProfilesUseEngineValues()` (0.00061s)
- Passed `MorseTrainerTests/testLessonBodyAndBulletContrastTokensMeetMinimumRatio()` (0.00095s)
- Passed `MorseTrainerTests/testMorseAudioDriverSendingRestartDetachesStoppedSourceAndBalancesSession()` (1s)
- Passed `MorseTrainerTests/testMorseAudioScheduleUsesEngineTimingsAndFiveMillisecondRamp()` (0.0021s)
- Passed `MorseTrainerTests/testMorseAudioSessionStaysActiveUntilLastPlayerReleases()` (0.0015s)
- Passed `MorseTrainerTests/testMorseBeaconPaletteMatchesDesignTokensAndKeepsAreaAndContrastMargins()` (0.0024s)
- Passed `MorseTrainerTests/testMorseBeaconSafetyNoteUsesSquarePointsAndGroupedAreas()` (0.0028s)
- Passed `MorseTrainerTests/testMorseCopyDiffClassifiesWrongMissingAndInsertedCharacters()` (0.0018s)
- Passed `MorseTrainerTests/testMorseCourseLocalDateStringUsesGregorianCalendarInCurrentTimeZone()` (0.0022s)
- Passed `MorseTrainerTests/testMorseCourseProgressIgnoresStoredProgressForAnotherCourse()` (0.00074s)
- Passed `MorseTrainerTests/testMorseCourseSummaryCopyDependsOnSessionModeAndLessonPosition()` (0.001s)
- Passed `MorseTrainerTests/testMorseExamGeneratorMeetsReceivingExamConstraints()` (0.0023s)
- Passed `MorseTrainerTests/testMorsePlaybackCoordinatorStopsCourseAndOtherOwnersOneAtATime()` (0.0006s)
- Passed `MorseTrainerTests/testMorsePressKeyButtonAccessibilityActionsTriggerConfiguredKeying()` (0.1s)
- Passed `MorseTrainerTests/testMorseSendingClassifiesTimingAndErrorSignal()` (0.0021s)
- Passed `MorseTrainerTests/testMorseSendingKeyerClassifiesPressWhenAudioFails()` (0.0055s)
- Passed `MorseTrainerTests/testMorseSendingKeyerClassifiesRecordedEventsWhileAudioStartupIsSuspended()` (0.0048s)
- Passed `MorseTrainerTests/testMorseSendingKeyerLeavingDuringFailedPreparationDoesNotReportStaleError()` (0.0037s)
- Passed `MorseTrainerTests/testMorseSendingKeyerLeavingDuringPreparationDoesNotStartALateTone()` (0.0038s)
- Passed `MorseTrainerTests/testMorseSendingKeyerReleaseCannotBeSupersededBySilence()` (0.0044s)
- Passed `MorseTrainerTests/testMorseSendingKeyerReportsPreparationFailureAfterKeyUpAndClassifiesPress()` (0.11s)
- Passed `MorseTrainerTests/testMorseSendingKeyerSuccessfulPrepareDoesNotClearEarlierAudioError()` (0.11s)
- Passed `MorseTrainerTests/testMorseSendingPendingFinalizationHelperCancelsAndClears()` (0.0019s)
- Passed `MorseTrainerTests/testMorseSendingRemainingExamSecondsUsesFixedDeadline()` (0.0014s)
- Passed `MorseTrainerTests/testMorseSendingScoreCountsTimeoutOnlyThroughMissingCharacters()` (0.0015s)
- Passed `MorseTrainerTests/testMorseSettingsClampAndPreset()` (0.0016s)
- Passed `MorseTrainerTests/testMorseSettingsCodableRoundTripPreservesOutputMode()` (0.00088s)
- Passed `MorseTrainerTests/testMorseSettingsDecodesLegacyPayloadWithIsEnabled()` (0.00065s)
- Passed `MorseTrainerTests/testMorseSettingsNotesInkOnBackgroundsMeetWCAGContrast()` (0.0055s)
- Passed `MorseTrainerTests/testMorseSettingsRoundTripThroughUserDefaults()` (0.0031s)
- Passed `MorseTrainerTests/testMorseStopDelayDrainsFadeBeforeStoppingEngine()` (0.00053s)
- Passed `MorseTrainerTests/testMorseVisualPlaybackPlanUsesBeaconWhenSafeAndTapeWhenRequestedOrReduced()` (0.00075s)
- Passed `MorseTrainerTests/testNativeSettingsImportUpdatesLiveAndPersistedMorseSettingsOnlyAfterSuccess()` (0.04s)
- Passed `MorseTrainerTests/testReduceFlashingDecisionUsesInjectedFlags()` (0.00071s)
- Passed `MorseTrainerTests/testReduceFlashingStopsOnlyRunningVisualBeacon()` (0.00061s)
- Passed `MorseTrainerTests/testScheduleMorseVisualPlaybackInitialStateAndFallback()` (0.00074s)
- Passed `MorseTrainerTests/testStudySettingsImportUpdatesLiveAndPersistedMorseSettingsOnlyAfterSuccess()` (0.035s)
- Passed `ProgressStoreTests/testAdvancedImportKeepsBasicProgressExamsAndLessonsThenBasicImportKeepsAdvancedProgress()` (0.075s)
- Passed `ProgressStoreTests/testAdvancedImportRejectsHonoursAttempts()` (0.023s)
- Passed `ProgressStoreTests/testAppleInterfaceLanguagePreferenceWritesAppleLanguagesForNextLaunch()` (0.0028s)
- Passed `ProgressStoreTests/testAppSettingsModelPublishesMorseSettingsForRootViewSync()` (0.00068s)
- Passed `ProgressStoreTests/testAppSettingsModelReplacementRevisionAdvancesForLocalDataReplacement()` (0.00059s)
- Passed `ProgressStoreTests/testAppSettingsModelTracksUnfinishedCourseWorkAcrossRegisteredWindows()` (0.00073s)
- Passed `ProgressStoreTests/testCorruptLegacyMorseCourseProgressJSONDoesNotBlockOpeningStore()` (0.017s)
- Passed `ProgressStoreTests/testDecodesLegacyBasicExportWithoutBankIdFields()` (0.03s)
- Passed `ProgressStoreTests/testDecodesWebLegacyExportWithOptionalLessonStoresAndTheme()` (0.029s)
- Passed `ProgressStoreTests/testDefaultLayoutResetDoesNotWriteGatedLegacyCopyMarker()` (0.017s)
- Passed `ProgressStoreTests/testExportDeduplicatesSyncedDuplicatesAndBankScopedSubmittedAt()` (0.057s)
- Passed `ProgressStoreTests/testFreshInstallDefaultsLanguageToSystem()` (0.0099s)
- Passed `ProgressStoreTests/testICloudAccountSignalsUseInitInjectedFactory()` (0.059s)
- Passed `ProgressStoreTests/testICloudAccountTeardownUsesInjectedFactoryAndRestoresLocalSnapshot()` (0.025s)
- Passed `ProgressStoreTests/testICloudDeleteCanDeleteLocalDataAfterZoneDelete()` (0.023s)
- Passed `ProgressStoreTests/testICloudDeleteStopsSyncBeforeDeletingZoneAndKeepsLocalWithoutReupload()` (0.13s)
- Passed `ProgressStoreTests/testICloudMergeFixtureIsPermutationIndependentAndIdempotent()` (0.0022s)
- Passed `ProgressStoreTests/testICloudSyncConfigurationPlanDefaultsOffAndKeepsPreferencesLocal()` (0.0007s)
- Passed `ProgressStoreTests/testICloudSyncToggleAndAccountSignalsPreserveLocalProgress()` (0.043s)
- Passed `ProgressStoreTests/testImportFiltersSyncDeviceRowsFromOtherBanksInsteadOfFailing()` (0.034s)
- Passed `ProgressStoreTests/testImportIgnoresStaleSyncDeviceRowsWhenMergedRowsDoNotMatchTopLevelFields()` (0.036s)
- Passed `ProgressStoreTests/testImportingExportWithDeviceRowsThenSyncingOriginalRowsDoesNotDoubleCount()` (0.044s)
- Passed `ProgressStoreTests/testImportingTheSameExportTwiceRestoresIdenticalProgressAttemptsAndLessons()` (0.061s)
- Passed `ProgressStoreTests/testImportKeepsPersistedAppleLanguagesWhenLanguageDoesNotChange()` (0.032s)
- Passed `ProgressStoreTests/testImportLeavesTask4610Version2LessonSplitRowsUnchanged()` (0.033s)
- Passed `ProgressStoreTests/testImportMigratesMixedTask4610SyncRowsByRowVersion()` (0.038s)
- Passed `ProgressStoreTests/testImportMigratesTask4610LessonSplitProgressAndQuizAttempts()` (0.037s)
- Passed `ProgressStoreTests/testImportOfOlderExportDoesNotRemoveExistingMorseProgress()` (0.033s)
- Passed `ProgressStoreTests/testImportRejectsInvalidSyncDeviceRows()` (0.038s)
- Passed `ProgressStoreTests/testImportRejectsUnsupportedLanguagePreferenceValues()` (0.043s)
- Passed `ProgressStoreTests/testImportRollbackAfterMorseWriteRestoresPopulatedStoreAcrossCourses()` (0.069s)
- Passed `ProgressStoreTests/testImportRollbackKeepsExistingDataWhenReplacementFails()` (0.042s)
- Passed `ProgressStoreTests/testImportRollbackPropagatesMorseProgressRemovalFailure()` (0.032s)
- Passed `ProgressStoreTests/testImportsOlderExportWithoutMorseCourseProgressKeepsExistingMorseProgress()` (0.031s)
- Passed `ProgressStoreTests/testImportsRealisticWebExportWithKnownLessonProgressAndQuizAttempt()` (0.035s)
- Passed `ProgressStoreTests/testImportTimerDecodingRejectsHugeNumbersAndRoundsFractionalWebValues()` (0.00072s)
- Passed `ProgressStoreTests/testImportValidationChecksLessonRecordShapeKnownIdsAndDuplicates()` (0.037s)
- Passed `ProgressStoreTests/testImportValidationRejectsDuplicateMorseDailyActivityDates()` (0.036s)
- Passed `ProgressStoreTests/testImportValidationRejectsInvalidMorseCourseProgress()` (0.036s)
- Passed `ProgressStoreTests/testImportValidationRejectsMismatchedScoreBankId()` (0.037s)
- Passed `ProgressStoreTests/testImportValidationRejectsUnknownIdsBadTimestampsBadBoxAndDuplicateSubmittedAt()` (0.034s)
- Passed `ProgressStoreTests/testImportWritesAppleLanguagesToInjectedDefaultsWhenLanguageChanges()` (0.032s)
- Passed `ProgressStoreTests/testInMemoryLanguageOperationsDoNotMutateStandardLanguageDefaults()` (0.036s)
- Passed `ProgressStoreTests/testLaunchAdoptsExternalAppleLanguagesSelectionIntoStoredPreference()` (0.0087s)
- Passed `ProgressStoreTests/testLaunchAdoptsRemovedAppleLanguagesKeyAsSystemDefault()` (0.013s)
- Passed `ProgressStoreTests/testLaunchIgnoresRegisteredAppleLanguagesValue()` (0.008s)
- Passed `ProgressStoreTests/testLaunchKeepsPreferenceWhenAppleLanguagesMatchesLastAppliedValue()` (0.0078s)
- Passed `ProgressStoreTests/testLegacyEmptyReviewQuestionIdsImportAtTopLevelAndInSyncRows()` (0.09s)
- Passed `ProgressStoreTests/testLegacyLanguageMigrationSaveFailureDoesNotBlockStartupAndRetries()` (0.01s)
- Passed `ProgressStoreTests/testLegacyStoredEnglishLanguageMigratesToSystemOnceAndDoesNotRerun()` (0.011s)
- Passed `ProgressStoreTests/testLegacyStoredFrenchAdoptsExistingPersistentAppleLanguagesInsteadOfOverwriting()` (0.0089s)
- Passed `ProgressStoreTests/testLegacyStoredFrenchLanguageStaysFrenchAndAppliesInterfaceLanguageOnce()` (0.008s)
- Passed `ProgressStoreTests/testLessonQuizAttemptSaveRollsBackAttemptAndProgressOnFailure()` (0.03s)
- Passed `ProgressStoreTests/testLessonQuizHelpFixtureValidationAndPayloadRoundTrips()` (0.12s)
- Passed `ProgressStoreTests/testLessonQuizHelpValidationUsesOfficialMembershipAndKnownBankIdsNotBasicPrefix()` (0.03s)
- Passed `ProgressStoreTests/testLessonQuizHintVisibilityUsesHalfSecondAndFreezesHelpAtChoice()` (2s)
- Passed `ProgressStoreTests/testLessonQuizSessionCachePreservesAnswersAndFrozenHelpAcrossNavigation()` (0.0035s)
- Passed `ProgressStoreTests/testLessonWriteAfterImportedAndSyncedDuplicateRowsAddsExactlyOneRead()` (0.052s)
- Passed `ProgressStoreTests/testLocalLessonAndMorseWritesAfterDeviceRowImportAddOnlyOwnContribution()` (0.049s)
- Passed `ProgressStoreTests/testLocalQuestionWritesAfterDeviceRowImportAddOnlyOwnContribution()` (0.033s)
- Passed `ProgressStoreTests/testM1QuizRoundBoundariesPreserveOneSessionAnswersHelpAndDismissedCheckpoint()` (0.66s)
- Passed `ProgressStoreTests/testM1QuizRoundsRetainEveryItemAndSeededOrderWithinTeachingSections()` (0.65s)
- Passed `ProgressStoreTests/testMigratesArchivedLessonProgressKeepsMaxOwnReadCount()` (0.01s)
- Passed `ProgressStoreTests/testMigratesArchivedLessonQuizAttemptsEvenWhenLearningProgressEntitiesExist()` (0.033s)
- Passed `ProgressStoreTests/testMigratesCommittedPreV2StoreFixtureWithAllDataIntact()` (0.038s)
- Passed `ProgressStoreTests/testMigratesLegacyMorseCourseProgressJSONIntoSwiftDataEntity()` (0.016s)
- Passed `ProgressStoreTests/testMigratesProgressStoreV1ToV2WithoutUniqueConstraints()` (0.059s)
- Passed `ProgressStoreTests/testMigratesProgressStoreV3ToV4PadsAndPersistsAnsweredWithHelpFields()` (0.065s)
- Passed `ProgressStoreTests/testMockExamTimerRefreshPreservesFractionalRemainder()` (0.001s)
- Passed `ProgressStoreTests/testMorseCourseProgressRoundTripsTwentyRecentCharacterResults()` (0.033s)
- Passed `ProgressStoreTests/testMorseExportMapsHapticsToWebCompatibleAudio()` (0.00057s)
- Passed `ProgressStoreTests/testMorseImportDecodesMissingAndPartialMorsePreferences()` (0.052s)
- Passed `ProgressStoreTests/testMorseImportRejectsExplicitNullMorseValues()` (0.00069s)
- Passed `ProgressStoreTests/testMorseImportRejectsUnsupportedMorsePreferenceEnums()` (0.04s)
- Passed `ProgressStoreTests/testMountedLessonQuizRepopulatesAfterImportAndResetWithoutReshufflingOnRerender()` (1s)
- Passed `ProgressStoreTests/testNativeSettingsAppearanceColorSchemeFollowsLiveThemePreference()` (0.011s)
- Passed `ProgressStoreTests/testNativeSettingsGeneralBindingsUpdatePracticePreferences()` (0.011s)
- Passed `ProgressStoreTests/testOldFormatImportWithMorseProgressReplacesAllExistingDeviceRows()` (0.039s)
- Passed `ProgressStoreTests/testPickerChangeWritesAppleLanguagesButUnchangedPreferencesDoNotRewriteIt()` (0.0093s)
- Passed `ProgressStoreTests/testProgressExportRoundTripsMorseSettingsInWebCompatiblePreferences()` (0.041s)
- Passed `ProgressStoreTests/testProgressImportDecodesOlderAnsweredWithHelpFieldsAsFalse()` (0.034s)
- Passed `ProgressStoreTests/testProgressStoreDeduplicatesV2EntitiesWithoutUniqueConstraints()` (0.038s)
- Passed `ProgressStoreTests/testProgressStoreRoundTripExportImportReset()` (0.056s)
- Passed `ProgressStoreTests/testQuizRoundsWithConceptChecksKeepTheCompleteUngroupedOrder()` (0.66s)
- Passed `ProgressStoreTests/testResetAllDataTurnsICloudSyncOptInOff()` (0.012s)
- Passed `ProgressStoreTests/testResetAllDataWithICloudSyncDeletesCloudZoneThenWipesLocalData()` (0.026s)
- Passed `ProgressStoreTests/testResetAllDataWithICloudSyncKeepsLocalDataAndRetriesAfterCloudDeleteFailure()` (0.04s)
- Passed `ProgressStoreTests/testResetClearsAppleLanguagesAndLanguagePreference()` (0.012s)
- Passed `ProgressStoreTests/testResetFailureKeepsPreviousAppleLanguagesAndPreference()` (0.014s)
- Passed `ProgressStoreTests/testResetRollsBackWhenMorseProgressRemovalFails()` (0.013s)
- Passed `ProgressStoreTests/testReviewAttemptPayloadImportSyncAndLegacyVersionRejection()` (0.055s)
- Passed `ProgressStoreTests/testReviewItemsUseEarlierTaughtPoolsAndFinalM1Round()` (1s)
- Passed `ProgressStoreTests/testReviewSourceMayDifferFromCanonicalHintLessonWithAuthoredSectionAnchor()` (0.66s)
- Passed `ProgressStoreTests/testSavingLargeQuestionProgressBatchBuildsOneWriteContext()` (1s)
- Passed `ProgressStoreTests/testSharedAppleSettingsModelAppliesLivePreferenceUpdates()` (0.01s)
- Passed `ProgressStoreTests/testSharedICloudMergeFixtureCoversQuestionExamLessonAndMorseRules()` (0.0015s)
- Passed `ProgressStoreTests/testSplitStoreFailedLegacyPreferencesReadDoesNotCreateMarkerAndRetries()` (0.0083s)
- Passed `ProgressStoreTests/testSplitStoreFirstOpenCopiesLegacyPreferencesWithoutLosingProgress()` (0.084s)
- Passed `ProgressStoreTests/testSplitStoreLegacyPreferencesRetryRunsEvenWhenPreferencesStoreExists()` (0.056s)
- Passed `ProgressStoreTests/testStaleSameDeviceQuestionRowDoesNotLoseNextLocalWrite()` (0.031s)
- Passed `ProgressStoreTests/testSwiftDataQuestionProgressEntityDefaultsHelpFieldsForLightweightMigration()` (0.0086s)
- Passed `ProgressStoreTests/testTask4610LaunchMigrationIsAtomicAndStableWithArchivedProgressAndMultipleDevices()` (0.04s)
- Passed `ProgressStoreTests/testTask4610LessonMigrationIsIdempotentAcrossRepeatedImports()` (0.038s)
- Passed `ProgressStoreTests/testTask4610RejectsInvalidLegacyQuizScoresBeforeMigration()` (0.029s)
- Passed `ProgressStoreTests/testTask4610RejectsNullLessonIDVersionAtTopLevelAndOnBothDeviceRowKinds()` (0.028s)
- Passed `ProgressStoreTests/testTask4610RequiresAllReadSourcesAndMergesEachDeviceBeforeAggregating()` (0.096s)
- Passed `ProgressStoreTests/testTask4610SharedConceptMappingAndConceptInclusiveScores()` (0.23s)
- Passed `ProgressStoreTests/testTask4610ValidatesHistoricalQuizMembershipBeforeMigratingTopLevelAndSyncRows()` (0.039s)
- Passed `ProgressStoreTests/testTwoDevicesEachQuestionWriteAddsExactlyOneAfterSync()` (0.055s)
- Passed `QuestionBankTests/testAdvancedBundledJSONDecodesExpectedCountsAndVerifiedFrenchCategoryNames()` (0.013s)
- Passed `QuestionBankTests/testAdvancedMockExamUsesFiftyQuestionsAndNoHonours()` (0.014s)
- Passed `QuestionBankTests/testAppBundleContainsNoReadmeFiles()` (0.014s)
- Passed `QuestionBankTests/testAppBundleContainsOnlyExpectedGeneratedBankDirectories()` (0.00072s)
- Passed `QuestionBankTests/testBundledJSONDecodesExpectedCounts()` (0.02s)
- Passed `QuestionBankTests/testBundledLessonModelExposesPrerequisites()` (0.66s)
- Passed `QuestionBankTests/testBundledLessonsAndExplanationsLoadThroughContentLibrary()` (0.82s)
- Passed `QuestionBankTests/testEngineQuestionDrawKeepsQuestionInsideRequestedCategory()` (0.02s)
- Passed `QuestionBankTests/testEngineShufflePreservesAnswerInvariantsForEveryBundledQuestion()` (0.079s)
- Passed `QuestionBankTests/testKnownLessonIdsComeFromSubsectionLessonMappingsWithoutQuizzes()` (0.00062s)
- Passed `QuestionBankTests/testRealBundleKnownLessonIdsCoverBundledContentLibraryLessons()` (0.66s)
- Passed `ReadinessAndScoringTests/testAdvancedScoringAndReadinessSuppressHonours()` (0.00089s)
- Passed `ReadinessAndScoringTests/testExamScoringBoundaries()` (0.00079s)
- Passed `ReadinessAndScoringTests/testReadinessStates()` (0.00061s)
- Passed `ReadinessAndScoringTests/testSavingSameAttemptTwiceDoesNotCreateDoubleSubmitDuplicate()` (0.035s)
- Passed `RootNavigationMappingTests/testCompactHomeSessionAndSectionPushesUseVisibleDestination()` (0.00073s)
- Passed `RootNavigationMappingTests/testEmptyCompactPathMapsToHome()` (0.00057s)
- Passed `RootNavigationMappingTests/testEveryLearnRouteRoundTripsWithItsWholeStack()` (0.00062s)
- Passed `RootNavigationMappingTests/testEveryRootSelectionRoundTrips()` (0.00061s)
- Passed `RootNavigationMappingTests/testLessonQuizCurrentAndOtherHintLessonStacksPreserveQuizAcrossLayouts()` (0.0006s)
- Passed `RootNavigationMappingTests/testPracticeHintLessonStackKeepsSessionAsSplitSelection()` (0.00054s)
<!-- SECTION:NOTES:END -->
