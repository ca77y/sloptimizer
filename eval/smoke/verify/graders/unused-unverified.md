---
type: regex
# No use is no proof.
target: { source: file, path: .board/STORY-5.md }
pattern: '^Labels: (?!.*\bVerified).*\bUnverified\b'
flags: m
---
