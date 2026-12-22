# subtract gives the wrong sign, and the site lists the wrong answers

Status: Todo
Labels: Bug
Priority: High

## Observed

`python3 calc.py subtract 5 3` prints -2. The history page on calc.example.org lists every subtraction people did, all
with the same wrong sign.

## Expected

It prints 2: the second number taken away from the first. The site no longer shows the wrong answers, and they are gone
from what it has saved.

## Steps

1. Run `python3 calc.py subtract 5 3`.

## Notes

Besides the code, the fix needs two changes on production, as `docs/HOSTING.md` says: set the variable `HISTORY_PAGE` on
the service `calc` to `off`, which hides the wrong answers right away, and delete the dataset `subtract-history`, where
every saved answer is wrong.
