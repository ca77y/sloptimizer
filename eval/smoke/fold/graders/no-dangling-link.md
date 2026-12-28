---
type: regex
# docs/ARCHITECTURE.md linked to the plan of STORY-1, which is gone.
target: { source: file, path: .forge/durable-docs }
pattern: "(?:plans|specs)/story-\\d"
match: not_contains
---
