"""Runnable check: run() completes engine-down fail-closed with the
check-run PATCH channel removed. comment() is mocked; any other network
call (check-runs PATCH/POST, jobs API) would hit urlopen and fail loudly.

Run from the repo root: python3 .github/scripts/test_gate_no_checkrun.py
"""
import importlib.util
import os
import sys
import urllib.request

spec = importlib.util.spec_from_file_location(
    "review_gate", ".github/scripts/review_gate.py")
gate = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gate)

calls = []
gate.comment = lambda repo, pr, token, body: calls.append(body) or print("comment(posted-mocked)")

# Engine down → internal chain disabled → fail closed with per-file errors.
ok = gate.run(
    base=sys.argv[1] if len(sys.argv) > 1 else "HEAD~1",
    head="HEAD", repo="r", pr="1", token="t",
    ocr_engine="down")

body = "\n".join(calls)
assert calls, "comment was not called — verdict surface lost"
assert not ok, "engine-down must fail closed"
assert "fail closed" in body
assert "PATCHed" not in body and "check-run" not in body

# The only remaining verdict surfaces: exit code + comment.
assert not hasattr(gate, "create_check"), "create_check still exists"
assert not hasattr(gate, "_post_check"), "_post_check still exists"

# A real urlopen anywhere else in the verdict path would hit the network.
real_urlopen = urllib.request.urlopen
urllib.request.urlopen = lambda *a, **k: (_ for _ in ()).throw(
    AssertionError(f"network call after channel removal: {a}"))
try:
    ok2 = gate.run(base="HEAD~1", head="HEAD", repo="r", pr="1",
                   token="t", ocr_engine="down")
    assert not ok2
finally:
    urllib.request.urlopen = real_urlopen

print("SMOKE_OK: run() fail-closed, comment-only verdict, no network, "
      "no check-run channel")
