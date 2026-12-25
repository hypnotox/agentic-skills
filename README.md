# agentic-skills

Repository-agnostic engineering and creative skills and delegation roles for **Claude Code**, **Antigravity**, **Codex**, **omp**, and **OpenCode**. Every harness uses the committed files directly, with no `npm install`, generation, or build step.

## Installation

### Claude Code

```bash
claude plugin marketplace add hypnotox/agentic-skills
claude plugin install agentic-skills@agentic-skills
```

To update, refresh the marketplace first, or new commits are missed:

```bash
claude plugin marketplace update agentic-skills
claude plugin update agentic-skills@agentic-skills
```

To run from a local checkout:

```bash
claude --plugin-dir /absolute/path/to/agentic-skills
```

Role names are prefixed with `agentic-skills:`, for example `agentic-skills:agentic-reviewer`. `.claude-plugin/` omits `version` so that updates track Git commits.

### Antigravity

Antigravity loads [`plugin.json`](plugin.json) (Agent Plugins 1.0.0) natively and registers both [`skills/`](skills) and [`agents/`](agents). Install from a local checkout, and reinstall to update:

```bash
agy plugin install /absolute/path/to/agentic-skills
```

Or clone into the global plugins directory:

```bash
git clone https://github.com/hypnotox/agentic-skills.git ~/.gemini/config/plugins/agentic-skills
```

To update the clone:

```bash
git -C ~/.gemini/config/plugins/agentic-skills pull --ff-only
```

### Codex

Codex plugins can provide skills but cannot register agents, so install both parts.

Skills, through the native marketplace ([`plugin.json`](plugin.json) and [`.agents/plugins/marketplace.json`](.agents/plugins/marketplace.json)):

```bash
codex plugin marketplace add hypnotox/agentic-skills
codex plugin add agentic-skills@agentic-skills
```

Subagents, by cloning into the agents directory, where Codex finds the [`codex/agents/`](codex/agents) TOML roles:

```bash
git clone https://github.com/hypnotox/agentic-skills.git "${CODEX_HOME:-$HOME/.codex}/agents/agentic-skills"
```

To update, update both together so skills and roles match:

```bash
codex plugin marketplace upgrade agentic-skills
git -C "${CODEX_HOME:-$HOME/.codex}/agents/agentic-skills" pull --ff-only
```

When launching Codex subagents, select fresh, no-history context.

### omp (Oh My Pi)

`omp` reuses the Claude Code marketplace catalog and discovers [`skills/`](skills) and [`agents/`](agents) natively. Roles use unprefixed names, such as `agentic-reviewer`.

```bash
omp plugin marketplace add hypnotox/agentic-skills
omp plugin install agentic-skills@agentic-skills
```

To update, name the plugin; a bare `omp plugin upgrade` skips commits without a version bump:

```bash
omp plugin marketplace update agentic-skills
omp plugin upgrade agentic-skills@agentic-skills
```

To run from a local checkout, or link it persistently:

```bash
omp --plugin-dir /absolute/path/to/agentic-skills
omp plugin link /absolute/path/to/agentic-skills
```

### OpenCode

Requires OpenCode 2. The plugin entrypoint [`opencode/server.js`](opencode/server.js) registers every skill and every [`opencode/agents/`](opencode/agents) role as a subagent.

```bash
opencode plugin add git+https://github.com/hypnotox/agentic-skills.git
```

To update to the latest commit, which needs no version bump:

```bash
opencode plugin update git+https://github.com/hypnotox/agentic-skills.git
```

- Name the target when updating: a bare `opencode plugin update` wrongly reports "No plugin updates available". Repeating `plugin add`, with or without `plugin remove` first, keeps the installed commit.
- The first named update in a directory, including after a restart, can fail with "Plugin is not configured" because the background service has not loaded the plugin yet. Repeat the command after a moment.
- For a local checkout, add its path to `"plugins"` in `~/.config/opencode/opencode.json`, for example `"plugins": ["/absolute/path/to/agentic-skills"]`, and run `opencode reload` after changes.
- Your own skills and agents with the same IDs, such as links from a local checkout, take precedence over the plugin's. Remove them to get the plugin's versions.

## Skills

