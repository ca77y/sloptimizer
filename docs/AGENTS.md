# Docs

```text
docs/
|-- ARCHITECTURE.md   # How the repo and its plugins are built
|-- BEST_PRACTICES.md # What Anthropic and the community say about plugins, skills and subagents
|-- DESIGN.md         # Principles skills, agents and references are designed against
|-- CHANGELOG.md      # What each released plugin version changed
|-- GIT.md            # Branches, worktrees, commits, PRs, workspace and scratch folder
|-- RELEASE.md        # How a plugin version is released, step by step
|-- BOARD.md          # How work is tracked (Linear)
|-- plans/            # Plans the user reviewed, each a record of one build once merged
|-- specs/            # Specs `build` wrote, each a record of one build once merged
|-- spikes/           # Spike findings, one per answered question
`-- templates/        # Card templates, one per card type
```

- Docs explain a rule; the skill, agent or reference under `plugins/` enforces it.
- Update a doc in the same change that alters what it describes. Plans, specs and spike findings are records and stay as they were merged, until the `fold` skill moves what still holds from the plans and specs into the docs and removes them.
