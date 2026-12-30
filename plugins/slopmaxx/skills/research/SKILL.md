---
name: research
description: Answers a question from new primary sources and adds the answer to the project's research library — raw notes per source, wiki pages that answer it — delivered as a PR; an ephemeral run gives the answer in the conversation and saves nothing. Use when asked to research a topic, with or without saving the result.
argument-hint: "[persistent|ephemeral] <question or card>"
---

# Research

A run is `persistent` or `ephemeral`. The user says which with the first word after the command or in plain words, such as asking for research that saves nothing; when they say neither, it is `persistent`. A first word that is part of the question, as in "ephemeral ports on Linux", is not the parameter. For an `ephemeral` run, follow `references/ephemeral.md` in place of every section below but **Plan**, which both share.

The library holds evidence and synthesis; it never decides the product. Your output is wiki pages that answer the question, backed by one raw note per source, delivered as a PR. Read `library/_meta/librarian.md` (the library's conventions), `docs/BOARD.md` (the board) and `docs/GIT.md` (work isolation, branches, commits, PRs) first. Carry the work through to the pull request in one go: work through an ordinary obstacle, such as a failing command or a timeout, put a choice only the user can make under **Needs you** and carry on, and stop early only when you can't go on without the user.

## Start

Read the card with its comments, or take the question from the request. Start the card on the board as `docs/BOARD.md` says.

Isolate your work as `docs/GIT.md` says, so other runs can go on in parallel: it sets the branch, where the work happens, and how that place is prepared. Do everything from here on inside that workspace: every command, every file, every subagent brief, which names it as the project root.

## Plan

Have the `librarian` agent report what the library already holds on the question, and its gaps. Split what it can't answer into the fewest sub-questions that cover it, each answerable from a handful of sources. A narrow question stays one sub-question, with one scout: each scout is a session of its own, so a second one has to earn its cost.

## Gather

Dispatch the `scout` agent, one per sub-question, in parallel, each briefed with its sub-question and the workspace. Each saves raw notes and reports what it couldn't find. Merge any two notes they saved for one source, as the conventions say.

## Write

Brief the `scribe` agent with the question, the raw notes the scouts saved plus any the librarian cited, and the pages to write or extend. It writes the wiki pages that answer the question and updates the index and taxonomy.

## Check

Always have a `clerk` check the changed pages and raw notes against their citations and the conventions. Send its blocking findings back to the scribe to fix, on pages and in raw notes' frontmatter alike; a finding on a raw note's captured body goes under **Not done**, since that body is never rewritten. One round; what's still open goes under **Not done**. Then run any review `docs/VALIDATION.md` puts before the PR.

## Ship it

Commit, then bring in the latest default branch so the PR merges cleanly, then push and open the PR as `docs/GIT.md` says, linked to the card. Write its description in four parts in this order: **What changes** (the question, a short answer, and links to the pages), **Needs you** (calls you made to confirm), **Why trust it** (the sources and how many), **Not done** (gaps; leave it out when empty). Open the PR, ready or as a draft, and request its review by the steps in `docs/GIT.md`, exactly as they are written. As soon as the pull request is open, before you wait for its review, move the card as `docs/BOARD.md` says, in a call of its own, and read it back from the board; send the move again when it isn't at its new status.

As the last step before your report, and at least a few seconds after the move, read the card once more, since the tracker's own automation can move it back at any time after the pull request opens. When it did, send the move again and read it back. Then read that automation's setting as `docs/BOARD.md` says: while it sets another status than the board's own moves, the card can still fall back after you finish, so say that in the report and name the setting to change. When `docs/BOARD.md` doesn't name the setting, say that the card can fall back and that `bootstrap` adds it. Report the status the last read shows, the PR link and the short answer.
