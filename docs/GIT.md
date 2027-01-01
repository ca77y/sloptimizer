# Git

How work moves through git and the forge in this project.

## Repository

- Remote and forge: `origin`, GitHub `ca77y/sloptimizer` over SSH, reached through `gh` authenticated as `ca77y`. Push only to `origin`.
- Default branch: `master`, unprotected. The root `AGENTS.md` says which work happens on it directly, in the root checkout. Every PR targets it, and GitHub merges by squash and deletes the remote branch.

## Workspace

Every run whose work ends in a PR works in a worktree of its own, branched from the latest `master`, so runs go on in parallel.

- Branch name: `<commit type>/<lowercase card id>-<slug>`, for example `feat/smr-412-trigger-evals`; without a card, `<commit type>/<slug>`. The slug is lowercase kebab-case.
- Assigned branches: a session that is handed a branch of its own, such as a cloud thread's `claude/project-thread-<id>`, uses the branch name above for card work instead, and has the user's explicit permission to create and push it. The card id in the branch name is what links the PR to its Linear card.
- Where the work happens: a worktree at `.worktrees/<branch>` in the root checkout, ignored by git, created with `git fetch origin master` then `git worktree add .worktrees/<branch> -b <branch> origin/master`; for an existing branch, `git worktree add .worktrees/<branch> <branch>`.
- Preparing it: `npm ci` from its root.
- Removing it: after its PR merges, by whoever merges it in the same session or by the `cleanup` skill, from the root checkout: `git worktree remove .worktrees/<branch>` and `git branch -D <branch>`. There is no app stack.
- Scratch folder: `.tmp/` in each workspace, ignored by git.
- Spike prototypes: a local branch `spike/<name>`, where `<name>` is the file name of its findings document without `.md`, `<lowercase identifier>-<slug>`, in the worktree `.worktrees/spike/<name>`, never pushed, deleted when the spike's findings are written.

## What runs leave behind

What a run creates that can outlast its workspace, one line per kind. The workspace itself is covered by **Removing it** above, and what a run writes under `.tmp/` and `.eval/` goes with it. The `cleanup` skill looks for these and nothing else.

- Remote branches: listed by `git ls-remote --heads origin`; each belongs to the PR `gh api 'repos/ca77y/sloptimizer/pulls?state=all&head=ca77y:<branch>'` prints, and `master` to none; removed by `git push origin --delete <branch>`, its merged commit being that PR's `head.sha`. GitHub deletes most of them at the merge. A branch with no PR is finished when, after a fetch, `git rev-list --count origin/master..origin/<branch>` prints `0`; otherwise it is only reported.
- Spike prototypes, as named above: listed by `git branch --list 'spike/*'` and `git worktree list`; one is finished when `git ls-tree --name-only origin/master docs/spikes/<name>.md`, after a fetch, prints that file, whatever the prototype still holds, since it is thrown away by design; removed by `git worktree remove --force .worktrees/spike/<name>` and `git branch -D spike/<name>`.
- Run folders of `make smoke`: listed by `ls -d ~/.ev/*`; all are finished when no smoke run is in progress, which `pgrep -f '[c]laude plugin eval'` printing nothing shows; removed by `chmod -R u+rwX <folder>` and `rm -rf <folder>`.
- Containers of `make eval`: listed by `docker ps -a --filter name=swepro-`; all are finished when no eval is in progress, which `pgrep -f '[e]val/swepro/main.ts'` printing nothing shows; removed by `docker rm -f <name>`.
- Copied repositories of `make eval`, those kept with `KEEP=1` included: listed by `ls -d "${SWEPRO_WORK:-${TMPDIR:-/tmp}/swepro}"/*`; finished by the same check as its containers; removed by `rm -rf <folder>`.
- Task images of `make eval` that it no longer uses: listed by `docker images ghcr.io/scaleapi/swe-bench_pro-v2`; one is finished when no eval is in progress, by the same check, and its tag is none of the task ids `git show origin/master:eval/swepro/tasks.json` prints after a fetch; removed by `docker rmi <image>`. The images of the listed tasks, about 50 GB, always stay: every release needs them.
- Old background sessions, which Claude Code keeps in agent view until they are deleted: those of this project that ended and started more than 14 days ago are listed from the root checkout by `claude agents --json --all --cwd "$PWD" | jq -c --argjson days 14 '.[] | select(.kind == "background" and (.state | IN("done", "failed", "stopped")) and .startedAt / 1000 < now - $days * 86400) | {id, name, state}'`. One is finished, whether or not it led to a pull request, unless the worktree Claude Code made for it still holds unfinished work. `jq -r '.worktreePath // empty' "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/jobs/<id>/state.json"` prints that worktree, since the session list gives only the folder the session started in; a session it prints nothing for, or a path that is gone or outside `.claude/worktrees/`, has none, and one whose file can't be read stays. The worktree holds unfinished work when `git -C <worktree> status --porcelain` prints something, its branch has an open pull request, or, after a fetch, `git -C <worktree> rev-list --count origin/master..HEAD` isn't `0` and its `HEAD` isn't the commit a merged pull request of its branch merged. Removed by `claude rm <id>`, which takes the worktree and its local branch too and keeps the conversation for `claude --resume`. When it keeps a finished one over unpushed commits, which a squash merge leaves, run the `claude rm <id> --discard-unpushed …` command it prints; when it keeps one for any other reason, that one stays.

