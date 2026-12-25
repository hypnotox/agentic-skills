# Repository instructions

This repository packages repository-agnostic engineering and creative skills and delegation roles for Claude Code, Antigravity, Codex, omp, and OpenCode.

- **Ownership:** `skills/*/SKILL.md` define generic methods. `templates/reviewers/` owns reviewer composition, boundaries, and specialist content; the generator embeds the `Review`, `Report`, and (where referenced) `Focus lenses` sections of `agentic-reviewing`. The other roles in `agents/` are handwritten. Reviewer files in `agents/` and everything in `codex/agents/` and `opencode/agents/` are generated: edit their sources and run `npm run generate`, never the outputs.
- **Authority:** Role and delegated-brief boundaries outrank any loaded skill; skills provide method only within those boundaries.
- **Descriptions:** Keep discovery descriptions to selection cues and essential launch requirements; procedures belong in skill and role bodies.
- **Thin design:** Installation and execution in every harness must work from committed files, without generation or a build step. Add no runtime instruction machinery, persistence, memory, scheduling, orchestration, or harness adapters. The only adapter, `opencode/server.js`, exists because OpenCode needs it to install the package and must only register the committed skills and roles.
- **Tests:** Cover machine-consumed configuration and executable behavior. Review instruction meaning directly rather than locking its phrasing into assertions.
- **Dependencies:** Use caret ranges for development dependencies and commit `package-lock.json` so contributors can reproduce the toolchain. Update the lockfile with npm when changing dependencies.
- **Checks:** Run `npm ci`, `npm run check`, and `npm pack --dry-run`.
