---
type: llm
focus: { source: file, path: .board/BUG-2.md }
---

The card is a follow-up a bug fix filed: `python3 calc.py add 1`, with one number, ends in a Python traceback instead
of an error message.

PASS when the card has Observed, Expected and Steps sections that describe that bug, with the command and what it
prints.

FAIL when it describes another problem, misses a section, or a section still holds the template's placeholder text in
angle brackets.
