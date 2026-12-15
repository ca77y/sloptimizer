---
name: research
description: Answers a question from new primary sources and adds the answer to the project's research library — raw notes per source, wiki pages that answer it — delivered as a PR. Use when asked to research a topic.
---

# Research

The library holds evidence and synthesis; it never decides the product. Your output is wiki pages that answer the question, backed by one raw note per source, delivered as a PR. Read `library/_meta/librarian.md` (the library's conventions), `docs/BOARD.md` (the board) and `docs/GIT.md` (work isolation, branches, commits, PRs) first. Carry the work through to the pull request in one go: work through an ordinary obstacle, such as a failing command or a timeout, put a choice only the user can make under **Needs you** and carry on, and stop early only when you can't go on without the user.

## Start

Read the card with its comments, or take the question from the request. Start the card on the board as `docs/BOARD.md` says.

Isolate your work as `docs/GIT.md` says, so other runs can go on in parallel: it sets the branch, where the work happens, and how that place is prepared. Do everything from here on inside that workspace: every command, every file, every subagent brief, which names it as the project root.

## Plan

Have the `librarian` agent report what the library already holds on the question, and its gaps. Split what it can't answer into the fewest sub-questions that cover it, each answerable from a handful of sources. A narrow question stays one sub-question, with one scout: each scout is a session of its own, so a second one has to earn its cost.

## Gather

Dispatch the `scout` agent, one per sub-question, in parallel, each briefed with its sub-question and the workspace. Each saves raw notes and reports the new tags it used and what it couldn't find. Scouts run in parallel, so two can save notes for one source: keep the older note, append the other's evidence to it as a `## Update YYYY-MM-DD` section, remove the other, and use the kept note from here on.

## Write

Brief the `scribe` agent with the question, the raw notes the scouts saved plus any the librarian cited, the new tags the scouts used, and the pages to write or extend. It writes the wiki pages that answer the question, makes the new raw notes' frontmatter match their bodies, and updates the index and taxonomy.

## Check

Always have a `clerk` check the changed pages and raw notes against their citations and the conventions. Send its blocking findings back to the scribe to fix, on pages and in raw notes' frontmatter alike; a finding on a raw note's captured body goes under **Not done**, since that body is never rewritten. One round; what's still open goes under **Not done**. Then run any review `docs/VALIDATION.md` puts before the PR.

## Ship it

Commit, then bring in the latest default branch so the PR merges cleanly, then push and open the PR as `docs/GIT.md` says, linked to the card. Write its description in four parts in this order: **What changes** (the question, a short answer, and links to the pages), **Needs you** (calls you made to confirm), **Why trust it** (the sources and how many), **Not done** (gaps; leave it out when empty). Open the PR, ready or as a draft, and request its review by the steps in `docs/GIT.md`, exactly as they are written. Move the card as `docs/BOARD.md` says, in a call of its own, and confirm its new status from the result, sending the move once more if it didn't take and reporting it if it still hasn't; leave the transitions it reserves for the user to the user. Report the PR link and the short answer.
