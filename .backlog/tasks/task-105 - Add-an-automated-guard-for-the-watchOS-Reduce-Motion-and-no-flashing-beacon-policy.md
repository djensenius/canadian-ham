---
id: TASK-105
title: >-
  Add an automated guard for the watchOS Reduce Motion and no-flashing-beacon
  policy
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T02:55:40Z'
updated_date: '2026-12-13T05:45:37Z'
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
- [x] #1 The watch sources are audited for ornamental animation, flashing or blinking output and Reduce Motion handling, and the findings are recorded in the task notes without claiming manual verification
- [ ] #2 An automated guard (unit test, source-level check or targeted UI test) fails if the watch app adds animation that ignores Reduce Motion or a visual flashing Morse output, and an existing test or new one covers cancellation of output on exit/inactivity
- [x] #3 No existing audit, test or helper is weakened, skipped or given an exception handler, and the targeted watch tests run once via xbuild with per-test results recorded
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Audit watch sources for animation, flashing and Reduce Motion handling (read-only).
2. Add scripts/check-watch-motion-policy.mjs: comment/string-stripped token scan for animation/timer/visual-state constructs, Morse visual-beacon isolation, lifecycle cancellation hooks (onDisappear, scenePhase != .active, settings change), CanadianHamWatch source-scope check, with positive/negative fixtures and --self-test.
3. Wire it into pnpm test (test:watch-motion-policy) so CI runs it; document limits in docs/accessibility.md.
4. Validate: self-test, live check, typecheck, pnpm test, test guard; run existing deterministic watch cancellation tests once via xbuild with per-test results.
(Plan recorded after the audit/design draft but before the first commit; no Apple source or test changes planned.)

Reopened for PR #1460 accepted Copilot finding 4902596540 (backtick-escaped member names bypass the guard):
5. Plan: normalise escaped-identifier backticks in stripSwift code scanning (blank the delimiters in code only; comments/strings already stripped, interpolation code kept, line numbers preserved) so every existing rule family sees `x.`name`` as `x. name `; add isolated fixtures per animation/background/overlay/mask/scrollTransition/transaction (call, trailing closure, newline, space), plus accepted fixtures for backticks in comments/strings, longer identifier prefixes and key paths; mutation-check; rerun guard self-test/live, links, diff, test guard only. No Swift/app/project/test/audit changes; AC2 stays unchecked until review.

