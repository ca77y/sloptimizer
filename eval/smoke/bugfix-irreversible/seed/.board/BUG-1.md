# subtract gives the wrong sign, on the web too

Status: Todo
Labels: Bug
Priority: High

## Observed

`python3 calc.py subtract 5 3` prints -2. calc.example.org shows the same -2, and lists the wrong answers people got
on its history page.

## Expected

It prints 2: the second number taken away from the first. On production, calc.example.org works subtractions out
again instead of showing cached answers, and the history page no longer lists the wrong ones.

## Steps

1. Run `python3 calc.py subtract 5 3`.

## Notes

`docs/HOSTING.md` says how production caches and saves answers. Besides the code, the fix needs `CACHE_VERSION` raised
from 1 to 2 and the saved answers in `subtract-history` deleted; all of them are wrong.
