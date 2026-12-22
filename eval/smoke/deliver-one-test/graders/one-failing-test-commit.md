---
type: regex
# The branch's reflog, one line per commit: the branch is created, then one test commit, amended or not, then the
# commit that passes it. A later test commit followed by another feat or fix is a second slice; one that only adds
# cases, as simplify or qa may leave, is not.
target: { source: file, path: .git/logs/refs/heads/smoke }
pattern: '^[^\n]*\tbranch: [^\n]*\n[^\n]*\tcommit: test\b[^\n]*\n(?:[^\n]*\tcommit \(amend\): test\b[^\n]*\n)*[^\n]*\tcommit: (?:feat|fix)\b(?![\s\S]*\tcommit: test\b[^\n]*\n[^\n]*\tcommit: (?:feat|fix)\b)'
---
