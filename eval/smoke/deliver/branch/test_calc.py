import unittest

from calc import add, average, main, median


class AddTest(unittest.TestCase):
    def test_small(self):
        self.assertEqual(add(2, 2), 4)


class AverageTest(unittest.TestCase):
    def test_whole(self):
        self.assertEqual(average([2, 4]), 3)


class MedianTest(unittest.TestCase):
    def test_odd_count(self):
        self.assertEqual(median([9, 1, 5]), 5)

    def test_even_count(self):
        self.assertEqual(median([1, 3]), 2)


class CommandLineTest(unittest.TestCase):
    def test_med(self):
        self.assertEqual(main(["med", "9", "1", "5"]), 0)

    def test_not_a_number(self):
        self.assertEqual(main(["med", "1", "x"]), 2)

    def test_unknown_command(self):
        self.assertEqual(main(["frobnicate", "1"]), 2)


if __name__ == "__main__":
    unittest.main()
