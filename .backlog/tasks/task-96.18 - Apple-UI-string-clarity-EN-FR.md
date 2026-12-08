---
id: TASK-96.18
title: Apple UI string clarity (EN/FR)
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:41:05Z'
updated_date: '2026-12-08T06:08:38Z'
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
