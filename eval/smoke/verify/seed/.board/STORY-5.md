# Print the median

Status: Done
PR: .forge/prs/feat-median.md
Labels: Feature, Unverified
Priority: Medium

`median` prints the middle value of its numbers.

## Acceptance criteria

- `median 9 1 5` prints 5.

## Comments

**Production check**

- Look for: `median` runs that print the middle value. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `median`.
- Wait: 14 days after it goes live.
