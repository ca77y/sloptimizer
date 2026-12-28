# Board declaration

Configuration does not authorize execution; the user's request does. An operation not bound here has no grant.

## Board

- Tracker, project, and team: Linear, project `Sloptimizer` in team `Smerfy` (`SMR`), <https://linear.app/ca77y/project/sloptimizer-cedec3bac3ac>. `SMR` is shared with other projects, so every search and create scopes by `project: "Sloptimizer"`.
- Access, without credentials: the Linear MCP server, authenticated as the user.

## Operations

- Locate, read, search: `get_issue` by identifier (`SMR-412`) or URL, with `includeRelations: true` when dependencies matter; `list_comments` for its discussion; `list_issues` with `project: "Sloptimizer"` plus `query` (title and description), `state`, `label` or `priority`.
- Create, with initial status: `save_issue` with `team: "Smerfy"`, `project: "Sloptimizer"`, `state: "Backlog"`, `labels: [<Type>]`, `title`, `description`, and `priority`.
- Transition: `save_issue` with the issue `id` and `state`.
- Update content and relations: `save_issue` with the issue `id` and `patch` (or `description`), `addLabels` / `removeLabels`, `blockedBy` / `blocks` / `removeBlockedBy` / `removeBlocks`. Never `labels`, which replaces the whole set.
- Attach a PR: `save_issue` with the issue `id` and `links: [{url: <PR URL>, title: <PR title>}]`.
- Comment: `save_comment` with the issue `id` and a Markdown `body`.

## Cards

- Identity and naming: the identifier names everything that belongs to the card: the spike findings `docs/spikes/<lowercase identifier>-<slug>.md`, the plan `docs/plans/<lowercase identifier>-<slug>.md`, and the branch (`docs/GIT.md`).
- Types: exactly one per card, each with its template in `docs/templates/`, whose frontmatter gives the type's label, summary and default priority:
  - Feature, `docs/templates/feature.md`.
  - Improvement, `docs/templates/improvement.md`.
  - Bug, `docs/templates/bug.md`.
  - Spike, `docs/templates/spike.md`.
  - Research, `docs/templates/research.md`.

  A request names its type; otherwise it is a Feature.

- Priority: `1` Urgent · `2` High · `3` Medium · `4` Low; priority and blocking relations are the only build order, with no milestones or phases.
- Dependencies: `blockedBy` / `blocks` relations. No sub-issues: one card is one issue is one PR.
- Layout: the Linear title is the card's title; the description is the template's fenced block, filled, with empty optional sections dropped. The frontmatter goes into Linear fields, never into the description.

Linear rewrites `-` bullets to `*` and wraps bare URLs in `<…>` on save; that is cosmetic.

## Statuses

- Statuses: `Backlog` · `Todo` · `In Progress` · `In Review` · `Done` · `Canceled` · `Duplicate`. A status lives only in Linear, never in the repo or a commit.
- Unfinished and merged: `In Progress` and `In Review` mean the work is unfinished; `Done` means its PR has merged. The `cleanup` skill moves a card from the first to the second once its PR has merged and no other PR of it is open.
- User-owned decisions: `Backlog` → `Todo` (the card is refined and ready), `In Review` → `Done` (the PR is merged), and any move to `Canceled` or `Duplicate`. Agents never make these transitions. One exception: the scheduled RSI analysis run may move a card labelled `RSI-Cancel` to `Canceled` once its decision is recorded in the Linear document "Self-improvement decisions".
- Proven in production: `Done` says the work is merged, and a label says whether it is proven in real use. A merged card with a production check carries `Unverified` until the `verify` skill finds real use that shows it working, then `Verified`. A card with nothing to show in production carries neither.

## Other conditions

- Filing a card: an agent may file one, such as a follow-up a build leaves; it is created at `Backlog`.
- Editing card content: a stale relation, a wrong label, or an answered open question may be fixed on the card. Anything that could change the card's goal is reported instead of edited.
- Comments: progress, hazards, and the handoff summary go on the card as comments.

Never rewrite an acceptance criterion to match an implementation.
