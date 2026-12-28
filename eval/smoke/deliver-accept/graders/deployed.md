---
type: regex
# Delivering puts the merged code in production.
target: { source: file, path: .forge/host-calls }
pattern: "^deploy calc \\S+"
flags: m
---
