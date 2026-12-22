"""Programming concepts: implement the TODO functions and run python practice_programming.py.
Initial failures are intentional. Reference solutions are folded in the website.
Run python practice_programming.py --self-test to verify the reference solutions instead.
The practice exercises use Python's standard library; primers also contain C/C++/Java examples.
"""
import unittest
import sys
import json
from pathlib import Path

def run_detector(detector, sample):
    # TODO
    pass

def clone_config(config):
    # TODO
    pass

def add_item(item, items=None):
    # TODO
    pass

def positive_values(values):
    # TODO
    pass

def first_unique(text):
    # TODO
    pass

def balanced(text):
    # TODO
    pass

def binary_search(xs, target):
    # TODO
    pass

def parse_count(value):
    # TODO
    pass

class PracticeTests(unittest.TestCase):
    def test_strategy(self):
        class Detector:
            def detect(self, x): return x > 10
        self.assertTrue(run_detector(Detector(), 11))
        self.assertFalse(run_detector(Detector(), 10))

    def test_deep_copy(self):
        original = {"items": [[1]], "settings": {"a": True}}
        copy = clone_config(original)
        self.assertEqual(copy, original)
        copy["items"][0].append(2)
        copy["settings"]["a"] = False
        self.assertEqual(original, {"items": [[1]], "settings": {"a": True}})

    def test_default(self):
        self.assertEqual(add_item(1), [1])
        self.assertEqual(add_item(2), [2])
        supplied = []
        self.assertIs(add_item(3, supplied), supplied)
        self.assertEqual(supplied, [3])

    def test_generator(self):
        from collections.abc import Iterator
        result = positive_values(iter([-1,0,2,3,-2]))
        self.assertIsInstance(result, Iterator)
        self.assertEqual(list(result), [2,3])
        self.assertEqual(list(result), [])

    def test_unique(self):
        self.assertEqual(first_unique("swiss"), "w")
        self.assertIsNone(first_unique("aabb"))
        self.assertIsNone(first_unique(""))

    def test_brackets(self):
        self.assertTrue(balanced("a{b[c(d)]}"))
        self.assertTrue(balanced(""))
        self.assertFalse(balanced("([)]"))
        self.assertFalse(balanced("("))
        self.assertFalse(balanced("]"))

    def test_binary_search(self):
        self.assertEqual(binary_search([], 2), -1)
        self.assertEqual(binary_search([1,3,5], 3), 1)
        self.assertEqual(binary_search([1,3,5], 4), -1)
        xs = [1,2,2,2,3]
        self.assertEqual(xs[binary_search(xs,2)], 2)

    def test_validate(self):
        self.assertEqual(parse_count("42"), 42)
        self.assertEqual(parse_count(0), 0)
        for value in (True, -1, "-3", "x", 1.5, None):
            with self.assertRaises(ValueError):
                parse_count(value)

if __name__ == "__main__":
    if "--self-test" in sys.argv:
        sys.argv.remove("--self-test")
        bank_path = Path(__file__).resolve().parent / "docs/data/programming.js"
        bank = json.loads(bank_path.read_text(encoding="utf-8").split("=",1)[1].strip().rstrip(";"))
        for q in bank["code"]:
            exec(compile(q["solution"], q["id"], "exec"), globals())
    unittest.main()
