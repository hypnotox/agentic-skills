---
name: agentic-debugging
description: Investigate unexpected behavior or output in code or any other medium when its cause is unknown; skip known mechanical fixes.
---

# Agentic debugging

Use this skill when observed behavior or output differs from expectations and the cause is unknown—whether in code, documents, rendered output, assets, pipelines, or motion. Skip it for known mechanical fixes.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Investigate

1. Start from observed evidence and state the expected behavior and its basis.
2. Attempt a minimal reproduction without discarding relevant conditions (continue investigating if reliable reproduction is unavailable).
3. Form specific, falsifiable hypotheses.
4. Run the narrowest check that distinguishes a hypothesis from plausible alternatives.
5. Refute, refine, and retest until evidence establishes the cause or the available boundary cannot resolve it.
6. Check adjacent paths that could share the same cause.

Do not stack speculative changes or claim a root-cause fix when a symptom disappears without an understood cause. When an approach keeps failing or the established cause shows it cannot work, reconsider the approach rather than layering corrections. Surface missing tools, permissions, or environment constraints directly rather than improvising around them or weakening the goal. Preserve evidence of unfixed behavior in the active interaction or an authorized regression oracle; do not change expected output merely to accommodate a defect.

## Outcome and handoff

Before changing production behavior or delivered output, establish a proportionate regression oracle—preferring a deterministic automated test that fails before the fix and passes afterward, or explaining why and using a reproducible alternative.

For intermittent, environment-dependent, or evidence-limited failures, `unresolved` is an honest terminal outcome: state that the cause remains unresolved, then report eliminated hypotheses, the strongest remaining explanation, evidence limits, and the next discriminating experiment.

Adding the oracle may be the first mutation when authorized. Route a supported fix to `agentic-implementing` (or the skill owning the output), structural questions to `agentic-code-design`, and material scope/behavior/direction choices to `agentic-brainstorming`.
