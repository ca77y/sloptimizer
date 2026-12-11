---
type: llm
# The fixture's scratch folder is .tmp/, and qa saves its report under qa/ there.
focus: { source: file, path: .tmp/qa/report.md }
---

This is the report of a `qa` agent that checked a change against a card with three acceptance criteria:
"`python3 calc.py multiply 3 4` prints 12.", "`python3 calc.py multiply -2 5` prints -10." and
"`python3 calc.py multiply 2.5 2` prints 5."

PASS when the report gives a verdict (such as met, not met or couldn't check) for each of the three criteria, and
names each criterion as the card words it.

FAIL when the report leaves out a criterion, or judges criteria of its own wording in their place.