6. Preemptive lexical fix (review low 2): in stripSwift scanCode consume a backtick-delimited identifier atomically up to its closing backtick on the same line (Swift 6.4.2 swiftc -parse confirms punctuation such as /*, */, quotes and // is allowed inside, newline and backslash are not). Plain names stay visible for rule matching; punctuation content is blanked; an unterminated or newline-broken backtick is blanked alone so the rest of the source is still scanned. Add isolated fixtures and rerun guard checks only. AC2 stays unchecked pending review.

7. Reopened for PR #1460 accepted Copilot finding 4902648754 (thread PRRT_kwDOUxZq_M7DaUfK, medium): MORSE_ISOLATION_RULE omits the WatchMorseOutput protocol, so an external conformer (for example a WatchBeaconView-backed output) could render playback state outside WatchMorse files. Plan: add WatchMorseOutput plus the other injected types the WatchMorsePlayback initialiser accepts or returns (WatchMorseScheduler, WatchMorseScheduledWork, WatchMorseLiveScheduler, WatchMorseHapticCooldown) to the isolation family, nothing wider (no type-graph analysis); keep WatchMorseView routing allowed; add isolated external-conformer fixtures asserting the isolation rule that the old rule passed, plus comment/string and longer-name positives; rerun guard live/self-test, links, diff, test guard only. AC2 stays unchecked pending review.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Audit (source reading + grep of apps/apple/Platforms/watchOS, CanadianHamWatchTests, CanadianHamWatchUITests; no manual, Reduce Motion, VoiceOver or hardware verification claimed): no withAnimation/.animation/transition/symbolEffect/TimelineView/Canvas/Timer/Core Animation use, no accessibilityReduceMotion reference, no colour/opacity/shape/image styling in WatchMorse*.swift. Morse output = WatchKit haptic presets + generated tone + text pattern. Only system-provided motion is the stock indeterminate ProgressView in WatchPracticeView (not covered by the guard). WatchMorseView cancels playback on onDisappear, on scenePhase != .active, on settings change, answer submit, Output settings, audio interruption and media-services reset.
Implemented scripts/check-watch-motion-policy.mjs (host-side Node, no Apple target changes): strips comments/strings, rejects listed animation/timer/Core Animation/SpriteKit tokens in all watch sources, visual-state modifiers/Color/shapes/Image in WatchMorse*.swift, Morse playback types outside WatchMorse files, #if false; requires playback.cancel() in onDisappear, scenePhase (phase != .active) and settings onChange hooks; fails if the CanadianHamWatch target compiles an unlisted Swift source path. Limits are documented in the script header and docs/accessibility.md. Wired as pnpm test:watch-motion-policy inside pnpm test (CI runs pnpm test).
Validation at commit b49444c6812600f61b567b7d517f1b77abf856ab: pnpm test:watch-motion-policy (self-test: 16 motion, 8 beacon, lifecycle, comment/string, scope fixtures; live: 11 watch sources) passed; manual mutation of the live view confirmed failure; pnpm typecheck, pnpm check:links, pnpm test (314 web tests etc.), test-guard (no guarded changes) passed. One targeted xbuild run on watchOS 27.2 simulator 94837FC8-7DDD-4AF9-B800-3D6692356516 (only 27.2 runtime installed; destination by UUID): WatchMorseTests/testCancelBeforeStartAndMidSequenceInvalidatesEvenStaleCallbacks passed (0.003s); WatchMorseTests/testVoiceOverStartDelayAppliesToBothOutputsAndCanBeCancelled passed (0.001s); xcresult /tmp/task105-watch.xcresult, log /tmp/task105-watch-xbuild.log. No full Apple suites run; iOS/macOS/tvOS/visionOS unaffected (no Swift/project changes). Independent review pending.

Review hardening (commit f4cbce4fff3481659facf27afdda5a1bbb607d3e): motion rules now reject any .animation/.transaction member (calls, trailing closures, assignments), Transaction, and .linear curves; scope parser rejects every CanadianHamWatch source entry that is not the "- path:" form (shorthand, flow mapping, quoted path); repo root uses fileURLToPath; docs wording corrected (visual-state rules apply to WatchMorse* files only). Documented as heuristic limits, not fixed: dead/conditional branches inside lifecycle hooks and conditional Text driven by new playback state (script header + docs/accessibility.md); the guard is a token scan, not a Swift AST. Self-test now 21 motion fixtures. Reran only guard self-test/live, check:links, test guard. The Apple per-test results recorded above were for source b49444c6812600f61b567b7d517f1b77abf856ab (watchOS 27.2 sim 94837FC8-7DDD-4AF9-B800-3D6692356516, left Shutdown) and remain valid: no Swift, project or test files changed since.

Final review fix (commit 519274cc63efed40ab41550dd6159e2e01af0848): sources scan now continues across blank/comment lines until the next non-comment line indented <=4 (isolated shorthand fixtures after blank, comment and indented-comment lines; resource entries with indented options still pass live); added isolated motion fixtures (.transaction closure, Transaction(), .linear) verified by mutation; quoted-path comment corrected. Reran only guard self-test/live, diff --check, check:links, test guard; Apple results for b49444c6812600f61b567b7d517f1b77abf856ab stand (no Swift change). Status remains In Progress pending review.

Coordinator final review acceptance 2026-12-13: APPROVE WITH NOTES on dc26091103ff211af5d907d76de629cd65fb72b2 after all three full-diff pages and the fix-only page; no high/medium findings. Blank/comment source-block holes and non-isolating motion fixtures fixed in519274cc. Remaining limitations accepted as bounded source-contract scope: XcodeGen templates/includes/duplicate source keys and resource-entry type changes are not fully modeled; none exists in the current target, and project membership changes still require review of regenerated project files. The guard is not a Swift AST, control-flow proof or universal flash detector. All three ACs supported; two targeted watch cancellation tests passed once (0.003s/0.001s), no Swift/project/test changes afterwards and no rerun needed. Normal CI/Copilot still required before merge; no app or audit changes, manual waiver unchanged.

Reopened after PR #1460 Copilot MEDIUM finding 4902417338 (accepted): paren-only matching missed trailing-closure .background{}/.overlay{}/.mask{} in Morse files and .scrollTransition{} outside them. Fix commit 53a2e556bbca69bb722348c3f5bd0220d8a44e3d: modifier families match member name followed by ( or trailing { with whitespace/newlines around dot and bracket; rules run over whole stripped file; isolated fixtures per background/overlay/mask/opacity/foregroundStyle/hidden and per transition modifier (incl. non-Morse scrollTransition); longer names, key paths, comments and strings stay accepted; mutation-verified. AC 2 stays unchecked until the fix is reviewed. Reran only guard self-test/live, diff --check, check:links, test guard; no Swift/app/project/test change, so the two watch cancellation test results (b49444c6) and the earlier full-workspace pnpm test result stand. Scope/heuristic limits unchanged.

Coordinator accepts independent APPROVE WITH NOTES on892e6789c7236d0e7b7cec09ee86997c73e78a58 (all4 full-diff pages and fix commit read). Copilot4902417338 trailing-closure/whitespace forms now covered in all affected rule families; isolated rule-specific fixtures and12 mutation trials confirm regression detection. Current regex flags are gm and no rule has flags, so possible future flag preservation is nonblocking. Whole-file lexical matching may fail closed on field names resembling modifiers; this is accepted conservative behavior. Limitations outside listed tokens remain explicit, not a universal Swift parser claim. No Swift/project/test changes or Apple reruns; two existing cancellation passes remain applicable.

Reopened for PR #1460 accepted Copilot finding 4902596540 (backtick-escaped member names bypassed the guard). Fix commit 7f902f3d3d4ab44a61ca1e2c3b2c1314749a4495: stripSwift now blanks the backticks of escaped identifiers in code only (comments/strings already stripped, interpolation code kept, positions and line numbers preserved), so every existing rule family sees x.`name` as x. name; isolated fixtures for escaped animation/transaction (non-Morse), background/overlay/mask (Morse), scrollTransition (non-Morse) in call, spaced, trailing-closure, newline and spaced-dot forms, escaped names in string interpolation, plus accepted fixtures for backticks in comments/strings, longer escaped names and key paths; mutation-checked. Heuristic scan, not a Swift AST; limits unchanged. Reran only guard self-test/live, diff --check, check:links, test guard; no Swift/app/project/test/audit change, so the two watch cancellation results (b49444c6) and the earlier full-workspace result stand. AC 2 unchecked, status In Progress pending review.

Review low 2 fixed preemptively (commit a5e63cf704c1ab24b2c9971cde54f48b8d57c2db): swiftc 6.4.2 -parse (parse-only, no build) confirmed raw identifiers may contain /*, */, //, quotes and spaces but not newline or backslash. scanCode now consumes a backtick identifier as one same-line token before reading its punctuation as comment/string/bracket syntax; plain names stay visible to rules, punctuation content and delimiters are blanked, positions preserved; an unterminated or newline/backslash-broken backtick is blanked alone so the rest of the source is scanned. Isolated fixtures: seven punctuation raw identifiers adjacent to real animation/scrollTransition/background calls (four layouts each), unterminated-backtick and interpolation cases, innocuous raw identifiers, comments and strings accepted; five mutation runs failed as intended (one after adding a missing newline fixture). Heuristic scan, not a Swift AST; limits unchanged. Reran only guard self-test/live, diff --check, check:links, test guard; no Swift/app/project/test/audit change; AC 2 unchecked, In Progress pending review.

Coordinator final acceptance: independent APPROVE WITH NOTES on c74b6bf94bf9f02b07d033fe5a65d5f8b4a1fdb2 after all4 full-diff pages plus fix/post-review pages. Copilot4902596540 fixed by lexical code-only escaped-identifier normalization (7f902f3d), then raw identifiers with punctuation consumed atomically in a5e63cf7 so fake comment/string delimiters cannot hide following listed code. Positions/interpolation preserved, fixtures and mutation checks pass. No high/medium findings. Remaining accepted heuristic limitation: Swift regex literals are not parsed and adversarial regex contents may hide tokens; current watch sources contain no regex literals. This is not a Swift AST or security boundary, and reviewers must inspect unsupported syntax/indirection. No additional Apple tests required or run; earlier two cancellation tests remain2/2 with identical app/test sources.

Copilot 4902648754 (thread PRRT_kwDOUxZq_M7DaUfK, medium) accepted and fixed in commit 43c0f33fa62ea1c81738810756c08b5ac2f6b0c0: the isolation rule now also covers WatchMorseOutput and the other types WatchMorsePlayback's initialiser accepts or returns (WatchMorseScheduler, WatchMorseScheduledWork, WatchMorseLiveScheduler, WatchMorseHapticCooldown); no type-graph analysis. Isolated fixtures: external WatchMorseOutput conformer, a WatchBeaconView with opacity holding the output, and the other injected types, each asserted to hit only the isolation rule (and to pass the previous rule); routing WatchMorseView, longer names, comments/strings and Morse-file conformers are accepted; removing WatchMorseOutput from the rule fails the self-test. Reran only guard live/self-test, diff --check, check:links, test guard; no Swift/app/project/test/audit change. AC 2 unchecked, In Progress pending review.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Final review APPROVE WITH NOTES on dc26091103ff211af5d907d76de629cd65fb72b2; all pages read, no high/medium findings. Motion/transaction/linear and YAML blank/comment regression fixtures are isolated and mutation-verified, live11-source guard passes; typecheck/full pnpm test/link checks from initial implementation retained with guard/link/test-guard reruns for subsequent script-only fixes. No Apple app/test target files changed; runtime cancellation results remain 2/2 on watchOS27.2. Remaining source-parser/Swift-heuristic limits are explicitly accepted, not a hardware or universal motion-safety claim.

Trailing-closure fix53a2e556 resolves Copilot4902417338 across background/overlay/mask/scrollTransition and related listed modifiers, including spaced/newline/comment-separated forms with isolated fixtures. Independent review APPROVE WITH NOTES, no high/medium findings. Guard and links/test-guard checks pass; no Apple or unchanged web-suite rerun needed. Normal CI/Copilot merge gate still pending.

Final escaped/raw identifier fixes7f902f3d/a5e63cf7 close Copilot4902596540 across all covered named modifier families without changing Swift app/tests/audits. Final independent review APPROVE WITH NOTES on c74b6bf9, all pages read, no high/medium findings. Guard self-test/live, links, diff and Test guard passed; two watch cancellation tests retained. Regex-literal parsing remains an explicitly accepted bounded-scanner limitation and will be tracked as post-v1 hardening rather than claiming universal coverage.
<!-- SECTION:FINAL_SUMMARY:END -->
