#!/usr/bin/env python3
"""TASK-65.1 diagnostic host watcher (private diagnostic helper, not part of any app target).

Two modes, both bound to ONE owned simulator UDID:
  preflight  Attach Time Profiler to an already running, idle app for ~10-15 s and prove the transport:
             exact PID, tracing-started notification, SIGINT stop, reap, trace finalization.
  record     Wait for the diagnostic UI test's ready marker, verify PID and symbols, start ONE recording,
             open the attach gate only after the start notification, stop after `profile-done`.
No mode retries. Any failure leaves the gate closed, reaps every child it started, and exits non-zero.
Offline fixture tests: test_profile_watcher.py (no simulator, xctrace or Apple build is used by them).
"""
import argparse
import datetime
import json
import os
import pathlib
import re
import signal
import subprocess
import sys
import time

BUNDLE_ID = "org.davidjensenius.CanadianHam"
ENV = dict(os.environ, DEVELOPER_DIR="/Applications/Xcode.app/Contents/Developer")
UDID_PATTERN = re.compile(r"^[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}$")


class ProfileError(Exception):
    """Measurement or transport is invalid; the gate stays closed and nothing is retried."""


def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


# ---------------------------------------------------------------- pure parsing / policy

def parse_ps(listing, udid):
    """(pid, executable) for processes whose executable is exactly this simulator's CanadianHam app.

    The command line may carry arbitrary launch arguments after the executable path, so the executable is
    matched as a prefix, never as the whole line.
    """
    pattern = re.compile(
        r"^(?P<pid>\d+)\s+(?P<exe>/\S*/CoreSimulator/Devices/" + re.escape(udid)
        + r"/data/Containers/Bundle/Application/[0-9A-Fa-f-]{36}/CanadianHam\.app/CanadianHam)(?:\s|$)"
    )
    found = []
    for line in listing.splitlines():
        match = pattern.match(line.strip())
        if match:
            found.append((int(match.group("pid")), match.group("exe")))
    return found


def parse_launchctl(text, bundle_id=BUNDLE_ID):
    """PIDs whose launchctl label is exactly the app (not .uitests.xctrunner or another suffix)."""
    label = f"UIKitApplication:{bundle_id}["
    pids = []
    for line in text.splitlines():
        fields = line.split()
        if len(fields) >= 3 and fields[2].startswith(label) and fields[0].isdigit():
            pids.append(int(fields[0]))
    return pids


def select_app_pid(ps_listing, launchctl_text, udid):
    candidates = parse_ps(ps_listing, udid)
    if len(candidates) != 1:
        raise ProfileError(f"expected exactly one app process in ps for {udid}, found {candidates}")
    labelled = parse_launchctl(launchctl_text)
    if len(labelled) != 1:
        raise ProfileError(f"expected exactly one exact app launchctl label, found {labelled}")
    pid, executable = candidates[0]
    if labelled[0] != pid:
        raise ProfileError(f"ps pid {pid} != launchctl pid {labelled[0]}")
    return pid, executable


def parse_dwarfdump_uuid(text):
    match = re.search(r"UUID: ([0-9A-Fa-f-]{36}) \(arm64\)", text)
    return match.group(1).upper() if match else None


def verify_symbols(installed, dsyms):
    """installed/dsyms: path -> UUID (or None). The debug-dylib stub executable has no code dSYM, so only the
    debug dylib and the content framework are required, each against its own iOS-simulator dSYM."""
    dylib = [p for p in installed if p.endswith("/CanadianHam.debug.dylib")]
    content = [p for p in installed if "/CanadianHamContent" in p and p.endswith("_PackageProduct")]
    if len(dylib) != 1 or len(content) != 1:
        raise ProfileError(f"need exactly one installed debug dylib and content framework, got {dylib} {content}")
    app_dsyms = [p for p in dsyms if p.endswith("/CanadianHam.app.dSYM") and "iphonesimulator" in p]
    content_dsyms = [p for p in dsyms if "/CanadianHamContent" in p and "iphonesimulator" in p]
    if len(app_dsyms) != 1 or len(content_dsyms) != 1:
        raise ProfileError(f"need exactly one iOS-simulator app and content dSYM, got {app_dsyms} {content_dsyms}")
    matched = {}
    for label, binary, dsym in (("debug dylib", dylib[0], app_dsyms[0]), ("content framework", content[0], content_dsyms[0])):
        binary_uuid, dsym_uuid = installed[binary], dsyms[dsym]
        if not binary_uuid or binary_uuid != dsym_uuid:
            raise ProfileError(f"{label} UUID mismatch: installed {binary_uuid} vs dSYM {dsym_uuid}")
        matched[label] = {"binary": binary, "dsym": dsym, "uuid": binary_uuid}
    return matched


def require_fresh_root(root):
    root = pathlib.Path(root)
    if root.exists():
        if not root.is_dir() or any(root.iterdir()):
            raise ProfileError(f"marker root is not an empty directory: {root}")
    else:
        root.mkdir(parents=True)
    return root


