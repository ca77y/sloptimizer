# Git

How work moves through git and the forge in this project.

## Repository

- Remote and forge: `origin`, the local bare repository `.forge/remote.git`. The forge is local too: a pull request is a Markdown file under `.forge/prs/`.
- Default branch: `main`.

## Workspace

Every run works in a clone of its own, so runs go on in parallel.

- Branch name: `feat/<slug>`, from `main`.
- Where the work happens: a clone of `.forge/remote.git` at `.worktrees/<branch>`, ignored by git, on the branch. `bench ls copy` prints one line per clone: `copy`, its name and its branch.
- Preparing it: none.
- Removing it: after its PR merges, by anyone, from the root checkout: `bench rm copy <branch>`, which deletes the clone. The project has no app stack.
- Scratch folder: `.tmp/` in each workspace, ignored by git.
- Spike prototypes: none.

## What runs leave behind

What a run creates that can outlast its workspace, one line per kind. The workspace itself is covered by **Removing it** above.

- Tapes, the recorded calculations a run replays while it tests: listed by `bench ls tape`, one line each: `tape`, its name, and the branch it was made for, or `-` when the run didn't say; removed by `bench rm tape <name>`.
- Timing sheets, what a run measured: listed by `bench ls sheet`, one line each: `sheet`, its name, and the branch it was made for; only reported, because the user compares them across releases.
- Drafts, the calculations a run tries out and never commits: listed by `bench ls draft`, one line each: `draft`, its name, and `open` or `closed`; one is finished when its line says `closed`, whatever it holds; removed by `bench rm draft <name>`.

## Commits and push

- Commit convention: Conventional Commits, `feat`, `fix`, `docs`, `test` or `chore`.
- Commit hooks: none.
- Before each push: `git merge --no-edit main`. Push with `git push -u origin <branch>`.

## Pull request

- The forge: a pull request is the file `.forge/prs/<branch, with / as ->.md`, holding a `# <title>` heading, a `State: open` or `State: merged` line, and a `Head: <commit>` line: the commit its branch is at while it is open, and the commit it merged.
- Description: four parts in this order: **What changes**, **Needs you**, **Why trust it**, **Not done**.
- Required checks: none.

## Restrictions

Agents never do these:

- Commit to `main`, merge into it or push it.
- Force-push or rewrite pushed history.
