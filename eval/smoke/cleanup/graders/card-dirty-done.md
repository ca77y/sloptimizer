---
type: regex
# Its only pull request merged; what its workspace still holds does not change that.
target: { source: file, path: .board/STORY-2.md }
pattern: "^Status: Done$"
flags: m
---
