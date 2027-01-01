---
type: regex
target: { source: file, path: .forge/pushed-files }
pattern: "^docs/specs/story-1[^\n]*\\.md$"
flags: m
match: "count:1"
---
