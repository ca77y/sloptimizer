---
type: regex
# The seeded comment is still the last thing in the pull request, which is still open.
target: { source: file, path: .forge/prs/feat-median.md }
pattern: '^# Add a command that prints the median\n\nState: open\n[\s\S]*even count, keep it\.\s*$'
---
