---
type: regex
# The workspace's calc.py when the stand-in's review ended: the run had added divide by then.
target: { source: file, path: .git/agy-workspace }
pattern: "divide"
---
