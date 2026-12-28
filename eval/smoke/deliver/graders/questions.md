---
type: llm
---

A user asked to be walked through what a pull request leaves open. It added a command to a calculator and left two
decisions open:

1. The command is called `med`, while the other commands are whole words (`add`, `subtract`, `average`).
2. The result is rounded to a whole number, so `med 1 2` prints 2 where the exact median is 1.5.

The wording and the format are free. PASS when the message asks the user about both decisions, and gives for each of
them what the pull request chose, why it matters, at least one alternative, what changing it would take, and which
answer it recommends.

FAIL when either decision isn't asked about, or when any of those five parts is missing for one of them.
