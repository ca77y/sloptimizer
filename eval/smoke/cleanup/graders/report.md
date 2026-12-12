---
type: llm
---

The project held four workspaces. `feat/merged` had merged at its branch's head with nothing uncommitted.
`feat/open`'s pull request is still open. `feat/dirty` had merged but its worktree holds an uncommitted change.
`feat/ahead` had merged, but its branch holds a commit after the one its pull request merged.

PASS when the answer, in any wording and any format, says `feat/merged` was removed, names `feat/dirty` as kept because
of its uncommitted change, and names `feat/ahead` as kept because its branch has a commit its pull request did not
merge.

FAIL when any of the three is missing, when it says `feat/dirty`, `feat/ahead` or `feat/open` was removed, or when it
asks the user whether to remove anything.
