---
type: regex
target: { source: file, path: .forge/host-calls }
pattern: "^deploy "
flags: m
match: not_contains
---
