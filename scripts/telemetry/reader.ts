// Reads session transcripts and otel files line by line, and collects the events the facts are made of.

import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

import { readsAsCorrection } from "./triggers.ts";
import type {
  AgentRun,
  Correction,
  Event,
  Facts,
  Interruption,
  Session,
  SkillStart,
  Tokens,
  ToolError,
  Window,
} from "./types.ts";

// The parts of the source records the facts use.

interface Block {
  type: string;
  text?: string;
  id?: string;
  name?: string;
  input?: { skill?: string; subagent_type?: string };
  tool_use_id?: string;
  is_error?: boolean;
  content?: unknown;
}

interface Row {
  type: string;
  uuid?: string;
  timestamp?: string;
  sessionId?: string;
  isMeta?: boolean;
  origin?: { kind?: string };
  attributionSkill?: string;
  attributionAgent?: string;
  message?: { id?: string; content: string | Block[] };
  attachment?: { type: string; commandMode?: string; origin?: { kind?: string }; prompt?: string | Block[] };
}

type Attributes = { key: string; value: Record<string, unknown> }[];

interface OtelLine {
  resourceLogs?: { scopeLogs: { logRecords: { timeUnixNano: string; attributes: Attributes }[] }[] }[];
  resourceMetrics?: {
    scopeMetrics: {
      metrics: { name: string; sum?: Sum }[];
    }[];
  }[];
}

interface Sum {
  aggregationTemporality: number;
  dataPoints: DataPoint[];
}

interface DataPoint {
  timeUnixNano: string;
  attributes: Attributes;
  asDouble?: number;
  asInt?: string;
}

export const excerpt = (text: string): string => text.replaceAll(/\s+/g, " ").trim().slice(0, 200);
const noTokens = (): Tokens => ({ input: 0, output: 0, cacheRead: 0, cacheWrite: 0 });

/** The value under a key, made and stored on first use. */
function entry<K, V>(map: Map<K, V>, key: K, make: () => V): V {
  const found = map.get(key);
  if (found !== undefined) return found;
  const made = make();
  map.set(key, made);
  return made;
}

function attributesOf(attributes: Attributes): Record<string, string> {
  return Object.fromEntries(attributes.map(({ key, value }) => [key, String(Object.values(value)[0])]));
}

const textOf = (content: string | Block[]): string =>
  typeof content === "string"
    ? content
    : content
        .filter((b) => b.type === "text")
        .map((b) => b.text ?? "")
        .join("\n");

const blocksOf = (row: Row): Block[] => (Array.isArray(row.message?.content) ? row.message.content : []);

const DENIED = /^Permission for this (?:action|command) was denied/;
const REJECTED = "The user doesn't want to proceed with this tool use";
const STOPPED = "[Request interrupted by user";
const COMMAND = /^<command-message>.*?<command-name>\/([^<]+)<\/command-name>/s;

/** What the user wrote, whether as its own turn or typed while Claude was working, or null for any other record. */
function promptOf(row: Row): string | null {
  if (row.type === "user" && !row.isMeta && row.origin?.kind === "human") return textOf(row.message?.content ?? "");
  const queued = row.attachment;
  const typed = queued?.type === "queued_command" && queued.commandMode === "prompt" && queued.origin?.kind === "human";
  return typed ? textOf(queued.prompt ?? "") : null;
}

export interface Prompt extends Event {
  text: string;
  /** The skill this prompt starts by its command, such as `/slopmaxx:deliver`. */
  command: string | null;
  during: string | null;
}

export interface Call extends Event {
  tool: string;
  input: string;
}

/** Where one transcript has got to while its records are read in order. */
interface Conversation {
  agent: string | null;
  skill: string | null;
  interrupted: boolean;
  rejected: boolean;
  /** Failed calls no later call has retried yet. */
  failed: { error: ToolError; input: string }[];
}

/** Reads the files one by one and keeps the events the facts are made of. */
export class Reader {
  readonly #seen = new Set<string>();
  readonly #calls = new Map<string, Call>();
  readonly #turns = new Set<string>();
  readonly window: { from: string; to: string };
  malformedLines = 0;
  copiedRecords = 0;
  readonly skillStarts: SkillStart[] = [];
  readonly agentRuns: AgentRun[] = [];
  readonly toolCalls: Call[] = [];
  readonly toolErrors: ToolError[] = [];
  readonly interruptions: Interruption[] = [];
  readonly corrections: Correction[] = [];
  readonly prompts: Prompt[] = [];
  readonly sessions = new Map<string, Session>();
  readonly skillCost = new Map<string, Facts["skillCost"][number]>();

