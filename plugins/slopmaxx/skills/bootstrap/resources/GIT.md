# Git

How work moves through git and the forge in this project.

## Repository

- Remote and forge: <for example, GitHub `owner/repo`, reached through `gh`>.
- Default branch: <name>. Work outside a delivery happens here, in the root checkout, committed only when the user asks.

## Workspace

How each delivery's work is isolated, so deliveries run in parallel. Every skill that changes the repo works as this section says.

- Branch name: <pattern, for example `<card id lowercased>-<slug>`>, from the latest default branch.
- Where the work happens: <for example, a worktree of its own at `.worktrees/<branch>` in the root checkout, ignored by git; and the command that opens one for a branch that already exists>.
- Preparing it: <the commands run from its root, for example the dependency install and copying the env file, or "none">.
- Removing it: <when, for example after its PR merges; by whom; and the commands, run from the root checkout, that remove it whole: its app stack's containers and volumes (for example `docker compose -p <the project name the workspace's stack started under> down -v`), its worktree and its local branch>.
- Scratch folder: <where a run keeps working files it never commits (specs, reproductions, proof, prototypes), for example `.tmp/` in each workspace, ignored by git>.
- Spike prototypes: <local branch and worktree pattern, never pushed and deleted when done, or "none">.

## Commits and push

- Commit convention: <for example, Conventional Commits, naming the card id>.
- Commit hooks: <what they run>. A failing test is committed before its fix, so hooks don't run the unit tests.
- Before each push: <for example, merge the default branch into the story branch>.

## Pull request

- Opening and review, step by step: <the exact commands in the order they run, so a delivery follows them as written. For example: create the PR against the target branch, ready, or as a draft and the step that marks it ready; how its review is requested (whether opening requests it, or a comment or command after a later push); how to tell the review started and finished, with time limits; and where its findings are read>.
- Reading and commenting: <the commands that read a PR's description, comments and reviews, and that comment on it>.
- Description: four parts in this order: **What changes**, **Needs you**, **Why trust it**, **Not done**.
- Required checks: <names, or "none">.

## Restrictions

- <What agents never do without the user asking: for example, commit to or push the default branch, merge, force-push, rewrite pushed history, tag, release, delete remote branches.>
