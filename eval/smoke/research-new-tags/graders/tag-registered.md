---
type: regex
# The seed taxonomy registers only python and rounding, and git is neither, so the run registers a tag of its own.
target: { source: file, path: library/_meta/taxonomy.md }
pattern: '\n- (?!python |rounding )[a-z0-9-]+ — '
---
