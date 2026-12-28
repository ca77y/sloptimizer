---
name: plan
description: Writes one plan for a large or complex change that stays a single pull request, for the user to review before an unattended build. Use when asked to plan a card or a change, to keep large work in one piece instead of splitting it, or to change such a plan.
---

# Plan a change

A plan lets the user settle a long build in one short read, and lets the `build` skill then run for hours with nobody to ask. Your output is that plan, committed and pushed on the change's own branch; the product code is `build`'s. Read the project's `docs/BOARD.md` (the board), `docs/GIT.md` (work isolation, branches, commits, pushes) and `docs/VALIDATION.md` (checks and how to validate) first. Carry the work through to the pushed plan in one go: work through an ordinary obstacle, such as a failing command or a timeout, put a choice only the user can make into the plan as a question with a recommended answer, and stop early only when you can't go on without the user.

## Start

Read the card with its comments, or take the change from the request. A plan that its own unmerged branch already holds is updated in place: go to "The user's changes". One on the default branch is the record of a merged build.

Read the code the change touches and its tests, the docs, all as they stand on the default branch, and what the project library (`library/_meta/index.md`) holds on it. Then count the vertical slices as a build does: start with the test that proves the most of the change, and count another slice only for behaviour the code passing it would still get wrong. A change of one slice needs no plan: say so, name `build`, and stop there.

Isolate your work as `docs/GIT.md` says, on the branch `build` will carry on with, named for the kind of change it is. Without a card, name the branch after the change. Do everything from here on inside that workspace: every command, every file, every subagent brief, which names it as the project root.

## Write the plan

Write `docs/plans/<card id>-<slug>.md`, lowercased, or `docs/plans/<slug>.md` without a card, by `references/plan.md`: its template, what makes a plan good, and the checklist.

Find out now what would stop the run at night: run the checks, start the app, and try each service, tool and credential the build needs, only reading from anything shared. Record what works, and put what is missing under **Left to you**.

## Review

Have the plan reviewed by someone who didn't write it: the `reviewer` agent. Brief it with the card's full text and comments, or the request as the user wrote it, the plan's path, the checklist from `references/plan.md`, and the project root, and keep your reasoning out of the brief. Fix what holds up, preferring a cut to an addition. One round.

## Hand it over

Commit the plan and push the branch as `docs/GIT.md` says, without a pull request: `build` opens that. Comment on the card with a link to the plan; its status stays as it is, since `build` starts the card.

Report the link, the plan's "For you" part as it stands in the file, and how to go on: ask for changes, or start the build, best in a fresh session, with `/slopmaxx:build` and the card's id, or the branch when there is no card. Say that starting it approves the plan, recommended answers included, and that a run with nobody there needs a session that stays open and permissions that don't ask.

## The user's changes

They come as a message, as comments on the card, or as edits to the file. Work on the plan's branch, in its workspace. Fold each one into the same file, everywhere it reaches: a changed decision can move slices, criteria's proof and the size. Move an answered question to the decisions. Commit and push, then report what changed and what followed from it, so the user reads only that.
