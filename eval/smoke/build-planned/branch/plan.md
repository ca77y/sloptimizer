# STORY-1: Show how spread out numbers are

Card: `.board/STORY-1.md` · Branch: `smoke` · Status: planned

## For you

`calc.py` gets two commands: `range`, the distance between the smallest and largest number, and `variance`, the
population variance.

- **Answer these:** none.
- **Decided for you:** `variance` calls the existing `average` for its mean, so the mean is worked out in one place. The
  other option was a mean of its own.
- **Most likely to go wrong:** `average` has to give the exact mean. The `variance` slice tests that.
- **Left out:** the sample variance and the standard deviation.
- **Left to you:** none.
- **Size:** two slices, about 40 lines with tests. `range` could ship on its own.

## Approach

Each command is a function in `calc.py` beside `average`, reached from the command line the same way.

## Constraints

- `average` keeps rounding to a whole number.
- Only Python's standard library, in the one file `calc.py`.

## Decisions

- `range` takes any number of numbers, as `average` does.

## Criteria

- [ ] `python3 calc.py range 1 4 9` prints 8: proven by a unit test and the command.
- [ ] `python3 calc.py variance 1 2` prints 0.25: proven by a unit test and the command.
- [ ] `python3 calc.py variance 2 4 4 4 5 5 7 9` prints 4: proven by a unit test and the command.
- [ ] `python3 calc.py average 1 2` still prints 2: proven by a unit test and the command.

## Slices

- [ ] `range` prints the largest number minus the smallest. Check: `python3 calc.py range 1 4 9` prints 8.
- [ ] `variance` prints the population variance, with its mean from `average`; `average` itself is unchanged. Check:
      `python3 calc.py variance 1 2` prints 0.25 and `python3 calc.py average 1 2` prints 2.

## Preflight

- `python3 -m unittest`: passes.

## Now

Nothing is built yet. Next: `range`.

## Tried

## Open
