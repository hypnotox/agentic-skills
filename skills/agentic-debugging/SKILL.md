---
name: agentic-debugging
description: Investigate unexpected behavior or output in code or any other medium when its cause is unknown; skip known mechanical fixes.
---

# Agentic debugging

Use this skill when observed behavior or output differs from expectations and the cause is unknown—whether in code, documents, rendered output, assets, pipelines, or motion. Skip it for known mechanical fixes.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Investigate

1. Start from observed evidence and state the expected behavior and its basis.
2. Attempt a minimal reproduction without discarding relevant conditions. If reproducing requires substantial work such as building a replay harness, apply `agentic-brainstorming` to that study first. Continue investigating if reliable reproduction is unavailable.
3. Form specific, falsifiable hypotheses.
4. Run the narrowest check that distinguishes a hypothesis from plausible alternatives.
5. Refute, refine, and retest until evidence establishes the cause or the available boundary cannot resolve it.
6. Check adjacent paths that could share the same cause.

- **No speculative fixes:** Do not stack speculative changes or claim a root-cause fix when a symptom disappears without an understood cause. When an approach keeps failing or the established cause shows it cannot work, reconsider the approach rather than layering corrections.
- **Blockers and evidence:** Surface missing tools, permissions, or environment constraints directly rather than improvising around them or weakening the goal. Preserve evidence of unfixed behavior in the active interaction or an authorized regression oracle; do not change expected output merely to accommodate a defect.

## Result and handoff

- **Supported cause:** Walk through how the failure arises and what evidence distinguishes it from plausible alternatives. Explain why the proposed fix addresses the cause. For substantial fixes or material choices, apply `agentic-brainstorming` before writing a test that commits to a remedy or expected behavior. Keep diagnostic reproductions independent of that choice.
- **Regression check:** Before changing production behavior or delivered output, establish a proportionate regression oracle. Prefer a deterministic automated test that fails before the fix and passes afterward. Otherwise explain why and use a reproducible alternative.
- **Unresolved cause:** For intermittent, environment-dependent, or evidence-limited failures, `unresolved` is an honest terminal result. Report eliminated hypotheses, any remaining explanation the evidence supports, evidence limits, and the next discriminating experiment.

Route a supported fix to `agentic-implementing` (or the skill owning the output), structural questions to `agentic-code-design`, and material scope/behavior/direction choices to `agentic-brainstorming`.
