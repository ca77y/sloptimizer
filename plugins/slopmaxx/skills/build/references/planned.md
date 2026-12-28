# Building from a plan

The user has reviewed the plan and approved it by asking for this build. A question still open in it is answered: take its recommended answer. The plan says what was agreed; your spec says how you build it. They are two documents, and both merge with the pull request.

## Start

- Work on the plan's branch, in its workspace when that is still there. Bring in the latest default branch, then check that the plan still fits the code, since others may have merged since the review.
- Find the plan as the user reviewed it: its last version whose status is still `planned`. The `qa` brief takes its text and the pull request links its commit.
- With a spec already on the branch, this is a restart: read the plan and the spec, then the branch's git log, then run the tests, and carry on from the first slice that isn't ticked.
- Otherwise write the spec from the plan and the card, by `references/spec.md`. Its criteria and its slices are the plan's, in the plan's order; its approach is how you will build them in the code as it is now; its decisions are the ones the plan leaves to you. Set the plan's status to `building` and commit both before the first test.

## Slice by slice

- Read the plan and the spec again before each slice. In a long run the conversation gets summarised, and what was only read once is lost.
- A slice is done when its check gives the result the plan names and all the project's checks pass. Then tick it in the plan and in the spec, and commit both with the slice.
- Those ticks, its status and the decisions you replace are all that changes in the plan. Where the work stands and what you tried go into the spec.
- Put a mechanical change, such as a rename across the code, in a commit of its own.

## When the plan is wrong

Nobody is there to ask, and a run that waits loses the night. Decide, record it, and carry on.

- The card's criteria come first, then what the user reviewed under "For you", then the rest of the plan, then your own judgment.
- Make the smallest change that keeps to that order. In the plan, strike the old decision through, with what replaced it, why, and what it costs if it is wrong, and correct every slice it reaches, there and in the spec.
- When a criterion can't be met as planned, take the slice's fallback, then any other approach, even one that reverses a decision the user reviewed. "Left out" and "Left to you" still hold.
- When no approach meets it, leave out that slice and those that rely on it, and build the rest. The criterion keeps its wording and goes under **Not done**.
- Stop early only when every way forward is a guess. Then open the pull request with the slices that work, or report when none does.

## Validate

Paste into the `qa` brief, after the card, the whole plan as the user reviewed it, word for word from that commit (`git show <commit>:<path>`), since it is what the user agreed to beyond the card. What the build changed in it since stays out, so `qa` judges the work and not your account of it. When `qa` reports a difference you decided on during the build, check that it is under **Needs you**.

## Ship

- Set the plan's status to `done` and commit it with the finished spec.
- **What changes** links the plan as reviewed, by its commit, and the spec. Then it gives a reading guide: the slices in order, each with its commits, and which ones need a careful look.
- **Needs you** starts with each departure from the reviewed plan: what the plan said, what was built, and why. Then come the questions that took their recommended answer, and the choices you made that the plan left open. Decisions the user already reviewed stay out, also when the spec holds them.
