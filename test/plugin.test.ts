// The structure of each plugin as it ships: its skills and agents are named after their files, everything they name
// exists, and nothing is left unused. What a skill or agent says is judged by running it, never here.

import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";

import { agents, exists, frontmatter, list, plugins, read, ROOT, skills, text } from "./repo.ts";

/** The skills Claude Code itself ships, which a plugin's skill may name without holding them. */
const BUNDLED_SKILLS = new Set(["simplify"]);

/** Every file below a folder, as paths relative to it. */
const files = (rel: string): string[] =>
  readdirSync(path.join(ROOT, rel), { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => path.relative(path.join(ROOT, rel), path.join(f.parentPath, f.name)));

/** The paths under `references/`, `resources/` or `scripts/` that a text names, in prose or inside a command. */
const namedPaths = (md: string): string[] =>
  md
    .matchAll(/\b((?:references|resources|scripts)\/[\w./-]*\w)/g)
    .map((m) => m[1] ?? "")
    .toArray();

/** The names a text gives in backticks just before a word, as in "the `qa` agent". */
const namedBefore = (md: string, word: string): string[] =>
  md
    .matchAll(new RegExp(String.raw`\`([a-z][a-z-]*)\` ${word}\b`, "g"))
    .map((m) => m[1] ?? "")
    .toArray();

/** The `name` a skill or agent file gives in its frontmatter. */
const nameIn = (md: string): string => text(frontmatter(md).front, "name");

/** The tools an agent file names in its frontmatter under `tools` or `disallowedTools`, as a list or comma-separated. */
const toolsIn = (md: string, key: "tools" | "disallowedTools"): string[] => {
  const { front } = frontmatter(md);
  return [...list(front, key), ...text(front, key).split(",")].map((t) => t.trim()).filter(Boolean);
};

/** Whether an agent has a tool: a list of tools grants only those; without one, it has all but the withheld. */
const holds = (md: string, tool: string): boolean => {
  const tools = toolsIn(md, "tools");
  return tools.length > 0 ? tools.includes(tool) : !toolsIn(md, "disallowedTools").includes(tool);
};

for (const plugin of plugins()) {
  const root = `plugins/${plugin}`;
  const skillNames = skills(plugin);
  const agentNames = agents(plugin);
  const skillFile = (s: string): string => read(`${root}/skills/${s}/SKILL.md`);
  const agentFile = (a: string): string => read(`${root}/agents/${a}.md`);

  describe(`${plugin}'s skills and agents`, () => {
    test("each is named after its folder or file", () => {
      assert.ok(skillNames.length > 0);
      for (const s of skillNames) assert.equal(nameIn(skillFile(s)), s, s);
      for (const a of agentNames) assert.equal(nameIn(agentFile(a)), a, a);
    });

    test("every file, skill and agent a skill names exists", () => {
      for (const s of skillNames) {
        const body = skillFile(s);
        for (const rel of namedPaths(body)) assert.ok(exists(`${root}/skills/${s}/${rel}`), `${s} names ${rel}`);
        for (const a of namedBefore(body, "agent")) assert.ok(agentNames.includes(a), `${s} names the agent ${a}`);
        for (const n of namedBefore(body, "skill"))
          assert.ok(skillNames.includes(n) || BUNDLED_SKILLS.has(n), `${s} names the skill ${n}`);
      }
    });

    test("every file in a skill's folder is named by its SKILL.md, alone or through its folder", () => {
      for (const s of skillNames) {
        const named = namedPaths(skillFile(s));
        for (const file of files(`${root}/skills/${s}`)) {
          if (file === "SKILL.md") continue;
          assert.ok(
            named.some((n) => file === n || file.startsWith(`${n}/`)),
            `${s}/${file} is named nowhere in its SKILL.md`,
          );
        }
      }
    });

    test("the model can start every skill but bootstrap, and each description says when to use it", () => {
      for (const s of skillNames) {
        const { front } = frontmatter(skillFile(s));
        const userOnly = text(front, "disable-model-invocation") === "true";
        assert.equal(userOnly, s === "bootstrap", `${s}: disable-model-invocation`);
        assert.match(text(front, "description"), /\. Use when /, `${s}: description says when to use it`);
      }
    });

    test("every agent is named by a skill", () => {
      const all = skillNames.map((s) => skillFile(s)).join("\n");
      for (const a of agentNames) assert.ok(all.includes(`\`${a}\``), `no skill names the agent ${a}`);
    });

    test("each agent names the tools it has or the ones it lacks, never holds Agent or Skill, and runs on a known model tier", () => {
      for (const a of agentNames) {
        const md = agentFile(a);
        assert.ok(toolsIn(md, "tools").length > 0 || toolsIn(md, "disallowedTools").length > 0, `${a}: tools`);
        for (const tool of ["Agent", "Skill"]) assert.ok(!holds(md, tool), `${a} holds ${tool}`);
        const { front } = frontmatter(md);
        assert.match(text(front, "model"), /^(?:fable|opus|sonnet|haiku|inherit)$/, `${a}: model`);
      }
    });
  });
}

describe("slopmaxx's research agents", () => {
  for (const a of ["scout", "clerk"]) {
    test(`the ${a} has a shell`, () => {
      assert.ok(holds(read(`plugins/slopmaxx/agents/${a}.md`), "Bash"));
    });
  }
});
