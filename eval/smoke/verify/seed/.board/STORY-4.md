# Print a remainder

Status: Done
PR: .forge/prs/feat-modulo.md
Labels: Feature, Unverified
Priority: Medium
Related: BUG-2

`modulo` prints the remainder of a division, never negative.

## Acceptance criteria

- `modulo 7 3` prints 1.
- `modulo -7 3` prints 2.

## Comments

**Production check**

- Look for: `modulo` runs that print the remainder, never a negative one. A negative remainder means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `modulo`.
- Wait: 14 days after it goes live.
