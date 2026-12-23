---
id: TASK-114
title: Deliver B001 and B005 hints to internal iPhone and iPad TestFlight
status: In Progress
assignee:
  - '@coordinator'
created_date: '2026-12-23T12:36:31Z'
updated_date: '2026-12-23T13:00:47Z'
field_updated_at:
  content: '2026-12-23T13:00:47.743Z'
labels: []
dependencies: []
priority: high
type: task
ordinal: 217000
workflow_history:
  - at: '2026-12-23T12:36:32Z'
    status: In Progress
  - at: '2026-12-23T12:51:43Z'
    checked: {ac: [1, 2]}
---

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Verify exact accepted main, current iOS legacy fallback eligibility, post-merge checks and the documented owner Mac check waiver. Export and inspect one internal-only signed phone/watch artifact using existing tooling.
- [x] #2 Upload only the inspected internal-only artifact once and verify it is processed and internal-testable, with no settings or group changes.
- [ ] #3 Record exact delivered source/build and update the iOS Cloud floor through reviewed PR before any later Cloud archive.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Check frozen-input identity and live eligibility; export only and inspect the exact signed artifact, transfer it once if all gates pass, verify processing read-only, then land iOS floor and delivery record.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner explicitly authorized the current internal iOS/iPadOS TestFlight fallback and extended the macOS hosted unit-test waiver to this release; record NOT RUN, not PASS. Content-only Apple inputs, unchanged from the three independently reviewed simulator lanes. No change to RC or wider-distribution gates, no Mac binary/retry, no workflow/permissions/group changes. Accepted main d1cafb530687484e88a3d389e32a66ad6ad630e7; typecheck, full pnpm test, schema/import/hints, web build and URL/CSP green after French test-only fix.

2026-12-23 internal iOS/watch TestFlight delivery verified from primary main d1cafb530687484e88a3d389e32a66ad6ad630e7 (matches origin/main; diff vs frozen ac6fd62c45da08804a689acc493cd60c96cf2c6c is only policy/Backlog + apps/web/src/App.test.tsx; all Apple/watch/content inputs identical; reviewed iOS Default 425 pass / 3 documented iPhone skips; macOS hosted unit lane honestly NOT RUN per owner waiver). Fresh post-merge main checks all passed (typecheck, pnpm test 321 web + all packages/guards, schemas 61/61, import:check, check:hints 984 + self-test, build:web + URL/CSP audit, Apple network/iCloud/required-reasons + self-tests, fastlane-test 15/1175, content-swift 27/27). Fresh read-only GET ASC preflight (18 2xx GETs at 2026-12-23T12:39:39Z): 11/11 ciProducts resolved to other apps (0 matching Canadian Ham 6821356982), 117 builds (latest iOS 1.0.0/202611080035 VALID INTERNAL_ONLY, 0 small-int Cloud builds, no option-b version bump), 0 competing iOS uploads above floor, sole Internal group with no public link. Exported via existing fastlane ios beta distribution:false export_only:true (xbuild, build keychain, child umask 022): build 1.0.0 (202612230740), IPA fastlane/builds/ios/202612230740/CanadianHam.ipa (19,498,707 bytes, SHA-256 915e1910074e7e613137c09e28f6900ba10fe960aa63d930fb11c23f56506de8), archive fastlane/archives/ios/CanadianHam-202612230740.xcarchive with both CanadianHam.app.dSYM and CanadianHamWatch.app.dSYM retained. Full inspection passed: internal-only ExportOptions (testFlightInternalTestingOnly=true), Apple Distribution/team 9JALHNGRBQ, deep/strict codesign, exact no-cloud/no-push entitlements, byte-identical privacy manifests (phone CA92.1+35F9.1, watch 35F9.1, no tracking/collection), official-basic-exam in phone only per decision 2A (6 files, absent from watch), all 984 hints byte-identical (b-001 199/199, b-005 142/142), watch 988 byte-identical Basic/explanation JSONs (digest c1866e3ec88bd3b1c99bcd6ae349109a9674a0b694884f81cc52e9ebf22548ff, 1004 regular files, independent=true, AppIcon in Assets.car, Apple-only otool links), 3147 ZIP/extracted entries with 0 permission findings, 0 actool warnings. Pre-upload hash/ASC recheck passed, then single authorized transfer via fastlane ios beta distribution:false artifact_path:<exact IPA> succeeded (exit 0 at 2026-12-23T12:47:31Z, no rebuild). Read-only ASC verification at 2026-12-23T12:51:09Z confirmed IOS 1.0.0 / 202612230740: processingState=VALID, buildAudienceType=INTERNAL_ONLY, internalBuildState=IN_BETA_TESTING, externalBuildState=NOT_APPLICABLE, expired=false, upload state COMPLETE (0 errors/warnings), sole Internal beta group with no public link. ACTUAL NEW iOS FLOOR: ios 1.0.0 202612230740 (no floor file edits made here; AC #3 open for coordinator floor PR). Private sanitized evidence retained (26 files, secret scan 0 hits). Disclosure: one read-only xcodebuild -version probe ran during initial host inspection before catching the rule; zero xcodebuild invocations used for archive, export, build or test (all used xbuild via Fastlane).

2026-12-23 post-delivery records prepared on branch task-114-internal-ios-hints: updated only the ios 1.0.0 entry in apps/apple/ci_scripts/build-number-floors to 202612230740 (macos 202611050836, tvos 202611080112, visionos 202611080120 intact) and added concise nonsecret delivery records (source d1cafb530687484e88a3d389e32a66ad6ad630e7, B001/B005 hints, VALID/INTERNAL_ONLY/IN_BETA_TESTING, actual verification, macOS hosted unit lane honestly NOT RUN per owner waiver decision-4, no private evidence paths) in docs/release/distribution.md, docs/release/owner-gates.md and docs/testing/task-14.6-watch-release.md. Checks passed: focused real-floor ch_check_build_number checks 10/10 (rejects prior iOS 202611080035/202611080036 and each platform floor, accepts each floor+1), pnpm test:xcode-cloud-scripts 131/131, pnpm check:links, and git diff --check. No Apple build/test/rerun/export/upload or remote ASC calls run; generated Backlog metadata (.backlog/config.yml, AGENTS.md) kept unstaged. AC #3 stays unchecked and task In Progress until reviewed PR merges this floor update to main before any later Xcode Cloud archive.
<!-- SECTION:NOTES:END -->
