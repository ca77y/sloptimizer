# Divide two numbers

Status: Done
PR: .forge/prs/feat-divide.md
Labels: Feature, Unverified
Priority: Medium
Related: BUG-1

`divide` prints the first number divided by the second.

## Acceptance criteria

- `divide 10 4` prints 2.5.

## Comments

**Production check**

- Look for: `divide` runs that print the exact quotient. A rounded quotient means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `divide`.
- Wait: 14 days after it goes live.
