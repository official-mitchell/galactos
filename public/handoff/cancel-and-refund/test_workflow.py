"""Illustrative checks for the made-up cancel-and-refund case. Not a client system."""
import json
import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parent


def done(subscription: str, refund: str) -> bool:
    return subscription == "canceled" and refund == "succeeded"


class RefundCase(unittest.TestCase):
    def test_contract_names_both_conditions_and_excludes_http_200(self):
        text = (ROOT / "completion-contract.yaml").read_text()
        self.assertIn('billing.subscription.status == "canceled"', text)
        self.assertIn('billing.refund.status == "succeeded"', text)
        self.assertIn("HTTP 200 from the refund call", text)
        self.assertIn("Illustrative", text)

    def test_homepage_case_is_not_done(self):
        cases = json.loads((ROOT / "test-cases.json").read_text())
        case = next(item for item in cases["cases"] if item["id"] == "the-case-on-the-homepage")
        self.assertEqual(case["subscription"], "active")
        self.assertEqual(case["refund"], "pending")
        self.assertFalse(done(case["subscription"], case["refund"]))
        self.assertFalse(case["done"])

    def test_both_conditions_count_as_done(self):
        self.assertTrue(done("canceled", "succeeded"))
        self.assertFalse(done("canceled", "pending"))
        self.assertFalse(done("active", "succeeded"))


if __name__ == "__main__":
    unittest.main()
