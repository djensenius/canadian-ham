# TASK-65.1: one non-audit synchronous-counter visit

## Disposition

The coordinator-authorized diagnostic passed once: **1 passed, 0 failed, 0 skipped**, `testTask651M5L00505SynchronousCounters`, **135.905 s**. This partially characterizes synchronous calls in one baseline M5 L-005-05 visit; it does not explain the original Code=-56 failures or clear any audit/merge gate. Keep TASK-65.1 In Progress, all ACs unchecked. No lazy reader, cache or performance fix is justified by these data.

Baseline: `dc3cfe78e93541f4a2405335e6a2434928599e8c`; pre-temporary task-plan commit: `89969bef3aedf6558ca53a36adfe9ae39e899d9c`; temporary instrumentation: `8e4970eb8e0980429bca8f542bc83f6fcbf4f4ef`; normal revert: `61333d2d171b6ae9a584006dd6cc5c9b22897bcb`. The temporary changes affected only `PlatformLessonMarkdownView.swift`, the existing iOS reader call in `LearnViews.swift`, and one standalone method in `CanadianHamLessonFiguresUITests.swift`. Final `apps/`, `packages/`, `scripts/`, `content/` net diff is empty.

## Run and budget

External evidence root: `/var/tmp/task-65.1-counters-20261213/` (directory label predates the actual UTC run). One invocation, 2026-12-14 **02:59:20–03:10:45 UTC**, through unchanged `scripts/run-figure-plan-quiet.sh --wait-timeout 1800 --simulator-id 7E31428A-473E-4915-8274-DECC3FD6EB74 --out /var/tmp/task-65.1-counters-20261213/runner`, with isolated `-derivedDataPath /var/tmp/task-65.1-counters-20261213/DerivedData` and exact `-only-testing:CanadianHamUITests/CanadianHamLessonFiguresUITests/testTask651M5L00505SynchronousCounters`. `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`, `XBUILD_KEEP_SIMS=1`, serial testing; no substituted load source. The runner forces the figure **plan**, but the exact selection executed only this non-audit method. No full-class/plan run occurred while it existed.

Quiet admission waited **360/1800 s**: five-minute load **29.80 → 14.87**, unchanged threshold **15 = 1.5 × 10 logical CPUs**. Admitted at 03:05:20 UTC (1/5/15-minute load 7.87/14.87/40.69). xbuild exit 0, wall **325 s** including build/launch/test/cleanup; no lock-wait message observed. Subsequent host load was **not quiet**: sampled maxima **463.94/165.05/97.90**, one-minute median 215.61 (7 run samples). The gate guarantees only quiet admission, not an uncontended measurement.

Owned iPhone 17 Pro, general iOS **27.2 (24B8117)**, arm64; host macOS 27.2.1 (26B131), Swift 6.4.2. Only the owned UUID was created/deleted. Public xcresult summary agrees on the UUID/runtime and exactly one passing test with no failures/skips/runtime warnings. Other platforms and all audits/full suites were intentionally not run.

## Measurements

The DEBUG probe required both the selected lesson ID and exact argument `-CanadianHamTask651Counters=L-005-05`. Process-local MainActor aggregates began at zero on app launch. The existing reader passed the same lesson markdown/title/anchor via its lesson initializer. Timers wrapped the actual synchronous renderer and the anchor overload accepting **already-rendered data**; no parser/package change or extra parse was introduced. No display-block or nested timer was added, and timings are not summed.

Each snapshot is the aggregate value **emitted when the AX node's body was built**, not a live counter subscription. A was read after launch/title/figure identity checks, not at the first instruction of lesson entry. Public `keepAlways` string attachments contain:

| Phase | Test-relative activity time | Body entries | Render calls / fallbacks | Render total / max ns | Anchor calls | Anchor total / max ns |
| --- | --- | --- | --- | --- | --- | --- |
| A entry | 15.15 s | 3 | 3 / 0 | 9500332 / 3571291 | 3 | 5456000 / 2415125 |
| B figure visible | 90.48 s | 3 | 3 / 0 | 9500332 / 3571291 | 3 | 5456000 / 2415125 |
| C return to top | 134.75 s | 3 | 3 / 0 | 9500332 / 3571291 | 3 | 5456000 / 2415125 |

Every raw value independently read back as `lessonID=L-005-05;semantics=last-body-built`. Manual field reconciliation confirms positive observed counts/durations, zero fallbacks, and identical/nondecreasing dictionaries. Render total/max: **9.500332/3.571291 ms**; anchor total/max: **5.456/2.415125 ms**. Observed snapshot deltas are zero; this is **not proof of no later body/layout activity or zero scrolling cost**.

The temporary AX root used `.contain`, identifier and value only, preserving queried descendants: the exact reader title and `lesson-figure-parallel-lc-resonance` with its baseline authored alt text were asserted, and plain existing positioning helpers visited the figure and returned to the title/top. This is an AX-tree observation effect, not proof of unchanged VoiceOver/navigation behavior. The callgraph reached no `performAccessibilityAudit`, audit helper, exception or skip. Existing test/helper/assertion bodies were untouched. No full AX debug dump was requested.

## Evidence and limitations

At the evidence root: `run-once.sh`, `admission.log`, `runner/{command.txt,xbuild.log,summary.txt,load.log,figures.xcresult,xbuild.exit}`, `environment.txt`, baseline/instrumented source SHA-256 lists, full instrumentation patch/SHA, revert SHA, static-check/test-guard logs, public summary/activity JSON, and `public-attachments/manifest.json` plus three original string attachments. DerivedData is preserved for review. Public supported `xcresulttool get test-results` and filtered `export attachments --filter 'task651-*.txt'` were used; no denied runner/testmanager logs or alternate transport were accessed.

Two procedural failures are retained, not hidden:

- Cleanup issued `simctl shutdown` even though the verified owned device was already Shutdown; CoreSimulator 405 / shell exit 149. Work stopped. The coordinator authorized revalidation and exact deletion only, without shutdown retry; name/UUID/general runtime/Shutdown state were rechecked, exact UUID deleted and absence verified. No unrelated simulator shutdown/delete was requested.
- An optional offline Ruby validator failed once with a missing-brace SyntaxError at line 20 (exit 1). Work stopped. The coordinator authorized direct/manual reconciliation only; the script was **not repaired or rerun**. `validate-snapshots.rb`, `optional-validator-failure.txt` and the empty `validated-snapshots.json` remain external evidence; the empty file is **not a validation result**. The original raw captures and XCTest pass are unaffected; there is no automated post-export validator pass.

DEBUG Swift syntax parse and instrumentation test guard passed before the sole build. Build warnings include existing UI-test teardown actor-isolation and AppIntents metadata warnings; no source fix/rebuild was attempted. Source was reverted before documentation. This is one **instrumented baseline M5** visit, not PR #1286 content or M1 proof, uninstrumented cost, whole-body/layout/render/display/CPU duration, continuous body-frequency observation, or timeout causality. Instrumentation and AX observation overhead, host contention and sparse emission limit inference. No legacy profiler harness, audit retry, waiver, release/manual/hardware/legal or distribution claim is made; all original failures remain.

Decision: retain the eager reader and unchanged audits. AC1 has only partial representative-M5 evidence; AC2 has no lazy proposal tested; AC3 gains this bounded record but does not complete the investigation. Next defensible step is independent review of the existing raw snapshots/source and a separately approved question/protocol only if more evidence is needed—not a speculative source fix or an audit retry. This budget is closed; no further live run is scheduled.
