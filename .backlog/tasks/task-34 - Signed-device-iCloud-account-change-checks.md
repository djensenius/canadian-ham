---
id: TASK-34
title: Signed-device iCloud account-change checks
status: To Do
assignee: []
created_date: '2026-10-09T07:36:00Z'
updated_date: '2026-12-13T02:48:53Z'
labels:
  - apple
  - privacy
  - owner-gate
milestone: m-1
dependencies:
  - TASK-13.4
ordinal: 72000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The opt-in iCloud gate can unit-test local handlers and default-build entitlements, but real CloudKit behavior when the user signs out, switches accounts, disables iCloud, or CloudKit purges mirrored data requires an owner-run signed device with the registered container/capability.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 On a signed iOS or macOS device with the registered iCloud container, sign out while sync is on and verify local learning progress remains available and sync is disabled
- [ ] #2 On a signed iOS or macOS device with the registered iCloud container, switch iCloud accounts while sync is on and verify the app does not continue mirroring into the prior or new account until the user opts in again
- [ ] #3 On a signed iOS or macOS device with the registered iCloud container, disable iCloud/CloudKit access for the app and verify local learning progress remains available and sync is disabled
- [ ] #4 Document whether SwiftData/CloudKit purges any mirrored local data in these scenarios and feed findings back into task-13.5 merge/deletion work
- [ ] #5 With sync on, airplane mode and no-iCloud-account smoke tests pass on a signed device (progress stays local and usable; sync resumes or stays off as designed)
- [ ] #6 Reset all data with sync on deletes the iCloud zone on a signed device (verify in CloudKit Console), including an offline-then-retry Reset; a Reset after sync was turned off without deleting cloud data behaves as the owner intends (decide and record)
- [ ] #7 Owner decision recorded: after an account switch, keep or remove the previous account's local progress (it would upload to the new account if sync is re-enabled)
- [ ] #8 App Store Connect privacy answers re-checked for the gated iCloud build (no collected data; device id is a random per-install id stored locally and in the user's private CloudKit database only)
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
TASK-87 2026-11-03: owner steps and evidence format for this task are indexed in docs/release/owner-gates.md (Sitting 5: signed-device iCloud with DebugCloudKit only, plus Sitting 1 decisions for AC#6-#8). The guide restates and links these criteria without changing them.

TASK-102 2026-12-13: assigned to Post-v1. This signed-device iCloud task (DebugCloudKit builds only; v1 builds have no iCloud) is not closed or waived by decision-1, which names the Apple TV, Apple Watch, watch install and iPhone Duo hardware checks. If the owner wants it waived too, record that explicitly.
<!-- SECTION:NOTES:END -->
