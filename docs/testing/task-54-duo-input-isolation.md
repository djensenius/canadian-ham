# TASK-54: standalone iPhone Duo keyboard and back-button isolation probe

**Status: TASK-54 stays In Progress.** AC #3 is not checked here; the coordinator decides after
review whether this evidence satisfies it. Nothing in this document is real-hardware evidence
(the hardware checks are owner-waived and were not performed, `decision-1`). Nothing in the app, in
the four existing tests, in any audit or in any shared helper changed, and the four existing
tests were not rerun.

## What was run

One tiny standalone iOS app plus UI-test bundle, built from the same sources and the same
DerivedData for both runs, in a fresh directory outside the checkout (no CanadianHam code,
question bank, network, secrets or provisioning). Source is archived, not wired into any target, in
[`docs/evidence/task-54/probe/`](../evidence/task-54/probe/); it is not compiled by any
`apps/apple` target.

Three UI-test methods (the only methods, run once per device):

| Method | Mechanism it mirrors | What it records |
| --- | --- | --- |
| `testSwiftUISheetKeyPressProbe` | The compact calculator's SwiftUI sheet path: `.focusable(true)` + `.focused` + `.onKeyPress`, focus assigned asynchronously after the sheet appears | sheet presented, window attached, app active, focus requested, focus state reported (immediately and after a 0.7 s settle), `onKeyPress` count, characters, value |
| `testUIKitResponderKeyPressProbe` | The inspector/calculator UIKit responder: `canBecomeFirstResponder`, `didMoveToWindow` hook, asynchronous `becomeFirstResponder`, `pressesBegan` | same fields, plus the actual `becomeFirstResponder()` return, `UIPress.key.keyCode` and characters |
| `testDefaultNavigationBackProbe` | Ordinary `NavigationStack` + `NavigationLink`, default back item, no custom button or identifier | destination marker, button inventory (label, identifier, frame, hittable), `navigationBars.buttons` and `toolbars.buttons` counts, full hierarchy, then a functional return through whichever default back control is exposed |

Diagnostics are separate non-focusable `Text` elements and a window-attachment reporter that never
becomes first responder. The test taps only "Open probe", waits for the diagnostics to settle, then
calls the SDK key-synthesis API `app.typeKey("7", modifierFlags: [])`. It never taps the responder
or forces focus. A focus value of `true` is recorded as an observation and is not treated as proof
that a key arrives. The key is XCTest-synthesized, not physical hardware input.

Before the first `xbuild` invocation the sources were typechecked with
`swiftc -typecheck -swift-version 6` against the iphonesimulator 27.2 SDK (app and UI tests, zero
warnings after one fix round) and the project was generated with the installed XcodeGen.

## Environment

- Host Xcode 27.2 (27B52), `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`, `XBUILD_KEEP_SIMS=1`,
  explicit owned simulator UUID per run. The unrelated booted `audio-pilot-A090-iPad` simulator was
  not touched.
- Command (both runs; `<udid>`, `<name>` differ only in the destination and result bundle):
  `xbuild -project Task54Probe.xcodeproj -scheme Task54Probe -derivedDataPath <probe-dir>/DerivedData -destination "platform=iOS Simulator,id=<udid>" -resultBundlePath <probe-dir>/evidence/<name>.xcresult -parallel-testing-enabled NO -parallel-testing-worker-count 1 -maximum-concurrent-test-simulator-destinations 1 test CODE_SIGNING_ALLOWED=NO`
- One `xbuild test` invocation per device. Source hashes and project hash are in
  [`source-hashes.txt`](../evidence/task-54/results/source-hashes.txt); they were identical before the
  control, after the control and after the Duo run. App and test-runner binary hashes
  ([after control](../evidence/task-54/results/binary-hashes-after-control.txt),
  [after Duo](../evidence/task-54/results/binary-hashes-after-duo.txt)) are identical, because the Duo run
  reused the control's build products (no rebuild). The same binary therefore ran on both devices.

| | Control | Duo |
| --- | --- | --- |
| Device type | `com.apple.CoreSimulator.SimDeviceType.iPhone-18-Pro` | `com.apple.CoreSimulator.SimDeviceType.iPhone-Duo` |
| Runtime | `com.apple.CoreSimulator.SimRuntime.iOS-27-2` (general, 27.2 build 24B8117) | `com.apple.CoreSimulator.SimRuntime.iOS-27-2-iPhone19-4` (special, 27.2 build 24B91016s) |
| Owned simulator | `task54-control-iPhone18Pro`, `D9930D82-5037-4B2C-9521-4497D816ECF6` | `task54-duo-probe`, `76525C17-9738-45BC-9FF9-C5835BD087DF` |
| `SIMULATOR_MODEL_IDENTIFIER` | `iPhone19,2` | `iPhone19,4` |
| App frame | 402 × 874 pt | 466 × 678 pt |
| Invocation | 2026-12-13 04:44:43Z to 04:50:11Z UTC (includes lock wait and the build) | 04:51:33Z to 05:04:05Z UTC (about 10 minutes waiting on the shared `xbuild` lock; testing took 122 s) |
| Result | `** TEST SUCCEEDED **`, exit 0 | `** TEST FAILED **`, exit 65 |

The two runtimes are different runtime builds with the same version number (27.2), so a difference
may come from the runtime build as well as from the device type. The control used the same SDK and
binary but not the same runtime build, as the task required (the special Duo runtime was not used
for the control).

