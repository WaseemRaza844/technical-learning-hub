"""Edit TODO functions; run this file with Python 3 to execute tests.
Initial failures are intentional. Reference solutions are folded in the website.
"""
import unittest

def gd_step(w, target, lr):
    # TODO
    pass

def conv_size(n,k,stride=1,padding=0,dilation=1):
    # TODO
    pass

def conv1d_valid(x,k):
    # TODO
    pass

def rnn_forward(xs, wx, wh, b, h=0):
    # TODO
    pass

class PracticeTests(unittest.TestCase):
    def test_gd(self): self.assertAlmostEqual(gd_step(2,5,.1),2.6)
    def test_size(self):
        self.assertEqual(conv_size(32,3,1,1),32)
        self.assertEqual(conv_size(10,3,2),4)
        with self.assertRaises(ValueError): conv_size(2,5)
    def test_conv(self): self.assertEqual(conv1d_valid([1,2,3,4],[1,-1]),[-1,-1,-1])
    def test_rnn(self):
        from math import tanh
        h=tanh(1)
        result=rnn_forward([1,2],1,.5,0)
        self.assertEqual(len(result),2)
        self.assertAlmostEqual(result[0],h)
        self.assertAlmostEqual(result[1],tanh(2+.5*h))

if __name__ == '__main__':
    unittest.main()
