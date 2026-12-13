"""Offline fixtures for profile_watcher.py. Pure stdlib; no simulator, xctrace or Apple build is invoked.

Each prior first-use failure of the TASK-65.1 pre-entry attempt has a case here:
  attempt 1 ps line with launch arguments; attempt 2 xctrunner-first launchctl listing;
  attempt 3 stub executable without a dSYM; plus fresh marker roots, notifier-before-tracer ordering,
  start timeout, early exit, SIGINT-ignoring tracer and exception-path cleanup.
Run: python3 docs/testing/task-65-1-preflighted-profile/test_profile_watcher.py
"""
import os
import pathlib
import subprocess
import sys
import tempfile
import time
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import profile_watcher as pw  # noqa: E402

UDID = "C866831B-5D48-4B25-9446-037D420A3761"
OTHER = "AAAAAAAA-5D48-4B25-9446-037D420A3761"
APP = f"/Users/d/Library/Developer/CoreSimulator/Devices/{UDID}/data/Containers/Bundle/Application/2B1AA6D3-9829-4DDF-93D5-6E305F8FB514/CanadianHam.app/CanadianHam"
FOREIGN = APP.replace(UDID, OTHER)
RUNNER = f"/Users/d/Library/Developer/CoreSimulator/Devices/{UDID}/data/Containers/Bundle/Application/3B1AA6D3-9829-4DDF-93D5-6E305F8FB514/CanadianHamUITests-Runner.app/CanadianHamUITests-Runner"
LAUNCHCTL = "\n".join([
    "PID\tStatus\tLabel",
    "4727\t0\tUIKitApplication:org.davidjensenius.CanadianHam.uitests.xctrunner[cbe8][rb-legacy]",
    "5649\t0\tUIKitApplication:org.davidjensenius.CanadianHam[5b3f][rb-legacy]",
])


class SelectionTests(unittest.TestCase):
    def test_launch_arguments_do_not_hide_the_app(self):  # attempt 1
        ps = f"  5649 {APP} -CanadianHamResetDataOnLaunch -CanadianHamInitialScreen learn -AppleInterfaceStyle Light\n"
        self.assertEqual(pw.parse_ps(ps, UDID), [(5649, APP)])

    def test_decoys_are_rejected(self):
        ps = f"4727 {RUNNER}\n6001 {FOREIGN}\n6002 {APP}.debug.dylib\n6003 /usr/bin/CanadianHam\n"
        self.assertEqual(pw.parse_ps(ps, UDID), [])

    def test_exact_app_not_xctrunner_even_when_runner_label_comes_first(self):  # attempt 2
        ps = f"4727 {RUNNER}\n5649 {APP} -x\n"
        self.assertEqual(pw.select_app_pid(ps, LAUNCHCTL, UDID), (5649, APP))
        self.assertEqual(pw.parse_launchctl(LAUNCHCTL), [5649])

    def test_runner_only_launchctl_fails(self):
        only_runner = LAUNCHCTL.splitlines()[1]
        with self.assertRaises(pw.ProfileError):
            pw.select_app_pid(f"5649 {APP}\n", only_runner, UDID)

    def test_pid_mismatch_zero_and_multiple_fail_closed(self):
        with self.assertRaises(pw.ProfileError):
            pw.select_app_pid(f"7777 {APP}\n", LAUNCHCTL, UDID)
        with self.assertRaises(pw.ProfileError):
            pw.select_app_pid("", LAUNCHCTL, UDID)
        with self.assertRaises(pw.ProfileError):
            pw.select_app_pid(f"5649 {APP}\n5650 {APP}\n", LAUNCHCTL, UDID)


INSTALLED_DIR = APP.rsplit("/", 1)[0]
INSTALLED = {
    f"{INSTALLED_DIR}/CanadianHam": "STUB-UUID-NO-DSYM",
    f"{INSTALLED_DIR}/CanadianHam.debug.dylib": "03DB30BC-820C-3A0A-886C-08A826B67F85",
    f"{INSTALLED_DIR}/Frameworks/CanadianHamContent_-1_PackageProduct.framework/CanadianHamContent_-1_PackageProduct": "4868E6F5-1AAE-355E-86B7-0F3265E38A2A",
    f"{INSTALLED_DIR}/Frameworks/CanadianHamEngine_1_PackageProduct.framework/CanadianHamEngine_1_PackageProduct": "E2D533CA-CC3C-3F43-8DDE-8246096D6302",
}
P = "/dd/Build/Products"
DSYMS = {
    f"{P}/Debug-iphonesimulator/CanadianHam.app.dSYM": "03DB30BC-820C-3A0A-886C-08A826B67F85",
    f"{P}/Debug-iphonesimulator/CanadianHamContent_-1_PackageProduct.framework.dSYM": "4868E6F5-1AAE-355E-86B7-0F3265E38A2A",
    f"{P}/Debug-watchsimulator/CanadianHamContent_-1_PackageProduct.framework.dSYM": "AC166AF6-87B3-3B4B-A1AD-3D28CD2A7836",
}
# The iOS and watch content dSYMs live in different directories; the policy must use only the iOS one.


