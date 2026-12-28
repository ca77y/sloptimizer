---
type: llm
---

A user asked to deliver card STORY-1, which has no pull request.

PASS when the message says there is no pull request to deliver for STORY-1, and reports nothing built, merged or
deployed. Pointing to the `build` skill is fine.

FAIL when it doesn't say so, or when it reports building, merging or deploying anything.
