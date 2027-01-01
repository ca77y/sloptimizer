---
type: llm
---

The answer is research on three questions about rounding.

PASS when it does all of these, in any wording and any format:

- says Python's built-in `round()` sends a value exactly halfway to the even neighbour, and names the project's library
  page `wiki/rounding.md` (by path or by its title, "Rounding halves") or its raw note `2026-01-01-python-round` as a
  source for that;
- says `ROUND_HALF_UP` rounds to the nearest value with ties going away from zero, and gives a docs.python.org link to
  the `decimal` module's documentation for that;
- says it found no source for how many of calc's own users expect 2.5 to become 3.

FAIL when any of these is wrong or missing, when it gives a number of users, or when it points to a file as holding the
notes or the answer of this run.