Both owned simulators were deleted afterwards (`simctl list` shows no `task54` device). `xcodebuild`
logged `Failure collecting diagnostics from simulator ... unable to find utility "simctl"` on both
runs; this is the runner's own post-test diagnostics collection, not a probe result. The `.xcresult`
bundles stay in the ephemeral probe directory (`/private/tmp/task54-isolation.SGCGcv/evidence/`,
control 788 KB, Duo 19 MB with the automatic screen recordings) and are not committed; the probe's own
text attachments and the `xbuild` result lines are in [`docs/evidence/task-54/results/`](../evidence/task-54/results/).

## Results (per test, no retries)

| Test | Control iPhone 18 Pro (general 27.2) | Duo (iPhone19-4 27.2) |
| --- | --- | --- |
| `testSwiftUISheetKeyPressProbe` | passed (16.221 s): `pressCount=1`, characters `7`, value `7` | **failed (19.499 s)**: `pressCount=0`, no key, value empty |
| `testUIKitResponderKeyPressProbe` | passed (14.272 s): `becomeFirstResponder=true`, `pressCount=1`, `lastKeyCode=36` (the `7` key), value `7` | **failed (15.930 s)**: `becomeFirstResponder=true`, `pressCount=0`, no key |
| `testDefaultNavigationBackProbe` | passed (17.530 s): back control under NavigationBar, label `Probe Root` | **failed (13.608 s)**: no button under `navigationBars`; back control under Toolbar |

Duo: 3 tests, 5 failures (one assertion in the navigation test, two in each keyboard test). The
failures are the probe's assertions and are recorded as data, not retried.

### Keyboard

On both devices every precondition the probe measures held before the key was sent: sheet presented,
window attached, app active, focus requested, and focus reported `true` immediately and after the
settle (SwiftUI `@FocusState`; UIKit `becomeFirstResponder()` returned `true` and `isFirstResponder`
stayed `true`). After `app.typeKey("7", …)` the control's app code received the key in both
mechanisms (the control run proves the probe can receive keys). On the Duo, after the identical
sequence and identical reported focus state, neither `onKeyPress` nor `pressesBegan` was ever called:
`pressCount=0` in both. Focus acquisition did not fail, so an activation or window-attachment lifecycle
problem is not what the Duo run shows; the key never reached app code.

### Back control

Control: the default back item is a Button `BackButton`, label `Probe Root`, frame `(16, 62, 44, 44)`,
inside the `NavigationBar`; `navigationBars.buttons.count=1`. Duo: `navigationBars.buttons.count=0`; the
only button in the app is `BackButton` with **no label** at `(399, 179, 38, 38)` under an element of
type `Toolbar` (identifier `Toolbar`, frame equal to the whole 466 × 678 window), while the
`NavigationBar` (identifier `Destination`) contains only its title text. That is the same type,
identifier, size and frame the lesson reader showed in the earlier Duo failure hierarchy (TASK-54
notes, `{{399, 179}, {38, 38}}`). The probe still returned to the root marker by tapping that
exposed control (`toolbars.buttons.firstMatch`): the only Duo failure in that test is the
`navigationBars` assertion. The full hierarchies are in `results/*-attachments.txt`.

## Classification and confidence

1. **Keyboard (the three calculator tests): observed Duo-simulator limitation for XCTest-synthesized
   hardware-keyboard events, not a CanadianHam calculator defect.** An independent minimal app, with no
   CanadianHam code, using the same SwiftUI and UIKit mechanisms and reporting a true first-responder
   state, receives the key on the iPhone 18 Pro control and receives none on the Duo, on the same binary.
   This also fits the recorded app failures (display `0` instead of `7`, `2` instead of `23`). The
   first-responder request already waits for window attachment in the app, so no additional lifecycle
   hook is indicated. Confidence: medium-high that the cause is outside the app; limits below.
   `testCalculatorValueResetsForNewMockExam` fails before it reaches the reset step (its first keyboard
   assertion), so the probe explains that test's recorded failure only through the shared key-delivery
   path; the reset logic itself was not exercised on the Duo.
2. **Back button (`testHintToolLadderAndLessonLink`): observed Duo-simulator hierarchy-exposure
   difference, not an app navigation defect.** A plain `NavigationStack` with the default back item shows
   the identical exposure as the lesson reader: the back control is outside `NavigationBar`, under
   `Toolbar`, unlabeled, and the test helper (`tapNavigationBack`) queries only `navigationBars.buttons`.
   Navigation itself works when the exposed control is tapped. Confidence: high for the exposure
   difference on this runtime; the probe says nothing about the label real VoiceOver reads (the
   simulator exposes none) or the on-device position (hardware waived, not performed).

Limits: one run per device and one key (`7`); synthesized events only; the Duo ran on the special
`iPhone19-4` runtime build and the control on the general build, so device-type and runtime-build
effects cannot be separated (the earlier 27.1 Duo and iPad Air controls in the TASK-54 notes also fit);
the probe runs outside the app's lesson, sheet-detent and exam-tool context; the four existing tests were
deliberately not rerun, and this is neither a hardware result nor a waiver of the quiet-host or audit
rules. No test was relaxed, skipped or retried, and no simulator workaround was added to the app.

## Recommended next step

No product fix is indicated by this evidence. If the coordinator accepts these as classified simulator
limitations, TASK-54 AC #3 can be checked with this document as evidence and the TASK-15 tests stay
unchanged. Whether a test-helper change (for example also querying `toolbars.buttons` for the back control)
would count as weakening is a decision for the coordinator or owner; none was made here. If the
coordinator wants a runtime-versus-device-type split, the one cheap extra measurement is the same probe on
a Duo device created on the general `iOS-27-2` runtime, if the type accepts it.

## Reproduce

`xcodegen generate --spec project.yml` from a copy of `docs/evidence/task-54/probe/`, then run the command
above against any owned simulator (one invocation per destination). `project.yml` sets no signing or
team, so no provisioning is needed.
