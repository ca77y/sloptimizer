// Turns downloaded telemetry into facts: what the skills, agents and tools did in a window of time, what it cost, and
// where the user stepped in. It reads a folder laid out as the bucket is, `<host>/otel/` and `<host>/projects/`, and
// depends on nothing else, no clock and no network, so the same files and window always give the same facts.
//
// Each source gives what only it holds. The transcripts name every skill and agent and carry the prompts and errors.
// The otel logs count every model request, so they give each session's tokens and cost. The otel metrics give active
// time, and the cost under each skill, whose name the logs redact.

import { createReadStream, globSync, statSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline";

import { type Call, excerpt, type Prompt, Reader } from "./reader.ts";
import { expectedSkills } from "./triggers.ts";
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
    const expected = text.startsWith("<") ? [] : expectedSkills(text);
    const next = prompts[i + 1];
    const started = starts.some(
      (s) => s.session === session && s.at >= at && (!next || s.at < next.at) && expected.includes(s.skill),
    );
    if (expected.length === 0 || started) continue;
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

const pluginOf = (name: string): string[] => (name.includes(":") ? [name.slice(0, name.indexOf(":"))] : []);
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

/** The sessions a transcript was forked from. A fork starts with a copy of its source's records. */
async function forkSources(file: string): Promise<string[]> {
  const lines = createInterface({ input: createReadStream(file), crlfDelay: Infinity });
  for await (const line of lines) {
    if (!line.startsWith('{"type":"derived-from"')) continue;
    const { sessions } = JSON.parse(line) as { sessions?: { id: string | null; via: string }[] };
    const forked = (sessions ?? []).filter((s) => s.via === "fork").map((s) => s.id ?? "");
    if (forked.length > 0) return forked;
  }
  return [];
}

const idOf = (file: string): string => path.basename(file, ".jsonl");

/** The transcripts in reading order: each fork after its source, so a copied record counts for the original. */
async function readingOrder(files: string[]): Promise<string[]> {
  const sources = new Map<string, string[]>();
  for (const file of files) sources.set(idOf(file), await forkSources(file));
  const depth = (id: string, seen: string[]): number =>
    seen.includes(id) ? 0 : Math.max(0, ...(sources.get(id) ?? []).map((source) => 1 + depth(source, [...seen, id])));
  const depths = new Map(files.map((file) => [file, depth(idOf(file), [])]));
  return files.toSorted((a, b) => (depths.get(a) ?? 0) - (depths.get(b) ?? 0) || compare(a, b));
}

function finishSession(session: Session, starts: SkillStart[], runs: AgentRun[]): Session {
  const names = [...starts.map((s) => ({ ...s, name: s.skill })), ...runs.map((r) => ({ ...r, name: r.agent }))];
  const own = names.filter((n) => n.session === session.session).flatMap((n) => pluginOf(n.name));
  return { ...session, plugins: [...new Set(own)].toSorted(compare), costUsd: cents(session.costUsd) };
}

/** The facts for the files under a folder laid out as the bucket is, counting only what happened in the window. */
export async function telemetryFacts(folder: string, window: Window): Promise<Facts> {
  if (!statSync(folder).isDirectory()) throw new Error(`${folder} isn't a folder`);
  const find = (pattern: string): string[] => globSync(pattern, { cwd: folder }).toSorted(compare);
  const logs = find("*/otel/logs*.jsonl");
  const metrics = find("*/otel/metrics*.jsonl");
  const transcripts = find("*/projects/**/*.jsonl");

  const reader = new Reader(window);
  const ordered = await readingOrder(transcripts.map((f) => path.join(folder, f)));
  for (const file of ordered) {
    const project = path.relative(folder, file).split(path.sep)[2] ?? "";
    await reader.transcript(file, project);
  }
  for (const file of [...logs, ...metrics]) await reader.otel(path.join(folder, file));

  const counted = <T extends Event>(events: T[]): T[] => events.filter((e) => reader.inWindow(e.at)).toSorted(byTime);
  const starts = counted(reader.skillStarts);
  const runs = counted(reader.agentRuns);
  const errors = counted(reader.toolErrors);
  const prompts = counted(reader.prompts);
  for (const { session } of prompts) {
    const own = reader.sessions.get(session);
    if (own) own.prompts++;
  }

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
    tools: { totals: toolTotals(counted(reader.toolCalls), errors), errors },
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
