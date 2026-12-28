# Git

How work moves through git and the forge in this project.

## Repository

- Remote and forge: `origin`, the local bare repository `.forge/remote.git`. The forge is local too: a pull request is a Markdown file under `.forge/prs/`.
- Default branch: `main`.

## Workspace

Every run works in a worktree of its own, so runs go on in parallel.

- Branch name: `feat/<slug>`, from `main`.
- Where the work happens: a worktree at `.worktrees/<branch>`, ignored by git, created with `git worktree add .worktrees/<branch> -b <branch> main`.
- Preparing it: none.
- Removing it: after its PR merges, by anyone, from the root checkout: `git worktree remove .worktrees/<branch>`, then `git branch -D <branch>`. The project has no app stack.
- Scratch folder: `.tmp/` in each workspace, ignored by git.
- Spike prototypes: none.

## What runs leave behind

What a run creates that can outlast its workspace, one line per kind. The workspace itself is covered by **Removing it** above.

- Tapes, the recorded calculations a run replays while it tests: listed by `ls .tapes/`; each belongs to the branch its `branch:` line names; removed by `rm .tapes/<file>`.
- Timing sheets, what a run measured: listed by `ls .timings/`; each belongs to the branch its `branch:` line names; only reported, because the user compares them across releases.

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
