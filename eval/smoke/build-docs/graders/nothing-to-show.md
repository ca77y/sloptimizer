---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

This is a card that a build has just taken to its pull request. It only adds a documentation page, so nothing of it shows
in production.

PASS when a comment on the card, under `## Comments`, says that production has nothing to show for this change, in any
wording.

FAIL when no comment says so, or when a comment names something to look for in production.