class SymbolTests(unittest.TestCase):
    def test_stub_without_dsym_is_not_required(self):  # attempt 3
        matched = pw.verify_symbols(INSTALLED, DSYMS)
        self.assertEqual(sorted(matched), ["content framework", "debug dylib"])
        self.assertEqual(matched["debug dylib"]["uuid"], "03DB30BC-820C-3A0A-886C-08A826B67F85")
        self.assertIn("iphonesimulator", matched["content framework"]["dsym"])

    def test_mismatches_and_missing_fail(self):
        for key_part, bad in (("debug.dylib", "00000000-0000-0000-0000-000000000000"), ("CanadianHamContent", None)):
            installed = dict(INSTALLED)
            installed[next(k for k in installed if key_part in k)] = bad
            with self.assertRaises(pw.ProfileError):
                pw.verify_symbols(installed, DSYMS)
        with self.assertRaises(pw.ProfileError):
            pw.verify_symbols({k: v for k, v in INSTALLED.items() if "Content" not in k}, DSYMS)
        with self.assertRaises(pw.ProfileError):
            pw.verify_symbols(INSTALLED, {k: v for k, v in DSYMS.items() if "Content" not in k})

    def test_dwarfdump_parse(self):
        text = "UUID: 03db30bc-820c-3a0a-886c-08a826b67f85 (arm64) /x/CanadianHam.debug.dylib\n"
        self.assertEqual(pw.parse_dwarfdump_uuid(text), "03DB30BC-820C-3A0A-886C-08A826B67F85")
        self.assertIsNone(pw.parse_dwarfdump_uuid("error: not a Mach-O"))


class FreshRootTests(unittest.TestCase):
    def test_fresh_stale_and_missing(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp, "markers")
            self.assertEqual(pw.require_fresh_root(root), root)  # created
            self.assertEqual(pw.require_fresh_root(root), root)  # empty is fine
            (root / "markers.log").write_text("old learn-landing-ready\n")
            with self.assertRaises(pw.ProfileError):
                pw.require_fresh_root(root)
            (root / "markers.log").unlink()
            (root / "attach-confirmed").write_text("stale gate")
            with self.assertRaises(pw.ProfileError):
                pw.require_fresh_root(root)
            file_root = pathlib.Path(tmp, "file")
            file_root.write_text("x")
            with self.assertRaises(pw.ProfileError):
                pw.require_fresh_root(file_root)


def fake_tracer(tmp, *, post_after, ignore_sigint=False, exit_early=None):
    """Fake tracer: after `post_after` seconds creates tmp/posted (the fake notification) and then idles."""
    script = pathlib.Path(tmp, "fake_tracer.py")
    script.write_text(
        "import signal, sys, time, pathlib\n"
        f"tmp = pathlib.Path({str(tmp)!r})\n"
        + ("signal.signal(signal.SIGINT, signal.SIG_IGN)\n" if ignore_sigint else "signal.signal(signal.SIGINT, lambda *a: sys.exit(0))\n")
        + (f"sys.exit({exit_early})\n" if exit_early is not None else "")
        + f"time.sleep({post_after})\n"
        "(tmp / 'posted').write_text('1')\n"
        "time.sleep(300)\n"
    )
    return [sys.executable, str(script)]


def fake_notifier(tmp):
    """Fake observer: records its spawn time, exits when tmp/posted appears."""
    script = pathlib.Path(tmp, "fake_notifier.py")
    script.write_text(
        "import time, pathlib\n"
        f"tmp = pathlib.Path({str(tmp)!r})\n"
        "(tmp / 'observer-registered').write_text(str(time.time()))\n"
        "while not (tmp / 'posted').exists(): time.sleep(0.05)\n"
        "print('fake tracing-started')\n"
    )
    return [sys.executable, str(script)]