During a [brainstorm](skills/agentic-brainstorming/SKILL.md#guide-the-conversation), the agent keeps track of what you've agreed and brings open choices back into the conversation. When there's enough to move forward, it sums up the decisions and offers the next step or continues work you've already authorized.

For substantial work, the coordinating agent explains the current system, investigates uncertainties and compares approaches. Expect architecture and pseudocode for software, or a suitable outline or study for other media. The agent waits for [design agreement](skills/agentic-brainstorming/SKILL.md#agree-on-the-design) before starting or delegating implementation, then walks you through the result and key trade-offs at delivery. Routine edits, previously agreed designs and decisions you explicitly delegate can proceed directly.

When something unexpected happens, the agent investigates and applies a clear fix within the agreed scope. If the problem or the right response remains unclear, the agent brings you the evidence and a recommendation, and continues independent work.

| Skill | Focus |
|---|---|
| [`agentic-exploration`](skills/agentic-exploration/SKILL.md) | Orientation and bounded factual exploration |
| [`agentic-artifact-design`](skills/agentic-artifact-design/SKILL.md) | Purpose, form, and ownership of documents, agent guidance, and assets, plus defaults for every document and behavior-changing guidance edit |
| [`agentic-creative-design`](skills/agentic-creative-design/SKILL.md) | Visual composition, typography, and motion in actual presentation or playback |
| [`agentic-brainstorming`](skills/agentic-brainstorming/SKILL.md) | Open questions, alternatives, probes and agreement on substantial designs |
| [`agentic-code-design`](skills/agentic-code-design/SKILL.md) | Target structure for agreed behavior, plus code defaults for every code edit |
| [`agentic-tool-interface-design`](skills/agentic-tool-interface-design/SKILL.md) | How people, agents, and programs discover, invoke, and consume results from commands, scripts, and agent tools |
| [`agentic-debugging`](skills/agentic-debugging/SKILL.md) | Unexpected behavior or output in code or any other medium with an unknown cause |
| [`agentic-planning`](skills/agentic-planning/SKILL.md) | Proportionate sequencing for settled work |
| [`agentic-implementing`](skills/agentic-implementing/SKILL.md) | Implementation and verification |
| [`agentic-reviewing`](skills/agentic-reviewing/SKILL.md) | When independent review is required, shared review method, reviewer selection, and follow-up routing |

## Delegated roles

Launch roles in fresh conversations and give each a self-contained brief. Write `none` when no task-specific constraints apply. For independent review, follow [the launch and fallback rules](skills/agentic-reviewing/SKILL.md#delegate-required-independent-review). Explorer, ideator, challenger, and all reviewers are report-only.

| Role | Required brief |
|---|---|
| [`agentic-explorer`](agents/explorer.md) | question; evidence boundary; applicable task-specific constraints or `none` |
| [`agentic-ideator`](agents/ideator.md) | problem or initial goal; known constraints; evidence boundary; applicable task-specific constraints or `none` |
| [`agentic-challenger`](agents/challenger.md) | goal; proposed direction, design, or decision record; acceptance criteria (if defined); settled constraints; evidence boundary; applicable task-specific constraints or `none` |
| [`agentic-implementer`](agents/implementer.md) | goal; settled constraints; write boundary; applicable task-specific constraints or `none`; acceptance checks |
| [`agentic-reviewer`](agents/reviewer.md) | review brief with `focus` lens(es) (`implementation`, `code-design`, `plan`, `instruction`, `artifact`, or `retrospective`, which requires available work history and gaps) |
| [`agentic-creative-reviewer`](agents/creative-reviewer.md) | review brief with domain(s) (visual composition, typography, or motion) |

A review brief is defined in [`agentic-reviewing`](skills/agentic-reviewing/SKILL.md#establish-the-review-brief).

## Development

Work from a Git checkout of [the repository](https://github.com/hypnotox/agentic-skills). The npm package omits the development sources and lockfile. Use `npm ci` to install the locked development dependencies. `npm run check` also needs current Node.js and npm, plus the `claude` and `agy` CLIs.

Generated files, from [`scripts/generate-agents.ts`](https://github.com/hypnotox/agentic-skills/blob/main/scripts/generate-agents.ts):

- the reviewer Markdown files in `agents/`, from [`templates/reviewers/`](https://github.com/hypnotox/agentic-skills/tree/main/templates/reviewers) and the `## Review`, `## Report`, and (where referenced) `## Focus lenses` sections of [`agentic-reviewing`](skills/agentic-reviewing/SKILL.md);
- all TOML roles in `codex/agents/` and OpenCode subagents in `opencode/agents/`, from the Markdown roles in `agents/`.

The other roles in `agents/` (`explorer.md`, `ideator.md`, `challenger.md`, `implementer.md`) are handwritten. After editing any source, regenerate and run all checks:

```bash
npm ci
npm run generate
npm run check
npm pack --dry-run
```

## License and provenance

[`AGPL-3.0-only`](LICENSE). Adapted from [`hypnotox/agentic-workflows`](https://github.com/hypnotox/agentic-workflows); see [`NOTICE`](NOTICE).

The methods expand principles from [`agentic-doctrine`](https://github.com/hypnotox/agentic-doctrine) into self-contained skills and focused reviewer criteria.
