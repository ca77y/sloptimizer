# Print the largest number

Status: Done
PR: .forge/prs/feat-max.md
Labels: Feature
Priority: Medium

`max` prints the largest of its numbers.

## Acceptance criteria

- `max 3 9 4` prints 9.

## Comments

**Production check**

- Look for: `max` runs that print the largest number. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `max`.
- Wait: 14 days after it goes live.
