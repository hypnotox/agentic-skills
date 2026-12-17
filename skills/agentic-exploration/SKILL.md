---
name: agentic-exploration
description: Orient before substantial fresh, takeover, or widened-scope work, or investigate a bounded non-defect question.
---

# Agentic exploration

Use this skill for substantial orientation or bounded non-defect investigation (such as whether a capability, constraint, or approach applies). Keep routine source reads inside the active workflow. Unknown unexpected behavior belongs in `agentic-debugging`; divergent ideation and independent challenge of a proposed direction belong in `agentic-brainstorming`.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently. Both lanes are evidence-only and non-mutating. Evidence commands may create understood transient output, but leave no intentional artifacts.

## Orient

Before substantial fresh work, takeover, or widened scope:

1. Restate the goal and identify uncertainty that could change the route.
2. Read applicable repository instructions and inspect relevant status, source, tests, documentation, and dependency contracts.
3. Separate directly observed facts, inferences, and unknowns.
4. State constraints, source boundaries, and unresolved blockers (including missing tools, permissions, or environment limits).

Give the user enough context to judge proposals. Trace a representative case through the existing system or artifact, showing where the relevant behavior comes from and what constrains it. Identify decisions ahead and which unknowns could change them. Fold this into the design discussion when possible. Delegates report to the parent.

Prefer direct reads of known sources over broad exploration.

## Explore

Investigate a bounded non-defect unknown directly, or delegate it to `agentic-explorer` when fresh context helps, such as for bulky or parallel investigation. The coordinating agent may delegate without a separate operator request, within the active task, evidence boundary, and permissions. Explorer establishes current structure; `agentic-code-design` chooses target structure.

A fresh child starts without conversation context or loaded guidance. Supply the question, evidence boundary, any relevant specialized criteria, and applicable task-specific constraints or `none`, citing repository paths for binding constraints; source restrictions and desired detail are optional. Treat the report as claims, and check critical claims against cited evidence in proportion to their consequence.

Return the answer first, followed by evidence, searched boundary, and uncertainty—without search narration or duplicating findings across a summary and subsections. Do not silently widen the task.
