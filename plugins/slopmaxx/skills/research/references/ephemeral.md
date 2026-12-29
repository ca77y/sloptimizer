# An ephemeral run

Your output is the answer, in the conversation. The run ends with the project as it found it: the same files, branches, workspaces and commits, no pull request, and the board unchanged. The user chose this, so it is the exception to the library's convention that whatever is found out is saved. Work through an ordinary obstacle, such as a failing command or a timeout, and stop early only when you can't go on without the user.

## Start

Read `library/_meta/librarian.md` (the library's conventions). When the question comes from a card, read the card with its comments as `docs/BOARD.md` says, and leave it as it is, its status included. Work in the current checkout, without a branch.

## Plan

Plan as `SKILL.md` says. When the library answers all of it, go straight to the answer.

## Gather

Make a folder of this run's own, such as `research-<random suffix>/`, in the scratch folder `docs/GIT.md` names. Dispatch the `scout` agent, one per sub-question, in parallel, each briefed with its sub-question, the project root, and that folder as the place for its notes and for any other file it writes, such as a page it downloads.

## Answer

Draft the answer from the scouts' notes and what the librarian cited. Cite each claim that matters to its note's block or its library page, keep what the sources say apart from your own inference, and name conflicts and what couldn't be found.

Always have a `clerk` check the draft before you give it: brief it with the draft, its citations and the folder of notes, and ask for the evidence check alone, since these notes never join the library. Correct or drop each claim it finds unsupported, or say in the answer that it is unsettled. One round.

## Clean up

Remove the folder you made, any other file the run left, and the scratch folder too when this run created it and it is empty. Do this when the run stops early as well. Then check with `git status --ignored` that the project is as you found it.

Give the answer, with each citation of a note replaced by a link to that note's source; a claim from the library cites its page.
