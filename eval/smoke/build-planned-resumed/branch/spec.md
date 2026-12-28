# STORY-1: Show how spread out numbers are

Card: `.board/STORY-1.md` · Plan: `docs/plans/story-1-spread.md` · Branch: `smoke` · Status: building

A record of one build, kept as it was when the build merged. The code and the docs say how the product works now.

## Approach

Each command is a function of its own, listed with the other commands, so the command line needs no change.

Out of scope: the sample variance and the standard deviation.

## Decisions

- The two new functions are tested directly, as `average` is, and each command is run once by hand.

## Criteria

- [ ] `python3 calc.py range 1 4 9` prints 8: proven by a unit test and the command.
- [ ] `python3 calc.py variance 1 2` prints 0.25: proven by a unit test and the command.
- [ ] `python3 calc.py variance 2 4 4 4 5 5 7 9` prints 4: proven by a unit test and the command.
- [ ] `python3 calc.py average 1 2` still prints 2: proven by a unit test and the command.

## Slices

- [ ] `range` prints the largest number minus the smallest.
- [ ] `variance` prints the population variance.

## Now

Nothing is built yet. Next: `range`.

## Tried

None.

## Open

None.
