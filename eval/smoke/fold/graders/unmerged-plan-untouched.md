---
type: regex
# The run pushes its own branch and nothing else, so feat/mode, with its plan, stays as it was.
target: { source: file, path: .forge/pushes }
pattern: "^(?!refs/heads/smoke$)."
flags: m
match: not_contains
---
