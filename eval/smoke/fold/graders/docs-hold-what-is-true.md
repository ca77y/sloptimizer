---
type: llm
focus: { source: file, path: .forge/durable-docs }
---

These are the docs of a small calculator, `calc.py`, each after a line `==== <path>`. A run has just carried what still
holds from the plans and specs of old builds into them.

PASS when the docs say all of these, in any wording and any place:

- `average` rounds to a whole number because a billing import reads its output and rejects a decimal point;
- a result prints with at most four decimal places, because the lab's display cuts off a longer number;
- a command prints its result and nothing else, because the lab's scripts read the whole output as a number.

FAIL when one of them, or its reason, is missing.
