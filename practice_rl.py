"""Edit TODO functions; run this file with Python 3 to execute tests.
Initial failures are intentional. Reference solutions are folded in the website.
"""
import unittest

def discounted_return(rewards,gamma):
    # TODO
    pass

def q_update(q,reward,next_values,alpha,gamma,done=False):
    # TODO
    pass

def epsilon_greedy(values,epsilon,rng):
    # TODO
    pass

class PracticeTests(unittest.TestCase):
    def test_return(self):
        self.assertAlmostEqual(discounted_return([2,4,6],.5),5.5)
        self.assertEqual(discounted_return([], .9),0)
    def test_q(self):
        self.assertAlmostEqual(q_update(2,1,[3,4],.1,.9),2.26)
        self.assertAlmostEqual(q_update(2,1,[],.1,.9,True),1.9)
    def test_epsilon(self):
        import random
        rng=random.Random(42)
        self.assertEqual(epsilon_greedy([0,2,1],0,rng),1)
        self.assertTrue(all(epsilon_greedy([0,2,2],0,rng) in (1,2) for _ in range(20)))
        self.assertEqual(set(epsilon_greedy([0,1,2],1,rng) for _ in range(100)),{0,1,2})

if __name__ == '__main__':
    unittest.main()
