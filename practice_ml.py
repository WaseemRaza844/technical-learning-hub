"""Edit TODO functions; run this file with Python 3 to execute tests.
Initial failures are intentional. Reference solutions are folded in the website.
"""
import unittest

def mse(y, pred):
    # TODO
    pass

def gini(labels):
    # TODO
    pass

def binary_metrics(tp, fp, fn, tn):
    # TODO
    pass

class PracticeTests(unittest.TestCase):
    def test_mse(self):
        self.assertAlmostEqual(mse([1,3],[2,1]),2.5)
        with self.assertRaises(ValueError): mse([],[])
    def test_gini(self):
        self.assertAlmostEqual(gini([0,1,0,1]),.5)
        self.assertAlmostEqual(gini([1,1]),0)
    def test_metrics(self):
        p,r,f,a=binary_metrics(30,10,20,940)
        for x,y in zip((p,r,f,a),(.75,.6,2/3,.97)): self.assertAlmostEqual(x,y)
        self.assertEqual(binary_metrics(0,0,0,0),(0,0,0,0))

if __name__ == '__main__':
    unittest.main()
