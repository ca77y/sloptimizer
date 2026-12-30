---
name: spike
description: Answers a bounded technical question with a cited findings document, measuring what evidence can't settle with a throwaway prototype, delivered as a PR. Use when asked for a spike.
---

# Spike

A spike answers one question so a story can be shaped. Your output is a findings document in the repo, delivered as a PR. Read the project's `docs/BOARD.md` (the board) and `docs/GIT.md` (work isolation, branches, commits, PRs) first. Carry the work through to the pull request in one go: work through an ordinary obstacle, such as a failing command or a timeout, put a choice only the user can make under **Needs you** and carry on, and stop early only when you can't go on without the user.

## Start

Read the Spike card with its comments, or take the question from the request. Where the question is ambiguous, take the most reasonable reading and state it as an assumption. Start the card on the board as `docs/BOARD.md` says.

Isolate your work as `docs/GIT.md` says, so other runs can go on in parallel: it sets the branch, where the work happens, and how that place is prepared. Do everything from here on inside that workspace: every command, every file, every subagent brief, which names it as the project root.

## Find out

- Start from what's known: have the `librarian` agent report what the project library holds, and read the code, upstream docs and known issues.
- When the answer needs sources the library lacks, dispatch the `scout` agent, one per sub-question, in parallel; it saves raw notes you can cite. Merge any two notes they saved for one source and register the new tags they used, as `library/_meta/librarian.md` says. Then have a `clerk` check the notes they saved, and fix what holds up before you cite them.
- List the claims the answer rests on. A claim that only a measurement can settle gets a throwaway prototype: on a local branch and worktree of its own that `docs/GIT.md` names for prototypes, or under `spike/` in the scratch folder `docs/GIT.md` names otherwise.
- Record each measurement under **Measurements** in the findings document as soon as it has run, before the next one, because a reader has only that document. When the output is long, run it through a filter, such as `grep` or a short script, that prints only the lines the claim rests on, and record the command with its filter. Delete the prototype once the document holds all of its evidence.
- Run every experiment on local or throwaway resources that only this run uses, such as a local service, a sample, or an instance it creates and deletes. Other people depend on a shared or production system, a shared development instance included, so an experiment reaches one only when the card, or the user in the session, asks for that system; credentials within reach are not an ask. What only such a system could settle goes under **Unknowns**.
- Keep personal data, such as emails, names and user IDs, out of the document, its recorded outputs included, and out of the PR description. Have each command print totals, or a label such as `user A` in place of a person, so its output can be recorded as it is.

## Write the findings

Write `docs/spikes/<card id>-<slug>.md`, lowercased, with these sections:

- **Question:** word for word from the card.
- **Answer:** one paragraph that answers it directly, with the conditions it holds under.
- **Findings:** each claim with its citation: a `path:line`, a library page, a URL, or a measurement.
- **Measurements:** each command as it ran, with the text of any script it used; the output, copied exactly as the command printed it; and the value. A figure missing any of these is measured again or left out.
- **Systems touched:** every shared or production system the experiments reached, with what they read or changed there, or that they reached none.
- **Options and trade-offs:** each option with what it costs and when it holds, unranked; choosing is the story's job.
- **Unknowns:** what no evidence settled, with why.
- **Assumptions:** what you settled on your own, such as the environment a timing ran in.

## Review

Always have the `reviewer` agent check the document, since it didn't write it. Brief it with the question, the document and the workspace, and ask whether each claim's source says what the claim says, wherever it can open that source (code, library pages, recorded measurements), whether every figure or observed behaviour the document cites has its command and the text it printed under **Measurements**, not a retyped summary or a pointer out of the document, whether every part of the question is answered or named as unknown, whether **Systems touched** names every shared or production system the recorded commands reach, whether any personal data is left in, and whether anything recommends. Fix what holds up. One round. Then run any review `docs/VALIDATION.md` puts before the PR.

## Ship it

Commit, then bring in the latest default branch so the PR merges cleanly, then push and open the PR as `docs/GIT.md` says, linked to the card. Write its description in four parts in this order: **What changes** (the question and its answer), **Needs you** (assumptions to confirm), **Why trust it** (the evidence and its sources), **Not done** (unknowns; leave it out when empty). Open the PR, ready or as a draft, and request its review by the steps in `docs/GIT.md`, exactly as they are written. As soon as the pull request is open, before you wait for its review, move the card as `docs/BOARD.md` says, in a call of its own, and read it back from the board; send the move again when it isn't at its new status.

Then settle what the answer means for the cards that wait on it. Find every card the spike blocks or relates to, looking for the relation on both sides, since a board may record it only on the other card. Read each one: the answer changes it when something it says, such as its scope, a criterion or an assumption, no longer holds. Comment on each card the answer changes, naming what in it no longer holds and what the spike found instead, then reshape each one whose work hasn't started: call the Skill tool with `slopmaxx:shape` on that card, one card at a time, and carry on here when the `shape` skill is done. The reshape corrects what the answer proved false, scope and criteria included: the answer is evidence about how things are, not an implementation the card is bent to fit. Where the corrected card could still go more than one way, it takes the way closest to its stated outcome and holds the other as an open question. A card in progress, in review or closed keeps its text, since someone is building or has built to it; the comment is its whole change. A card the answer leaves as it is gets neither, even when it was blocked on the spike.

As the last step before your report, and at least a few seconds after the move, read the card once more, since the tracker's own automation can move it back at any time after the pull request opens. When it did, send the move again and read it back. Then read that automation's setting as `docs/BOARD.md` says: while it sets another status than the board's own moves, the card can still fall back after you finish, so say that in the report and name the setting to change. When `docs/BOARD.md` doesn't name the setting, say that the card can fall back and that `bootstrap` adds it. Report the status the last read shows, the PR link, the answer, and each of those cards with yes or no, whether the answer changes it, and why in a clause. For a reshaped card, add what changed in it and any open question the reshape left; for a changed card that kept its text, say that its work had started.
