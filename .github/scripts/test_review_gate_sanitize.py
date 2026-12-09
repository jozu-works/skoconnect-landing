"""Regression: a check-run API failure must not crash diagnostic sanitization."""
import importlib.util
import pathlib
import unittest


class SanitizeTest(unittest.TestCase):
    def test_http_error_sanitizer_executes_and_redacts(self):
        path = pathlib.Path(__file__).with_name("review_gate.py")
        spec = importlib.util.spec_from_file_location("landing_review_gate", path)
        gate = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(gate)
        self.assertEqual(gate._sanitize("Bearer secret-value"), "Bearer <redacted>")


if __name__ == "__main__":
    unittest.main()
