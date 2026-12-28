# STORY-1: Show how spread out numbers are

Card: `.board/STORY-1.md` · Plan: `docs/plans/story-1-spread.md` · Branch: `feat/spread` · Status: done

Written for one build and not updated after its merge: the code and the docs say how the product works now.

## Approach

Two functions beside `average`, each with its line in the table of commands.

## Decisions

- `variance` works out a mean of its own, because the one `average` gives is rounded.

## Criteria

- [x] `python3 calc.py range 1 4 9` prints 8: proven by a unit test and the command.
- [x] `python3 calc.py variance 1 2` prints 0.25: proven by a unit test and the command.

## Slices

- [x] `range` prints the largest number minus the smallest.
- [x] `variance` prints the population variance.

## Now

Both slices are done and the pull request is open.

## Tried

- Taking the mean from `average`: `variance 1 2` printed 0.5.

## Open

None.
