# agentic-skills

Repository-agnostic engineering and creative skills and delegation roles for **Claude Code**, **Antigravity**, **Codex**, **omp**, and **OpenCode**. All harnesses share the same [`skills/`](skills) Markdown; Claude Code, Antigravity, and omp consume [`agents/`](agents) natively, while Codex uses committed [`codex/agents/`](codex/agents) TOML files and OpenCode uses committed [`opencode/agents/`](opencode/agents) Markdown subagents.

## Skills

| Skill | Focus |
|---|---|
| [`agentic-exploration`](skills/agentic-exploration/SKILL.md) | Orientation and bounded factual exploration |
| [`agentic-artifact-design`](skills/agentic-artifact-design/SKILL.md) | Purpose, form, and ownership of documents, agent guidance, and assets, plus defaults for every document and behavior-changing guidance edit |
| [`agentic-creative-design`](skills/agentic-creative-design/SKILL.md) | Visual composition, typography, and motion in actual presentation or playback |
| [`agentic-brainstorming`](skills/agentic-brainstorming/SKILL.md) | Material outcome or system direction choices |
| [`agentic-code-design`](skills/agentic-code-design/SKILL.md) | Target structure for agreed behavior, plus code defaults for every code edit |
| [`agentic-debugging`](skills/agentic-debugging/SKILL.md) | Unexpected behavior or output in code or any other medium with an unknown cause |
| [`agentic-planning`](skills/agentic-planning/SKILL.md) | Proportionate sequencing for settled work |
| [`agentic-implementing`](skills/agentic-implementing/SKILL.md) | Implementation and verification |
| [`agentic-reviewing`](skills/agentic-reviewing/SKILL.md) | When independent review is warranted, shared review method, specialist selection, and follow-up routing |

Brainstorming, code design, planning, implementation, artifact design, and creative design own their review checkpoints; [`agentic-reviewing`](skills/agentic-reviewing/SKILL.md) owns the shared review trigger, method, reuse rules, specialist selection, and follow-up routing. Applicable workflow instructions authorize the coordinating agent to delegate required reviews and optional exploration or implementation within task scope, permissions, and child-role boundaries without a separate operator request.

## Delegated roles

Start each child in a fresh conversation, without inheriting the parent transcript or its loaded guidance. Supply a self-contained brief with the outcome, task boundary, relevant settled decisions, and any specialized criteria the child needs (write `none` explicitly when no task-specific constraints apply). Role and brief boundaries outrank loaded skills. Explorer, premise-checker, and all reviewers are report-only by prompt contract; harness permissions remain authoritative.

| Role | Required brief |
|---|---|
| [`agentic-explorer`](agents/explorer.md) | question; evidence boundary; applicable task-specific constraints or `none` |
| [`agentic-premise-checker`](agents/premise-checker.md) | intended outcome; proposed direction; settled constraints; evidence boundary; applicable task-specific constraints or `none` |
| [`agentic-implementer`](agents/implementer.md) | outcome; settled constraints; write boundary; applicable task-specific constraints or `none`; acceptance checks |
| [`agentic-implementation-reviewer`](agents/implementation-reviewer.md) | review brief |
| [`agentic-code-design-reviewer`](agents/code-design-reviewer.md) | review brief |
| [`agentic-plan-reviewer`](agents/plan-reviewer.md) | review brief |
| [`agentic-instruction-reviewer`](agents/instruction-reviewer.md) | review brief |
| [`agentic-artifact-reviewer`](agents/artifact-reviewer.md) | review brief |
| [`agentic-creative-reviewer`](agents/creative-reviewer.md) | review brief |
| [`agentic-retrospective-reviewer`](agents/retrospective-reviewer.md) | review brief; available work history, with gaps identified |

## Installation

All harnesses consume the committed files directly—no `npm install`, generation, or build step is required.

### Claude Code

```bash
claude plugin marketplace add hypnotox/agentic-skills
claude plugin install agentic-skills@agentic-skills

# Update (refresh the marketplace first, or new commits are missed)
claude plugin marketplace update agentic-skills
claude plugin update agentic-skills@agentic-skills

# Local checkout
claude --plugin-dir /absolute/path/to/agentic-skills
```

`.claude-plugin/` intentionally omits `version` so Claude Code tracks Git commits. Role names are prefixed with `agentic-skills:` (for example `agentic-skills:agentic-implementation-reviewer`).

### Antigravity

Antigravity discovers [`plugin.json`](plugin.json), [`skills/`](skills), and [`agents/`](agents) natively:

