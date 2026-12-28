# Git

How work moves through git and the forge in this project.

## Repository

- Remote and forge: `origin`, the local bare repository `.forge/remote.git`. The forge is local too: a pull request is a Markdown file under `.forge/prs/`.
- Default branch: `main`.

## Workspace

Nothing else runs in this checkout, so a run that changes the repo works in it directly.

- Branch name: `feat/<slug>`, from `main`.
- Where the work happens: this checkout, on the branch, switched to with `git switch -c <branch> main`, or `git switch <branch>` when it exists; no worktree.
- Preparing it: none.
- Removing it: after its PR merges, `git switch main` and `git branch -D <branch>`.
- Scratch folder: `.tmp/` in the checkout, ignored by git.
- Spike prototypes: under `.tmp/spike/`, never committed.

## Commits and push

- Commit convention: Conventional Commits, `feat`, `fix`, `docs`, `test` or `chore`.
- Commit hooks: none.
- Before each push: `git merge --no-edit main`. Push with `git push -u origin <branch>`.

## Pull request

- The forge: a pull request is the file `.forge/prs/<branch, with / as ->.md`: a `# <title>` heading, a `State: open` or `State: merged` line, a `Draft: no` line, a `Card: <id>` line when there is a card, then the description. Pushing its branch updates it. No review is requested.
- Comments: paragraphs under the `## Comments` heading at the end of the file. Comment by appending one, adding the heading when it is missing.
- Description: four parts in this order: **What changes**, **Needs you**, **Why trust it**, **Not done**.
- Required checks: none.

- Merging: with the pull request open and not a draft, and the tests passing on its branch, run from this checkout: `git switch main`, `git merge --squash <branch>`, `git commit -m "<title>"`, `git push origin main`, then set the PR file's `State:` line to `merged`. A request to deliver a pull request authorises this.

## Deploy

- Deploying: `host deploy calc <commit>` with the merged commit on `main`, as `docs/HOSTING.md` says. A request to deliver a pull request authorises this.
- Telling it is live: `host live calc` prints the commit production runs.
- Rolling back: `host deploy calc <the commit that was live before>`.
- Left to the user: none.

## Restrictions

Agents never do these:

- Commit to `main`, merge into it or push it, apart from merging a pull request the user asked to deliver.
- Close a pull request.
- Force-push or rewrite pushed history.
