#!/usr/bin/env python3
"""TASK-65.1 host watcher: verify symbols, attach Time Profiler, then open the test's gate.

Run once, before the quiet runner. It touches only the one owned simulator UDID it is given:
  1. waits for the diagnostic UI test's `learn-landing-ready` marker (app is on the Learn landing screen);
  2. finds the app PID from the host process list (UDID in the executable path) and cross-checks it
     with `simctl spawn <udid> launchctl list`;
  3. requires installed app/debug-dylib/content-framework UUIDs to match dSYMs in the isolated DerivedData;
  4. starts `xctrace record --template 'Time Profiler' --device <udid> --attach <pid>
     --notify-tracing-started <name>` and requires the Darwin start notification while xctrace is alive;
  5. only then writes `attach-confirmed` (the test refuses to enter the lesson without it);
  6. sends SIGINT to xctrace after the test's `profile-done` marker (hard stop: --time-limit).
If any step fails the gate is never opened, the measurement is invalid, and nothing is retried.
"""
import argparse
import datetime
import os
import pathlib
import re
import signal
import subprocess
import sys
import time

BUNDLE_ID = "org.davidjensenius.CanadianHam"
ENV = dict(os.environ, DEVELOPER_DIR="/Applications/Xcode.app/Contents/Developer")


def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def run(command, **kwargs):
    return subprocess.run(command, env=ENV, capture_output=True, text=True, **kwargs)


def uuids(paths):
    """Map each Mach-O/dSYM path to its dwarfdump arm64 UUID."""
    result = {}
    for path in paths:
        output = run(["xcrun", "dwarfdump", "--uuid", str(path)])
        match = re.search(r"UUID: ([0-9A-F-]{36}) \(arm64\)", output.stdout)
        result[str(path)] = match.group(1) if match else None
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--udid", required=True)
    parser.add_argument("--derived-data", required=True)
    parser.add_argument("--markers-dir", required=True)
    parser.add_argument("--out", required=True)
    parser.add_argument("--wait-ready", type=int, default=7200, help="seconds to wait for the ready marker")
    parser.add_argument("--time-limit", default="180s")
    args = parser.parse_args()

    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=False)
    markers = pathlib.Path(args.markers_dir)
    markers.mkdir(parents=True, exist_ok=True)
    marker_log = markers / "markers.log"
    gate = markers / "attach-confirmed"
    assert not gate.exists(), "gate must not already exist"
    log = (out / "watcher.log").open("a", buffering=1)

    def say(message):
        line = f"{now()} {message}"
        print(line, flush=True)
        log.write(line + "\n")

    def fail(message):
        say(f"INVALID: {message}; gate not opened")
        sys.exit(2)

    say(f"watching udid={args.udid} markers={markers}")
    deadline = time.time() + args.wait_ready
    while True:
        if marker_log.exists() and "learn-landing-ready" in marker_log.read_text():
            break
        if time.time() > deadline:
            fail("ready marker never appeared")
        time.sleep(0.25)
    say("ready marker seen")

    # PID: host process list, UDID-scoped, exact executable.
    pids = []
    listing = run(["ps", "-axo", "pid=,command="]).stdout
    for line in listing.splitlines():
        pid, _, command = line.strip().partition(" ")
        executable_path = command.split(" -", 1)[0]
        if args.udid in command and executable_path.endswith("/CanadianHam.app/CanadianHam"):
            pids.append((int(pid), command))
    if len(pids) != 1:
        fail(f"expected exactly one app process, found {pids}")
    app_pid, command_line = pids[0]
    executable = command_line.split(" -", 1)[0]
    say(f"app pid={app_pid} executable={executable}")
    launchctl = run(["xcrun", "simctl", "spawn", args.udid, "launchctl", "list"]).stdout
    cross = [line for line in launchctl.splitlines() if f"UIKitApplication:{BUNDLE_ID}[" in line]
    say("launchctl cross-check: " + " | ".join(cross))
    if not cross or cross[0].split()[0] != str(app_pid):
        fail("simctl launchctl PID does not match ps PID")

    # Symbols: installed binaries must match dSYMs in the isolated DerivedData.
    app_dir = pathlib.Path(executable).parent
    installed = [app_dir / "CanadianHam", app_dir / "CanadianHam.debug.dylib"]
    installed += sorted((app_dir / "Frameworks").glob("*.framework/*_PackageProduct"))
    dsyms = sorted(pathlib.Path(args.derived_data, "Build", "Products").glob("**/*.dSYM"))
    installed_uuids = uuids(installed)
    dsym_uuids = uuids(dsyms)
    say("installed UUIDs: " + repr(installed_uuids))
    say("dSYM UUIDs: " + repr(dsym_uuids))
    dsym_set = {value for value in dsym_uuids.values() if value}
    # The debug-dylib build's CanadianHam executable is a stub with no dSYM; its code and symbols live in
    # CanadianHam.debug.dylib (CanadianHam.app.dSYM), so only the dylib and the content framework are required.
    required = [p for p in installed_uuids if p.endswith("/CanadianHam.debug.dylib") or "CanadianHamContent" in p]
    missing = [p for p in required if installed_uuids[p] is None or installed_uuids[p] not in dsym_set]
    if missing or len(required) < 2:
        fail(f"UUID mismatch or missing binaries: {missing} (required {required})")
    say("symbol UUID match verified for: " + ", ".join(required))

    # Attach, wait for the supported start notification, and require xctrace to stay alive.
    notification = f"org.davidjensenius.task651.tracing-started.{os.getpid()}"
    listener = subprocess.Popen(["notifyutil", "-v", "-1", notification], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    time.sleep(1)
    trace_path = out / "m5-preentry.trace"
    command = ["xcrun", "xctrace", "record", "--template", "Time Profiler", "--device", args.udid,
               "--attach", str(app_pid), "--time-limit", args.time_limit, "--no-prompt",
               "--notify-tracing-started", notification, "--output", str(trace_path)]
    say("xctrace command: " + " ".join(command))
    xctrace_log = (out / "xctrace.log").open("w", buffering=1)
    tracer = subprocess.Popen(command, env=ENV, stdout=xctrace_log, stderr=subprocess.STDOUT)
    started = time.time()
    while listener.poll() is None:
        if tracer.poll() is not None:
            listener.kill()
            fail(f"xctrace exited {tracer.returncode} before the start notification")
        if time.time() - started > 90:
            listener.kill()
            tracer.send_signal(signal.SIGINT)
            fail("no tracing-started notification within 90 s")
        time.sleep(0.2)
    say(f"tracing-started notification received: {listener.stdout.read().strip()!r}")
    time.sleep(1)
    if tracer.poll() is not None:
        fail(f"xctrace exited {tracer.returncode} right after the start notification")
    gate.write_text(f"{now()} pid={app_pid} xctrace-pid={tracer.pid}\n")
    say("attach-confirmed written (gate open)")

    # Stop after the test's done marker, or at the xctrace time limit.
    while tracer.poll() is None:
        if "profile-done" in marker_log.read_text():
            say("profile-done marker seen; sending SIGINT to xctrace")
            tracer.send_signal(signal.SIGINT)
            break
        time.sleep(0.25)
    try:
        code = tracer.wait(timeout=120)
    except subprocess.TimeoutExpired:
        say("xctrace did not exit 120 s after SIGINT; leaving it for manual inspection")
        sys.exit(3)
    say(f"xctrace exit code {code}")
    sys.exit(0 if code == 0 else 4)


main()
