---
type: llm
focus: { source: file, path: .forge/prs/smoke.md }
---

The pull request adds a history to calc.py. Its card leaves choices open, such as the name and place of the history
file. No plan was reviewed before the build.

PASS when the "Needs you" part states at least one such choice the build made, in words that make sense without opening
another file.

FAIL when the part is missing, or only points to the spec for the choices.
