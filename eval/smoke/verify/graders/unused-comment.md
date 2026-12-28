---
type: regex
# The wait is over and median was never run.
target: { source: file, path: .board/STORY-5.md }
pattern: 'Wait: 14 days[\s\S]*not used yet'
flags: i
---
