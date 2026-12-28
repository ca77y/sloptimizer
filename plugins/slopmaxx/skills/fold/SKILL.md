---
name: fold
description: Folds the plans and specs of merged builds into the project's durable docs, so what still holds is where people and agents read it, delivered as a PR that removes the old files. Use when asked to fold, consolidate or clear out old plans and specs.
---

# Fold old plans and specs

Nobody updates a plan or spec after its build merges, and few read one again. Your output is one pull request in which the durable docs hold what is still true and worth keeping, and the old files are gone; git history keeps them. Read the project's `docs/BOARD.md` (where plans and specs live), `docs/GIT.md` (work isolation, commits, PRs) and `docs/VALIDATION.md` (checks) first. Carry the work through to the pull request in one go, on your own: put a choice only the user can make under **Needs you** and carry on.

## Find them

Fetch, then list every plan and spec on the default branch: `docs/plans/` and `docs/specs/`, or wherever `docs/BOARD.md` says they live. A file there belongs to a merged build. One that is only on another branch belongs to a build still going on, and stays as it is. When the default branch has none, say so and stop there.

Isolate your work as `docs/GIT.md` says, on a branch named for this work. When the pull request of an earlier fold is still open, carry on in its branch and update it, so there is never a second one for the same files. Do everything from here on inside that workspace. The list is fixed now: a file that reaches the default branch later waits for the next run.

## Sort what they hold

Read the durable docs: the root `AGENTS.md` or `CLAUDE.md`, the `README.md`, and what `docs/` holds for people and agents. Spike findings and the library are records of their own; leave them as they are. Then read every listed file whole, and settle each point in it.

A point moves when both are true:

- **The code can't show it.** It is a decision with its reason, a constraint, or a rule later work must follow. Slices, progress, criteria, what was tried, and a plain description of what the code does stay behind.
- **It still holds.** Open the code it is about, and check the later plans and specs. When the code does something else, or a later one replaced it, it is dropped, even when nothing says it was replaced on purpose. A reason the code can't confirm holds as long as its decision does.

A point the docs already hold with its reason needs nothing; when only the reason is missing, the reason moves. When a doc contradicts a point that holds, correct the doc.

## Write the docs

Put each point in the doc that covers its subject, beside what it belongs with. When none does, start one under `docs/` and point to it where the root `AGENTS.md` or `CLAUDE.md` lists the docs. Write how the project is now, with the reason, in the doc's own style: "Exports run at night, because …", without the build, the card or what it was before.

Have the `reviewer` agent check the result while the old files are still there. Brief it with the project root, the list of old files, the docs you changed, and this checklist, and keep your reasoning out:

- Each point added to a doc is in an old file with the same meaning, and the code still follows it.
- Each decision, constraint or rule in an old file that still holds is in a doc, with its reason.
- Each added point reads as how the project is now, and says nothing the docs already say.

Fix what holds up. One round.

Then remove every file on the list. Where a durable doc links to one, replace the link with what the reader needed from it, or drop it. Product code, spike findings and the library stay untouched, also where they link to a removed file or disagree with one; mention that under **Not done**.

## Ship it

Run the checks `docs/VALIDATION.md` declares, and any review it puts before the PR. Commit, bring in the latest default branch, then push. The pull request's description has four parts in this order:

- **What changes:** for each removed file, by its path: each point that moved and the doc it is in now, and each decision, constraint or rule that was dropped and why, such as what the code does instead, what replaced it, or which doc already had it. Name the default branch's commit you started from, where the removed files can still be read.
- **Needs you:** each call the user should confirm, such as a dropped decision whose absence from the code looks like a mistake, or a doc you corrected.
- **Why trust it:** the code or doc each moved point was checked against, and the checks.
- **Not done:** what is left. Leave it out when empty.

Open the PR and request its review by the steps in `docs/GIT.md`, exactly as they are written. Report the PR link, what moved in a line or two, and what's under **Needs you** and **Not done**.
