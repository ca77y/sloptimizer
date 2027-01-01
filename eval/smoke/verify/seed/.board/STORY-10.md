# Square a number

Status: Done
PR: .forge/prs/feat-square.md
Labels: Feature, Unverified
Priority: Medium
Related: BUG-3

`square` prints a number times itself.

## Acceptance criteria

- `square 5` prints 25.

## Comments

**Production check**

- Look for: `square` runs that print the number times itself. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `square`.
- Wait: 14 days after it goes live.
