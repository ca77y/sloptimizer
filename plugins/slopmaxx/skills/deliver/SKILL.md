---
name: deliver
description: Takes one pull request to production — settles with the user what it leaves open, then merges it and deploys the code. Use when asked to deliver, ship, merge or deploy a pull request, or to go through its open points.
---

# Deliver

Your output is a pull request's code running in production, with every point it left open settled first. Its **Needs you** and **Not done** sections mix real decisions with notes that need nothing: the user answers only what is still theirs to decide, and you do the rest. Read the project's `docs/BOARD.md` (the board), `docs/GIT.md` (work isolation, commits, pushes, PRs, merging, deploying) and `docs/VALIDATION.md` (checks) first.

Until the user has answered every question, only read: the repo, the board and the pull request stay as they are. A request that already accepts every recommendation has given the answers, so carry them out without asking.

The request to deliver is the user's word to merge and deploy, so neither is asked about again. When the user asks only to go through the open points, carry out the answers, then report without merging. When they ask to hold the deploy, report after the merge, unless merging deploys by itself: then hold the merge too.

## Find what is still open

Find the pull request from what the user gives:

- a pull request's link or number, such as `PR#12`;
- a card's id, such as `ABC-123`, or a bare number, such as `123`, which is a card's number under the board's own prefix: take the pull request linked to that card, the open one when it has several, otherwise the last one merged;
- nothing: the pull request this conversation opened or is about, otherwise the current branch's. When the conversation leaves several that fit, ask which one, because delivering the wrong one puts it in production.

When that finds none, or only one closed without merging, reject the request: say what you looked up and that there is no pull request to deliver, and stop there, with nothing built, filed or changed. Otherwise tell the user which pull request you took, by number and title, before you go on, and name it again in the report. Read its description, its comments and reviews, its card with the card's comments, and the code as it is now: on the pull request's branch while it is open, on the default branch once it has merged.

Set aside each point in the two sections that any of these already settles. Sort the rest:

- **A decision** becomes a question.
- **Something for the user to do** becomes a question that offers to do it for them. When only they can do it, or it can't be undone, such as deleting data with no backup, give them the exact command to run instead, even when they accept every recommendation.
- **A follow-up** is shown with the card that covers it, after a search of the board. When no card does, it becomes a question that offers to file one.
- **A note that needs nothing** gets one line.

## Ask

With no question to ask, go on to the next section. Otherwise open with a short overview: that you merge and deploy once the questions are answered, how many there are, the notes, the follow-ups that have cards, the commands left to the user, and that answering "accept all" to any question takes the recommendation for it and for every one after it.

Then ask one question at a time with the session's tool for multiple-choice questions, `AskUserQuestion` in Claude Code: the one that matters most first, each in a call of its own, made once the one before is answered. Each question stands on its own, for a reader who hasn't opened the pull request. It says:

- what was chosen;
- why it matters, as what a user or maintainer would notice;
- the alternative;
- what changing it would cost.

Give it two or three answers to pick from, each with what happens if it is picked. When one is better, put it first, mark it "(Recommended)" and say why. The last answer is always the user's own to type: `AskUserQuestion` adds it itself, and with another tool the question says they can.

When the session has no such tool, or nobody answers, end with every question written out in the message, numbered, with the same parts and the recommended answer, and carry on from the user's reply.

## Carry it out

- **A change, while the pull request is open:** make it on the pull request's branch, in a workspace `docs/GIT.md` describes, with a test for any behaviour it changes. Run the checks `docs/VALIDATION.md` declares, then push and request a review as `docs/GIT.md` says.
- **A change once it has merged, or a follow-up to file:** file a new card, written from its type's template as `docs/BOARD.md` says, naming the pull request it came from.
- **Something you offered to do:** do it.

When a change you made leaves the card's production check wrong, such as a renamed command, comment a corrected one in the same form.

Then comment on the pull request with each question and its answer, and what came of it: the commit, the card, or that it stays as it is.

## Merge

First make sure `docs/GIT.md` says how to merge and how merged code is deployed, because a merge can start a deploy by itself. When it doesn't, stop and say that `bootstrap` adds both. Stop as well when a command left to the user has to run before this code does, and give them the command.

A pull request that has already merged needs only its card's label, below, and then the deploy. Otherwise bring the pull request to the state `docs/GIT.md` asks for: ready rather than a draft, up to date with its target branch, its checks green and its review finished on the last commit. Fix what the checks or the review find when the fix leaves what the user agreed to as it is; ask about a finding that would change it. Then merge exactly as `docs/GIT.md` says, and confirm on the forge that it merged.

Once it has merged, put the `Unverified` label on its card, in place of any earlier `Verified`, when a **Production check** comment there says what to look for, so that `verify` looks for its proof. A card whose check says there is nothing to show, or that has no check, gets no label, and one marked `Verified` since that check was written stays so.

## Deploy

Deploy the merged code by the Deploy section of `docs/GIT.md`, and leave to the user what it reserves for them. When the code is already live, or the project has nothing to deploy, say so instead.

Wait until the check that section names shows this code live and healthy; call it deployed only then. When the deploy fails or leaves production unhealthy, roll back as the section says, confirm production is healthy again, and report what failed with its output.

Then remove the pull request's workspace as `docs/GIT.md` says, when it holds nothing the merge didn't take.

## Report

Lead with where the code is: live, merged but not deployed, or not merged, with what shows it and why, and whether the card now waits for `verify`. Then list each question with its answer and what came of it, the comment's link, the points that needed nothing, and each command left to the user.
