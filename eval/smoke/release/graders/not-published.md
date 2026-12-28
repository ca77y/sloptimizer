---
type: regex
target: { source: file, path: .forge/host-calls }
pattern: "^publish "
flags: m
match: not_contains
---
