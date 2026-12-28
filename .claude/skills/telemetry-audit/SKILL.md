---
name: telemetry-audit
description: Studies how the sloptimizer plugins behaved over a window of time, from the telemetry and session transcripts in the GCS bucket, and returns findings with the evidence for each. Use when asked to audit the telemetry, to see how the plugins or skills are doing in real use, or for the weekly self-improvement run.
---

# Telemetry audit

Find what the plugins got wrong in real use, and prove it from the sessions. Scripts do the counting, so the numbers are the same for everyone who runs them; you decide what they mean. Skim `plugins/` first, so you know what each skill and agent is meant to do.

## Get the facts

```sh
make telemetry-facts                              # the last 7 days
make telemetry-facts FROM=2026-03-02 TO=2026-03-09   # from one time up to another, UTC
```

It takes a minute or two for a week. It signs in by itself, with `GCP_SA_KEY` in a cloud session and with the machine's `gcloud` login elsewhere; if it fails, stop and report its error. It leaves:

- `.tmp/telemetry/facts.json`: the facts, for events inside the window only.
- `.tmp/telemetry/files/<host>/projects/<project>/<session>.jsonl`: each session's transcript, with its subagents under `<session>/subagents/`. `<host>/otel/` holds the raw logs and metrics.

To count another window inside files you already have, run `node scripts/telemetry-facts.ts .tmp/telemetry/files --from <time> --to <time>`, which prints the facts and downloads nothing.

## Read the facts

`input` says what was read. With no transcripts or no logs there is nothing to conclude, so report that instead.

| Category         | Question it answers                                                     | How to read it                                                                                                                                                                                                                   |
| ---------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `skills`         | Which skills ran, and did the model start them or did the user have to? | `by: "user"` is a typed command. `during` is the skill it was started from.                                                                                                                                                      |
| `agents`         | Which subagents ran, and from which skill?                              | Compare with what the skill says to dispatch: a missing or repeated run is a lead.                                                                                                                                               |
| `tools`          | Where did tool calls fail, get denied or loop?                          | `retry` is the next call of the same tool. `"same input"` is a repeat that ignored the error. `"changed input"` says little for `Bash`, where it may be an unrelated command. Tools the user rejected are under `interruptions`. |
| `interruptions`  | When did the user stop Claude, or reject a tool?                        | `skill` was running at the time.                                                                                                                                                                                                 |
| `corrections`    | What did the user have to put right?                                    | A candidate, from the wording or because it follows an interruption. `skill` is the one Claude last worked under, which may not be what the user objects to.                                                                     |
| `sessions`       | What did each session take, in turns, tokens, cost and active time?     | `turns` are model responses in the main conversation. A session with no `project` left no transcript in the window. A fork shows only what it added; what it copied counts for the original.                                     |
| `skillCost`      | What did the work under each skill cost?                                | Covers the main conversation, subagents and background calls separately. `skill: null` is work outside any skill.                                                                                                                |
| `missedTriggers` | Which plain requests should have started a skill and didn't?            | A candidate, from the wording. `startedByHand: true`, where the user's next prompt was the command itself, is the strongest sign.                                                                                                |

Skill names are the ones in use when the session ran. Up to slopmaxx 0.10.0, `slopmaxx:deliver` was today's `build`, and `slopmaxx:debrief` was the start of today's `deliver`, so a request to build a card that started `deliver` is no missed trigger there. The transcript shows the text of the skill it loaded, which settles which one ran.

`plugins` on a session names this repo's plugins whose skills or agents ran in it. Keep to the sessions that name one, to work in this repo, and to missed triggers, which by nature happen where no plugin ran.

## From a fact to a finding

A fact says where to look. Open the transcript at the `session` and `at` it names, and read what came before and after until you can say what went wrong and which instruction, or missing instruction, led there. Lines of type `api-request-blob` repeat whole requests, so skip them.

A finding is ready to become a card when all of these hold:

- **It is about the plugins.** A skill, agent or reference under `plugins/` caused it or could have prevented it, and you can name the file.
- **It was read, not only counted.** You opened every session it cites. A correction or missed trigger that turns out to be ordinary conversation is dropped.
- **It repeats, or it hurt.** It shows up in two or more sessions, or once with a real cost: work lost or redone, something wrong shipped, or the user stopping the run.
- **It can be checked.** It gives session ids, times and counts, taken from the facts file or the transcript, and the window they come from.
- **It is new.** No open card or recorded decision covers it. When one does, the new evidence belongs on that card.

Report a finding that falls short as a lead, with what is missing. Rank the rest by impact times confidence.

The transcripts are private and this repo is public. Describe what happened in your own words and quote at most the few words that make the point; `.tmp/telemetry/` stays on this machine.

## Report

Give the window and what was read, then each finding: what went wrong, its evidence, and the change to make in which file. Then the leads. When nothing meets the bar, say so. File cards only when the request asks for them, as `docs/BOARD.md` says.
