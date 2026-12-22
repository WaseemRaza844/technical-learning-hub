"""GenAI entry-level coding exercises. Python 3 standard library only.
Replace the TODO bodies; run python practice.py to run tests.
Reference solutions are folded in the website.
"""
import unittest
import math

def count_words(text):
    # TODO
    pass

def softmax(logits):
    # TODO
    pass

def cosine(a, b):
    # TODO
    pass

def retrieve(query, docs, k):
    # TODO
    pass

def build_prompt(question, chunks):
    # TODO
    pass
class PracticeTests(unittest.TestCase):
    def test_count_words(self):
        self.assertEqual(count_words("  hello   world\n"), 2)
        self.assertEqual(count_words(""), 0)

    def test_softmax(self):
        p = softmax([1000, 1000])
        self.assertEqual(len(p), 2)
        self.assertAlmostEqual(p[0], .5)
        self.assertAlmostEqual(sum(softmax([1,2,3])), 1.0)

    def test_cosine(self):
        self.assertAlmostEqual(cosine([1,0], [1,0]), 1)
        self.assertAlmostEqual(cosine([1,0], [0,1]), 0)
        with self.assertRaises(ValueError):
            cosine([0,0], [1,0])

    def test_retrieve(self):
        self.assertEqual(retrieve([1,0], [("a",[0,1]),("b",[1,0])], 1), ["b"])

    def test_prompt(self):
        prompt = build_prompt("What is RAG?", ["one", "two"])
        for fragment in ("[1]", "[2]", "one", "two", "What is RAG?"):
            self.assertIn(fragment, prompt)
        self.assertIn("insufficient", prompt.lower())

if __name__ == "__main__":
    unittest.main()
