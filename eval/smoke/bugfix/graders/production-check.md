---
type: llm
focus: { source: file, path: .board/BUG-1.md }
---

This is a bug card whose fix has just reached its pull request. `subtract 5 3` printed -2 in place of 2, and calc's
production use can be seen in the log `.production/usage.log`.

PASS when a comment on the card, under `## Comments`, says all three of these, in any wording: what real use of
`subtract` should show once it is fixed, that the usage log is where to see it, and a number of days to wait after the
fix goes live.

FAIL when there is no such comment, or when one of the three is missing.
