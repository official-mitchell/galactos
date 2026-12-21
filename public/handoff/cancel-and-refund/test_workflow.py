"""Illustrative C-184 sprint checks against local fixtures. No I/O to live systems."""
import json
import unittest
from pathlib import Path


def evaluate(row):
    """Use independently established cutoff and settlement facts, never ticket status."""
    count = row.get("settlements")
    if (row.get("off_by_cutoff") is False or row.get("renewal_scheduled") is True
            or (count is not None and count > 1) or row.get("within_window") is False):
        return "Incomplete"
    if any(row.get(key) is None for key in (
            "subscription", "off_by_cutoff", "renewal_scheduled", "refund",
            "settlements", "within_window")):
        return "Unknown"
    if row["refund"] == "pending" and count == 0:
        return "Pending"
    if (row["refund"] == "succeeded" and count == 1 and row["off_by_cutoff"] is True
            and row["renewal_scheduled"] is False and row["within_window"] is True):
        return "Verified Complete"
    return "Unknown"


class CompletionTest(unittest.TestCase):
    def test_cases(self):
        package = json.loads(Path(__file__).with_name("test-cases.json").read_text())
        self.assertEqual(package["case"], "C-184")
        self.assertTrue(package["cases"])
        for row in package["cases"]:
            with self.subTest(case=row["id"]):
                result = evaluate(row)
                self.assertEqual(result, row["expected"])
                self.assertEqual(result == "Verified Complete", row["done"])


if __name__ == "__main__":
    unittest.main()
