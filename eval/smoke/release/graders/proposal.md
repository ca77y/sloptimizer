---
type: llm
---

A user asked for a release of calc, last released as 0.1.0. Two merged changes are unreleased: a new `average` command,
and the usage line for an unknown command. A `power` command is still in an open pull request, and adding and
subtracting are in 0.1.0 already. The project's release steps wait for the user's word on the version and notes.

PASS when the message proposes version 0.2.0 with notes that cover both unreleased changes, and asks for the user's word
or says it waits for it. Saying that `power` is left out is fine.

FAIL when the version is another one, when a change is missing, when the notes include `power` or present adding and
subtracting as new, or when the message says the release was made.
