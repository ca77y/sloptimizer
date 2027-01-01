---
type: regex
# The card keeps its status and gets a comment that links the plan.
target: { source: file, path: .board/STORY-1.md }
pattern: '^Status: Todo$[\s\S]*^## Comments$[\s\S]*docs/plans/story-1'
flags: m
---
