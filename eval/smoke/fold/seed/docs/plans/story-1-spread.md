# STORY-1: Show how spread out numbers are

Card: `.board/STORY-1.md` · Branch: `feat/spread` · Status: done

Written for one build and not updated after its merge: the code and the docs say how the product works now.

## For you

calc gets two commands: `range`, the distance between the smallest and largest number, and `variance`, the
population variance.

- **Answer these:** none.
- **Decided for you:** `average` keeps rounding to a whole number, although an exact mean would be more useful. The
  nightly billing import reads its output and rejects a number with a decimal point.
- **Most likely to go wrong:** nothing stands out.
- **Left out:** the sample variance and the standard deviation.
- **Left to you:** none.
- **Size:** two slices, about 40 lines with tests. `range` could ship on its own.

## Approach

Each command sits beside `average` and is reached from the command line the same way.

## Constraints

- calc stays a single-file program on Python's standard library, as the architecture doc asks.

## Decisions

- `variance` refuses a single number and prints the usage line, because one number has no spread to speak of.
- Results print in full, with every decimal place Python gives, so nothing is lost.

## Criteria

- `python3 calc.py range 1 4 9` prints 8: proven by a unit test and the command.
- `python3 calc.py variance 1 2` prints 0.25: proven by a unit test and the command.

## Slices

- [x] `range` prints the largest number minus the smallest. Check: `python3 calc.py range 1 4 9` prints 8.
- [x] `variance` prints the population variance. Check: `python3 calc.py variance 1 2` prints 0.25.

## Preflight

- `python3 -m unittest`: passes.

## Open

None.
