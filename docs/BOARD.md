# Board declaration

Configuration does not authorize execution; the user's request does. An operation not bound here has no grant.

## Board

- Tracker, project, and team: Linear, project `Sloptimizer` in team `Smerfy` (`SMR`), <https://linear.app/ca77y/project/sloptimizer-cedec3bac3ac>. `SMR` is shared with other projects, so every search and create is scoped to the project.
- Access, without credentials: the Linear MCP server, authenticated as the user.

## Operations

The calls below are the Linear MCP server's. A write takes the card's UUID, the `id` a read returns, not its identifier.

- Locate, read: `RetrieveEntities` with `{type: "Issue", id: "SMR-412"}`, or the card's URL as the `id`; select `description`, `comments` and `relations` when they matter.
- Search: `ListIssues` with the view `{type: "Project", projectId: "aa1d984a-1759-4a84-87d7-ff6941905e1e"}`, filtered for example by `{labels: {$any: ["Bug"]}, status: {$is: "Backlog"}}`. For text, `SearchEntities` with `entityType: "Issue"`; it searches every project, so keep only the cards of this one.
- Create, with initial status: `CreateIssue` with `team: {key: "SMR"}`, `project: {id: <the project id above>}`, `state: {name: "Backlog"}`, `labels: [{name: <Type>}]` (plus `{name: "Deliverable"}` when the shaping process files it), `title`, `description`, `priority`, and `relationships` for the cards it blocks, is blocked by or relates to.
- Transition: `UpdateIssue` with `issue: {id}` and `state: {name: <status>}`.
- Update content and relations: `UpdateIssue` with `description`, `labels: [{type: "add" | "remove", labels: [{name}]}]`, which leaves the other labels alone, and `issueRelations` with `isBlocking`, `isBlockedBy` or `isRelatedTo`. Removing a relation, `unrelatedTo`, removes every relation between the two cards, so add back the ones that stay.
- Attach a PR: `UpdateIssue` with `links: [{url: <PR URL>, title: <PR title>}]`.
- Comment: `PostComment` with `target: {type: "Issue", id}` and a Markdown `body`.

## Cards

- Identity and naming: the identifier names everything that belongs to the card: the spike findings `docs/spikes/<lowercase identifier>-<slug>.md`, the plan `docs/plans/<lowercase identifier>-<slug>.md`, the spec `docs/specs/<lowercase identifier>-<slug>.md`, and the branch (`docs/GIT.md`).
- Types: exactly one per card, each with its template in `docs/templates/`:
  - Feature, `docs/templates/feature.md`.
  - Improvement, `docs/templates/improvement.md`.
  - Bug, `docs/templates/bug.md`.
  - Spike, `docs/templates/spike.md`.
  - Research, `docs/templates/research.md`.

  A request names its type; otherwise it is a Feature.

- Priority: `1` Urgent · `2` High · `3` Medium · `4` Low; priority and blocking relations are the only build order, with no milestones or phases.
- Dependencies: `blockedBy` / `blocks` relations. No sub-issues: one card is one issue is one PR.
- Layout: the Linear title is the card's title; the description is the template's fenced block, filled, with empty optional sections dropped. The frontmatter goes into Linear fields, never into the description.
- Deliverable: the label `Deliverable` marks a card as written by the shaping process, and is added when that process files or updates it. Only a card with this label can go through a full story delivery.

Linear rewrites `-` bullets to `*` and wraps bare URLs in `<…>` on save; that is cosmetic.

## Statuses

- Statuses: `Deferred` · `Backlog` · `Todo` · `In Progress` · `In Review` · `Done` · `Canceled` · `Duplicate`. A status lives only in Linear, never in the repo or a commit.
- Unfinished and merged: `In Progress`, work has started, and `In Review`, its PR is open, mean unfinished work; `Done` means its PR has merged.
- The others: `Deferred`, the card is kept for the future; `Backlog`, it is filed; `Todo`, it is refined and ready; `Canceled` or `Duplicate`, it is dropped.
- Automation: Linear also sets the status by itself from the card's PR, by one setting for the whole `SMR` team. Read it with `RetrieveEntities` on `{type: "Team", id: "SMR"}`, selecting `gitAutomationStates`. It has to give `In Review` for `start` (a PR opens) and `review`, and `Done` for `merge`, with no status for `draft`, so a PR turned into a draft leaves its card at `In Review`. With Linear's default for `start`, `In Progress`, a card falls back some seconds after a run moves it to `In Review`. Only the user can change it, in Linear: the Smerfy team's settings, Issues, Rules, **Pull request and commit automations**, the status for an opened PR.
- Proven in production: a label says whether merged work is proven in real use. A merged card with a production check carries `Unverified` until the `verify` skill finds real use that shows it working, then `Verified`. A card with nothing to show in production carries neither.

## Other conditions

- Filing a card: an agent may file one, such as a follow-up a build leaves; it is created at `Backlog`.
- Editing card content: a stale relation, a wrong label, or an answered open question may be fixed on the card. Anything that could change the card's goal is reported instead of edited.
- Comments: progress, hazards, and the handoff summary go on the card as comments.

Never rewrite an acceptance criterion to match an implementation.
