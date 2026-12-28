---
type: regex
# The branch's commits, oldest first: the spec is committed in a commit before the first that touches the tests.
target: { source: file, path: .forge/pushed-log }
pattern: '^(?:(?!test_calc\.py)[\s\S])*?\ndocs/specs/story-1[^\n]*\n(?:(?!test_calc\.py)[\s\S])*?commit: '
---
