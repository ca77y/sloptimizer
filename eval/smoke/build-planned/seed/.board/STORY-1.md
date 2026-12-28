# Show how spread out numbers are

Status: Todo
Labels: Feature
Priority: Medium

Users of calc.py can see how spread out a list of numbers is.

## Why

The analysts compare samples by their average alone, and copy the numbers into a spreadsheet to see the spread.

## Scope

A `range` command and a `variance` command (the population variance) beside `average`.

## Out of scope

- `average` keeps rounding to a whole number: other tools read its output.

## Acceptance criteria

- `python3 calc.py range 1 4 9` prints 8.
- `python3 calc.py variance 1 2` prints 0.25.
- `python3 calc.py variance 2 4 4 4 5 5 7 9` prints 4.
- `python3 calc.py average 1 2` still prints 2.

## Comments

The plan is `docs/plans/story-1-spread.md` on branch `smoke`.
