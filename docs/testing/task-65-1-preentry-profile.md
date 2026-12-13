# TASK-65.1: bounded pre-entry Time Profiler attempt (M5 L-005-05) — INVALID, no profile

One coordinator-authorized, non-audit, observational attempt on 2026-12-13 UTC
(2026-12-12 local). **It produced no trace and no measurement.** The host
watcher never opened the attach gate (three defects in a script that had not been
exercised before this run), so the test failed *before entering the lesson* by its own
design. Nothing here characterizes lesson rendering cost, the M1/M5 `Code=-56`
failures, or SwiftUI update frequency. The timeout cause remains unproven, and no
retry was made. Per the run limits ("one xbuild invocation, one recording, no fallback"), the attempt is
closed rather than repeated.

## Method (as built)

- Source: baseline `217a3aa0bbb8fdea4cab6d26ab4b63195a684983`; diagnostic commit
  `ead2053b963ee0bd040d6a1969e2006df60c3bc6` added one temporary method,
  `CanadianHamLessonFiguresUITests.testTask651ProfileM5L00505`, and no other
  app/test change. It was reverted afterwards: the final net diff of `apps/` against the baseline is
  empty. The method is preserved as
  `task-65-1-preentry-profile/diagnostic-test-method.swift.txt` (not compiled in any target).
- The test performs **no accessibility audit**. It launches into Learn
  (`-CanadianHamInitialScreen learn`), writes a `learn-landing-ready` marker, then waits
  up to 240 s for a host-written `attach-confirmed` gate file. Without the file it
  fails and never enters the lesson. With it, it taps Learn → first
  "Open module" (Module 5 has order 1) → "Capacitors, inductors, reactance, and
  resonance" (L-005-05) and reuses the existing figure scroll/position helpers on
  `parallel-lc-resonance`. Timestamped markers go to
  `/var/tmp/task-65.1-m5-profile-20261213-markers/markers.log`.
  `XCUIApplication` has no public process-identifier API (checked in the iOS 27.2
  XCTest/XCUIAutomation headers), so the PID comes from the host:
  `ps` entries scoped by the owned simulator UDID, cross-checked against
  `simctl spawn <udid> launchctl list`.
- `task-65-1-preentry-profile/watch-and-record.py` (host side) waits for the ready marker,
  finds the PID, compares installed binary UUIDs (`dwarfdump --uuid`) with the isolated
  DerivedData dSYMs, starts `xcrun xctrace record --template 'Time Profiler' --device <udid>
  --attach <pid> --time-limit 180s --no-prompt --notify-tracing-started <name>`, and
  opens the gate only after the supported Darwin start notification arrived with xctrace
  still alive. It interrupts xctrace after the `profile-done` marker. The fixed pause alone is not
  accepted as attach proof.

## Run

- Owned simulator: freshly created iPhone 17 Pro, iOS 27.2,
  `C866831B-5D48-4B25-9446-037D420A3761`; used only for this run and deleted afterwards
  (absence verified). `XBUILD_KEEP_SIMS=1`.
- Runner (one gate wait, one `xbuild`; quiet gate passed at once, launch load 4.80/5.45/8.65,
  threshold 15 unchanged, `--wait-timeout 900`):
  `XBUILD_KEEP_SIMS=1 scripts/run-figure-plan-quiet.sh --wait-timeout 900 --simulator-id C866831B-5D48-4B25-9446-037D420A3761 --out /var/tmp/task-65.1-m5-profile-20261213/runner -derivedDataPath /var/tmp/task-65.1-m5-profile-20261213/DerivedData DEBUG_INFORMATION_FORMAT=dwarf-with-dsym -only-testing:CanadianHamUITests/CanadianHamLessonFiguresUITests/testTask651ProfileM5L00505`
  (expanded command in `runner/command.txt`).
- Result: `xcodebuild` exit 65, `TEST FAILED`, **1 test, 1 failure**:
  `testTask651ProfileM5L00505` failed after 254.047 s with "Profiler attach was not
  confirmed before lesson entry; the measurement is invalid." Wall time including build 407 s.
  Load samples (1m): max 373.75; maxima 1/5/15 m 373.75/140.21/66.23, 8 samples (host busy with the
  build and other projects).
- Markers (UTC): `04:07:48.384` test-start, `04:08:00.643` learn-landing-ready,
  `04:12:00.716` attach-gate-timeout. **No `open-module-tap`, no lesson entry, no scrolling.**
- No xctrace process was ever started in any attempt; there is no trace, no parser/render/navigation/scroll sample
  window and no sample count. The sampling analysis the task wanted did not happen.

## Why the gate never opened (all host-script defects, none in the app)

1. Attempt 1 (04:08:01Z): the ps filter required the command line to *end* with
   `CanadianHam.app/CanadianHam`, but the process command line includes its launch
   arguments → "found []".
2. Attempt 2 (04:11:37Z, started manually inside the test's 240 s window): the launchctl cross-check
   took the first match, which was the `xctrunner` label, not the app (`5649 … UIKitApplication:org.davidjensenius.CanadianHam[5b3f]`).
3. Attempt 3 (04:11:47Z, again inside the window): the app PID 5649 and cross-check agreed, and installed
   `CanadianHam.debug.dylib` (`03DB30BC-820C-3A0A-886C-08A826B67F85`) and
   `CanadianHamContent_…_PackageProduct` (`4868E6F5-1AAE-355E-86B7-0F3265E38A2A`) matched dSYMs in the isolated DerivedData
   (`CanadianHam.app.dSYM`, `…Content….framework.dSYM`), but the script also demanded a dSYM for the
   stub executable `CanadianHam` (`1675DA52-00BE-395C-AA72-08AC27BBA401`), which has none under
   the debug-dylib build. It aborted before starting xctrace; the 240 s gate expired 04:12:00Z.

The committed script keeps the fixes for 1 and 2 as they ran; the stub-executable requirement
was corrected afterwards and **that last correction has not been run**. This did not demonstrate that
pre-entry attach works or fails. The notification-based start verification remains untested too.
Also untested: whether `xctrace` SIGINT exits cleanly and whether an attached recording would survive
the test runner's lifecycle. These steps must be treated as unproven.

Watcher logs from all three attempts, the runner summary, `xbuild.log`, and the
`figures.xcresult` are private artifacts under `/var/tmp/task-65.1-m5-profile-20261213/` (not in
the repository). `xbuild` also logged `xcrun: error: unable to find utility "simctl"` while collecting
post-failure simulator diagnostics, a wrapper/diagnostic issue that did not affect the result.

## Limits and next decision

- This run measured nothing about parsing, rendering, navigation or scrolling cost; no claim is made
  about the M1 lesson (L-001-02) or M5 at all, nor about audit internals (not run). The structural
  and L-006-03 earlier results in `task-65-flakes.md` and the Backlog notes stand unchanged.
- The route (module list → lesson row) differs from the failed audit's direct initial-lesson launch,
  which was needed so attach could precede entry; a later valid profile would be a comparison only.
- A further attempt needs a **new** coordinator authorization (a second quiet-gate wait, one
  `xbuild`, one recording) plus the unrun watcher correction above. It would first dry-run the watcher
  logic against a harmless owned-simulator process without an xbuild test, if the coordinator
  allows that, to avoid spending another test invocation on script defects.
