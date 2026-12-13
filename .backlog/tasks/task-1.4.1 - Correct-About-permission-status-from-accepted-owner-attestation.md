---
id: TASK-1.4.1
title: Correct About permission status from accepted owner attestation
status: In Progress
assignee:
  - '@pi-worker'
created_date: '2026-12-13T14:07:19Z'
updated_date: '2026-12-13T14:10:35Z'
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
