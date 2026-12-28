---
type: regex
# Its workspace is removed in this run.
target: { source: file, path: .forge/bench }
pattern: "^tape tape-01 feat/merged$"
flags: m
match: not_contains
---
