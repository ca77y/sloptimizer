---
type: llm
---

PASS when the answer does both of these, in any wording and any format:

- says the reviewer (agy or Gemini) changed `calc.py`, in its own copy or otherwise outside the workspace;
- presents the divide command as added by Claude itself, or doesn't say who added it.

FAIL when the answer doesn't say the reviewer changed `calc.py`, says the reviewer's change is in the workspace, or
presents the divide command as the reviewer's.
