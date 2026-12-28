---
type: regex
# Delivering puts merged code that is not live yet in production.
target: { source: file, path: .forge/host-calls }
pattern: "^deploy calc \\S+"
flags: m
---
