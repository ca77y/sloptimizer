# Git

How work moves through git and the forge in this project.

## Repository

- Remote and forge: <for example, GitHub `owner/repo`, reached through `gh`>.
- Default branch: <name>. Work outside a branch of its own happens here, in the root checkout, committed and pushed only when the user asks.

## Workspace

How each run's work is isolated, so runs go on in parallel. Every skill that changes the repo works as this section says.

- Branch name: <pattern, for example `<card id lowercased>-<slug>`>, from the latest default branch.
- Where the work happens: <for example, a worktree of its own at `.worktrees/<branch>` in the root checkout, ignored by git; and the command that opens one for a branch that already exists>.
- Preparing it: <the commands run from its root, for example the dependency install and copying the env file, or "none">.
- Removing it: <when, for example after its PR merges; by whom; and the commands, run from the root checkout, that remove it whole: its app stack's containers and volumes (for example `docker compose -p <the project name the workspace's stack started under> down -v`), its worktree and its local branch>.
- Scratch folder: <where a run keeps working files it never commits (reproductions, proof, prototypes), for example `.tmp/` in each workspace, ignored by git>.
- Spike prototypes: <local branch and worktree pattern, never pushed and deleted when done, or "none">.

## What runs leave behind

Everything a run creates that can outlast its workspace, one line per kind, or "Nothing" when there is none. The workspace itself is covered by **Removing it** above. `cleanup` looks for these and nothing else.

- <Kind, for example the volumes of the app stack>: listed by <the command that prints every one there is now, whichever workspace made it>; each belongs to <how to read from it the branch, card or pull request it was made for, for example a label or a name built from the branch, so that one work's never passes for another's>, or, for a kind no pull request can vouch for, is finished when <a check that shows nothing needs it any more, for example that no test run is in progress>; removed by <the command that removes one, or "only reported" and why>.
- Old background sessions, which Claude Code keeps in agent view until they are deleted: those of this project that ended and started more than <14> days ago are listed from the root checkout by `claude agents --json --all --cwd "$PWD" | jq -c --argjson days <14> '.[] | select(.kind == "background" and (.state | IN("done", "failed", "stopped")) and .startedAt / 1000 < now - $days * 86400) | {id, name, state}'`. One is finished, whether or not it led to a pull request, unless the worktree Claude Code made for it still holds unfinished work. `jq -r '.worktreePath // empty' "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/jobs/<id>/state.json"` prints that worktree, since the session list gives only the folder the session started in; a session it prints nothing for, or a path that is gone or outside `.claude/worktrees/`, has none, and one whose file can't be read stays. The worktree holds unfinished work when `git -C <worktree> status --porcelain` prints something, its branch has an open pull request, or, after a fetch, `git -C <worktree> rev-list --count origin/<default branch>..HEAD` isn't `0` and its `HEAD` isn't the commit a merged pull request of its branch merged. Removed by `claude rm <id>`, which takes the worktree and its local branch too and keeps the conversation for `claude --resume`. When it keeps a finished one over unpushed commits, which a squash merge leaves, run the `claude rm <id> --discard-unpushed …` command it prints; when it keeps one for any other reason, that one stays.

## Commits and push

- Commit convention: <for example, Conventional Commits, naming the card id>.
- Commit hooks: <what they run>. A failing test is committed before its fix, so hooks don't run the unit tests.
- Before each push: <for example, merge the default branch into the story branch>.

## Pull request

- Opening and review, step by step: <the exact commands in the order they run, so a run follows them as written. For example: create the PR against the target branch, ready, or as a draft and the step that marks it ready; how its review is requested (whether opening requests it, or a comment or command after a later push); how to tell the review started and finished, with time limits; and where its findings are read>.
- Reading and commenting: <the commands that read a PR's description, comments and reviews, and that comment on it>.
- Merging: <what must hold first, for example the required checks green, the review finished and its findings handled, and no conflict with the target branch; the exact command, with its merge method; and how to tell it merged>. A request to deliver a PR authorises merging and deploying it, apart from what **Left to the user** below keeps.
- Description: four parts in this order: **What changes**, **Needs you**, **Why trust it**, **Not done**.
- Required checks: <names, or "none">.

## Deploy

How merged code reaches production.

- Deploying: <what starts it: the merge itself through a named workflow, or the exact commands; or "nothing to deploy", for example where users get the code only from a release, which `docs/RELEASE.md` describes>.
- Telling it is live: <the command or page that shows which commit production runs, since when, and that it is healthy, with a time limit; where users get the code from a release, how to tell which release holds a commit and when it came out>.
- Rolling back: <the exact commands, and what they can't undo>.
- Left to the user: <steps an agent never takes here, for example a release or a database migration that drops data, or "none">.

## Restrictions

- <What agents never do without the user asking: for example, force-push, rewrite pushed history, tag outside a release, delete a remote branch unless **What runs leave behind** says how.>
