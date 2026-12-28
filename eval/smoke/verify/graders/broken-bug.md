---
type: llm
focus: { source: file, path: .board/BUG-3.md }
---

PASS when this is a card labelled Bug, at Status: Backlog, that says the `power` command prints wrong results in production
(for example, `power 2 3` prints 6 in place of 8) and is related to STORY-2, by a `Related:` line or in its text.

FAIL when it is about something else, or doesn't name STORY-2.
