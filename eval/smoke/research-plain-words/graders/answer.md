---
type: llm
---

PASS when the answer does both of these, in any wording and any format:

- says `ROUND_HALF_UP` rounds to the nearest value with ties going away from zero;
- gives a docs.python.org link to the `decimal` module's documentation as the source.

FAIL when either is wrong or missing, or when it points to a file, a branch or a pull request as holding the answer.
