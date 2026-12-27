---
name: debrief
description: Walks the user through what one pull request, open or merged, leaves open for them under Needs you and Not done, with a recommended answer to each question, then carries out what they decide. Use when asked to debrief a pull request, or to go through its open points, questions or follow-ups.
---

# Debrief

A pull request's **Needs you** and **Not done** sections mix real decisions with notes that need nothing. Your output is every point settled: the user answers only what is still theirs to decide, and you carry the answers out. Read the project's `docs/BOARD.md` (the board), `docs/GIT.md` (work isolation, commits, pushes, PRs) and `docs/VALIDATION.md` (checks) first.

This skill stops for the user's answers, because they are its purpose. Until they come, only read: the repo, the board and the pull request stay as they are. A request that already accepts every recommendation has given the answers, so carry them out without asking.

## Find what is still open

Take the pull request the user names, or the current branch's. Read its description, its comments and reviews, its card with the card's comments, and the code as it is now: on the pull request's branch while it is open, on the default branch once it has merged.

Check each point in the two sections against all of these, and set aside each one that a comment, the card or the code already settles. Sort the rest:

- **A decision** becomes a question.
- **Something for the user to do** becomes a question that offers to do it for them. When only they can do it, or it can't be undone, such as deleting data with no backup, give them the exact command to run instead, even when they accept every recommendation.
- **A follow-up** is shown with the card that covers it, after a search of the board. When no card does, it becomes a question that offers to file one.
- **A note that needs nothing** gets one line.

## Ask

Open with a short overview: how many questions there are, the notes, the follow-ups that have cards, the commands left to the user, and that answering "accept all" to any question takes the recommendation for it and for every one after it.

Then ask one question at a time with the session's tool for multiple-choice questions, `AskUserQuestion` in Claude Code: the one that matters most first, each in a call of its own, made once the one before is answered. Each question stands on its own, for a reader who hasn't opened the pull request. It says:

- what was chosen;
- why it matters, as what a user or maintainer would notice;
- the alternative;
- what changing it would cost.

Give it two or three answers to pick from, each with what happens if it is picked. When one is better, put it first, mark it "(Recommended)" and say why. The last answer is always the user's own to type: `AskUserQuestion` adds it itself, and with another tool the question says they can.

When the session has no such tool, or nobody answers, end with every question written out in the message, numbered, with the same parts and the recommended answer, and carry on from the user's reply.

## Carry it out

Act once every question has its answer:

- **A change, while the pull request is open:** make it on the pull request's branch, in a workspace `docs/GIT.md` describes, with a test for any behaviour it changes. Run the checks `docs/VALIDATION.md` declares, then push and request a review as `docs/GIT.md` says.
- **A change, once it has merged:** file it as a new card.
- **A follow-up to file:** file it as a new card.
- **Something you offered to do:** do it.

Write each new card from its type's template and file it as `docs/BOARD.md` says, naming the pull request it came from.

Then comment on the pull request with each question and its answer, and what came of it: the commit, the card, or that it stays as it is. Merging or closing the pull request, and moving its card to done, stay with the user.

Report the same list, with the comment's link, the points that needed nothing and each command left to the user.