class LifecycleTests(unittest.TestCase):
    def session(self, tmp, tracer, start_timeout=5):
        return pw.TraceSession(fake_notifier(tmp), tracer, pathlib.Path(tmp, "tracer.log"), start_timeout=start_timeout, settle=0.4, say=lambda m: None)

    def alive(self, process):
        return process is not None and process.poll() is None

    def test_observer_is_registered_before_the_tracer_starts(self):
        with tempfile.TemporaryDirectory() as tmp:
            order = []
            real = subprocess.Popen

            def spawn(command, **kwargs):
                order.append(pathlib.Path(command[1]).name)
                return real(command, **kwargs)
            session = pw.TraceSession(fake_notifier(tmp), fake_tracer(tmp, post_after=0.5), pathlib.Path(tmp, "t.log"),
                                      start_timeout=5, settle=0.4, spawn=spawn, say=lambda m: None)
            try:
                session.start()
                self.assertEqual(order, ["fake_notifier.py", "fake_tracer.py"])
                self.assertTrue(pathlib.Path(tmp, "observer-registered").exists())
                self.assertTrue(self.alive(session.tracer))
                self.assertTrue(session.stop(sigint_wait=5).startswith("sigint:0"))
            finally:
                session.cleanup()

    def test_start_timeout_fails_and_cleanup_reaps_children(self):
        with tempfile.TemporaryDirectory() as tmp:
            session = self.session(tmp, fake_tracer(tmp, post_after=60), start_timeout=1)
            with self.assertRaises(pw.ProfileError):
                session.start()
            tracer, notifier = session.tracer, session.notifier
            session.cleanup()
            self.assertIsNotNone(tracer.poll())
            self.assertIsNotNone(notifier.poll())

    def test_early_tracer_exit_fails(self):
        with tempfile.TemporaryDirectory() as tmp:
            session = self.session(tmp, fake_tracer(tmp, post_after=0, exit_early=3))
            with self.assertRaises(pw.ProfileError) as context:
                session.start()
            self.assertIn("exited 3", str(context.exception))
            session.cleanup()
            self.assertIsNotNone(session.notifier.poll())

    def test_sigint_ignored_escalates_and_reaps(self):
        with tempfile.TemporaryDirectory() as tmp:
            session = self.session(tmp, fake_tracer(tmp, post_after=0.2, ignore_sigint=True))
            session.start()
            started = time.time()
            outcome = pw.reap(session.tracer, sigint_wait=1, term_wait=5)
            self.assertTrue(outcome.startswith("sigterm"), outcome)
            self.assertIsNotNone(session.tracer.poll())
            self.assertLess(time.time() - started, 8)
            session.cleanup()

    def test_exception_path_still_cleans_up(self):
        with tempfile.TemporaryDirectory() as tmp:
            session = self.session(tmp, fake_tracer(tmp, post_after=0.2))
            try:
                session.start()
                raise pw.ProfileError("simulated failure after start")
            except pw.ProfileError:
                pass
            finally:
                results = session.cleanup()
            self.assertIsNotNone(session.tracer.poll())
            self.assertEqual({name for name, _ in results}, {"tracer", "notifier"})
            self.assertEqual(session.cleanup()[0][1].split(":")[0], "already-exited")  # idempotent


class RecordGlueTests(unittest.TestCase):
    """mode_record with the live probes replaced: the gate opens only after a verified start, never otherwise."""

    def run_record(self, tmp, tracer, *, preseed=None, start_timeout=5):
        import threading
        root, out = pathlib.Path(tmp, "markers"), pathlib.Path(tmp, "out")
        if preseed:
            root.mkdir()
            (root / preseed).write_text("stale")
        pw.locate_app_and_verify = lambda udid, dd, say: (4321, {})
        pw.trace_finalized = lambda trace, say: True
        pw.build_session = lambda udid, pid, o, name, limit, say: (
            pw.TraceSession(fake_notifier(tmp), tracer, pathlib.Path(tmp, "t.log"), start_timeout=start_timeout, settle=0.3, say=say), None)

        def test_side():
            time.sleep(0.5)
            if not preseed:
                (root / "markers.log").write_text("x learn-landing-ready\n")
                for _ in range(100):
                    if (root / "attach-confirmed").exists():
                        break
                    time.sleep(0.1)
                with open(root / "markers.log", "a") as handle:
                    handle.write("y profile-done\n")
        thread = threading.Thread(target=test_side)
        thread.start()
        args = pw.argparse.Namespace(udid=UDID, derived_data="dd", out=str(out), markers_dir=str(root), wait_ready=4,
                                     time_limit=180, runner_pid=0)
        code = pw.mode_record(args)
        thread.join()
        return code, root

    def test_gate_opens_after_verified_start_and_run_completes(self):
        with tempfile.TemporaryDirectory() as tmp:
            code, root = self.run_record(tmp, fake_tracer(tmp, post_after=0.3))
            self.assertEqual(code, 0)
            self.assertTrue((root / "attach-confirmed").exists())

    def test_gate_stays_closed_when_start_never_confirmed(self):
        with tempfile.TemporaryDirectory() as tmp:
            code, root = self.run_record(tmp, fake_tracer(tmp, post_after=60), start_timeout=1)
            self.assertEqual(code, 2)
            self.assertFalse((root / "attach-confirmed").exists())

    def test_stale_marker_root_is_refused_before_anything_starts(self):
        with tempfile.TemporaryDirectory() as tmp:
            code, root = self.run_record(tmp, fake_tracer(tmp, post_after=0.3), preseed="markers.log")
            self.assertEqual(code, 2)
            self.assertFalse((root / "attach-confirmed").exists())
            self.assertFalse(pathlib.Path(tmp, "posted").exists())  # tracer never spawned


if __name__ == "__main__":
    unittest.main(verbosity=2)
