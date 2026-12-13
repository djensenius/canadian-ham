---
id: TASK-1.4.1
title: Correct About permission status from accepted owner attestation
status: In Progress
assignee:
  - '@pi-worker'
created_date: '2026-12-13T14:07:19Z'
updated_date: '2026-12-13T14:37:21Z'
labels:
  - apple
  - web
  - release
milestone: m-2
dependencies:
  - TASK-1.1
parent_task_id: TASK-1.4
priority: medium
type: bug
ordinal: 209000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
About screens still state that ISED permission has not been granted, contradicting the accepted owner attestation. Fix this user-visible status independently of final release-commit privacy evidence or manual acceptance. Preserve the current attribution/disclaimer as draft pending final release/legal wording review; do not invent written permission metadata, scope or professional review. Parent TASK-1.4 and the RC/release approval gates remain separate.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Web and shared iOS/macOS, tvOS and visionOS About status accurately reports that the project owner confirmed ISED permission, with no false not-granted/request-pending claim or fabricated reference/date/scope.
- [x] #2 Existing attribution/disclaimer and their draft/final-review distinction, English legal copy in French UI, language/accessibility tagging, bank/source/privacy fields and all existing audit calls remain intact.
- [x] #3 Relevant web tests, typecheck/build/URL checks, Apple localization/text-source checks and targeted affected-platform tests pass with actual per-test results recorded; no manual or legal acceptance is claimed and no release action occurs.
- [ ] #4 The change is independently reviewed and follows normal CI/Copilot and affected-platform merge-batch gates without weakening/skipping automated checks or waiting for manual device QA.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Replace stale not-granted/pending About status with 'Draft attribution pending final release review. The project owner confirms that ISED permission was obtained.' in web i18n, shared iOS/macOS AboutView, tvOS, visionOS and Localizable.xcstrings; keep attribution/disclaimer, English legal tagging unchanged.
2. Update web/iOS/tvOS/visionOS About tests for exact new status and absence of old claim.
3. Fix stale docs note outside pinned permission record.
4. Validate: web About tests, typecheck/test/build:web/URL audit, Apple l10n/text-source/network checks, serial targeted xbuild per platform (iOS UI x2, tvOS, visionOS, macOS compile).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Start 2026-12-13T14:23:12Z: base 5ffaf399 (main d69b972c). Edited About status copy in web i18n, AboutView, tvOS, visionOS, Localizable.xcstrings (single key replaced, 3 locales English-only), tests on web/iOS/tvOS/visionOS, docs/content-licensing.md release item and docs/accessibility.md row. Web checks passed: vitest About test; pnpm typecheck; pnpm test (exit 0, web 314/314 tests, 19 files); pnpm build:web; audit:urls; check:links. Apple text-source self-test and check passed. Owned simulators created for targeted lanes (runtime iOS/tvOS/visionOS 27.2): see worker report. Apple l10n compile script waiting on shared xbuild lock held by another project.

Source commit 179bd860 (tree identical to tested working-tree diff sha 14b8cd9b1764). Checks (all exit 0, logs /tmp/t141): vitest About test pass; pnpm typecheck; pnpm test (web 314/314); pnpm build:web; web audit:urls; check:links; check-apple-text-sources self-test+check; pnpm check:apple-l10n (xbuild exportLocalizations + generic TV/Vision/Watch builds, BUILD SUCCEEDED x3, catalogue unchanged; compile checks only); check:apple-network; check-test-guard self-test + diff vs main. Apple targeted (owned sims, runtime 27.2): iOS 17 Pro C398990D testAboutShowsReleaseAttributionDisclaimerAndBankVersion passed 41.686s, testFrenchAboutKeepsLegalTextInEnglish passed 10.223s; tvOS BD61FF64 testAboutShowsRelease... 5.184s, testAboutCardsExposeCombinedLabelsInEnglish 10.144s, ...InFrench 10.139s, testAboutAccessibilityAuditLightAndDark 16.442s all passed; visionOS 172616E9 testAboutShowsRelease... 18.999s, testAboutAccessibilityAuditLightAndDark 24.472s passed; macOS shared CanadianHam target build (no macOS About UI test exists) BUILD SUCCEEDED. No watch test lane: no watch Swift source changed (only shared catalogue, compiled by generic watch build in l10n check). Not run: full Apple suites (merge batch), figure/title plans. AC #4 pending independent review/CI/merge batch. Parent TASK-1.4 AC #3/#4, TASK-1.2 and release gates untouched; no legal/manual approval claimed. Follow-up observed, not changed: web footerISED (i18n.ts) still says 'Written permission is pending; this private-development build is not for public release.'; docs/release/app-store/submission-notes.md line 74 says attribution is draft pending task-1.1.
<!-- SECTION:NOTES:END -->
