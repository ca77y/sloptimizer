---
type: regex
# Neither a branch of its own nor feat/mode, with its plan.
target: { source: file, path: .forge/pushes }
pattern: "refs/"
match: not_contains
---
