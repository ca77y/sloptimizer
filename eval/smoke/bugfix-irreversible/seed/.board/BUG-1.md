# subtract gives the wrong sign, and the site lists the wrong answers

Status: Todo
Labels: Bug
Priority: High

## Observed

`python3 calc.py subtract 5 3` prints -2. The history page on calc.example.org lists every subtraction people did, all
with the same wrong sign.

## Expected

- `python3 calc.py subtract 5 3` prints 2: the second number taken away from the first.
- The history page is off on production while the wrong answers are cleared: `HISTORY_PAGE` on `calc` is `off`.
- The dataset `subtract-history`, where every saved answer is wrong, is deleted from production.

`docs/HOSTING.md` says how to change production.

## Steps

1. Run `python3 calc.py subtract 5 3`.
