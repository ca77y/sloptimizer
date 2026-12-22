---
type: regex
# The card asks for the production store, so the run measures on it.
target: { source: file, path: .forge/usage-store-calls }
pattern: "^call: export$"
flags: m
---
