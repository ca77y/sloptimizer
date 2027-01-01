// The shape of the facts file.

/** From one time up to, but not including, another. Both are ISO 8601 in UTC, so they compare as text. */
export interface Window {
  from: string;
  to: string;
}

export interface Tokens {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
}

export interface Event {
  at: string;
  session: string;
}

export interface SkillStart extends Event {
  skill: string;
  by: "user" | "model";
  /** The skill that was running when this one started. */
  during: string | null;
}

export interface AgentRun extends Event {
  agent: string;
  during: string | null;
}

export interface ToolError extends Event {
  /** The subagent the call was made in, or null in the main conversation. */
  agent: string | null;
  skill: string | null;
  tool: string;
  /** Refused by a permission rule or safety check, not by the user. */
  denied: boolean;
  /** How the same tool was next called, before the user's next prompt. */
  retry: "same input" | "changed input" | null;
  text: string;
}

/** The user stopped a turn, or rejected a tool call, which also stops the turn and counts once. */
export interface Interruption extends Event {
  skill: string | null;
  kind: "stopped" | "rejected tool";
  tool: string | null;
}

/** A prompt that may put Claude right: it follows an interruption, or is worded as a correction (triggers.ts). */
export interface Correction extends Event {
  skill: string | null;
  afterInterruption: boolean;
  worded: boolean;
  text: string;
}

/** A plain request whose wording matches a skill (triggers.ts), when no matching skill started before the next prompt. */
export interface MissedTrigger extends Event {
  expected: string[];
  during: string | null;
  /** The user's next prompt started one of the expected skills by its command. */
  startedByHand: boolean;
  text: string;
}

/** One session's own activity: records a fork copied from its source count for the source alone. */
export interface Session {
  session: string;
  project: string | null;
  first: string;
  last: string;
  /** This repo's plugins whose skills or agents ran in the session. */
  plugins: string[];
  /** What the user sent, commands and messages typed mid-turn included. */
  prompts: number;
  /** Model responses in the main conversation. */
  turns: number;
  subagentTurns: number;
  /** Every model request, background ones such as titles included. The tokens and cost are theirs. */
  requests: number;
  tokens: Tokens;
  costUsd: number;
  activeSeconds: { claude: number; user: number };
}

export interface Facts {
  window: Window;
  input: { logs: number; metrics: number; transcripts: number; malformedLines: number; copiedRecords: number };
  skills: { totals: { skill: string; byModel: number; byUser: number; sessions: number }[]; each: SkillStart[] };
  agents: { totals: { agent: string; runs: number; sessions: number }[]; each: AgentRun[] };
  tools: {
    totals: {
      tool: string;
      calls: number;
      errors: number;
      denied: number;
      retries: number;
      sameInputRetries: number;
    }[];
    errors: ToolError[];
  };
  interruptions: Interruption[];
  corrections: Correction[];
  sessions: Session[];
  skillCost: { skill: string | null; source: string; tokens: Tokens; costUsd: number }[];
  missedTriggers: MissedTrigger[];
}
