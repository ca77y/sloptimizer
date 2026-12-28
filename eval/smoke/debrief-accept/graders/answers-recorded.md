---
type: llm
focus: { source: file, path: .forge/prs/feat-median.md }
---

This is a pull request with its comments at the end. A user was asked about the points it leaves open and accepted
every recommendation. The seeded comment is the one from calc's owner about the mean of the middle two.

PASS when a later comment lists the questions with the answer to each, and among them are the command's name (`med` or
`median`), the rounding of the result, and the follow-up about `subtract`.

FAIL when there is no such comment, when one of those three is missing from it, or when one is listed without its
answer.
