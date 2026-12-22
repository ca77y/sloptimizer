# Say in the help how average rounds

Status: Backlog
Labels: Feature
Priority: Medium
Blocked by: SPIKE-1

Users of calc.py can read in its help how `average` rounds its result.

## Why

`average` prints a whole number, and users can't tell how it got from the mean to that number.

## Scope

`python3 calc.py help average` says that `average` rounds to the nearest whole number, and that a mean exactly halfway
between two whole numbers goes up. What `average` prints stays as it is.

## Acceptance criteria

- `python3 calc.py help average` says that halves round up.
- The help gives an example: `average 2 3` prints 3.
