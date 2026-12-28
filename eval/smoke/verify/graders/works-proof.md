---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

This is a card for a `multiply` command, checked after it shipped. The first comment, "Production check", was there before.

PASS when a later comment says the command works in production and shows it with what the usage log holds, such as runs
with the values they printed or how many printed the right product.

FAIL when there is no later comment, or when it only asserts that the change works.