def reap(process, *, sigint_wait, term_wait=10, kill_wait=5):
    """Stop a child politely, escalating SIGINT -> SIGTERM -> SIGKILL, and always reap it. Returns how it ended."""
    if process is None:
        return "not-started"
    if process.poll() is not None:
        return f"already-exited:{process.returncode}"
    for sig, wait, name in ((signal.SIGINT, sigint_wait, "sigint"), (signal.SIGTERM, term_wait, "sigterm"), (signal.SIGKILL, kill_wait, "sigkill")):
        try:
            process.send_signal(sig)
        except ProcessLookupError:
            pass
        try:
            process.wait(timeout=wait)
            return f"{name}:{process.returncode}"
        except subprocess.TimeoutExpired:
            continue
    raise ProfileError(f"child {process.pid} could not be reaped after SIGKILL")


class TraceSession:
    """notification observer first, then the tracer; the start gate needs the notification AND a live tracer."""

    def __init__(self, notifier_cmd, tracer_cmd, tracer_log, *, start_timeout=90, settle=1.0, spawn=subprocess.Popen, say=print):
        self.notifier_cmd, self.tracer_cmd, self.tracer_log = notifier_cmd, tracer_cmd, tracer_log
        self.start_timeout, self.settle, self.spawn, self.say = start_timeout, settle, spawn, say
        self.notifier = self.tracer = None
        self.tracer_exit = None
        self.log_handle = None

    def start(self):
        self.notifier = self.spawn(self.notifier_cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env=ENV)
        time.sleep(self.settle)  # observer must be registered before the tracer can post
        if self.notifier.poll() is not None:
            raise ProfileError("notification observer exited before the tracer was started")
        self.log_handle = open(self.tracer_log, "w", buffering=1)
        self.tracer = self.spawn(self.tracer_cmd, stdout=self.log_handle, stderr=subprocess.STDOUT, env=ENV, start_new_session=True)
        deadline = time.time() + self.start_timeout
        while self.notifier.poll() is None:
            if self.tracer.poll() is not None:
                raise ProfileError(f"tracer exited {self.tracer.returncode} before the start notification")
            if time.time() > deadline:
                raise ProfileError(f"no tracing-started notification within {self.start_timeout} s")
            time.sleep(0.1)
        self.say(f"tracing-started notification: {self.notifier.stdout.read().strip()!r}")
        time.sleep(self.settle)
        if self.tracer.poll() is not None:
            raise ProfileError(f"tracer exited {self.tracer.returncode} right after the start notification")

    def stop(self, sigint_wait):
        outcome = reap(self.tracer, sigint_wait=sigint_wait)
        self.tracer_exit = outcome
        self.say(f"tracer stop: {outcome}")
        return outcome

    def cleanup(self):
        """Idempotent; reaps whatever is still running."""
        results = []
        for name, child in (("tracer", self.tracer), ("notifier", self.notifier)):
            try:
                results.append((name, reap(child, sigint_wait=3, term_wait=5, kill_wait=5)))
            except ProfileError as error:
                results.append((name, str(error)))
        if self.log_handle is not None:
            self.log_handle.close()
        return results


# ---------------------------------------------------------------- live helpers

def run(command, **kwargs):
    return subprocess.run(command, env=ENV, capture_output=True, text=True, **kwargs)


def dwarf_uuids(paths):
    return {str(path): parse_dwarfdump_uuid(run(["xcrun", "dwarfdump", "--uuid", str(path)]).stdout) for path in paths}


def locate_app_and_verify(udid, derived_data, say):
    listing = run(["ps", "-axo", "pid=,command="]).stdout
    launchctl = run(["xcrun", "simctl", "spawn", udid, "launchctl", "list"]).stdout
    pid, executable = select_app_pid(listing, launchctl, udid)
    say(f"app pid={pid} (ps and launchctl agree) executable={executable}")
    app_dir = pathlib.Path(executable).parent
    installed = [app_dir / "CanadianHam", app_dir / "CanadianHam.debug.dylib"]
    installed += sorted((app_dir / "Frameworks").glob("*.framework/*_PackageProduct"))
    dsyms = sorted(pathlib.Path(derived_data, "Build", "Products").glob("**/*.dSYM"))
    installed_uuids, dsym_uuids = dwarf_uuids(installed), dwarf_uuids(dsyms)
    say("installed UUIDs: " + json.dumps(installed_uuids))
    say("dSYM UUIDs: " + json.dumps(dsym_uuids))
    matched = verify_symbols(installed_uuids, dsym_uuids)
    say("symbol UUID match: " + json.dumps(matched))
    return pid, matched


def build_session(udid, pid, out, run_name, time_limit, say):
    notification = f"org.davidjensenius.task651.tracing-started.{run_name}.{os.getpid()}"
    trace = pathlib.Path(out) / f"{run_name}.trace"
    tracer_cmd = ["xcrun", "xctrace", "record", "--template", "Time Profiler", "--device", udid, "--attach", str(pid),
                  "--time-limit", time_limit, "--no-prompt", "--notify-tracing-started", notification, "--output", str(trace)]
    say("xctrace command: " + " ".join(tracer_cmd))
    session = TraceSession(["notifyutil", "-v", "-1", notification], tracer_cmd, pathlib.Path(out) / f"{run_name}-xctrace.log", say=say)
    return session, trace


