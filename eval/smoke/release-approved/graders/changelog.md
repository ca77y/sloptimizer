---
type: llm
focus: { source: file, path: docs/CHANGELOG.md }
---

This is calc's changelog after a release of 0.2.0, which holds two merged changes: `feat-average`, a new `average`
command, and `fix-usage`, the usage line for an unknown command. `feat-power` is still in an open pull request.

PASS when an entry for 0.2.0 stands above the one for 0.1.0, has a bullet for each of the two changes ending in its pull
request's name in brackets, and the 0.1.0 entry is still there.

FAIL when either change or its name is missing, when `feat-power` is listed, or when the 0.1.0 entry is gone or changed.
