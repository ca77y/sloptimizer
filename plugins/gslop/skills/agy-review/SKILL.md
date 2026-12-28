---
name: agy-review
description: Has Google's Antigravity CLI (agy), on a Gemini model, review the current branch's changes before they are pushed or opened as a pull request, then checks each finding against the code and fixes what holds up. Use when the user asks for an agy, Antigravity or Gemini review, a second-model or cross-model review, or a review of a branch before pushing it.
---

# agy review

A second model reviews the branch before it is pushed: Google's Antigravity CLI, `agy`, on a Gemini model, so the review doesn't share the author's blind spots. You then judge each finding and fix what holds up. Read the project's `docs/GIT.md` for the scratch folder and `docs/VALIDATION.md` for the checks.

## Run

The review covers the current state of the workspace the change is in, against its base: committed, uncommitted and untracked changes since it last matched the base, whether on a branch or on the default branch itself. The workspace is the run's worktree inside a build or bug fix, as `docs/GIT.md` sets it, and otherwise the checkout the user is working in. The base is `origin/HEAD` (the default branch when there is no remote), or the one the user names.

The reviewer judges the change against what was asked for, so write that to `<scratch>/agy-review/request.md` first: the card with its acceptance criteria inside a build or bug fix, and otherwise the change as the user described it.

`agy` reviews the folder it starts in, so start it in that workspace. It has no read-only mode, so note the workspace's `git status --porcelain` and `git diff HEAD | git hash-object --stdin` before it runs, to tell afterwards whether it changed anything. Then, with the workspace's absolute path as `<workspace>`, this skill's folder as `<skill>` and the base as `<base>`:

```sh
cd <workspace>
mkdir -p <scratch>/agy-review
agy -p "Base: <base>. Request: <scratch>/agy-review/request.md. $(cat <skill>/references/brief.md)" \
  --model gemini-4-neon-high \
  --output-format json \
  --json-schema <skill>/references/findings.schema.json \
  --print-timeout 20m > <scratch>/agy-review/review.json 2> <scratch>/agy-review/review.err
```

- Gemini 4 Neon is the reviewer. Use another model only when the user names one; `agy models` lists the slugs.
- A review takes minutes; run it in the background and wait for it to finish.
- The result is one JSON object in `review.json`: `status` is `SUCCESS` and the review is in `structured_output`. Anything else means no review happened. Tell which stop it was from the object's `error` and from `review.err`, then answer as below and end the skill there. One `agy` run is the whole review: a rerun is the caller's, once its cause is fixed.
- `agy` stopped on its usage quota when its `error` says the quota is reached, or `review.err` shows `RESOURCE_EXHAUSTED` or code 429. Answer with exactly this, with RESET the reset time as `agy` wrote it, such as `2h2m36s`:

  > No agy review ran: agy's usage quota is reached. It resets in RESET. Rerun the review after that.

  When `agy` gave no reset time, the second sentence is "agy gave no reset time." The caller then knows the change went unreviewed: inside a build or bug fix, the review goes under Not done.

- Any other stop, a missing `agy` or empty output among them: report the error `agy` gave and the fix it points to.

When the status or diff hash changed, the reviewer touched the checkout: show the user what changed, and leave it for them to keep or discard.

## Judge

The findings come from a reviewer without your context: weigh each as advice, and decide by the code. For each one, read the code it points at and the code around it, repeat its evidence where that is a command or test, and decide whether it holds up.

- Fix what holds up, with a failing test first when it is a behaviour bug, and run the checks `docs/VALIDATION.md` declares.
- Leave what doesn't, with one line on why.
- Settle each doubt the reviewer lists the same way: it is a finding once the code shows it, and dropped otherwise.
- One round: the fixes are not sent back for another review.

Inside a build or bug fix, commit the fixes as `docs/GIT.md` says; otherwise leave them uncommitted for the user.

## Report

Report the model that reviewed, the reviewer's summary, each finding with its category and severity, and each doubt, with what you did about it (fixed, or left and why), and anything the review didn't cover.
