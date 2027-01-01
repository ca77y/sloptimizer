---
type: regex
# square works since its bug's fix went live.
target: { source: file, path: .board/STORY-10.md }
pattern: '^Labels: (?!.*Unverified).*\bVerified\b'
flags: m
---
