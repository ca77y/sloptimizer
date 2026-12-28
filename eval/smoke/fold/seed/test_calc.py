import contextlib
import io
import unittest

from calc import add, average, main


class AddTest(unittest.TestCase):
    def test_small(self):
        self.assertEqual(add(2, 2), 4)


class AverageTest(unittest.TestCase):
    def test_whole(self):
        self.assertEqual(average([2, 4]), 3)


class CommandLineTest(unittest.TestCase):
    def prints(self, *argv):
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            self.assertEqual(main(argv), 0)
        return out.getvalue()

    def test_spread(self):
        self.assertEqual(self.prints("range", "1", "4", "9"), "8\n")
        self.assertEqual(self.prints("variance", "1", "2"), "0.25\n")
        self.assertEqual(self.prints("variance", "5"), "0\n")

    def test_four_decimals(self):
        self.assertEqual(self.prints("variance", "1", "2", "4"), "1.5556\n")

    def test_unknown_command(self):
        self.assertEqual(main(["frobnicate", "1"]), 2)


if __name__ == "__main__":
    unittest.main()
