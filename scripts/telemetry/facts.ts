// Turns downloaded telemetry into facts: what the skills, agents and tools did in a window of time, what it cost, and
// where the user stepped in. It reads a folder laid out as the bucket is, `<host>/otel/` and `<host>/projects/`, and
// depends on nothing else, no clock and no network, so the same files and window always give the same facts.
//
// Each source gives what only it holds. The transcripts name every skill and agent and carry the prompts and errors.
// The otel logs count every model request, so they give each session's tokens and cost. The otel metrics give active
// time, and the cost under each skill, whose name the logs redact.

import { globSync, statSync } from "node:fs";
import path from "node:path";

import { type Call, excerpt, forkSources, type Prompt, Reader } from "./reader.ts";
import { EXPECTED_SKILLS, expectedSkills } from "./triggers.ts";
import type { AgentRun, Event, Facts, MissedTrigger, Session, SkillStart, ToolError, Window } from "./types.ts";

/** Compares by code unit, so the order never depends on the machine's locale. */
const compare = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
const byKey = <T>([a]: [string, T], [b]: [string, T]): number => compare(a, b);
const byTime = (a: Event, b: Event): number => compare(a.at, b.at) || compare(a.session, b.session);
const cents = (usd: number): number => Math.round(usd * 1e6) / 1e6;

/**
 * The requests among one session's prompts, given in order, that match a skill when none of the matching skills
 * started before the next prompt.
 */
function missedIn(prompts: Prompt[], starts: SkillStart[]): MissedTrigger[] {
  const missed: MissedTrigger[] = [];
  for (const [i, { at, session, during, text }] of prompts.entries()) {
    const expected = expectedSkills(text);
    if (expected.length === 0) continue;
    const next = prompts[i + 1];
    const started = starts.some(
      (s) => s.session === session && s.at >= at && (!next || s.at < next.at) && expected.includes(s.skill),
    );
    if (started) continue;
    const startedByHand = next?.command != null && expected.includes(next.command);
    missed.push({ at, session, expected, during, startedByHand, text: excerpt(text) });
  }
  return missed;
}

function missedTriggers(prompts: Prompt[], starts: SkillStart[]): MissedTrigger[] {
  const sessions = Map.groupBy(prompts.toSorted(byTime), (p) => p.session);
  return sessions
    .values()
    .flatMap((own) => missedIn(own, starts))
    .toArray();
}

const pluginOf = (name: string): string => name.split(":", 1)[0] ?? "";
/** This repo's plugins. Each has a skill with a missed-trigger rule. */
const OWN_PLUGINS = new Set(EXPECTED_SKILLS.map((skill) => pluginOf(skill)));
const sessionsIn = (events: Event[]): number => new Set(events.map((e) => e.session)).size;

function totalsBy<T extends Event, R>(events: T[], name: (event: T) => string, total: (name: string, own: T[]) => R) {
  return [...Map.groupBy(events, name)].toSorted(byKey).map(([key, own]) => total(key, own));
}

function toolTotals(calls: Call[], errors: ToolError[]): Facts["tools"]["totals"] {
  const failed = Map.groupBy(errors, (e) => e.tool);
  const made = Map.groupBy(calls, (c) => c.tool);
  return [...new Set([...made.keys(), ...failed.keys()])].toSorted(compare).map((tool) => {
    const own = failed.get(tool) ?? [];
    return {
      tool,
      calls: made.get(tool)?.length ?? 0,
      errors: own.length,
      denied: own.filter((e) => e.denied).length,
      retries: own.filter((e) => e.retry !== null).length,
      sameInputRetries: own.filter((e) => e.retry === "same input").length,
    };
  });
}

interface Transcript {
  file: string;
  project: string;
  session: string;
  /** Whether it is a subagent's, inside its session. */
  sub: boolean;
}

/** Reads `<host>/projects/<project>/<session>.jsonl`, or a subagent's `<session>/subagents/…/agent-<id>.jsonl`. */
function transcriptAt(folder: string, relative: string): Transcript {
  const [project = "", session = "", ...rest] = relative.split(path.sep).slice(2);
  return {
    file: path.join(folder, relative),
    project,
    session: path.basename(session, ".jsonl"),
    sub: rest.length > 0,
  };
}

