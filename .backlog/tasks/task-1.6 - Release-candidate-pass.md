---
id: TASK-1.6
title: Release candidate pass
status: To Do
assignee: []
created_date: '2026-10-01T02:27:00Z'
updated_date: '2026-12-13T02:56:52Z'
labels:
  - release
  - legacy:T-607
milestone: m-0
dependencies:
  - TASK-1.2
  - TASK-1.3
  - TASK-1.4
  - TASK-1.5
parent_task_id: TASK-1
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Release readiness is spread across CI (Linux checks), local-only Apple suites run through xbuild, and several manual checklists. Without one pass on a single commit, a release could ship a combination that was never verified together. Legacy: T-607.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 CI passes on the release candidate commit
- [ ] #2 The iOS, macOS, tvOS and visionOS suites pass via xbuild on that commit
- [ ] #3 The consolidated release checklist is completed and its results recorded
- [ ] #4 Any failures are fixed or explicitly accepted by the owner
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
TASK-102 2026-12-13 (decision-1): the owner waived manual physical-device acceptance (Apple TV VoiceOver, watch haptics/VoiceOver/install, iPhone Duo hardware) as accepted risk, and accepted the ISED confirmation by attestation. Waived checks are recorded as waived, not passed, in the release evidence. No automated criterion changed: CI, the four Apple xbuild suites, the CanadianHamLessonFigures and CanadianHamTitleSweeps plans and the checklist items still need their own results on the release-candidate commit, and known failures (TASK-54 Duo simulator tests, TASK-65/65.1) must be fixed or explicitly accepted under AC #4. See docs/release/readiness.md.

TASK-102 review fix 2026-12-13: release-checklist items that cannot be verified without a recorded permission scope or a history purge (scope covers every release artifact; reference PDFs absent from history) are recorded as owner-accepted risk and are dispositioned under AC #4 as explicit owner acceptance. Release artifacts must still exclude reference PDFs and the official reference sheet in public builds.
<!-- SECTION:NOTES:END -->
