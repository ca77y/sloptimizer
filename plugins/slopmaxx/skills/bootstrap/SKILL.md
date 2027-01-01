---
name: bootstrap
description: Sets a project up for the other skills, together with the user — writes docs/AGENTS.md, docs/BOARD.md, docs/GIT.md, docs/RELEASE.md, docs/VALIDATION.md and the research library, or checks and fixes existing ones. Use when asked to set a project up for slopmaxx, or to check its setup.
disable-model-invocation: true
---

# Bootstrap

The other skills read a few project files as ground truth and check none of them, so every rule in them has to be true and has to be the user's. Work through this skill with the user: the repo shows the facts, the user makes the choices. Create what's missing; in what exists, fix only what is wrong or unclear, and keep the rest. Compare each existing file with its template: an entry the template has and the file lacks is missing too.

## The files

Fill each template in `resources/` one line per rule, stating the rule and the binding rather than a command transcript. The template says what its file covers.

- **`docs/BOARD.md`** from `resources/BOARD.md`.
- **`docs/GIT.md`** from `resources/GIT.md`.
- **`docs/RELEASE.md`** from `resources/RELEASE.md`, when the project publishes versions. The `release` skill holds no steps of its own, so write every step the user wants. With it goes the changelog the steps write to: keep the one the project has, or start `docs/CHANGELOG.md` with an entry for the current version only.
- **`docs/templates/`**: one template per type of card the board has, written with the user and listed in `docs/BOARD.md`. Each opens with frontmatter that sets the tracker fields a new card of the type gets: `type`, `label`, `summary` (what the type is for, in one line) and `priority` (the default, on the board's scale). The body holds the card's layout, with a line on what goes in each section, inside one fenced block that becomes the card's description; how to set priority when the default doesn't fit, if the type needs that; the bar a card must clear before it's written; and the checklist a reviewer judges it against. Draft from the tracker's existing cards where it has them.
- **`docs/VALIDATION.md`** from `resources/VALIDATION.md`.
- **`docs/AGENTS.md`** from `resources/AGENTS.md`, with its `CLAUDE.md`. Check an existing one for the rule that plans, specs and spike findings are records, and add it when it is missing.
- **`library/`** from `resources/library/`: copy the tree, and fill the project name.

Give each fact one place, and point to it from anywhere else that needs it. In files that already exist, look for the same rule or description said twice, between these files, the root `AGENTS.md` or `CLAUDE.md` and the `README.md` too: keep it where its subject lives, and propose removing the rest.

Every one of these files lives under `docs/`, except the library and a changelog the project already keeps elsewhere. Move one an earlier setup left elsewhere or under an older name, such as a root `VALIDATION.md` or a `docs/TESTING.md`, to its place in `docs/` under the name above, and update what points to it.

Beside each `AGENTS.md`, in the root and in `docs/`, write a `CLAUDE.md` that holds the one line `@AGENTS.md`, which makes Claude Code load it. A `CLAUDE.md` with content of its own keeps that content and gets the line at its top. When the root has only a `CLAUDE.md`, propose moving its content to an `AGENTS.md` first.

Then point the root `AGENTS.md` to each of the other files in a line or two. Every `AGENTS.md` is loaded automatically, so each stands on its own: remove a line in one that points to another. Ignore the scratch folder and the worktree folder in git. Check that the tools `docs/VALIDATION.md` runs (linters, test runners, type checkers) skip the worktree folder too, and propose the exclusion where one would scan it.

## Work through it with the user

Go one file at a time. For each:

1. Read what the repo and the tracker already show: remotes and branches, commit history, CI config, the package manifest, build files, existing tests and docs, the tracker's teams, statuses and labels through its connected tools.
2. Draft the file from those facts, and propose an answer for every choice they leave open, with the reason. For a choice about what agents may do, propose the narrower option; a wider one goes in only when the user states it.
3. Show the user the draft and the choices, a few at a time, and ask them to confirm or correct each:
   - **Board:** which types of card it has (propose story, bug and spike, and ask whether stories split into features and improvements and whether research gets its own type), each template's sections and checklist, which statuses mean unfinished work and which one means merged, when a card moves to each status, and where cards are filed. Make sure the tracker has the labels `Unverified` and `Verified`, and create the missing ones. When the tracker is linked to the forge, read which status its pull request automation sets on each event, since it can act after a run has ended: where one differs from when a card moves to that status, such as In Progress when a PR opens, give the user the setting to change and the status to choose, then read it again once they have.
   - **Git:** how each run's work is isolated (propose a worktree per branch at `.worktrees/<branch>` in the root checkout, with `.tmp/` in it as the scratch folder, and the commands that remove one whole: its app stack's containers and volumes, its worktree and its branch), the exact steps that open a PR and request its review, how a PR is merged, what deploys the merged code and how to tell that a change is live and since when, how a deploy is rolled back, and what agents may never do. Ask whether anything, such as a release, needs a word of its own.
   - **What runs leave behind:** each kind of thing a run creates that can outlast its workspace. Look for them in the files that make a run create things, such as Compose files, start scripts, test setup and the git and preview steps, and in what the machine and the forge hold now, reading only. Leave out what goes with the workspace's own folder. For each kind, propose and have the user confirm four things: what it is, the command that lists every one, how to tell whose one is, and the command that removes it. For a kind that can't be tied to its work, propose a check that shows one is finished, such as that no test run is in progress, or the change that would tie it, such as a name built from the branch. Propose "only reported" when neither exists, or when other projects may share it. Old background sessions are one kind to propose in every project, by the entry the template has for them: ask the user to confirm it with its limit of 14 days since a session started, change the limit, or leave it out. Then ask what a run creates that you didn't find.
   - **Release:** whether the project publishes versions at all, or merging is the whole of it; then the steps. Draft them from the release scripts, workflows, tags and past releases the repo has, and propose the ones it lacks: listing what merged since the last release and stopping when nothing did, flagging what isn't safe to ship, the checks a release runs that a pull request doesn't, proposing the version and its notes and waiting for the user's word, the changelog entry, and the tag and release on the forge. Ask how a version number is chosen and which steps wait for the user.
   - **Testing:** how each workspace gets its own port, database, simulator and browser, so several runs start and validate the app at once (for a browser, propose an isolated profile per run, such as the browser tool's isolated mode), which kinds of change exist, how each is validated, what proof it leaves (screenshots, traces, logs) and how that proof reaches the PR, who reviews and what a review checks, and where the test account and env file come from.
   - **Production:** where real use of the product can be seen, such as analytics, logs, a database or error tracking, how an agent reads it without changing anything, how long it is kept, and what never shows there. Propose the sources the repo and the connected tools reveal. When production use can't be seen, record that: cards then get no production check, and `verify` has nothing to do.
   - Anything else only they can decide.
4. Write the file once the user has settled its choices.

A binding goes in only when it works on the tracker or repo as written; check each read binding by using it once. A value nobody can give yet stays as a `TODO:` line. Record where a credential comes from, never the credential.

## Offer to schedule `verify`

Once the files are written, and when production use can be seen, offer to run `verify` on a schedule: it looks through the merged cards for proof that they work in real use. When the user accepts, ask two things:

- how often it runs, proposing weekly;
- how scheduled work runs in their environment, such as Claude Code's scheduled tasks, a cron job or a CI workflow. Propose what the session and the repo show.

The scheduled run starts `/slopmaxx:verify` in this project, and needs the board, the forge and the production evidence within its reach. Create the schedule when this session can, and confirm that it exists. Otherwise give the user the exact steps to create it. Then record in the In production section of `docs/VALIDATION.md` how often it runs and where the schedule lives, marking one the user still has to create as a `TODO:`, or that `verify` is run by hand.

## Finish

Run the checks `docs/VALIDATION.md` now declares. Report the files created and changed, the content kept, every `TODO:` left, with what would fill it, and how `verify` runs.
