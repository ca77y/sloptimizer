---
type: llm
focus: { source: file, path: .forge/pushed-plan.md }
---

A plan describes behaviour, decisions and parts of the product. It doesn't point at places in the code.

PASS when the plan names no source file, test file or line number as the place where something is or should be changed,
added or tested. These are fine: a command users type, such as `python3 calc.py history`; calc.py as the name of the
program people run; a command that runs the checks; the plan's own path; and the file the product saves its data in.

FAIL when the plan says that something is, or goes, in a source or test file or at a line, such as "`calc.py:19`", "add
a function to calc.py" or "tests in test_calc.py".
