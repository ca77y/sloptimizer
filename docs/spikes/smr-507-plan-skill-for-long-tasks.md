# SMR-507: How should a slopmaxx plan skill work for long tasks kept as one piece?

Card: [SMR-507](https://linear.app/ca77y/issue/SMR-507/how-should-a-slopmaxx-plan-skill-work-for-long-tasks-kept-as-one-piece). Written 2026-12-28 against `master` at c2dc67f. Labels such as [XP e16](../../library/raw/2026-12-28-openai-codex-execplans.md#^e16) link to a block in a library note.

## Question

How do other coding-agent tools and workflows plan the execution of long, complex tasks, and what design should a slopmaxx `plan` skill take from them?

1. How do others do it: what goes into the plan, how detailed it is, where it is kept, who reviews it, and how it stays true as the work moves?
2. What evidence is there that such plans improve long runs, and how do they fail?
3. What does a long task need that the spec `deliver` already writes for itself does not give it?
4. What is the design of the `plan` skill?

`deliver` in the card is today's `build`: the skill that writes the spec and ends in a pull request was renamed in [#25](https://github.com/ca77y/sloptimizer/pull/25), and `deliver` now merges and deploys. This document uses today's names.

## Answer

`plan` should produce one file and stop: the spec `build` already uses, written before the build instead of during it, with a one-screen summary on top for the user to review. It is committed to the card's own branch, so it survives a restart, a lost worktree or another machine. The user reviews it, asks for changes, and then starts `build`, which finds the plan and works through it in one session to one pull request, with nobody there. When the plan proves wrong, `build` makes the smallest change that still meets the card's criteria, records it, and carries on; it skips only what can't be done, and the pull request says so. This fits slopmaxx's rule against holding a plan for sign-off, because the plan is `plan`'s whole output and `build` is a separate request. Each part has a precedent in at least one of the five tools, but the evidence is thin: no source found compares a long unattended run with and without a reviewed plan file. The strongest measured support is for narrower points: a poor plan is worse than none, re-reading the plan during the run helps, and what exists only in the conversation gets lost. So the design adds little process and leaves its benefit to be proven in use. It holds for work the user wants kept as one piece, that has several slices, and that can be checked by commands an agent can run alone.

## Findings

### 1. How others do it

"Not documented" means the source, as read, says nothing on the point.

|                         | OpenAI ExecPlans                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Anthropic long-running harness                                                                                                                                                                                                                                                                                             | Superpowers                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Osmani agent-skills                                                                                                                                                                                                                                                                                                           | Pocock skills                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **In the plan**         | Purpose, progress, surprises, decision log, retrospective, context, plan of work, exact steps, acceptance, recovery, interfaces, milestones ([XP e5](../../library/raw/2026-12-28-openai-codex-execplans.md#^e5), [e6](../../library/raw/2026-12-28-openai-codex-execplans.md#^e6), [e7](../../library/raw/2026-12-28-openai-codex-execplans.md#^e7), [e8](../../library/raw/2026-12-28-openai-codex-execplans.md#^e8), [e9](../../library/raw/2026-12-28-openai-codex-execplans.md#^e9), [e10](../../library/raw/2026-12-28-openai-codex-execplans.md#^e10), [e11](../../library/raw/2026-12-28-openai-codex-execplans.md#^e11)) | A feature list, each with a description, verification steps and a `passes` flag; beside it a progress log and a start script ([AH e1](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e1), [e3](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e3)) | Goal, architecture, stack, link to the design, constraints for every task, review focus; per task its files, interfaces and test-first steps ([SW e2](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e2), [e3](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e3), [e4](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e4), [e5](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e5)). No section for risks or open questions ([SW e7](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e7)) | Overview, decisions with reasons, phased tasks, risks, open questions; per task its criteria, verification, dependencies and likely files ([OP e2](../../library/raw/2026-12-28-addyosmani-planning-and-task-breakdown-skill.md#^e2), [e3](../../library/raw/2026-12-28-addyosmani-planning-and-task-breakdown-skill.md#^e3)) | `to-spec`: problem, solution, user stories, implementation and testing decisions, out of scope ([PS e3](../../library/raw/2026-12-28-pocock-to-spec.md#^e3), [e4](../../library/raw/2026-12-28-pocock-to-spec.md#^e4), [e5](../../library/raw/2026-12-28-pocock-to-spec.md#^e5), [e6](../../library/raw/2026-12-28-pocock-to-spec.md#^e6), [e7](../../library/raw/2026-12-28-pocock-to-spec.md#^e7)); no tasks, order or risks ([PS e8](../../library/raw/2026-12-28-pocock-to-spec.md#^e8)). `wayfinder`: destination, decisions so far, what is not yet specified, out of scope ([PW e1](../../library/raw/2026-12-28-pocock-wayfinder.md#^e1), [e3](../../library/raw/2026-12-28-pocock-wayfinder.md#^e3), [e4](../../library/raw/2026-12-28-pocock-wayfinder.md#^e4), [e5](../../library/raw/2026-12-28-pocock-wayfinder.md#^e5)) |
| **Detail**              | Enough for a newcomer with only the repo and the plan: paths, commands, expected output ([XP e12](../../library/raw/2026-12-28-openai-codex-execplans.md#^e12), [e13](../../library/raw/2026-12-28-openai-codex-execplans.md#^e13))                                                                                                                                                                                                                                                                                                                                                                                               | Behaviour and test steps, no design; over 200 features in the example ([AH e2](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e2), [e3](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e3))                                                        | "Unambiguous, not complete": exact files, signatures and test assertions, seldom code ([SW e9](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e9), [e10](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e10))                                                                                                                                                                                                                                                                                                                                   | Prose and criteria, no code or signatures ([OP e5](../../library/raw/2026-12-28-addyosmani-planning-and-task-breakdown-skill.md#^e5)); tasks of up to about two hours ([OP e7](../../library/raw/2026-12-28-addyosmani-planning-and-task-breakdown-skill.md#^e7))                                                             | Decisions, without file paths or code ([PS e9](../../library/raw/2026-12-28-pocock-to-spec.md#^e9))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Kept in**             | A Markdown file; no path required, may be checked in ([XP e2](../../library/raw/2026-12-28-openai-codex-execplans.md#^e2))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Files in the project, under git ([AH e4](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e4))                                                                                                                                                                                           | `docs/superpowers/plans/`; whether to commit it is not documented ([SW e14](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e14)). Progress goes in a git-ignored ledger ([SE e4](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e4))                                                                                                                                                                                                                                                                                                          | `tasks/plan.md` and `tasks/todo.md`, or a tracker ([OP e8](../../library/raw/2026-12-28-addyosmani-planning-and-task-breakdown-skill.md#^e8)); `/build auto` commits a plan it generates ([OB e7](../../library/raw/2026-12-28-addyosmani-build-command.md#^e7))                                                              | A tracker issue, or a local file ([PS e10](../../library/raw/2026-12-28-pocock-to-spec.md#^e10)) ([PW e9](../../library/raw/2026-12-28-pocock-wayfinder.md#^e9))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Reviewed by**         | The user can check it first; no approval step ([XP e16](../../library/raw/2026-12-28-openai-codex-execplans.md#^e16))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Not documented ([AH e5](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e5)). The first version of a later harness had an agent review each sprint's contract ([AD e6](../../library/raw/2026-12-28-anthropic-harness-design-long-running-apps.md#^e6))                                 | The author by checklist, then the user, before any code ([SW e15](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e15), [e16](../../library/raw/2026-12-28-superpowers-writing-plans-skill.md#^e16))                                                                                                                                                                                                                                                                                                                                                               | The user approves; no agent review ([OP e10](../../library/raw/2026-12-28-addyosmani-planning-and-task-breakdown-skill.md#^e10)). In `/build auto` that is the only human gate ([OB e7](../../library/raw/2026-12-28-addyosmani-build-command.md#^e7))                                                                        | `to-spec`: the user confirms only the test seams ([PS e11](../../library/raw/2026-12-28-pocock-to-spec.md#^e11)). `to-tickets`: the user approves the breakdown ([PT e6](../../library/raw/2026-12-28-pocock-to-tickets.md#^e6)). `wayfinder`: the user answers its questions ([PW e17](../../library/raw/2026-12-28-pocock-wayfinder.md#^e17))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Stays true**          | A living document: every section revised as work proceeds; restart from the plan alone ([XP e18](../../library/raw/2026-12-28-openai-codex-execplans.md#^e18), [e19](../../library/raw/2026-12-28-openai-codex-execplans.md#^e19))                                                                                                                                                                                                                                                                                                                                                                                                | Only `passes` may change ([AH e6](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e6)); each session reads git, the log and the list first ([AH e8](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e8))                                             | Progress and rulings go in the ledger ([SE e5](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e5), [e11](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e11)); updating the plan itself is not documented ([SE e10](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e10))                                                                                                                                                                                                                                                | Resumes at the next pending task ([OB e11](../../library/raw/2026-12-28-addyosmani-build-command.md#^e11)); editing a wrong plan is not addressed ([OB e13](../../library/raw/2026-12-28-addyosmani-build-command.md#^e13))                                                                                                   | "Nothing keeps it in sync" ([PS e14](../../library/raw/2026-12-28-pocock-to-spec.md#^e14)); `wayfinder`'s map is updated as each ticket closes ([PW e11](../../library/raw/2026-12-28-pocock-wayfinder.md#^e11))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Wrong, nobody there** | Decide, and log why ([XP e21](../../library/raw/2026-12-28-openai-codex-execplans.md#^e21)); no stop rule ([XP e22](../../library/raw/2026-12-28-openai-codex-execplans.md#^e22))                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Not documented ([AH e12](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e12))                                                                                                                                                                                                          | "Rulings, not stalls" ([SE e11](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e11)), with four reasons to stop ([SE e13](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e13))                                                                                                                                                                                                                                                                                                                                                              | Stops and asks ([OB e10](../../library/raw/2026-12-28-addyosmani-build-command.md#^e10)); what follows with nobody there is not documented ([OB e12](../../library/raw/2026-12-28-addyosmani-build-command.md#^e12))                                                                                                          | Not documented for `implement-spec` ([PI e10](../../library/raw/2026-12-28-pocock-implement-spec.md#^e10))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| **Executed by**         | One agent ([XP e23](../../library/raw/2026-12-28-openai-codex-execplans.md#^e23))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | One harness ([AH e13](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e13)), with a fresh context per session ([AH e11](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e11))                                                                        | One session ([SE e1](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e1)), or a fresh subagent per task ([SD e1](../../library/raw/2026-12-28-superpowers-subagent-driven-development-skill.md#^e1))                                                                                                                                                                                                                                                                                                                                                             | The session that runs the command; subagents per task are not documented ([OB e2](../../library/raw/2026-12-28-addyosmani-build-command.md#^e2))                                                                                                                                                                              | A fresh subagent per ticket, merged onto one branch ([PI e3](../../library/raw/2026-12-28-pocock-implement-spec.md#^e3), [e6](../../library/raw/2026-12-28-pocock-implement-spec.md#^e6))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Ends in one PR**      | Not documented                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Not documented                                                                                                                                                                                                                                                                                                             | The user picks merge, PR or keep ([SF e1](../../library/raw/2026-12-28-superpowers-finishing-branch-and-code-reviewer.md#^e1))                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Not documented ([OB e14](../../library/raw/2026-12-28-addyosmani-build-command.md#^e14))                                                                                                                                                                                                                                      | One branch; a PR when the tracker needs one or the user asks ([PI e1](../../library/raw/2026-12-28-pocock-implement-spec.md#^e1), [e8](../../library/raw/2026-12-28-pocock-implement-spec.md#^e8))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

Three patterns matter for the design:

- **The state goes in a file or a tracker, so it outlasts the conversation.** All five have a form of this; ExecPlans also allows a plan that is only a block of text ([XP e2](../../library/raw/2026-12-28-openai-codex-execplans.md#^e2)).
- **Two vendors argue against detail.** Superpowers dropped code from its plans and saw the same results in its tests ([SR e5](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e5), [e6](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e6)). Anthropic keeps its planner high-level because a wrong detail "would cascade" ([AD e2](../../library/raw/2026-12-28-anthropic-harness-design-long-running-apps.md#^e2)). ExecPlans is the exception, asking for paths and signatures ([XP e13](../../library/raw/2026-12-28-openai-codex-execplans.md#^e13)).
- **They split on what to do when stuck.** Superpowers decides and records. `/build auto` stops. Superpowers' reason is a session that "sat blocked for almost nine hours on a question the controller could have decided" ([SR e13](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e13)).

### 2. Evidence that plans help, and how they fail

Benefits:

| Claim                                                                                                                                          | Kind                              | Source and limit                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Removing the plan lowered the resolve rate for all four models, by little for two                                                              | Measured                          | 16,991 runs; the plan is a generic workflow in the prompt, not a plan for the task ([PC e1](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e1), [e2](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e2))                                                            |
| Repeating the plan every five steps raised success                                                                                             | Measured                          | Same study ([PC e7](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e7))                                                                                                                                                                                                                  |
| A plan the model keeps raised a weak model from 13.6% to 25.2%; three stronger ones changed by -0.4 to -2.6 points                             | Measured                          | SWE-bench Verified, short tasks ([HP e2](../../library/raw/2026-12-28-harness-design-planning-ablation.md#^e2))                                                                                                                                                                                               |
| The two strongest models cost about 30% less with that plan                                                                                    | Measured                          | Same study ([HP e3](../../library/raw/2026-12-28-harness-design-planning-ablation.md#^e3))                                                                                                                                                                                                                    |
| Of the changes reviewers asked for and the plan took in, 31 of 33 were built after a structured review, against 11 of 18 with native plan mode | Measured, by the tool's authors   | 16 developers, two tasks ([WP e1](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e1), [e5](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e5)). Every run passed the tests, those without a plan included ([WP e4](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e4)) |
| On instructions of 3,000 to 5,000 words, a design turned into checks passed 71.8% of tests, against 43.8% for the same design as text          | Measured, by the method's authors | A subgroup of unstated size from 30 tasks ([CS e4](../../library/raw/2026-12-28-codespec-executable-specifications.md#^e4))                                                                                                                                                                                   |
| A plan with shared constraints and interfaces needed one round of fixes, against two to four                                                   | Measured by the vendor            | Sample size not given ([SR e10](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e10))                                                                                                                                                                                                     |
| Spec, plan and status files "prevented drift" over 25 hours                                                                                    | Reported from use                 | One run, no comparison ([OL e6](../../library/raw/2026-12-28-openai-run-long-horizon-tasks-with-codex.md#^e6), [e8](../../library/raw/2026-12-28-openai-run-long-horizon-tasks-with-codex.md#^e8))                                                                                                            |
| A `PLANS.md` let Codex work for over seven hours                                                                                               | Reported from use                 | No setup given ([XP e24](../../library/raw/2026-12-28-openai-codex-execplans.md#^e24))                                                                                                                                                                                                                        |
| A progress file and commits made each new session more efficient                                                                               | Reported from use                 | No figures ([AH e18](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e18))                                                                                                                                                                                                 |
| Planning first allowed long unsupervised stretches and easier review                                                                           | Reported from use                 | Sora for Android team ([OS e4](../../library/raw/2026-12-28-openai-sora-android-codex.md#^e4))                                                                                                                                                                                                                |
| Approval first, because a slightly wrong assumption becomes "a completely incorrect solution"                                                  | Asserted                          | Cursor, about its own product ([CP e2](../../library/raw/2026-12-28-cursor-long-running-agents-preview.md#^e2))                                                                                                                                                                                               |
| "10 minutes of planning saves hours"                                                                                                           | Asserted                          | ([OP e14](../../library/raw/2026-12-28-addyosmani-planning-and-task-breakdown-skill.md#^e14))                                                                                                                                                                                                                 |

Failures:

| Claim                                                                                                                                     | Kind                           | Source and limit                                                                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A poor plan does worse than no plan; extra early phases can hurt                                                                          | Measured                       | ([PC e4](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e4), [e5](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e5))                                                                                       |
| A step the agent couldn't do trapped it in a loop that the run without a plan avoided                                                     | Measured, one case described   | ([PC e9](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e9))                                                                                                                                                                     |
| Compaction drops what only the conversation holds: 35.9% of process instructions, 36.8% of scope exclusions, 6.2% of feature requirements | Measured                       | 44 real sessions ([CB e5](../../library/raw/2026-12-28-compaction-friendly-benchmarks.md#^e5)). That files protect against this is the authors' explanation, not a test ([CB e7](../../library/raw/2026-12-28-compaction-friendly-benchmarks.md#^e7)) |
| A loop of subagents reviewing the plan added about 25 minutes and no measurable quality                                                   | Measured by the vendor         | Five versions, five trials each ([SR e2](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e2))                                                                                                                                     |
| Every implementer shipped the same crash on an input the spec implied but never named                                                     | Measured by the vendor         | ([SR e9](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e9))                                                                                                                                                                     |
| An accepted plan doesn't bind the build: planned tests and verification went missing                                                      | Measured, small                | ([WP e5](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e5), [e6](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e6))                                                                                                       |
| People skim plans and accept what they don't fully understand                                                                             | Reported from use              | Ten interviews ([WP e2](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e2))                                                                                                                                                              |
| Agents declare the job done early, or mark untested features complete                                                                     | Reported from use              | ([AH e15](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e15), [e19](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e19))                                                     |
| The spec goes out of date "the first time implementation teaches you something"                                                           | Asserted by its author         | ([PS e14](../../library/raw/2026-12-28-pocock-to-spec.md#^e14))                                                                                                                                                                                       |
| A run that loses its place repeats finished tasks: "the single most expensive failure observed"                                           | Reported from use              | ([SD e13](../../library/raw/2026-12-28-superpowers-subagent-driven-development-skill.md#^e13))                                                                                                                                                        |
| With no failed approaches on record, later sessions repeat dead ends                                                                      | Asserted                       | ([AS e3](../../library/raw/2026-12-28-anthropic-long-running-claude-scientific.md#^e3))                                                                                                                                                               |
| Work planned layer by layer led to about three quarters rework                                                                            | Reported from use, second-hand | One unnamed team ([PT e9](../../library/raw/2026-12-28-pocock-to-tickets.md#^e9))                                                                                                                                                                     |
| Agents building around a decision that turned out wrong                                                                                   | Asserted by its author         | ([PW e16](../../library/raw/2026-12-28-pocock-wayfinder.md#^e16))                                                                                                                                                                                     |

Two measured studies seem to disagree on whether a plan helps strong models. They tested different things: one a fixed workflow ([PC e1](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e1)), the other a task list the model kept for itself during the run ([HP e6](../../library/raw/2026-12-28-harness-design-planning-ablation.md#^e6)). Neither is a plan a person reviewed.

On the size of the result: across 33,596 agent pull requests, the unmerged ones were somewhat larger (Cliff's delta 0.17 for lines changed), and failed checks had a stronger link ([FP e1](../../library/raw/2026-12-28-failed-agentic-pull-requests.md#^e1), [e2](../../library/raw/2026-12-28-failed-agentic-pull-requests.md#^e2)). That is a correlation. Cursor says its much larger ones merge at comparable rates, without giving figures ([CP e1](../../library/raw/2026-12-28-cursor-long-running-agents-preview.md#^e1)).

### 3. What `build`'s spec lacks for a long task

The spec already has the approach, decisions, criteria with their proof, slices in build order, the current state and open questions ([`spec.md`](../../plugins/slopmaxx/skills/build/references/spec.md), lines 12 to 37). For a long unattended task it lacks:

1. **A review before the work.** `build` writes it after it starts and goes straight on (`plugins/slopmaxx/skills/build/SKILL.md:20`). The user first sees its decisions in the pull request (`references/spec.md:47`).
2. **A part written for the user.** Nothing separates what the user should judge from what the agent needs.
3. **A copy that lasts.** It lives in the scratch folder and is never committed (`references/spec.md:3`). A clone doesn't have it, and removing the worktree deletes it without a warning ([measurement 1](#measurements)).
4. **A check per slice.** Criteria name their proof, but a slice names only its behaviour and criteria (`references/spec.md:29`).
5. **Order by risk, and a fallback.** Slices are in build order. Nothing puts the likeliest failure early or says what to do if an assumption is false.
6. **Constraints that hold for every slice.** It has a line for what is out of scope (`references/spec.md:16`) but no place for the rest, and compaction loses scope exclusions and process instructions most often ([CB e5](../../library/raw/2026-12-28-compaction-friendly-benchmarks.md#^e5)).
7. **Authority when it is wrong.** A wrong criterion is raised under Open (`references/spec.md:44`), and `build` puts the user's choices under **Needs you** and carries on (`build/SKILL.md:8`). Nothing says which source wins when they conflict, or what happens to the slices that depend on a broken one.
8. **A preflight.** Nothing checks beforehand that the checks run and that access, services and secrets are there.
9. **Failed approaches.** Superseded decisions are kept, dead ends aren't.
10. **Re-reading during the run.** It is read "on restart" (`references/spec.md:42`). A compaction inside one session isn't a restart.
11. **The expected size, and a way to read a large result.** Neither the spec nor the pull request's four parts cover it.

### 4. What Claude Code already gives a long run

- Compaction is automatic, so a long conversation doesn't end the session ([context window](https://code.claude.com/docs/en/context-window)). Afterwards the first 5,000 tokens of each invoked skill come back ([skills](https://code.claude.com/docs/en/skills)). `build` is 1,082 words, so it should fit whole ([measurement 3](#measurements)). All invoked skills share 25,000 tokens, and the oldest go first.
- When a usage limit stops an open interactive session on a claude.ai subscription, it continues by itself after the reset ([interactive mode](https://code.claude.com/docs/en/interactive-mode)).
- `/goal` starts another turn until a separate model judges a condition met. It needs auto mode to run unattended, and an active goal comes back when the session is resumed ([goal](https://code.claude.com/docs/en/goal)).
- Anthropic advises starting a fresh session to build from a finished spec ([best practices](https://code.claude.com/docs/en/best-practices)).

## Design

The card asks for one recommended design, so this section recommends.

### The flow

1. The user asks `plan` for a card or a described change.
2. `plan` reads the card, code, docs and library, opens the card's branch, runs the preflight, writes the plan, has it reviewed once, commits and pushes it, and reports. It writes no product code.
3. The user reads the first page and asks for changes, in chat or as comments on the card, or edits the file. `plan` updates the same file and says what changed.
4. The user starts `build` on the card, best in a fresh session. That request is the approval.
5. `build` finds the plan, works through it and opens one pull request. `deliver` takes it from there.

### Choices

**A new skill.** `plan` is a skill of its own, and `build` stays the one that never waits.

- _Beat:_ `build` stopping after its spec when asked. That costs less to add, but breaks the rule that a skill doesn't wait partway (`docs/DESIGN.md:9`).
- _Beat:_ Claude Code's own plan mode. Its plan has no link to the card's criteria, and in one small study fewer of the changes reviewers asked for were built ([WP e5](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e5)).
- Claude Code already compacts, waits out usage limits and offers `/goal`, so the plugin adds no loop or restart machinery.

**When to use it.** `plan` runs when the user asks for a plan, or asks to keep a large piece of work whole.

| Use                  | When                                                                                                                    |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `build` alone        | The user would accept the agent's own decisions and see them first in the pull request                                  |
| `plan`, then `build` | Several slices, where a wrong decision would waste the run, and the user wants one thing to review                      |
| `split`              | Parts are worth shipping alone and the user hasn't asked to keep them together, or wants to review or stop between them |

- _Beat:_ starting `plan` by itself above some size. No source gives a tested threshold, and it would add a stop to builds nobody wanted to review.
- `shape` hands any request with several shippable outcomes to `split` (`plugins/slopmaxx/skills/shape/SKILL.md:29`). It needs an exception for a user who asks to keep the work whole. That request wins even when parts could ship alone; the plan names them under Size.
- When the change turns out to be one slice, `plan` writes nothing, says so and names `build`, which needs no spec for it either.

**What it takes in.** A card, or a request in chat, as `build` does. A question that would change the outcome goes into the plan with a recommended answer, and `build` uses that answer if the user leaves it. Without a card, the branch and file are named by the slug alone, as `docs/GIT.md` allows, the title is the request, the criteria are drawn from it for the user to correct, and the link goes in the report.

- _Beat:_ settling the design with the user first, as Superpowers' brainstorming ([SB e1](../../library/raw/2026-12-28-superpowers-brainstorming-skill.md#^e1)) and Pocock's grilling ([PG e1](../../library/raw/2026-12-28-pocock-grilling-and-design-skills.md#^e1)) do. `docs/DESIGN.md:9` has skills finish and then report, and the plan review collects the same answers in one go.

**What the plan contains.** The sections of `build`'s spec, and five more: For you, Constraints, Preflight, Tried, and a check on each slice. The template lives in `plan`'s own `references/`. `build` needs only the file itself, and keeps it current by the rules it already has for a spec.

```markdown
# <card id>: <card title>

Card: <link> · Branch: <branch> · Status: <planned | building | validating | in review>

## For you

<What you will have when this is done, in two or three sentences.>

- **Answer these:** <each question that would change the outcome, the recommended answer, and what the other one changes. "None" when there are none.>
- **Decided for you:** <each choice a wrong guess would make expensive: what was taken, what lost, and why.>
- **Most likely to go wrong:** <the riskiest assumption, the slice that tests it, and the fallback.>
- **Left out:** <what you might expect here but won't get.>
- **Left to you:** <steps that can't be undone, and access that is missing.>
- **Size:** <expected slices and rough size of the change, and what could ship separately.>

## Approach

## Constraints

- <What holds for every slice, with exact values from the card.>

## Decisions

## Criteria

- [ ] <Each criterion as the card words it>: proven by <test or check>.

## Slices

- [ ] <The behaviour it adds, and the criteria it proves.> Check: <command, and the result that passes>. <Names or formats a later slice relies on.> <If its assumption is false: the fallback.>

## Preflight

- <Each check, service and credential the run needs, and whether it worked when tried.>

## Now

## Tried

- <An approach that failed, and why, so it isn't repeated.>

## Open
```

- The user's part stays on one screen, because people skim ([WP e2](../../library/raw/2026-12-28-waypoint-human-plan-review.md#^e2)). The rest stays at behaviour and decisions. It names an interface only where slices meet, and holds no file lists or code.
- The riskiest slice comes as early as its dependencies allow, so a false assumption shows while most of the run is left. _Beat:_ plain build order, where it can show at the end.
- Each slice leaves the branch working, so a run that stops halfway still leaves something usable. _Beat:_ building layer by layer, which one team blamed for its rework ([PT e9](../../library/raw/2026-12-28-pocock-to-tickets.md#^e9)).
- Preflight runs while the user is still there to fix what is missing. _Beat:_ finding out when `build` starts, with nobody there.
- _Beat:_ ExecPlans' level of detail. Paths and signatures go stale, granular mistakes cascade ([AD e2](../../library/raw/2026-12-28-anthropic-harness-design-long-running-apps.md#^e2)), and Superpowers saw no loss without code ([SR e6](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e6)). The cost is that `build` explores the code again.
- _Beat:_ a JSON feature list. Anthropic found models less likely to overwrite it ([AH e7](../../library/raw/2026-12-28-anthropic-effective-harnesses-long-running-agents.md#^e7)), but it is poor to review and holds no decisions.

**Where it lives.** `docs/plans/<card id>-<slug>.md`, lowercased, committed and pushed on the card's branch. `build` keeps it current, commits it with each slice, and deletes it in the last commit before the pull request. The description links to the plan as reviewed and as finished, by commit. Commits stay readable after the squash merge and the branch's deletion ([measurement 2](#measurements)).

| Lost option                                                                                                                       | Why                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| The scratch folder                                                                                                                | Lost with the worktree, and absent on another machine ([measurement 1](#measurements))                      |
| The card                                                                                                                          | A card holds why and what, never how (`docs/ARCHITECTURE.md:52`), and each slice would write to the tracker |
| Kept in the repo after the merge, as OpenAI's team does ([OH e1](../../library/raw/2026-12-28-openai-harness-engineering.md#^e1)) | It describes code that moves on, and the code is the source of truth here                                   |

**Keeping it current, and resuming.** `build` reads the plan again before each slice, not only after a restart. After a slice it ticks it, rewrites Now, and commits both together. A fresh context reads the plan, then the git log, then runs the tests, as the spec already says. At the start `build` merges the latest default branch and checks the plan still fits, because others may have merged since the review. Merging only before the pull request, as now, would show a clash after the work is done.

- Re-reading is the one upkeep step with measured support ([PC e7](../../library/raw/2026-12-28-plan-compliance-programming-agents.md#^e7)), though for a workflow prompt.
- _Beat:_ a separate progress file. Two files can disagree, and the plan already has Now.

**When the plan is wrong and nobody is there.** `build` decides and carries on:

- What the card's criteria say comes first, then the answers and decisions the user reviewed, then the rest of the plan, then its own judgment. Superpowers uses the same kind of order, with the spec above the plan ([SE e11](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e11)).
- It makes the smallest change that keeps to that order, strikes the old decision through with the reason and what it costs if wrong, and corrects the slices it affects.
- When a criterion can't be met as planned, it tries the plan's fallback, then another approach, even one that reverses a decision the user reviewed. What the plan lists under Left out and Left to you stays off limits.
- When no approach meets the criterion, it leaves out that slice and those that need it, and builds the rest. The criterion keeps its wording and goes under **Not done**.
- Steps that can't be undone stay with the user, as `build` already does.
- It stops early only when every way forward is a guess. It then opens the pull request with what works, or reports when nothing does.
- Every departure from the reviewed plan comes first under **Needs you**, then any recommended answer the user left. Decisions the user already reviewed aren't listed again.
- _Beat:_ stopping to ask, as `/build auto` does, because one early question would cost the night. The risk is work to redo, which the user sees listed.

**Who executes.** `build`, in one session. The plan takes the place of the spec, so no second one is written. `build` looks for it on the card's branch, or takes a path or branch when there is no card.

- _Beat:_ a new executing skill, which would duplicate `build`'s tests, validation and shipping.
- _Beat:_ a fresh subagent per slice. It keeps contexts clean, but each re-reads the code ([SE e1](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e1)), and `docs/DESIGN.md` has one agent do the work. Superpowers itself warns that late tasks suffer on long plans in one session ([SE e20](../../library/raw/2026-12-28-superpowers-executing-plans-skill.md#^e20)), so this is the first thing to revisit if long runs fade.
- `qa` still checks once at the end. It gets the card and, from the plan as reviewed, For you, Constraints and Criteria: what the user agreed to, without the approach or the later notes. When `qa` reports a departure, `build` makes sure it is under **Needs you**. _Beat:_ the card alone, which would leave `qa` unaware of the user's answers, and `qa` after every slice, whose job each slice's own check does for less.

**Review before the user sees it.** One round by the `reviewer` agent. It reads the plan as the builder who can't ask anyone, and lists:

- each question whose wrong guess would matter;
- inputs and failures the card implies but no slice covers;
- criteria without a slice, or with a check that would pass today;
- slices that rely on something no earlier slice provides;
- anything the plan could lose.

`plan` fixes what holds up. _Beat:_ a review loop, which Superpowers measured as slower with no gain ([SR e2](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e2)), and no review at all. That measurement also counts against a single round. It is kept because it asks for missing decisions rather than a quality score, as Superpowers' own builder check does ([SB e5](../../library/raw/2026-12-28-superpowers-brainstorming-skill.md#^e5)), and it should go if smoke runs show it finds nothing.

**The user's fixes.** They go into the same file, in a commit of their own, and `plan` reports what changed and what it affected. The reviewer doesn't run again. _Beat:_ a new plan per round, which makes the user read everything twice.

**One pull request.** Yes: one card is one pull request (`docs/BOARD.md`), and one review is what the user asked for. To keep a large one readable:

- Commits follow the slices, with mechanical changes such as renames in commits of their own.
- **What changes** opens with a reading guide: each slice in order, its commits, and which ones need a careful look.
- The plan gives the expected size, so the user can choose `split` before any code exists.
- The largest pull request merged here so far changed 686 lines ([measurement 4](#measurements)), so this is untested at the size of a night's work.
- _Beat:_ stacked pull requests, which bring back several reviews. The branch can still be cut up afterwards: Pocock asked an agent to do that with one of about 21,000 lines ([PF e5](../../library/raw/2026-12-28-aihero-21000-line-feature-walkthrough.md#^e5), [e6](../../library/raw/2026-12-28-aihero-21000-line-feature-walkthrough.md#^e6)). He says of one big branch that "there is no good answer to that yet" ([PA e4](../../library/raw/2026-12-28-aihero-skills-v13-announcement.md#^e4)), so this part of the design has the least support.

### Fit with the repo's rules

| Rule                                                                               | Fit                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A plan is never held for sign-off before the skill acts on it (`docs/DESIGN.md:9`) | Holds. `plan` finishes and reports, as `shape` does with a card. `build` still never waits, with or without a plan. One sentence should say so, because the wording invites the question. It is not a fourth exception |
| No ledgers or checkpoints (`docs/DESIGN.md:27`)                                    | Holds, narrowly. One file, no counters or stages. For you, Constraints, Preflight and Tried are new sections, and each slice gains a check. Tried is the closest to a ledger; it is a few lines, and the first to cut  |
| One agent does the work; one review, then ship                                     | Holds                                                                                                                                                                                                                  |
| A card holds why and what, never how (`docs/ARCHITECTURE.md:52`)                   | Holds. The card gets a link to the plan                                                                                                                                                                                |
| The spec is never committed (`build/SKILL.md:20`, `references/spec.md:3`)          | **Must change:** a plan is committed on its branch and removed before the pull request. A spec `build` writes for itself stays in the scratch folder                                                                   |
| Only work that ends in a pull request gets a branch and commits (`AGENTS.md`)      | **Must change:** name a plan as the start of such work                                                                                                                                                                 |
| Every entry under Decisions goes under **Needs you** (`references/spec.md:47`)     | **Must change:** for a planned build, only what the user hasn't reviewed                                                                                                                                               |
| `qa` gets the card and none of the builder's reasoning (`build/SKILL.md:37`)       | **Must change:** it also gets the parts of the plan the user agreed to                                                                                                                                                 |
| Several outcomes go to `split` (`shape/SKILL.md:29`)                               | **Must change:** unless the user asks to keep the work whole                                                                                                                                                           |
| `reviewer` is dispatched by `shape`, `split` and `spike` (`docs/ARCHITECTURE.md`)  | **Must change:** add `plan`                                                                                                                                                                                            |
| Every skill has a smoke case (`docs/VALIDATION.md`)                                | **Must change:** see below                                                                                                                                                                                             |

### For the feature card

Behaviour the card can turn into criteria:

- Asked to plan a card, the run ends with a plan on the card's branch, a link to it on the card, and no product code.
- The plan opens with a part for the user that fits one screen and gives a recommended answer to every question.
- Every criterion on the card appears in the plan word for word, with its proof, and is covered by a slice.
- Asked for a change, `plan` updates the same file and reports what changed.
- Asked to plan a change that is one slice, the run writes no plan and names `build`.
- Asked to plan a described change without a card, the run ends with a plan on a branch named after the change.
- `build` on a planned card builds from that plan and writes no second spec.
- A session restarted halfway carries on from the first unfinished slice.
- When a planned approach can't work, the run still ends in a pull request that names the change first under **Needs you**.
- When one criterion can't be met, the slices that don't depend on it are still built.
- The pull request has a reading guide by slice, and its final diff has no plan file.
- Asked to keep a large request whole, `shape` files one card.

Three smoke cases would cover most of it: planning a card, building from a plan with a false assumption in it, and resuming a half-built plan. The change touches `plan`, `build` and `shape`, but it is one outcome. `plan` leaves the card's status alone, and `build` starts the card as it does now.

`plan`'s report should end with the line that starts the build, and say that an unattended run needs auto mode and an open session.

## Measurements

**1. A plan in the scratch folder doesn't survive a clone or a removed worktree; a committed one does.** Run as `bash .tmp/spike/worktree.sh`:

```bash
set -eu
d=$(mktemp -d); cd "$d"
git init -q -b master origin-src && cd origin-src
git config user.name t; git config user.email t@example.invalid
echo '/.tmp/' > .gitignore; echo '.worktrees/' >> .gitignore
git add .gitignore; git commit -qm init
git worktree add -q .worktrees/feat/x -b feat/x
mkdir -p .worktrees/feat/x/.tmp .worktrees/feat/x/docs/plans
echo scratch > .worktrees/feat/x/.tmp/spec.md
echo plan > .worktrees/feat/x/docs/plans/x.md
git -C .worktrees/feat/x add docs/plans/x.md; git -C .worktrees/feat/x commit -qm plan
echo "status seen by git: [$(git -C .worktrees/feat/x status --porcelain)]"
git clone -q --branch feat/x . "$d/other-machine"
for f in .tmp/spec.md docs/plans/x.md; do test -e "$d/other-machine/$f" && echo "clone: $f present" || echo "clone: $f absent"; done
git worktree remove .worktrees/feat/x && echo "worktree remove without --force: exit 0"
git worktree add -q .worktrees/feat/x feat/x
for f in .tmp/spec.md docs/plans/x.md; do test -e ".worktrees/feat/x/$f" && echo "re-added: $f present" || echo "re-added: $f absent"; done
rm -rf "$d"
```

Output:

```text
status seen by git: []
clone: .tmp/spec.md absent
clone: docs/plans/x.md present
worktree remove without --force: exit 0
re-added: .tmp/spec.md absent
re-added: docs/plans/x.md present
```

Value: git reports nothing unsaved, removes the worktree without `--force`, and the scratch copy is gone. `cleanup` removes only the workspaces of merged pull requests, so this is a risk from other removals, not from that skill.

**2. A pull request's earlier commits stay readable after a squash merge and the branch's deletion.** Pull request #23 is merged:

```bash
api() { gh api "$@" 2>/dev/null; }
pr=repos/ca77y/sloptimizer/pulls/23
first=$(api $pr/commits --jq '.[0].sha'); head=$(api $pr --jq .head.sha); ref=$(api $pr --jq .head.ref)
echo "merged: $(api $pr --jq .merged)"
[ "$first" != "$head" ] && echo "first commit differs from head"
echo "head branch on origin: [$(git ls-remote --heads origin "$ref")]"
for c in "$first" "$head"; do echo "compared with master: $(api "repos/ca77y/sloptimizer/compare/master...$c" --jq .status)"; done
api "repos/ca77y/sloptimizer/contents/README.md?ref=$first" --jq '"README.md at first commit: \(.size) bytes"'
```

Output:

```text
merged: true
first commit differs from head
head branch on origin: []
compared with master: diverged
compared with master: diverged
README.md at first commit: 2232 bytes
```

Value: the branch is gone and neither commit is on `master`, but files at the first commit can still be read. This is one pull request, checked the day it merged.

**3. `build` is small enough to come back whole after a compaction.**

```bash
wc -w plugins/slopmaxx/skills/build/SKILL.md; wc -c plugins/slopmaxx/skills/build/SKILL.md
```

Output:

```text
    1082 plugins/slopmaxx/skills/build/SKILL.md
    6154 plugins/slopmaxx/skills/build/SKILL.md
```

Value: 1,082 words. The limit is in tokens, which were not counted; 5,000 tokens would need more than four per word.

**4. The largest merged pull request in this repo changed 686 lines.**

```bash
gh pr list --repo ca77y/sloptimizer --state merged --limit 100 --json additions,deletions,changedFiles --jq '[.[]|.additions+.deletions]|sort|"merged PRs \(length), changed lines median \(.[length/2|floor]), max \(.[-1])"'
```

Output:

```text
merged PRs 25, changed lines median 143, max 686
```

Value: there is no experience here with a pull request the size an overnight run could produce.

**Systems touched:** GitHub, read only: this repo's pull requests, commit comparisons, one file and its branch list. The other measurements read this workspace or ran in a temporary folder.

## Options and trade-offs

The Design section gives each choice with the option it beat. Two whole designs were left aside there, and this is when they would hold:

- **`plan` with an orchestrator and a subagent per slice.** Costs the most tokens and process. Holds if single sessions are shown to fade on long plans.
- **`split`, then a build per card.** Already there. Costs the user several reviews. Holds when the parts are worth having alone.

## Unknowns

- **Whether a reviewed plan improves an overnight run.** No controlled comparison was found, and this spike ran none. Runs that call a model happen here only when the user asks.
- **How large a plan one session can carry.** Reports of 25-hour runs exist ([OL e8](../../library/raw/2026-12-28-openai-run-long-horizon-tasks-with-codex.md#^e8)), but on other models and setups.
- **Whether the single reviewer round pays for itself.** The nearest measurement says a loop doesn't ([SR e2](../../library/raw/2026-12-28-superpowers-release-notes-planning.md#^e2)).
- **Where a pull request gets too large to review.** The one large study shows a weak correlation and no threshold ([FP e2](../../library/raw/2026-12-28-failed-agentic-pull-requests.md#^e2)).
- **How long GitHub keeps the commits of a merged pull request readable.** Only one recent case was checked.
- **How `/goal` works together with a skill started by name.** The docs describe each alone. The combination wasn't tried.
- **Whether pushing a plan's branch moves the Linear card.** The tracker's automation wasn't tested.

## Assumptions

- The card's question about `deliver`'s spec means `build`'s, since the user confirmed the renamed skills are the current state.
- An overnight run is one Claude Code session left open, on the user's machine or in the cloud, with permissions that need no answers.
- `docs/plans/` is fixed by the plugin, as `docs/spikes/` is, rather than declared in each project's `docs/GIT.md`.
- "Matt Pocock's skills" includes `to-tickets`, because `implement-spec` can't run without it.
- The sources were read on 2026-12-28 at the versions their notes name. The vendors' own measurements were not checked.
