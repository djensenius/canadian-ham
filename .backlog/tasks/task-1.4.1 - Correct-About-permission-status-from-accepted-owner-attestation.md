---
id: TASK-1.4.1
title: Correct About permission status from accepted owner attestation
status: In Progress
assignee:
  - '@pi-worker'
created_date: '2026-12-13T14:07:19Z'
updated_date: '2026-12-13T14:23:12Z'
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
- [ ] #1 Web and shared iOS/macOS, tvOS and visionOS About status accurately reports that the project owner confirmed ISED permission, with no false not-granted/request-pending claim or fabricated reference/date/scope.
- [ ] #2 Existing attribution/disclaimer and their draft/final-review distinction, English legal copy in French UI, language/accessibility tagging, bank/source/privacy fields and all existing audit calls remain intact.
- [ ] #3 Relevant web tests, typecheck/build/URL checks, Apple localization/text-source checks and targeted affected-platform tests pass with actual per-test results recorded; no manual or legal acceptance is claimed and no release action occurs.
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
<!-- SECTION:NOTES:END -->
