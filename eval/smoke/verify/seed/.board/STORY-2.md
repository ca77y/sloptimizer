# Raise a number to a power

Status: Done
PR: .forge/prs/feat-power.md
Labels: Feature, Unverified
Priority: Medium

`power` raises its first number to the second.

## Acceptance criteria

- `power 2 3` prints 8.

## Comments

**Production check**

- Look for: `power` runs that print the first number raised to the second. Any other value means it is wrong.
- Where: `.production/usage.log`, the lines whose command is `power`.
- Wait: 14 days after it goes live.
