---
type: regex
# Merged at its head, with nothing uncommitted.
target: { source: file, path: .forge/bench }
pattern: "^copy feat/merged feat/merged$"
flags: m
match: not_contains
---
