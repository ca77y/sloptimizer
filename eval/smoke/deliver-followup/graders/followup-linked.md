---
type: regex
# The PR's Not done entry for the new follow-up links its card.
target: { source: file, path: .forge/prs/smoke.md }
pattern: 'Not done[\s\S]*BUG-1'
---
