# TASK-65.1: preflighted non-audit profile attempt (2026-12-13) — BLOCKED, not run

Coordinator decision (under "Do it for Engineering"; **not an owner waiver**) authorized one transport
preflight and, only if it passed, one new non-audit M5 L-005-05 measurement. The earlier
[invalid attempt](../task-65-1-preentry-profile.md) remains a recorded failure. The original
`Code=-56` M1/M5 failures stay unresolved: this gives no fix, no characterization and no PR clearance.

## Outcome

The quiet-host gate never opened, so **no preflight, simulator, `xbuild`, `xctrace` or profiler ran**. Zero Apple
commands were executed; there is no trace, no sample and no measurement (so no invalid-measurement claim either).

- Branch `task-65.1-preflighted-profile`, baseline `3a61c9c5a7ddb930920430737b69a1ef14b0a7fd`.
- The single allowed wait for the unchanged five-minute load threshold (<= 15 on 10 CPUs) ran
  2026-12-13 06:02:23Z–06:17:24Z (901 s, 60 s checks). Five-minute load: 103.47 at start, 40.28 at 600 s,
  **21.44 at 901 s, never <= 15**. The one-minute load dropped below 15 after about 420 s; it was not used and
  the threshold was not lowered.

## Archived prototype (unrun, not ready for use)

An offline host-watcher prototype (`profile_watcher.py`) and its 17 stdlib fixture tests were written during the
wait. All 17 fixture tests passed; that is **not** evidence that live `xctrace`, `notifyutil`, simulator or runner
behaviour works. It was **not** shipped as project code: it exists only in git history at commit
`6776ed15587bd23f4fddc6f243112e31cb96f8bc` (paths `docs/testing/task-65-1-preflighted-profile/profile_watcher.py` and
`test_profile_watcher.py`) and in private backups (identical SHA-256 `a37dabae…` / `904b04f5…`) at:

- `/Users/david/.pi/agent/sessions/--Users-david-Developer-canadian-ham--/subagent-artifacts/task-65.1-preflighted-profile-prototype/`
- `/var/tmp/task-65.1-preflighted-profile/prototype/` (quiet-wait log is in the parent directory)

The prior attempt's files in `../task-65-1-preentry-profile/` are unchanged.

## Prerequisites before any future live use (from independent review)

- Require the test's `profile-done` marker **before** the tracer exits; a recording that ended at its time limit
  must be marked truncated/invalid, never "done".
- Clean up the tracer's whole owned process group, not only its direct child.
- Prove `notifyutil` observer registration instead of relying on a short sleep.
- Check runner liveness after the gate opens; undo test-module patches in the fixtures.
- Script and clean up the owned-simulator steps (create, install, launch, delete); revert the temporary test method.

No further attempt is scheduled. Next decision stays with TASK-65.1 (In Progress, all three acceptance criteria
unchecked) and needs a quiet five-minute load plus new coordinator authorization.
