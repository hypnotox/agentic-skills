// OpenCode plugins have no manifest for skills or agents, so this module
// registers the committed files. It must stay plain JavaScript: OpenCode
// installs the package under node_modules, where Node does not strip types.
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * The part of OpenCode's plugin context this module uses.
 * @typedef {{ id: string, name: string, description: string, path: string, content: string }} Skill
 * @typedef {{ description?: string, mode: string, system?: string }} Agent
 * @typedef {{ add(skill: Skill): void }} SkillEditor
 * @typedef {{ update(id: string, change: (agent: Agent) => void): void }} AgentEditor
 * @typedef {{
 *   skill: { transform(change: (editor: SkillEditor) => void): Promise<unknown> },
 *   agent: { transform(change: (editor: AgentEditor) => void): Promise<unknown> },
 * }} Context
 */

/**
 * Reads this package's own files, whose descriptions are plain one-line YAML.
 * @param {URL} file
 */
function read(file) {
  const text = readFileSync(file, "utf8").replaceAll("\r\n", "\n");
  const [, description, content] = /** @type {string[]} */ (
    text.match(/^---\n(?:.*\n)*?description: (.*)\n(?:.*\n)*?---\n([\s\S]*)$/)
  );
  return { description, content: content.trim() };
}

const skillsRoot = new URL("../skills/", import.meta.url);
const skills = readdirSync(skillsRoot).map((id) => {
  const file = new URL(`${id}/SKILL.md`, skillsRoot);
  return { id, name: id, path: fileURLToPath(file), ...read(file) };
});

const agentsRoot = new URL("agents/", import.meta.url);
const agents = readdirSync(agentsRoot).map((name) => {
  const { description, content } = read(new URL(name, agentsRoot));
  return { id: name.replace(/\.md$/, ""), description, mode: "subagent", system: content };
});

export default {
  id: "agentic-skills",
  /** @param {Context} ctx */
  async setup(ctx) {
    // OpenCode applies the user's own skill and agent files after plugins, so
    // those override these entries instead of duplicating them, and it removes
    // both registrations when it unloads the plugin.
    await ctx.skill.transform((editor) => {
      for (const skill of skills) editor.add(skill);
    });
    await ctx.agent.transform((editor) => {
      for (const { id, ...role } of agents) {
        editor.update(id, (agent) => void Object.assign(agent, role));
      }
    });
  },
};