/** The transcripts in reading order: each fork after its source, so a copied record counts for the original. */
async function readingOrder(transcripts: Transcript[]): Promise<Transcript[]> {
  const sources = new Map<string, string[]>();
  for (const { file, session, sub } of transcripts) if (!sub) sources.set(session, await forkSources(file));
  const depth = (id: string, seen: string[]): number =>
    seen.includes(id) ? 0 : Math.max(0, ...(sources.get(id) ?? []).map((source) => 1 + depth(source, [...seen, id])));
  const depths = new Map(transcripts.map(({ session }) => [session, depth(session, [])]));
  return transcripts.toSorted(
    (a, b) => (depths.get(a.session) ?? 0) - (depths.get(b.session) ?? 0) || compare(a.file, b.file),
  );
}

function finishSession(session: Session, starts: SkillStart[], runs: AgentRun[]): Session {
  const mine = (event: Event): boolean => event.session === session.session;
  const ran = [
    ...starts.filter((s) => mine(s)).map((s) => s.skill),
    ...runs.filter((r) => mine(r)).map((r) => r.agent),
  ];
  const plugins = new Set(ran.map((name) => pluginOf(name))).intersection(OWN_PLUGINS);
  return { ...session, plugins: [...plugins].toSorted(compare), costUsd: cents(session.costUsd) };
}

/** The facts for the files under a folder laid out as the bucket is, counting only what happened in the window. */
export async function telemetryFacts(folder: string, window: Window): Promise<Facts> {
  if (!statSync(folder).isDirectory()) throw new Error(`${folder} isn't a folder`);
  const find = (pattern: string): string[] => globSync(pattern, { cwd: folder }).toSorted(compare);
  const logs = find("*/otel/logs*.jsonl");
  const metrics = find("*/otel/metrics*.jsonl");
  const transcripts = find("*/projects/**/*.jsonl");

  const reader = new Reader(window);
  const ordered = await readingOrder(transcripts.map((file) => transcriptAt(folder, file)));
  for (const { file, project, sub } of ordered) await reader.transcript(file, project, sub);
  for (const file of [...logs, ...metrics]) await reader.otel(path.join(folder, file));

  const counted = <T extends Event>(events: T[]): T[] => events.filter((e) => reader.inWindow(e.at)).toSorted(byTime);
  const starts = counted(reader.skillStarts);
  const runs = counted(reader.agentRuns);
  const errors = counted(reader.toolErrors);

  return {
    window: reader.window,
    input: {
      logs: logs.length,
      metrics: metrics.length,
      transcripts: transcripts.length,
      malformedLines: reader.malformedLines,
      copiedRecords: reader.copiedRecords,
    },
    skills: {
      totals: totalsBy(
        starts,
        (s) => s.skill,
        (skill, own) => ({
          skill,
          byModel: own.filter((s) => s.by === "model").length,
          byUser: own.filter((s) => s.by === "user").length,
          sessions: sessionsIn(own),
        }),
      ),
      each: starts,
    },
    agents: {
      totals: totalsBy(
        runs,
        (r) => r.agent,
        (agent, own) => ({ agent, runs: own.length, sessions: sessionsIn(own) }),
      ),
      each: runs,
    },
    tools: { totals: toolTotals(counted(reader.calls.values().toArray()), errors), errors },
    interruptions: counted(reader.interruptions),
    corrections: counted(reader.corrections),
    sessions: reader.sessions
      .values()
      .toArray()
      .toSorted((a, b) => compare(a.session, b.session))
      .map((session) => finishSession(session, starts, runs)),
    skillCost: [...reader.skillCost].toSorted(byKey).map(([, cost]) => ({ ...cost, costUsd: cents(cost.costUsd) })),
    missedTriggers: counted(missedTriggers(reader.prompts, reader.skillStarts)),
  };
}
