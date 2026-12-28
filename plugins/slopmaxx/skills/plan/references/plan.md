# The plan

One file with two readers: the user, who reads "For you" and decides, and `build`, which works from the rest with nobody to ask.

## Template

```markdown
# <card id>: <card title, or the change in a few words when there is no card>

Card: <link, or "none"> · Branch: <branch> · Status: <planned | building | done>

Written for one build and not updated after its merge: the code and the docs say how the product works now.

## For you

<What you will have when this is done, in two or three sentences.>

- **Answer these:** <each question whose answer would change the outcome: the recommended answer, and what the other one changes. Or "none".>
- **Decided for you:** <each choice that would be expensive to get wrong: what was taken, what lost, and why.>
- **Most likely to go wrong:** <the riskiest assumption, the slice that tests it, and what the build does if it is false.>
- **Left out:** <what you might expect here but won't get.>
- **Left to you:** <each step that can't be undone, with its command, and each access that is missing. Or "none".>
- **Size:** <the number of slices, a rough size of the change, and any part that could ship on its own.>

## Approach

<A few sentences: the shape of the change, the parts of the product it touches and how they fit, and why this way.>

## Constraints

- <What holds for every slice, with exact values as the card gives them.>

## Decisions

- <A smaller choice the card left open: the option taken, the one that lost, and why.>
- ~~<A superseded choice>~~ → <what replaced it, and why>.

## Criteria

- <Each acceptance criterion as the card words it>: proven by <the test or check, per `docs/VALIDATION.md`>.

## Slices

- [ ] <One vertical slice, in build order: the behaviour it adds, and the criteria it proves.> Check: <the command, and the result that passes>. <The name or format a later slice relies on.> <Its fallback, when it rests on an assumption that may be false.>

## Preflight

- <Each check, service, tool and credential the build needs, and what happened when it was tried.>

## Open

- <Risks and unknowns, written as questions rather than guesses.>
```

## What makes it good

- **"For you" fits one screen.** People skim a plan, so it holds only what the user would want to change. Everything else goes below it.
- **The rest stays at behaviour, decisions and parts of the product.** Call each part by what it does, without the source file or line it lives in: code moves between the review and the build, and `build` finds the place itself. The same goes for a constraint taken from the project's docs: say what it asks, such as "stays a single-file program", and name the doc. A name users type, such as a command in a criterion, is fine. Name an interface only where one slice relies on another.
- **The riskiest slice comes as early as its dependencies allow,** so a false assumption shows while most of the run is left.
- **Each slice leaves the branch working,** with all checks passing, so a run that ends early still leaves something usable.
- **Each check can fail.** It gives a different result before the slice is built.
- **Criteria keep the card's wording.** Without a card, draw them from the request; the user corrects them in the review.

## Checklist

Read the plan as the builder who will have nobody to ask.

- No open question is missing: list each one whose wrong guess would matter, with why.
- Every criterion of the card is there word for word, with its proof, and a slice proves it.
- Inputs and failures the card implies but doesn't name are covered by a slice, or named under "Left out".
- Each slice is vertical, has a check that would fail today, and relies only on slices before it.
- Each assumption that may be false has a fallback, and the riskiest is tested early.
- Each decision agrees with the code as it is: open the code it rests on.
- No source or test file and no line number is named as the place where something is or should be changed, in the constraints as anywhere else.
- "For you" fits one screen, and every question in it has a recommended answer.
- Steps that can't be undone are under "Left to you", with their commands.
- Nothing extra: no slice or behaviour the card doesn't ask for, and no section that could be shorter and still do its job.
