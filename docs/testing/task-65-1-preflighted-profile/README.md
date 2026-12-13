# TASK-65.1: preflighted non-audit profile attempt (2026-12-13) — BLOCKED, preflight not run

New coordinator authorization (coordinator decision under "Do it for Engineering", **not an owner
waiver**) allowed one transport preflight and, only if it passed, one new non-audit M5 L-005-05 measurement.
The earlier [invalid attempt](../task-65-1-preentry-profile.md) stays a recorded failure.

## Outcome

**Blocked by the quiet-host gate. No preflight, no simulator, no xbuild, no profiler, no measurement.**
Nothing here is an invalid-measurement claim and no cost claim is made.

- Branch `task-65.1-preflighted-profile`, baseline `3a61c9c5a7ddb930920430737b69a1ef14b0a7fd`.
- One bounded wait (the only one allowed) for the unchanged five-minute load threshold (<= 15 on 10 CPUs),
  checked every 60 s, 2026-12-13 06:02:23Z–06:17:24Z (901 s):

  | wait | load 1m | load 5m | load 15m |
  | ---: | ---: | ---: | ---: |
  | 0 s | 117.25 | 103.47 | 79.01 |
  | 300 s | 47.08 | 94.09 | 83.97 |
  | 600 s | 13.83 | 40.28 | 61.58 |
  | 901 s | 9.69 | **21.44** | 46.39 |

  The one-minute load fell below 15 from about 420 s on, but the five-minute load never reached 15, so the gate
  never opened (full samples: private `quiet-wait.log`). The threshold was not lowered and the one-minute value
  was not used. Other projects' Xcode/lock holders were running; none were touched.
- Because the preflight never ran, the transport (PID selection against a live process, start notification,
  SIGINT stop, trace finalization) is **still unproven live**. No owned simulator was created.

## What was prepared offline (and is valid evidence only for itself)

- `profile_watcher.py`: a rewritten diagnostic host watcher with `preflight` and `record` modes. It replaces the
  as-run script from the invalid attempt (that script is left unchanged under `../task-65-1-preentry-profile/`).
- `test_profile_watcher.py`: 17 offline fixture tests, run with
  `python3 docs/testing/task-65-1-preflighted-profile/test_profile_watcher.py` — **17 passed** (about 20 s). They
  use only mock listings and fake child processes (no simulator, xctrace or Apple build). Each prior first-use
  failure has a case: ps lines with launch arguments; the exact app versus `xctrunner` (runner label listed first;
  runner-only listing; PID mismatch; zero/multiple matches; foreign-UDID decoys); no dSYM required for the stub
  executable, debug dylib and content framework matched to their own iOS-simulator dSYMs (mismatch, missing and
  watchOS-dSYM decoys fail); fresh marker root (stale log, stale gate, non-directory refused); notification observer
  registered before the tracer; start timeout, early tracer exit, SIGINT-ignoring tracer (escalates to SIGTERM and is
  reaped), exception-path and idempotent cleanup; `record` glue opens the gate only after a verified start and never
  when start fails or the root is stale. These tests do not prove live `xctrace`/`notifyutil` behaviour.
- Cached-binary provenance for a later preflight: the DerivedData from the invalid attempt
  (`/var/tmp/task-65.1-m5-profile-20261213/DerivedData`, built from `ead2053b`, baseline app source
  `217a3aa0`) has debug-dylib `03DB30BC-820C-3A0A-886C-08A826B67F85` and content framework
  `4868E6F5-1AAE-355E-86B7-0F3265E38A2A` matching their dSYMs (static `dwarfdump` result, earlier scout). `git diff
  217a3aa0 3a61c9c5 -- apps/apple packages content` is empty, so current app source is unchanged although the
  binary is old (it was built before the current HEAD).

## Next decision

A further attempt needs a genuinely quiet five-minute load (<= 15) and the coordinator's authorization to wait or
start. Order stays: transport preflight on a new owned simulator with the cached app and no xbuild; only then a
temporary standalone M5 L-005-05 method with a new marker root, one run through
`scripts/run-figure-plan-quiet.sh` (fail-fast gate), one recording of at most 180 s, then revert the method.