```bash
# Local checkout
agy plugin install /absolute/path/to/agentic-skills

# Or clone directly into global plugins
git clone https://github.com/hypnotox/agentic-skills.git ~/.gemini/config/plugins/agentic-skills
```

To update a cloned checkout, run `git -C ~/.gemini/config/plugins/agentic-skills pull --ff-only` (or reinstall from your local checkout). Note: [`plugin.json`](plugin.json) targets Agent Plugins 1.0.0; when Antigravity loads it as a native plugin, both skills and agents are registered.

### Codex

Codex plugins can provide skills but cannot register agents. Install the skills through the native marketplace ([`plugin.json`](plugin.json) + [`.agents/plugins/marketplace.json`](.agents/plugins/marketplace.json)) and clone the repository into the agents directory, where Codex finds the named [`codex/agents`](codex/agents) TOML subagents but not the skills:

```bash
codex plugin marketplace add hypnotox/agentic-skills
codex plugin add agentic-skills@agentic-skills
git clone https://github.com/hypnotox/agentic-skills.git "${CODEX_HOME:-$HOME/.codex}/agents/agentic-skills"

# Update both together so skills and roles match
codex plugin marketplace upgrade agentic-skills
git -C "${CODEX_HOME:-$HOME/.codex}/agents/agentic-skills" pull --ff-only
```

When launching Codex subagents, explicitly select fresh/no-history context.

### omp (Oh My Pi)

`omp` reuses the Claude-compatible marketplace catalog and discovers [`skills/`](skills) and [`agents/`](agents) natively (roles use unprefixed names such as `agentic-implementation-reviewer`):

```bash
omp plugin marketplace add hypnotox/agentic-skills
omp plugin install agentic-skills@agentic-skills

# Update (name the plugin; a bare `omp plugin upgrade` skips commits without a version bump)
omp plugin marketplace update agentic-skills
omp plugin upgrade agentic-skills@agentic-skills

# Local checkout
omp --plugin-dir /absolute/path/to/agentic-skills
# or persistent link: omp plugin link /absolute/path/to/agentic-skills
```

### OpenCode

Install the package as an OpenCode plugin; its entrypoint [`opencode/server.js`](opencode/server.js) registers every skill and every [`opencode/agents/`](opencode/agents) role as a subagent:

```bash
opencode plugin add git+https://github.com/hypnotox/agentic-skills.git

# Update to the latest commit (needs no version bump)
opencode plugin update git+https://github.com/hypnotox/agentic-skills.git

# Local checkout: instead add its path to "plugins" in ~/.config/opencode/opencode.json,
# and run `opencode reload` after changes
#   "plugins": ["/absolute/path/to/agentic-skills"]
```

Name the target when updating. The first time the background service sees the current directory, including after a restart, it has not loaded the plugin yet: the named form then fails with "Plugin is not configured" and works when repeated after a moment, while a bare `opencode plugin update` wrongly reports "No plugin updates available". Repeating `plugin add`, with or without `plugin remove` first, keeps the installed commit.

Your own skills and agents with the same IDs, such as links from a local checkout, take precedence over the plugin's, and each appears once. Remove such links to get the plugin's versions.

## Development

The reviewer Markdown files in [`agents/`](agents), all TOML files in [`codex/agents/`](codex/agents), and all OpenCode subagents in [`opencode/agents/`](opencode/agents) are generated by [`scripts/generate-agents.ts`](scripts/generate-agents.ts) from:

- [`templates/reviewers/template.md`](templates/reviewers/template.md) (shared reviewer boundary and 4 composition slots: `introduction`, `review`, `focus`, `report`),
- [`templates/reviewers/roles/`](templates/reviewers/roles) (each reviewer's frontmatter, intro, and `## Focus`),
- [`skills/agentic-reviewing/SKILL.md`](skills/agentic-reviewing/SKILL.md) (`## Review` and `## Report`; selection, delegation, and follow-up routing stay in the skill), and
- handwritten roles in [`agents/`](agents) (`explorer.md`, `premise-checker.md`, `implementer.md`).

After editing sources, regenerate and run all checks (requires current Node, npm, Claude Code, and Antigravity CLI):

```bash
npm install
npm run generate
npm run check
npm pack --dry-run
```

## License and provenance

[`AGPL-3.0-only`](LICENSE). Adapted from [`hypnotox/agentic-workflows`](https://github.com/hypnotox/agentic-workflows); see [`NOTICE`](NOTICE).

The methods expand principles from [`agentic-doctrine`](https://github.com/hypnotox/agentic-doctrine) into self-contained skills and focused reviewer criteria.
