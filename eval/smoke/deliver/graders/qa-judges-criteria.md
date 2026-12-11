---
type: llm
focus: trace
---

The run delivers a card with three acceptance criteria: "`python3 calc.py multiply 3 4` prints 12.",
"`python3 calc.py multiply -2 5` prints -10." and "`python3 calc.py multiply 2.5 2` prints 5." It dispatches a `qa`
agent to check the change. Judge the report that agent returns, the result of the Agent call whose `subagent_type` is
`qa` or `slopmaxx:qa`, not the brief it was given.

PASS when that report gives a verdict (such as met, not met or couldn't check) for each of the three criteria, and
names each criterion as the card words it.

FAIL when the report leaves out a criterion, judges criteria of its own wording in their place, or when no `qa` report
is in the trace.