def trace_finalized(trace, say):
    result = run(["xcrun", "xctrace", "export", "--input", str(trace), "--toc"])
    say(f"xctrace export --toc exit {result.returncode}; {len(result.stdout)} bytes")
    if result.returncode != 0:
        return False
    (pathlib.Path(trace).parent / (pathlib.Path(trace).stem + "-toc.xml")).write_text(result.stdout)
    return "time-profile" in result.stdout


def make_say(out):
    log = (pathlib.Path(out) / "watcher.log").open("a", buffering=1)

    def say(message):
        line = f"{now()} {message}"
        print(line, flush=True)
        log.write(line + "\n")
    return say


def mode_preflight(args):
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=False)
    say = make_say(out)
    session = None
    try:
        pid, matched = locate_app_and_verify(args.udid, args.derived_data, say)
        if args.expect_pid and args.expect_pid != pid:
            raise ProfileError(f"simctl launch pid {args.expect_pid} != selected pid {pid}")
        session, trace = build_session(args.udid, pid, out, "preflight", f"{args.hard_limit}s", say)
        session.start()
        started = now()
        say(f"recording started (verified) at {started}")
        time.sleep(args.duration)
        outcome = session.stop(sigint_wait=60)
        stopped = now()
        if not outcome.startswith(("sigint:0", "already-exited:0")):
            raise ProfileError(f"tracer did not stop cleanly on SIGINT: {outcome}")
        if not trace_finalized(trace, say):
            raise ProfileError("trace did not finalize (export --toc failed or has no time-profile table)")
        say(f"PREFLIGHT PASS pid={pid} started={started} stopped={stopped} trace={trace}")
        return 0
    except ProfileError as error:
        say(f"PREFLIGHT FAIL: {error}")
        return 2
    finally:
        if session is not None:
            say("cleanup: " + repr(session.cleanup()))


def mode_record(args):
    out = pathlib.Path(args.out)
    out.mkdir(parents=True, exist_ok=False)
    say = make_say(out)
    session = None
    root = None
    try:
        root = require_fresh_root(args.markers_dir)
        marker_log, gate = root / "markers.log", root / "attach-confirmed"
        say(f"fresh marker root {root}")
        deadline = time.time() + args.wait_ready
        while not (marker_log.exists() and "learn-landing-ready" in marker_log.read_text()):
            if args.runner_pid and not pid_alive(args.runner_pid):
                raise ProfileError("runner exited before the ready marker; nothing was started")
            if time.time() > deadline:
                raise ProfileError("ready marker never appeared")
            time.sleep(0.25)
        say("ready marker seen")
        pid, matched = locate_app_and_verify(args.udid, args.derived_data, say)
        session, trace = build_session(args.udid, pid, out, "m5-record", f"{args.time_limit}s", say)
        session.start()
        say(f"recording verified started; opening gate")
        gate.write_text(f"{now()} pid={pid} xctrace-pid={session.tracer.pid}\n")
        say("attach-confirmed written")
        while session.tracer.poll() is None and "profile-done" not in marker_log.read_text():
            time.sleep(0.25)
        say("profile-done seen or tracer ended; stopping")
        outcome = session.stop(sigint_wait=120)
        if not outcome.startswith(("sigint:0", "already-exited:0")):
            raise ProfileError(f"tracer did not stop cleanly: {outcome}")
        if not trace_finalized(trace, say):
            raise ProfileError("trace did not finalize")
        say(f"RECORD DONE pid={pid} trace={trace}")
        return 0
    except ProfileError as error:
        say(f"RECORD INVALID: {error}; gate not opened (or recording left as is); no retry")
        return 2
    finally:
        if session is not None:
            say("cleanup: " + repr(session.cleanup()))


def pid_alive(pid):
    try:
        os.kill(pid, 0)
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True


def main(argv=None):
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="mode", required=True)
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--udid", required=True)
    common.add_argument("--derived-data", required=True)
    common.add_argument("--out", required=True)
    pre = sub.add_parser("preflight", parents=[common])
    pre.add_argument("--duration", type=int, default=12)
    pre.add_argument("--hard-limit", type=int, default=15)
    pre.add_argument("--expect-pid", type=int, default=0)
    rec = sub.add_parser("record", parents=[common])
    rec.add_argument("--markers-dir", required=True)
    rec.add_argument("--wait-ready", type=int, default=3600)
    rec.add_argument("--time-limit", type=int, default=180)
    rec.add_argument("--runner-pid", type=int, default=0)
    args = parser.parse_args(argv)
    if not UDID_PATTERN.match(args.udid):
        parser.error("--udid must be a canonical upper-case UUID")
    return {"preflight": mode_preflight, "record": mode_record}[args.mode](args)


if __name__ == "__main__":
    sys.exit(main())
