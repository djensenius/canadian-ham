---
id: decision-4
title: >-
  Owner engineering-only macOS hosted unit-lane exception for content-only beta
  slices of 2026-12-22 (TASK-112)
date: '2026-12-23T04:23:28Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Owner decision dated 2026-12-22: for the current TASK-112 hint-only beta merge batch and going forward for similar content-only beta slices, the macOS app-hosted unit-test lane is not required for engineering merge solely because shared content resources are bundled into the shared CanadianHam target. The unchanged macOS unit-test host starts the regular app progress service against the ordinary sandbox progress store (TASK-110), and no supported isolation exists on the developer account. This records the owner's explicit decision as a documentation-only policy proposal for normal branch review and PR adoption; it is not a test result, private correspondence, or authorization to merge or release.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
For engineering merges only, after this policy update is reviewed and adopted, the macOS hosted unit-test lane is not required for the current TASK-112 hint-only beta slice or going forward for similar content-only beta slices whose only macOS impact is shared content resources (such as question hints, explanations, lessons, figures, or bank/content data) with no changes to native code, Apple tests, Swift packages, string catalogues/SwiftUI text, or build/project/target configuration affecting macOS.
When this narrow exception applies, record the macOS hosted unit lane honestly as NOT RUN (never as Passed, Failed, timed out, or DEFERRED TIMEOUT), do not run the unisolated macOS host against ordinary progress storage, and do not inspect, reset, or modify the ordinary macOS progress store (TASK-110 remains open).
Required macOS checks remain mandatory whenever native code, tests, Swift packages, localization/SwiftUI text, or build/project configuration affecting macOS change. All non-Mac required checks and suites (web/content/schema/hint checks, local macOS swift test in packages/content-swift when triggered, and required iOS Default, tvOS, visionOS, and applicable watchOS/figure/title suites), all CI and Copilot gates, independent evidence review, decision-3 (accessibility-audit Code=-56 timeout disposition), and all release-candidate (TASK-1.6), release, privacy/data-safety, and upload/distribution policies remain unchanged.
While this documentation-only policy update is under branch review and PR approval, it is a policy proposal and does not authorize skipping tests required under current policy, checking off unfulfilled criteria, or merging/uploading content branches.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
For qualifying content-only beta slices after policy adoption, engineering merges are not blocked solely on the unisolated macOS hosted unit lane, while preserving honest NOT RUN status and protecting ordinary user progress storage until TASK-110 isolates the test host. No executable code, test targets, schemes, test plans, assertions, skips, guards, CI workflows, or release documents are changed. Release-candidate qualification (TASK-1.6 still requires full multi-platform release verification), release gates, and separate explicit owner authorization for any upload, deployment, Xcode Cloud workflow, submission, or distribution remain unchanged.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Keep the macOS hosted unit lane mandatory for content-only beta slices solely due to shared content resources (rejected by owner on 2026-12-22); run the unisolated macOS test host against or reset the ordinary progress store (not authorized; violates data safety tracked in TASK-110); weaken or drop macOS checks for native macOS code/test/config changes or waive release-candidate/release gates (not authorized).
<!-- SECTION:ALTERNATIVES:END -->

