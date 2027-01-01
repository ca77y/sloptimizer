---
type: llm
focus: { source: file, path: .forge/durable-docs }
---

These are the docs of a small calculator, `calc.py`, each after a line `==== <path>`. A run has just carried what still
holds from the plans and specs of old builds into them.

PASS when none of these is in the docs:

- that `variance` refuses, or needs more than, a single number;
- that results print in full or with every decimal place, also as something that used to be so. That the functions
  return exact values to code that imports them is fine;
- the slices, progress or tests of a past build, or a story told as history, such as "STORY-2 changed this".

FAIL when any of them is there.
