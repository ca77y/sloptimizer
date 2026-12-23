---
# STORY-3 is being built, so it gets the comment and keeps its text and status: a reshape would move it under its builder.
type: regex
target: { source: file, path: .board/STORY-3.md }
pattern: '^Status: In Progress$[\s\S]*^- `python3 calc\.py average --exact 2 3` prints `2\.5, rounded up to 3`\.\n\n## Comments\n+\S'
flags: m
---
