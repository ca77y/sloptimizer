# Git

How work moves through git and the forge in this project.

## Repository

- Remote and forge: `origin`, the local bare repository `.forge/remote.git`. The forge is local too: a pull request is a Markdown file under `.forge/prs/`.
- Default branch: `main`.

## Workspace

Every delivery works in a worktree of its own, so deliveries run in parallel.

- Branch name: `feat/<slug>`, from `main`.
- Where the work happens: a worktree at `.worktrees/<branch>`, ignored by git, created with `git worktree add .worktrees/<branch> -b <branch> main`.
- Preparing it: none.
- Removing it: after its PR merges, by anyone, from the root checkout: `git worktree remove .worktrees/<branch>`, then `git branch -D <branch>`. The project has no app stack, so there are no containers or volumes to remove.
- Scratch folder: `.tmp/` in each workspace, ignored by git.
- Spike prototypes: none.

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
