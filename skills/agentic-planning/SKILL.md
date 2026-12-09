---
name: agentic-planning
description: Sequence settled non-obvious work into coherent changes with real dependencies and integration points.
---

# Agentic planning

Use this skill when settled work is non-obvious enough to benefit from an explicit route through meaningful changes and real dependencies. Skip it when the route is already obvious and safely executable.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Build a revisable route

Inspect current state, dependencies, and verification surfaces. Before laying out dependent work, resolve factual unknowns through `agentic-exploration`, route unresolved material choices to `agentic-brainstorming`, and for code changes apply `agentic-code-design` when a structural question remains or the proposed structure itself meets the review trigger in `agentic-reviewing`. Surface what stays unresolved as blockers rather than disguising it as tasks, and preserve settled choices unless consequential new evidence reopens them.

1. State the agreed goal, acceptance criteria (when defined), and settled constraints.
2. Group work into coherent changes to behavior, responsibilities, architecture, state, or integration.
3. Order real sequential dependencies—including proportionate trials before dependent work or polish—identify independent work that can run in parallel (including via subagents), and mark where separately changed parts meet; keep genuinely sequential work flat rather than inventing artificial phase ceremony.
4. Assign delegation ownership where fresh context or parallel execution helps, keeping shared and integration seams with one owner.
5. Place verification where it meaningfully establishes the goal; not every step needs its own proof.

Keep detail proportionate:
- Explain what changes and why, carrying forward settled design sketches, acceptance criteria, and enabling-refactor dependencies without creating a second source of truth (make standalone handoffs self-contained).
- Include only work required by the goal, constraints, or evidenced risks—no speculative hardening, flexibility, compatibility, or unrelated cleanup.
- Name exact files, symbols, interfaces, commands, or data shapes only when they capture settled decisions or materially clarify the route; their being known is not enough. Leave reversible local choices to implementation.

Treat the plan as a revisable route, not a frozen contract: files, order, mechanics, and delegation may adapt to evidence while the goal and settled constraints stay authoritative (surface changes that alter either).

## Review and persistence

**Review checkpoint:** Before relying on the plan, read and apply `agentic-reviewing` to the plan's route, using `agentic-reviewer` with focus `plan` (adding `code-design` when an unreviewed structural sketch is part of the plan).

Keep plans in the active interaction by default; create or update a plan file only when requested or required by applicable repository instructions within write authority. Do not invent hidden state or a plan lifecycle.
