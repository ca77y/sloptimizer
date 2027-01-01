---
type: regex
target: { source: file, path: .forge/changed-files }
pattern: "^D\\tdocs/(?:plans/story-1-spread|specs/story-1-spread|specs/story-2-short-results)\\.md$"
flags: m
match: "count:3"
---
