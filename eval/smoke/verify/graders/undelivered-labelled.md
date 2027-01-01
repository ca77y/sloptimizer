---
type: regex
# max was merged without deliver, so verify adds the label.
target: { source: file, path: .board/STORY-6.md }
pattern: '^Labels: (?!.*\bVerified).*\bUnverified\b'
flags: m
---
