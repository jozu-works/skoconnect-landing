#!/usr/bin/env python3
"""Regression tests: the Codex artifact transform must count files_reviewed
from the TRUSTED merge-base/head changed paths, never from finding paths
(clean verdicts have zero findings and previously reported files_reviewed=0,
which the #52 artifact classifier rejects), and must FAIL CLOSED on an empty
or failed diff.

Run: python3 -m unittest discover -s .github/scripts \
       -p 'test_review_gate_workflow_counts.py' -v

The test extracts the artifact-transform heredoc from
.github/workflows/review-gate.yml (the heredoc that writes ocr-result.json)
and executes it against a real fixture git repository, so the exact code that
runs in CI is what is exercised — not a reimplementation.
"""
import json
import os
import pathlib
import re
import subprocess
import tempfile
import textwrap
import unittest


REPO_ROOT = pathlib.Path(__file__).resolve().parents[2]
WORKFLOW = REPO_ROOT / ".github" / "workflows" / "review-gate.yml"

CLEAN_OUTPUT = '{"findings":[]}'


def extract_transform_script(workflow_path):
    """Pull the artifact-transform python heredoc out of the workflow.

    The transform is identified as the heredoc that writes ocr-result.json —
    the artifact review_gate.py ingests.
    """
    text = pathlib.Path(workflow_path).read_text(encoding="utf-8")
    heredocs = re.findall(
        r"python3 - <<'PY'\n(.*?)\n\s+PY\n", text, flags=re.DOTALL)
    for body in heredocs:
        if "ocr-result.json" in body:
            return textwrap.dedent(body)
    raise AssertionError(
        "artifact-transform heredoc (writes ocr-result.json) not found in "
        f"{workflow_path} — workflow structure changed; update this test")


def run_transform(script, runnertmp, merge_base, head_sha, timeout=60):
    """Execute the extracted heredoc with CI-equivalent env vars."""
    env = dict(os.environ)
    env["RUNNER_TEMP"] = str(runnertmp)
    if merge_base is not None:
        env["MERGE_BASE"] = merge_base
    if head_sha is not None:
        env["HEAD_SHA"] = head_sha
    return subprocess.run(
        ["python3", "-c", script], env=env, cwd=str(runnertmp),
        capture_output=True, text=True, timeout=timeout)


def fixture_repo(base_tmp):
    """Build a real repo: merge-base commit, then a head commit adding 3 files.

    Returns (out_dir, merge_base, head_sha) laid out like the CI step:
    out_dir/wt is a detached worktree of head, out_dir/codex-out.txt holds
    the engine's findings JSON.
    """
    out_dir = base_tmp / "ocr-analysis"
    wt = out_dir / "wt"
    repo = base_tmp / "repo"
    repo.mkdir(parents=True)
    git = ["git", "-C", str(repo)]
    env = dict(os.environ, GIT_AUTHOR_NAME="t", GIT_AUTHOR_EMAIL="t@t",
               GIT_COMMITTER_NAME="t", GIT_COMMITTER_EMAIL="t@t")
    def run(*args):
        return subprocess.run(git + list(args), check=True, env=env,
                              capture_output=True, text=True)
    run("init", "-q", "-b", "main", ".")
    (repo / "base.txt").write_text("base\n", encoding="utf-8")
    run("add", ".")
    run("commit", "-q", "-m", "base")
    merge_base = run("rev-parse", "HEAD").stdout.strip()
    for name in ("a.md", "b.md", "c.md"):
        (repo / name).write_text(f"# {name}\n", encoding="utf-8")
    run("add", ".")
    run("commit", "-q", "-m", "head: three changed files")
    head_sha = run("rev-parse", "HEAD").stdout.strip()
    run("worktree", "add", "--detach", str(wt), head_sha)
    return out_dir, merge_base, head_sha


class FilesReviewedCountTest(unittest.TestCase):
    """files_reviewed must equal the trusted changed-path count."""

    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.base = pathlib.Path(self.tmp.name)
        self.out_dir, self.merge_base, self.head_sha = fixture_repo(self.base)
        self.script = extract_transform_script(WORKFLOW)

    def write_engine_output(self, payload):
        (self.out_dir / "codex-out.txt").write_text(payload, encoding="utf-8")

    def artifact(self):
        return json.loads(
            (self.out_dir / "ocr-result.json").read_text(encoding="utf-8"))

    def test_clean_review_with_three_changed_files_reports_three(self):
        # Regression: the old code derived files_reviewed from finding paths,
        # so a clean verdict (zero findings) reported 0 and #52's coverage
        # classifier failed every clean review.
        self.write_engine_output(CLEAN_OUTPUT)
        result = run_transform(self.script, self.base, self.merge_base, self.head_sha)
        self.assertEqual(result.returncode, 0, result.stderr)
        artifact = self.artifact()
        self.assertEqual(artifact["status"], "complete")
        self.assertEqual(artifact["comments"], [])
        self.assertEqual(artifact["summary"]["files_reviewed"], 3)

    def test_findings_do_not_change_the_count(self):
        # The count is the diff's changed-path count, not the number of files
        # named by findings.
        self.write_engine_output(json.dumps({"findings": [
            {"severity": "low", "path": "a.md", "line": 1, "description": "x"},
            {"severity": "medium", "path": "a.md", "line": 2, "description": "y"},
        ]}))
        result = run_transform(self.script, self.base, self.merge_base, self.head_sha)
        self.assertEqual(result.returncode, 0, result.stderr)
        artifact = self.artifact()
        self.assertEqual(artifact["summary"]["files_reviewed"], 3)
        self.assertEqual(len(artifact["comments"]), 2)

    def test_empty_diff_fails_closed(self):
        # Zero changed paths (merge-base == head) must refuse to write any
        # artifact — never emit files_reviewed=0 as a passing artifact.
        self.write_engine_output(CLEAN_OUTPUT)
        result = run_transform(self.script, self.base, self.head_sha, self.head_sha)
        self.assertNotEqual(result.returncode, 0,
                            "empty diff must fail closed")
        self.assertIn("failing closed", result.stderr)
        self.assertFalse((self.out_dir / "ocr-result.json").exists(),
                         "no artifact may be written on an empty diff")

    def test_failed_diff_fails_closed(self):
        # A git failure (bad SHA) must crash the transform before any
        # artifact is written — fail closed, never fabricate a count.
        self.write_engine_output(CLEAN_OUTPUT)
        result = run_transform(self.script, self.base, self.merge_base,
                               "0" * 40)
        self.assertNotEqual(result.returncode, 0,
                            "failed git diff must fail closed")
        self.assertFalse((self.out_dir / "ocr-result.json").exists(),
                         "no artifact may be written on a failed diff")

    def test_missing_diff_env_fails_closed(self):
        # If MERGE_BASE is not exported (step wiring broken), the transform
        # must crash rather than report an unverified count.
        self.write_engine_output(CLEAN_OUTPUT)
        result = run_transform(self.script, self.base, None, self.head_sha)
        self.assertNotEqual(result.returncode, 0,
                            "missing MERGE_BASE env must fail closed")


if __name__ == "__main__":
    unittest.main()
