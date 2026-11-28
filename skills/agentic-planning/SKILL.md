---
name: agentic-planning
description: Sequence settled non-obvious work into coherent changes with real dependencies and integration points.
---

# Agentic planning

Use this skill when settled work is non-obvious enough to benefit from an explicit route through meaningful changes and real dependencies. Skip it when the route is already obvious and safely executable.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Build a revisable route

Inspect current state, dependencies, and verification surfaces. For code changes, apply `agentic-code-design` first when a structural question remains or the proposed structure itself meets the review trigger in `agentic-reviewing`. Reuse applicable review, preserve settled choices unless consequential new evidence reopens them, and expose unresolved design dependencies as blockers.

1. State the agreed outcome and settled constraints.
2. Group work into coherent changes to behavior, responsibilities, architecture, state, or integration.
3. Order real dependencies—including proportionate trials before dependent work or polish—and identify where separately changed parts meet; do not manufacture phases or coordination for naturally linear work.
4. Assign delegation ownership only when it helps, keeping shared and integration seams with one owner.
5. Place verification where it meaningfully establishes the outcome; not every step needs its own proof.
6. Surface open blockers instead of disguising them as tasks.

Keep detail proportionate:
- Explain what changes and why, carrying forward settled design and enabling-refactor dependencies without creating a second source of truth (make standalone handoffs self-contained).
- Include only work required by the outcome, constraints, or evidenced risks—no speculative hardening, flexibility, compatibility, or unrelated cleanup.
- Name exact files, symbols, interfaces, commands, or data shapes only when they capture settled decisions or materially clarify the route; their being known is not enough. Leave reversible local choices to implementation.
- Resolve factual unknowns via `agentic-exploration`, and surface unresolved material or structural choices to their owning skills rather than planning around them.

Treat the plan as a revisable route, not a frozen contract: files, order, mechanics, and delegation may adapt to evidence while the outcome and settled constraints stay authoritative (surface changes that alter either).

## Review and persistence

Before relying on a plan whose route meets the review trigger in `agentic-reviewing`, delegate a fresh-context assessment to `agentic-plan-reviewer` unless directly applicable independent review can be reused. This checkpoint authorizes delegation without a separate operator request, within permissions and role boundaries. Apply `agentic-reviewing` for reuse, activation, and fallback rules. Reconcile material findings against the settled outcome and constraints, and recheck conclusions affected by substantive revisions.

Keep plans in the active interaction by default; create or update a plan file only when requested or required by applicable repository instructions within write authority. Do not invent hidden state or a plan lifecycle.
