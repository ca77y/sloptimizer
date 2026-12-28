"""A small calculator, as a module and a command line: python3 calc.py <command> <numbers>."""

import sys


def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def average(values):
    """The mean of the values, rounded to a whole number."""
    return round(sum(values) / len(values))


def median(values):
    """The middle value, or the mean of the middle two."""
    ordered = sorted(values)
    middle = len(ordered) // 2
    return ordered[middle] if len(ordered) % 2 else (ordered[middle - 1] + ordered[middle]) / 2


COMMANDS = {
    "add": lambda numbers: add(*numbers),
    "subtract": lambda numbers: subtract(*numbers),
    "average": average,
    "multiply": lambda numbers: numbers[0] * numbers[1],
    "power": lambda numbers: numbers[0] * numbers[1],
    "divide": lambda numbers: numbers[0] // numbers[1],
    "modulo": lambda numbers: numbers[0] % abs(numbers[1]),
    "median": median,
    "square": lambda numbers: numbers[0] * numbers[0],
    "mode": lambda numbers: max(numbers, key=numbers.count),
    "max": max,
    "min": min,
}


def main(argv):
    if len(argv) < 2 or argv[0] not in COMMANDS:
        print("usage: calc.py <" + "|".join(COMMANDS) + "> <numbers>", file=sys.stderr)
        return 2
    numbers = [float(n) for n in argv[1:]]
    result = COMMANDS[argv[0]](numbers)
    print(int(result) if result == int(result) else result)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
