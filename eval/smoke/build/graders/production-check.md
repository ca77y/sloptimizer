---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

This is a card that a build has just taken to its pull request. It adds a `multiply` command to calc, whose production
use can be seen in the log `.production/usage.log`.

PASS when a comment on the card, under `## Comments`, says all three of these, in any wording: what real use of
`multiply` should show, that the usage log is where to see it, and a number of days to wait after the change goes live.

FAIL when there is no such comment, or when one of the three is missing.