## Commits and push

- Commit convention: Conventional Commits, `feat`, `fix`, `docs`, `refactor`, `test` or `chore` with an optional `(<area>)`; every commit on a story branch names the card id. Stage explicit paths.
- Commit hooks: `.githooks/pre-commit` runs `make lint`, every static check but the tests, so a failing test can be committed before its fix; `make install` turns it on.
- Before each push: `git fetch origin master` and `git merge --no-edit origin/master`. Push with `git push -u origin <branch>` the first time and `git push` after.

## Pull request

- Opening and review, step by step:
  1. Open the PR ready: `gh pr create --repo ca77y/sloptimizer --base master --head <branch> --title <title> --body-file <file>`. Claude Code Review runs when a PR opens and skips a draft, so what is unfinished goes under **Not done** rather than into draft status.
  2. Opening requests the review. After each later push, request it again with `gh pr comment <number> --body @review`, a comment whose whole body is `@review`.
  3. Watch it with `gh run list --repo ca77y/sloptimizer --workflow claude-code-review.yml --json databaseId,status,conclusion,createdAt,displayTitle --limit 20`: the newest run whose `displayTitle` is the PR title, created after the request, whose `conclusion` isn't `skipped`. It has finished at `status: completed`. Poll every 30 s; allow 5 min to start and 30 min to finish, then report a timeout.
  4. Read what it posted: its PR comment from `claude[bot]` (`gh pr view <number> --json comments`) and its line comments (`gh api repos/ca77y/sloptimizer/pulls/<number>/comments`). The review counts only when that comment shows the code was reviewed; a `success` run whose comment says it skipped the PR is no review, so request it again.
  5. Once its findings are handled, turn the PR into a draft with `gh pr ready <number> --undo` when a question only the user can answer still blocks merging, and put that question first under **Needs you**. A call the user only needs to confirm leaves the PR ready. The card stays in `In Review`.
  6. When the user has answered and the change is pushed, mark the PR ready with `gh pr ready <number>` before requesting the review in step 2, so the review doesn't skip it as a draft.
- Update the body with `gh pr edit <number> --body-file <file>`; read it with `gh pr view <number> --json title,body,url,comments,reviews` and `gh pr diff <number>`; comment with `gh pr comment <number> --body <text>`.
- Merging: when the required checks are green on the PR's head commit, the review of that commit is finished with its findings handled, and the PR isn't a draft and has no conflict: `gh api -X PUT repos/ca77y/sloptimizer/pulls/<number>/merge -f merge_method=squash -f sha=<head commit>`. It has merged when the answer's `merged` is `true`. A request to deliver a PR authorizes this.
- Title: an imperative sentence naming the outcome.
- Description: four parts in this order: **What changes**, **Needs you**, **Why trust it**, **Not done**.
- Required checks: the `Check` workflow's `lint` and `test` jobs.

## Deploy

- Deploying: nothing to deploy. A merge puts nothing in front of users: they get a plugin change when its version goes up, in a release, by the steps in `docs/RELEASE.md`. A delivery ends at the merge; report that the change is merged and waits for the next release, or that a change to neither plugin has nothing to release.
- Telling it is live: a change to a plugin is live once a release holds it. `git fetch origin --tags`, then `git tag --contains <merge commit> --list '<plugin>--v*' --sort=creatordate` prints the releases with it, the first one first, and `gh release view <tag> --repo ca77y/sloptimizer --json publishedAt` says when that came out. No tag means it isn't live. Users run it once they update the plugin.
- Rolling back: a revert through a PR, then another release when the change was released.
- Left to the user: asking for a release.

## Restrictions

Agents never do these unless the user asks, or `docs/RELEASE.md` has a requested release do them:

- Commit to or push `master`.
- Force-push, amend or rebase pushed history, or delete a branch, tag or remote ref, apart from the cleanup after a merge.
- Remove a worktree, apart from the cleanup after a merge.
- Add a remote, or touch another repository.
