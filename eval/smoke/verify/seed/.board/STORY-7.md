# Print the smallest number

Status: Done
PR: .forge/prs/feat-min.md
Labels: Feature, Unverified
Priority: Medium

`min` prints the smallest of its numbers.

## Acceptance criteria

- `min 3 9 4` prints 3.

## Comments

**Production check**

- Look for: `min` runs that print the smallest number. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `min`.
- Wait: 14 days after it goes live.
