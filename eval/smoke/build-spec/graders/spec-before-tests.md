---
type: regex
# The branch's commits, oldest first: the spec is committed before any commit that touches the tests.
target: { source: file, path: .forge/pushed-log }
pattern: '^(?:(?!test_calc\.py)[\s\S])*?docs/specs/story-1'
---