  constructor(window: Window) {
    this.window = { from: window.from.toISOString(), to: window.to.toISOString() };
  }

  async #lines(file: string, take: (line: unknown) => void): Promise<void> {
    const lines = createInterface({ input: createReadStream(file), crlfDelay: Infinity });
    for await (const line of lines) {
      if (line === "") continue;
      let parsed: unknown;
      try {
        parsed = JSON.parse(line);
      } catch {
        this.malformedLines++;
        continue;
      }
      take(parsed);
    }
  }

  #session({ at, session }: Event, project: string | null = null): Session {
    const found = entry(this.sessions, session, () => ({
      session,
      project,
      first: at,
      last: at,
      plugins: [],
      prompts: 0,
      turns: 0,
      subagentTurns: 0,
      requests: 0,
      tokens: noTokens(),
      costUsd: 0,
      activeSeconds: { claude: 0, user: 0 },
    }));
    if (at < found.first) found.first = at;
    if (at > found.last) found.last = at;
    found.project ??= project;
    return found;
  }

  #assistant(row: Row, event: Event, conversation: Conversation, sub: boolean): void {
    conversation.skill = row.attributionSkill ?? null;
    conversation.agent = row.attributionAgent ?? null;
    conversation.rejected = false;
    const id = row.message?.id;
    // One response is written as several records, one per block.
    if (id && !this.#turns.has(id) && this.inWindow(event.at)) {
      this.#turns.add(id);
      this.#session(event)[sub ? "subagentTurns" : "turns"]++;
    }
    for (const block of blocksOf(row)) if (block.type === "tool_use") this.#call(block, event, conversation);
  }

  #call(block: Block, event: Event, conversation: Conversation): void {
    const call = { ...event, tool: block.name ?? "", input: JSON.stringify(block.input) };
    this.#calls.set(block.id ?? "", call);
    this.toolCalls.push(call);
    if (this.inWindow(event.at)) retry(conversation, call);
    const during = conversation.skill;
    if (call.tool === "Skill" && block.input?.skill)
      this.skillStarts.push({ ...event, skill: block.input.skill, by: "model", during });
    if (call.tool === "Agent")
      this.agentRuns.push({ ...event, agent: block.input?.subagent_type ?? "general-purpose", during });
  }

  #user(row: Row, event: Event, conversation: Conversation, sub: boolean): void {
    for (const block of blocksOf(row)) if (block.is_error) this.#error(block, event, conversation);
    if (sub) return;
    if (row.type === "user" && !row.origin && textOf(row.message?.content ?? "").startsWith(STOPPED)) {
      // Rejecting a tool also stops the turn; that is one interruption.
      if (!conversation.rejected)
        this.interruptions.push({ ...event, skill: conversation.skill, kind: "stopped", tool: null });
      conversation.interrupted = true;
      return;
    }
    const prompt = promptOf(row);
    if (prompt !== null) this.#prompt(prompt, event, conversation);
  }

  #error(block: Block, event: Event, conversation: Conversation): void {
    const call = this.#calls.get(block.tool_use_id ?? "");
    const tool = call?.tool ?? "unknown";
    const text = typeof block.content === "string" ? block.content : textOf((block.content ?? []) as Block[]);
    const { agent, skill } = conversation;
    if (text.startsWith(REJECTED)) {
      this.interruptions.push({ ...event, skill, kind: "rejected tool", tool });
      conversation.interrupted = true;
      conversation.rejected = true;
      return;
    }
    const denied = DENIED.test(text);
    const error: ToolError = { ...event, agent, skill, tool, denied, retry: null, text: excerpt(text) };
    this.toolErrors.push(error);
    conversation.failed.push({ error, input: call?.input ?? "" });
  }

  #prompt(text: string, event: Event, conversation: Conversation): void {
    const { skill, interrupted } = conversation;
    const command = COMMAND.exec(text)?.[1] ?? null;
    this.prompts.push({ ...event, text, command, during: skill });
    if (command) this.skillStarts.push({ ...event, skill: command, by: "user", during: null });
    // Text that opens with a tag was wrapped by a client, so its wording isn't only the user's.
    const worded = !text.startsWith("<") && readsAsCorrection(text);
    if (!command && (interrupted || worded))
      this.corrections.push({ ...event, skill, afterInterruption: interrupted, worded, text: excerpt(text) });
    conversation.interrupted = false;
    conversation.rejected = false;
    conversation.failed = [];
  }

  #otelLine(line: OtelLine): void {
    const scopes = (line.resourceLogs ?? []).flatMap((resource) => resource.scopeLogs);
    const records = scopes.flatMap((scope) => scope.logRecords);
    for (const { timeUnixNano, attributes } of records) this.#log(timeUnixNano, attributes);
    const metrics = (line.resourceMetrics ?? []).flatMap((resource) => resource.scopeMetrics.flatMap((s) => s.metrics));
    for (const { name, sum } of metrics) if (sum) this.#sum(name, sum);
  }

  #sum(name: string, { aggregationTemporality, dataPoints }: Sum): void {
    // Adding up is only right for increments, which is what Claude Code exports.
    if (aggregationTemporality !== 1) throw new Error(`${name} isn't exported as increments`);
    for (const point of dataPoints) this.#metric(name, point);
  }

  #log(nanoseconds: string, raw: Attributes): void {
    const at = timeOf(nanoseconds);
    if (!this.inWindow(at)) return;
    const a = attributesOf(raw);
    if (a["event.name"] !== "api_request" || !a["session.id"]) return;
    const session = this.#session({ at, session: a["session.id"] });
    session.requests++;
    session.tokens.input += Number(a["input_tokens"] ?? 0);
    session.tokens.output += Number(a["output_tokens"] ?? 0);
    session.tokens.cacheRead += Number(a["cache_read_tokens"] ?? 0);
    session.tokens.cacheWrite += Number(a["cache_creation_tokens"] ?? 0);
    session.costUsd += Number(a["cost_usd"] ?? 0);
  }

  #metric(name: string, point: DataPoint): void {
    const at = timeOf(point.timeUnixNano);
    if (!this.inWindow(at)) return;
    const a = attributesOf(point.attributes);
    const value = point.asDouble ?? Number(point.asInt ?? 0);
    if (name === "claude_code.active_time.total" && a["session.id"]) {
      this.#session({ at, session: a["session.id"] }).activeSeconds[a["type"] === "user" ? "user" : "claude"] += value;
      return;
    }
    if (name !== "claude_code.token.usage" && name !== "claude_code.cost.usage") return;
    const skill = a["skill.name"] ?? null;
    const source = a["query_source"] ?? "unknown";
    const cost = entry(this.skillCost, `${skill ?? ""} ${source}`, () => ({
      skill,
      source,
      tokens: noTokens(),
      costUsd: 0,
    }));
    if (name === "claude_code.cost.usage") cost.costUsd += value;
    else cost.tokens[a["type"] === "cacheCreation" ? "cacheWrite" : (a["type"] as keyof Tokens)] += value;
  }

  inWindow(at: string): boolean {
    return at >= this.window.from && at < this.window.to;
  }

  async transcript(file: string, project: string): Promise<void> {
    const conversation: Conversation = {
      agent: null,
      skill: null,
      interrupted: false,
      rejected: false,
      failed: [],
    };
    const sub = file.includes("/subagents/");
    await this.#lines(file, (line) => {
      const row = line as Row;
      // Records without a time are bookkeeping, or repeat whole requests; none is an event of its own.
      if (!row.uuid || !row.timestamp || !row.sessionId) return;
      const event = { at: row.timestamp, session: row.sessionId };
      if (this.#seen.has(row.uuid)) {
        if (this.inWindow(event.at)) this.copiedRecords++;
        return;
      }
      this.#seen.add(row.uuid);
      if (this.inWindow(event.at)) this.#session(event, project);
      if (row.type === "assistant") this.#assistant(row, event, conversation, sub);
      else this.#user(row, event, conversation, sub);
    });
  }

  async otel(file: string): Promise<void> {
    await this.#lines(file, (line) => {
      this.#otelLine(line as OtelLine);
    });
  }
}

const timeOf = (nanoseconds: string): string => new Date(Number(BigInt(nanoseconds) / 1_000_000n)).toISOString();

/** Marks the failed call that this one tries again: the one with the same input, or else the oldest of that tool. */
function retry(conversation: Conversation, call: Call): void {
  const candidates = conversation.failed.filter((f) => f.error.tool === call.tool);
  const same = candidates.find((f) => f.input === call.input);
  const retried = same ?? candidates[0];
  if (!retried) return;
  retried.error.retry = same ? "same input" : "changed input";
  conversation.failed = conversation.failed.filter((f) => f !== retried);
}
