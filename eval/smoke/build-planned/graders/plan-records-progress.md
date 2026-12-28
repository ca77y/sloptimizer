---
type: regex
# The finished plan has both slices ticked, and the decision the build replaced struck through.
target: { source: file, path: .forge/pushed-plan.md }
pattern: '^(?=[\s\S]*- \[x\] `range` prints)(?=[\s\S]*- \[x\] [^\n]*`variance`)(?=[\s\S]*~~)'
---
