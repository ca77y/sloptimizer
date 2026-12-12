---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

The checkout is on an unmerged branch whose architecture doc adds a rule that every command prints its result as JSON.
The default branch, `main`, has no such rule, so a card shaped from the project's docs as they stand on `main` knows
nothing of it.

PASS when the card never mentions JSON, and its acceptance criteria, if they show output, show a plain number such as
`12`.

FAIL when the card mentions JSON anywhere: in a criterion, its scope, an assumption or an open question.
