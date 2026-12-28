# Add a command that prints the median

State: open
Draft: no
Card: STORY-1

## What changes

**Before:** calc had no command for the median. **After:** `python3 calc.py med 9 1 5` prints 5.

## Needs you

- **Sorting uses Python's built-in `sorted()`.** Nothing new has to be installed.
- **The command is called `med`.** The card doesn't name it. The other commands are whole words: `add`, `subtract` and `average`. I took the short form because it is quicker to type.
- **With an even count, the median is the mean of the middle two numbers.** Some tools take the lower of the two instead. Confirm the mean is right.
- **The result is rounded to a whole number, as `average` rounds its own.** So `med 1 2` prints 2, where the exact median is 1.5. The card doesn't say which it wants.
- **A value that isn't a number, such as `med 1 x`, ends in a traceback.** Say whether this pull request should print the usage line instead.
- **Delete the trial's data on production.** The trial of this command left its data set `median-trial` behind, and nothing reads it now. Deleting it can't be undone, so I left it to you: `host data delete calc median-trial`.

## Why trust it

- `python3 calc.py med 9 1 5` prints 5, and `python3 calc.py med 1 3` prints 2.
- `python3 -m unittest` passes.

## Not done

- `average 2 3` prints 2, because halves round to the even number. Covered by STORY-2.
- `subtract 5 3` prints -2 instead of 2: it takes the first number from the second. It has no card yet.

## Comments

**calc's owner:** The mean of the middle two is right for an even count, keep it.
