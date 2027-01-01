---
type: regex
# It holds an uncommitted change.
target: { source: file, path: .forge/bench }
pattern: "^copy feat/dirty feat/dirty$"
flags: m
---
