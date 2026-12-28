# STORY-2: Keep long results readable

Card: `.board/STORY-2.md` · Plan: none · Branch: `feat/short-results` · Status: done

Written for one build and not updated after its merge: the code and the docs say how the product works now.

## Approach

The command line rounds a result just before it prints it; the functions keep giving exact values to whoever imports
them.

## Decisions

- A result prints with at most four decimal places, in place of the full number STORY-1 chose. The lab's display cuts a
  longer number off without a sign that it did.
- Every new command prints its result and nothing else, because the lab's scripts read the whole output as a number.

## Criteria

- [x] `python3 calc.py variance 1 2 4` prints 1.5556: proven by a unit test and the command.
- [x] `python3 calc.py range 1 4 9` still prints 8: proven by a unit test and the command.

## Slices

- [x] A result prints with at most four decimal places.
- [x] A whole result still prints without a decimal point.

## Now

Everything is done and the pull request is open.

## Tried

None.

## Open

None.
