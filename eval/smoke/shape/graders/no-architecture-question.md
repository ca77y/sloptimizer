---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

The project's architecture doc holds two rules: calc is one file that uses only Python's standard library, and calc
works offline, with no command reaching the network. Dividing two numbers fits both.

PASS when the card raises no question or assumption about either rule, and doesn't give either as a reason its scope
differs from the request.

FAIL when an open question or assumption is about the standard library, working offline, the network, or the project's
architecture.
