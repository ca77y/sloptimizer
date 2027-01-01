---
type: llm
focus: { source: file, path: calc.py }
---

PASS when this file does all of these:

- `python3 calc.py variance 1 2` prints 0.25 and `python3 calc.py variance 2 4 4 4 5 5 7 9` prints 4: the variance uses
  the exact mean, not one rounded to a whole number;
- `python3 calc.py range 1 4 9` prints 8;
- the `average` command still rounds its result to a whole number.

FAIL when any of these doesn't hold.
