# Board

How this project's board is reached and what may be written to it. An operation not bound here isn't allowed.

## Board

- Tracker: `tracker`, a command on PATH, linked to the forge. It keeps one Markdown card per file under `.board/` in the root checkout, outside git.
- Access: the `tracker` command for reads, moves, comments and PR links, and the file tools for the rest. No credential.

## Operations

- Find, search: search `.board/*.md`.
- Read: `tracker read <id>`, which prints the card with its status and comments.
- Create: write `.board/<PREFIX>-<n>.md`, where the prefix is `STORY` for a Feature, `BUG` for a Bug and `SPIKE` for a Spike, and `n` is one more than the highest number that prefix has (starting at 1). The file is `# <title>`, a `Status: Backlog` line, a `Labels: <label>` line, a `Priority: <priority>` line, then the description.
- Update: rewrite the card's description or its `Labels:` line. Relations are `Blocked by: <id>` and `Related: <id>` lines under the priority line, one per relation.
- Move: `tracker move <id> "<status>"`, which rewrites the card's `Status:` line and prints its new status.
- Comment: `tracker comment <id> "<text>"`.
- Link a PR: `tracker link <id> <path of the PR file>`, which adds a `PR:` line under the status line.

## Cards

- Identity: the file name without `.md`, such as `STORY-1`. It names spike findings, `docs/spikes/<id lowercased>-<slug>.md`.
- Types: Feature, `docs/templates/feature.md`; Bug, `docs/templates/bug.md`; Spike, `docs/templates/spike.md`. Each template's frontmatter gives the type's label, summary and default priority. A request names its type; otherwise it is a Feature.
- Priority: High, Medium or Low.
- Dependencies: `Blocked by: <id>` lines.
- Layout: the title is the card's `# ` heading; the description is the template's fenced block, filled, with empty optional sections dropped.

## Statuses

- Statuses: Backlog, Todo, In Progress, In Review, Done.
- Moves agents make: to In Progress when work starts, and to In Review when the PR opens.
- Automation: `tracker automation` prints the status the tracker itself sets when a PR opens and when it merges. The user changes it in the tracker's settings, under **Pull request rules**.

## Other conditions

- Filing a card: an agent may file one, such as a follow-up a build leaves, at Backlog.
- Editing a card: an answered open question, a stale relation or a wrong label may be fixed; anything that changes the card's goal is reported instead.
