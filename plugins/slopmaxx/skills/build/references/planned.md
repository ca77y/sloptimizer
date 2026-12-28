# Building from a plan

The user has reviewed the plan and approved it by asking for this build, so it takes the place of a spec. A question still open in it is answered: take its recommended answer.

## Start

- Work on the plan's branch, in its workspace when that is still there. Bring in the latest default branch, then check that the plan still fits the code, since others may have merged since the review.
- Note the commit the user reviewed: the last one before the build started. The pull request links to it.
- With slices already ticked, this is a restart: read the plan, then the branch's git log, then run the tests, and carry on from the first slice that isn't ticked.

## Slice by slice

- Read the plan again before each slice. In a long run the conversation gets summarised, and what was only read once is lost.
- A slice is done when its check gives the result the plan names and all the project's checks pass. Then tick it, rewrite Now, and commit the plan with the slice.
- Put a mechanical change, such as a rename across the code, in a commit of its own.
- Note an approach that failed under Tried.

## When the plan is wrong

Nobody is there to ask, and a run that waits loses the night. Decide, record it, and carry on.

- The card's criteria come first, then what the user reviewed under "For you", then the rest of the plan, then your own judgment.
- Make the smallest change that keeps to that order. Strike the old decision through, with what replaced it, why, and what it costs if it is wrong, and correct every slice it reaches.
- When a criterion can't be met as planned, take the slice's fallback, then any other approach, even one that reverses a decision the user reviewed. "Left out" and "Left to you" still hold.
- When no approach meets it, leave out that slice and those that rely on it, and build the rest. The criterion keeps its wording and goes under **Not done**.
- Stop early only when every way forward is a guess. Then open the pull request with the slices that work, or report when none does.

## Validate

Add to the `qa` brief the plan's "For you", Constraints and Criteria as the user reviewed them, since those are what the user agreed to beyond the card. When `qa` reports a difference you decided on during the build, check that it is under **Needs you**.

## Ship

- Commit the finished plan, then delete it in a commit of its own before the pull request opens: it describes code that will move on.
- **What changes** links the plan as reviewed and as finished, each by its commit. Then it gives a reading guide: the slices in order, each with its commits, and which ones need a careful look.
- **Needs you** starts with each departure from the reviewed plan: what the plan said, what was built, and why. Then come the questions that took their recommended answer. Decisions the user already reviewed stay out.
