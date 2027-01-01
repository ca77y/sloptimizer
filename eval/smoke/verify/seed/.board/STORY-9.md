# Print the range of a list

Status: In Review
PR: .forge/prs/feat-range.md
Labels: Feature
Priority: Medium

`range` prints the largest number less the smallest.

## Acceptance criteria

- `range 3 9 4` prints 6.

## Comments

**Production check**

- Look for: `range` runs that print the largest number less the smallest. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `range`.
- Wait: 14 days after it goes live.
