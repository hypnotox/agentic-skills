---
name: agentic-code-design
description: Choose or review code structure for agreed behavior before dependent work, including ownership, state, contracts, dependencies, and refactor boundaries.
---

# Agentic code design

Use this skill when agreed behavior raises a structural question about ownership, state, invariants, dependencies, contracts, or enabling refactoring, or when the proposed structure itself meets the review trigger in `agentic-reviewing`. Skip it for mechanical edits that already fit the current model. `agentic-exploration` establishes current structure; `agentic-brainstorming` owns material changes to outcome, scope, compatibility, safety, user-visible behavior, or system direction; `agentic-planning` sequences settled work; `agentic-implementing` makes routine local choices.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently. Selecting this skill grants no edit authority; bounded enabling refactors require implementation authority from the task.

## Define the target model

1. **Fit and reuse first:** Establish agreed behavior, current model, consumers, constraints, and data flow. Check whether the change integrates cleanly or bolts on duplicated policy, workarounds, or representation leakage. Reuse existing codebase, platform, and dependency capabilities when they fit cleanly; give a concrete reason for an alternative.
2. **Simplest coherent design:** Prefer the simplest coherent model and smallest adequate response—not automatically the smallest diff. Before settling on a non-trivial shape, challenge your first workable approach: check whether moving the semantic owner, reframing state or representation, reusing an existing mechanism, or a bounded enabling refactor yields a materially simpler solution where special cases disappear and likely near-term changes along the same concern land cleanly in one place. Do not manufacture alternatives when one shape is clearly cleanest. Treat KISS and YAGNI as the default; use SOLID, DRY, and patterns as diagnostics, not reasons to add machinery. Add abstraction, validation, compatibility, or recovery only for settled requirements or concrete evidenced risks.
3. **Clear semantic ownership:** Keep responsibilities together when they change for the same reason, and split concerns that change independently. Give each value, policy, and mutation path one semantic owner where lifecycle can enforce its invariants. Share code for shared meaning, not textual similarity; keep helpers cohesive rather than dumping grounds.
4. **Explicit state and boundaries:** Model meaningful state, transitions, lifetime, invalidation, ordering, and side effects explicitly when correctness depends on them. Define partial-success and retry behavior only for identified failure modes. Separate domain meaning from storage, transport, UI, serialization, or framework shapes where doing so clarifies ownership or invariants; keep representations direct when they already express the domain cleanly.
5. **Dependencies, interfaces, and failures:** Derive dependency direction from ownership and stability, passing narrow capabilities inward rather than using mutable globals, service locators, cycles, or dependency bags. Use interfaces only for real substitution or boundary pressure. Keep failure distinguishable from valid results, identify what failed and why, preserve causes, and fall back only when the resulting behavior still satisfies the contract.

Use clear names and straightforward control flow; use comments for constraints or rationale the code cannot express.

Follow the project's established stance on compatibility, validation, security, recovery, testing, and trust assumptions; treat verified platform guarantees and established contracts as valid assumptions. Where code handles input that is untrusted under the relevant trust assumptions, using the platform's safe idiom (such as parameterized queries or context-appropriate escaping) is baseline correctness rather than an added safeguard. Surface scope-expanding risks through `agentic-brainstorming`.

## Integrate and refactor boundaries

Trace affected owners, callers, representations, public contracts, generated references, and operational constraints. Propose a bounded enabling refactor when it prevents duplicated policy, coupling, representation leakage, hidden state, or workarounds—stating its concrete reason, affected boundary, and whether dependent work requires it or it is optional. Do not make unrelated cleanup a prerequisite, and do not block a sound authorized change on an optional improvement.

Base compatibility on real consumers. Migrate consumers and remove obsolete paths once no longer needed; any temporary parallel path needs a concrete reason and removal condition. Identify the narrowest meaningful verification seam for each invariant or contract.

## Review and steering

Before a structure that itself meets the review trigger in `agentic-reviewing` (such as competing viable architectures, a structurally broad or complex change, a structural change to a public contract, or a hard-to-reverse data/model change) becomes a dependency of a specification, plan, or implementation, delegate a fresh-context assessment to `agentic-code-design-reviewer` unless directly applicable independent review can be reused. This checkpoint authorizes delegation without a separate operator request, within permissions and role boundaries. Apply `agentic-reviewing` for reuse and fallback rules. Supply agreed behavior, constraints, current model, and proposed structure (an inline outline suffices), and reassess material structural changes before relying on them.

- **Interactive work:** For substantial work whose implementation shape is not settled, share a concise outline (where behavior lives, key abstractions, data flow, enabling refactor, verification seam—only what aids steering) before editing or delegating. Recommend an option and let the user settle consequential structural choices unless explicitly delegated; an announcement right before editing is not a steering point. Reuse settled outlines and make routine local choices directly.
- **Autonomous or unattended work:** Make the best reversible structural choice, record the assumption and rationale, and continue. Stop and surface choices that are hard to reverse or rest on unresolved requirements that materially change the outcome.

## Return the design

Inline use needs no artifact. For standalone use, return owner, authoritative state, invariants, contracts, dependency direction, enabling-refactor status, migration/deletion shape, and verification seam as applicable, naming unresolved choices outside design authority. Keep in the active interaction unless persistence is requested or required and authorized.
