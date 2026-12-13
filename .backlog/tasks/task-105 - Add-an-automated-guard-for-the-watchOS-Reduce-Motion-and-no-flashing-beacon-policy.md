---
id: TASK-105
title: >-
  Add an automated guard for the watchOS Reduce Motion and no-flashing-beacon
  policy
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T02:55:40Z'
updated_date: '2026-12-13T04:28:18Z'
labels:
  - apple
  - watchos
  - accessibility
  - testing
milestone: m-2
dependencies:
  - TASK-14.5
priority: low
ordinal: 207000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-14.5 was closed on 2026-12-13 with its manual Reduce Motion/VoiceOver and physical-watch checks waived by the owner (decision-1). Its original acceptance criterion also stated product requirements that stay in force and are documented in docs/proposals/watchos-companion.md and docs/accessibility.md: Reduce Motion removes ornamental animation, Morse never requires a flashing beacon, and output stops on exit/inactivity. A grep of the watch app sources, unit tests and UI tests found no Reduce Motion handling and no test that asserts the policy, so it is currently satisfied only by the absence of animation and is not verified automatically. This task adds real automated coverage so the policy cannot silently regress; it claims no manual or hardware verification.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The watch sources are audited for ornamental animation, flashing or blinking output and Reduce Motion handling, and the findings are recorded in the task notes without claiming manual verification
- [ ] #2 An automated guard (unit test, source-level check or targeted UI test) fails if the watch app adds animation that ignores Reduce Motion or a visual flashing Morse output, and an existing test or new one covers cancellation of output on exit/inactivity
- [ ] #3 No existing audit, test or helper is weakened, skipped or given an exception handler, and the targeted watch tests run once via xbuild with per-test results recorded
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Audit watch sources for animation, flashing and Reduce Motion handling (read-only).
2. Add scripts/check-watch-motion-policy.mjs: comment/string-stripped token scan for animation/timer/visual-state constructs, Morse visual-beacon isolation, lifecycle cancellation hooks (onDisappear, scenePhase != .active, settings change), CanadianHamWatch source-scope check, with positive/negative fixtures and --self-test.
3. Wire it into pnpm test (test:watch-motion-policy) so CI runs it; document limits in docs/accessibility.md.
4. Validate: self-test, live check, typecheck, pnpm test, test guard; run existing deterministic watch cancellation tests once via xbuild with per-test results.
(Plan recorded after the audit/design draft but before the first commit; no Apple source or test changes planned.)
<!-- SECTION:PLAN:END -->
