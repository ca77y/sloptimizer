// Wording rules over what the user typed: which skill a plain request should have started, and which prompts read as a
// correction. They are cheap and approximate on purpose. A match is a candidate to read in its session, not a finding.

/** For each skill the model can start by itself, the plain wording that should start it. */
const REQUESTS: Record<string, RegExp[]> = {
  "gslop:agy-review": [
    /\b(?:agy|antigravity|gemini)\s.{0,40}\breview|\breview\s.{0,40}\b(?:agy|antigravity|gemini)\b/i,
  ],
  "slopmaxx:ask": [/\b(?:ask|check|search) (?:our |the )?library\b|\blibrary says?\b/i],
  "slopmaxx:bugfix": [/\bfix\s.{0,40}\bbugs?\b/i],
  "slopmaxx:build": [/\b(?:build|implement)\s.{0,40}\b(?:card|issue|story|ticket|[a-z]{2,5}-\d+)\b/i],
  "slopmaxx:cleanup": [/\bclean(?: ?up)?\s.{0,40}\b(?:branch|leftover|merged|workspace|worktree)/i],
  "slopmaxx:deliver": [
    /\b(?:deliver|deploy|merge|ship) (?:#?\d+|it)\b/i,
    /\b(?:deliver|deploy|merge|ship)\s.{0,40}\b(?:pr|pull request|[a-z]{2,5}-\d+)\b/i,
    /\b(?:go|walk me) through\s.{0,40}\b(?:needs you|not done|open points|pr|pull request)\b/i,
  ],
  "slopmaxx:fold": [/\b(?:clear out|consolidate|fold)\s.{0,40}\b(?:plans?|specs?)\b/i],
  "slopmaxx:plan": [
    /^(?:can you |let'?s |please )?plan\b/i,
    /\b(?:change|draft|make|update|write) (?:a|the|this) (?:\w+ )?plan\b/i,
  ],
  "slopmaxx:release": [
    /^(?:can you |let'?s |please )?release\b/i,
    /\b(?:cut|do|make|publish|ship)\s.{0,20}\b(?:release|version)\b/i,
    /\bship (?:what|everything)\b/i,
  ],
  "slopmaxx:research": [/^(?:can you |let'?s |please )?research\b/i],
  "slopmaxx:shape": [/\b(?:add|create|file|open|reshape|write)\s.{0,40}\b(?:cards?|issues?|tickets?)\b/i],
  "slopmaxx:spike": [/(?:^|\b(?:do|run|start) (?:a|the|this) )spike\b/i],
  "slopmaxx:split": [/\bsplit\s.{0,40}\b(?:cards?|issues?|tickets?)\b/i],
  "slopmaxx:verify": [
    /\bverify\s.{0,40}\b(?:cards?|delivered|merged|production|shipped|[a-z]{2,5}-\d+)\b/i,
    /\bworks? in (?:production|real use)\b/i,
  ],
};

/** Text that opens with a tag was wrapped by a client, so its wording isn't only the user's. */
const isWrapped = (prompt: string): boolean => prompt.startsWith("<");

export const EXPECTED_SKILLS = Object.keys(REQUESTS);

const CORRECTIONS = [
  /^(?:no|nope|stop|wrong)\b/i,
  /\bno,? (?:it|that|this|you)\b/i,
  /\b(?:it'?s|that'?s|this is) (?:not (?:right|what)|wrong)\b/i,
  /\bi (?:already )?(?:asked|meant|said|told)\b/i,
  /\b(?:redo|revert|undo)\b/i,
  /\bwhy (?:are|did|didn'?t) you\b/i,
  /\byou (?:didn'?t|forgot|missed|should have|were supposed)\b/i,
];

/** The skills whose wording a prompt matches. */
export const expectedSkills = (prompt: string): string[] =>
  isWrapped(prompt) ? [] : EXPECTED_SKILLS.filter((skill) => REQUESTS[skill]?.some((wording) => wording.test(prompt)));

export const readsAsCorrection = (prompt: string): boolean =>
  !isWrapped(prompt) && CORRECTIONS.some((wording) => wording.test(prompt));
