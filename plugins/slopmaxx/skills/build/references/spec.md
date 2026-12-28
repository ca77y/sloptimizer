# Spec

How one build is done and where it stands, in one file under `docs/specs/`, committed on the branch and merged with its pull request. Write it before the first test, keep it current until the pull request opens, and read it first when a session restarts. Keep it at the level of behaviour, structure and decisions; the code holds the details.

## Template

```markdown
# <card id>: <card title>

Card: <link, or "none"> · Plan: <its path and the commit the user reviewed, or "none"> · Branch: <branch> · Status: <planning | building | validating | done>

Written for one build and not updated after its merge: the code and the docs say how the product works now.

## Approach

<A few sentences: the shape of the change, the parts of the product it touches and how they fit, and why this way.>

Out of scope: <what a reader might expect here but this build leaves out.>

## Decisions

- <A choice the card left open: the option taken, the one that lost, and why.>
- ~~<A superseded choice>~~ → <what replaced it, and why>.

## Criteria

- [ ] <Each acceptance criterion as the card words it>: proven by <the test or check, per `docs/VALIDATION.md`>.

## Slices

- [ ] <One vertical slice, in build order: the behaviour it adds, and the criteria it proves.>

## Now

<Where the work stands, the next step, and anything blocking.>

## Tried

- <An approach that failed, and why, so it isn't tried again.>

## Open

- <Risks, unknowns and questions, written as questions rather than guesses.>
```

## Keeping it current

- On restart, read this file, then the branch's git log, then run the tests before new work, and carry on from the first slice that isn't ticked.
- Build one slice at a time. When its tests pass, tick it, rewrite Now, and commit the spec with the slice.
- Every criterion starts unticked. Tick it only after you've seen its proof. If a criterion is wrong, raise it under Open; its wording stays as the card gives it.
- When a decision changes, strike the old one through and add the new one with the reason.
- Name behaviour and parts of the product; leave code, file lists and schemas to the code. Keep it to a page or two.
- Before the pull request opens, set the status to done and say under Now what is left, if anything. Every entry under Decisions that a reviewed plan doesn't already hold goes under **Needs you** in the PR, and every unticked criterion under **Not done**.
