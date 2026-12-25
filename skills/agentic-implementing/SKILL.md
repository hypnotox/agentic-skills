---
name: agentic-implementing
description: Implement and verify changes, from routine edits to substantial work with a clear goal or an agreed design.
---

# Agentic implementing

The coordinating agent checks the whole change before editing or delegating writes. Proceed directly on routine edits and reuse accepted designs. For substantial work or unresolved material choices, apply `agentic-brainstorming` even when the solution seems obvious or the user suggested it. **Pause for agreement on the design before implementation**, including the first test, unless the user explicitly delegated the decision.

Once agreed, execute independently. Carry out agreed conditional choices when their triggers occur. Keep progress updates to meaningful results, blockers and surprises. If new evidence changes a consequential decision, explain why and reopen just that decision before dependent work. Return unresolved choices to the parent when delegated.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Implement and verify

When creating or changing the caller-visible behavior of a command, script, or agent tool, apply `agentic-tool-interface-design` from the first interface choice through verification, including for routine edits.

1. **Inspect and respect scope:** Inspect current state and affected contracts before editing. Preserve unrelated and concurrent changes (including by other people or agents) and surface adjacent defects or cleanup rather than expanding into them. Confirm before hard-to-reverse or externally visible actions (deleting unrecoverable data, publishing, pushing, sending messages) unless explicitly authorized by the task or repository workflow.
2. **Check structural fit:** Check non-trivial code changes against current ownership, state, contracts and dependencies. Apply `agentic-code-design` during design for substantial changes, open structural questions, proposed structures meeting the review trigger, new state or abstractions, changes spanning owners or seams, and special cases or workarounds. Selecting design guidance does not expand edit authority.
3. **Implement cleanly:** Before every code edit, including routine ones, read the Code defaults in `agentic-code-design` and write to them. Apply their trust and safeguards default to any change touching compatibility, validation, security, or recovery, including non-code changes. Make the smallest coherent change at the semantic owner and clean integration point. Make routine local choices directly, and perform bounded enabling refactors only within task authority. Route newly material goal, scope, compatibility, safety, or direction choices to `agentic-brainstorming`.
4. **Handle surprises:** Run focused checks while iterating. If the cause of unexpected behavior is unknown, apply `agentic-debugging` before changing anything to fix it. Reconsider an approach that keeps failing or cannot work. When you understand the problem and the fix is clear within the agreed scope and authority, apply it and verify the result. Otherwise, raise the issue with evidence and a recommendation, pausing only dependent work. Continue independent work. Report missing tools, permissions or environment constraints that block the task without weakening the goal.
5. **Keep documentation and generated outputs current:** Update affected documentation and generated files when their authoritative source changes, including relevant documents outside the initial diff. Before editing a document, read the Document defaults in `agentic-artifact-design`; before an edit that changes agent behavior, wherever the guidance is stored, also read its Guidance defaults. Preserve active decisions, proposal/historical status, and source ownership; a doc mismatch may indicate an implementation defect.
6. **Verify the delivered output:** Inspect the final diff and delivered output, and run terminal checks proportionate to risk. On non-trivial changes, check whether iteration left behind avoidable state, glue, or special cases that can now be collapsed into a simpler shape within scope, and re-run affected checks if you simplify. Apply `agentic-creative-design` when visual presentation, rendered text, or motion matters. Leave any quality not directly verified or inspected explicitly unassessed rather than inferring it from source files, proxies, or related checks.
7. **Review checkpoint:** Before completion, read and apply `agentic-reviewing` to the delivered result. Use `agentic-reviewer` with focus `implementation` (behavior, contracts, verification, and affected documentation claims including relevant untouched docs). When structural breadth or complexity triggers review, also cover `code-design` on the delivered diff, even if an outline was reviewed, because implemented code exposes complexity and seams an outline cannot—combine both lenses in one pass for moderate diffs, or run separate parallel passes for large or complex diffs. Add other lenses or `agentic-creative-reviewer` only for distinct judgments. The parent owns combined review and completion; delegated children return without separate completion cycles.

## Testing and check integrity

- **Test first for bug fixes and new behavior:** Before fixing a bug or adding behavior, establish a check that fails for the expected reason, then implement until it passes. For bugs whose cause is unknown, `agentic-debugging`'s regression oracle is this check.
- **Choose the check:** Use an automated test in the project's harness where one exists; otherwise use a reproducible before-and-after check and state why no automated test fits. Do not set up a test framework without authorization.
- **Exceptions:** Behavior-preserving refactors rely on existing coverage. Exploratory spikes and visual or creative qualities that no automated check can judge are verified by other proportionate means, but testable logic behind them (such as gameplay rules or data-driven behavior) is not exempt.
- Each added test or validator should protect an identifiable requirement, real consumer contract, destructive operation, or demonstrated failure.
- Exercise the real contract under test: **do not mock or stub away the behavior under test so a check passes synthetically.**
- Choose assertions that detect meaningful violations while surviving contract-preserving changes; pin exact wording, structure, counts, coordinates, or tuning only when contractual. Control incidental test arrangements unless the authored scene or dataset is itself the contract.
- Never weaken, bypass, or remove tests, fixtures, goldens, or checks to make a result pass. Change a check only when its expectation was wrong or no longer reflects agreed behavior or contracts (such as a requested behavior change, removed feature, or over-pinned incidental detail), and explain why the new expectation is correct. Preserve meaningful defect coverage when simplifying suites.

## Delegating settled units

The coordinating agent may delegate a settled unit to `agentic-implementer` when fresh context offers concrete benefit (parallel independent work or isolating bulky edits) and the brief can convey what it needs. This instruction authorizes that choice without a separate operator request, within the active task, write boundary, and permissions. Children do not delegate further.

A fresh child starts without conversation context or loaded guidance. Supply the goal, settled constraints (including relevant design choices and conditional responses), explicit write boundary, applicable task-specific constraints or `none` (citing repository paths for binding constraints), and acceptance checks. Include specialized criteria, source restrictions, desired detail and existing verification evidence as applicable.

For parallel delegates, assign non-overlapping write scopes or isolated workspaces, and make ownership of shared integration seams explicit. Keep overlapping edits, cross-unit generated outputs, pushing, integration, and final combined verification with the parent (an explicit non-overlapping generated output may stay inside a child's boundary when source ownership permits). If a child hits a required refactor or consequential choice outside its brief, it stops and returns the blocker; it reports optional improvements without widening scope. Treat child reports as claims to verify against the brief and evidence.

On failure, stop broadening work, inventory affected state, preserve successful and unrelated edits, and recover only known offending paths explicitly—never use blanket reset, restore, clean, or stash operations.

## Retrospective and reporting

Run a work-history retrospective when the task was **long-running or spanned distinct substantial phases**, or when a **systemic, costly, or unresolved issue** arose (such as recurring guidance or tooling friction, a failed approach that cost significant work, or an unresolved consequence). The ordinary implement, verify, and review steps alone do not trigger it, nor do isolated, cleanly resolved misunderstandings or expected failing tests.

Run it after implementation, documentation updates, verification, result-review reconciliation, and any in-task integration (waiting for a merge the task performs, not a later PR merge), before final reporting. When the history merits independent judgment, delegate to `agentic-reviewer` with focus `retrospective` (separately from deliverable lenses) under `agentic-reviewing`'s delegation authority and fallback, supplying the review brief and the available history with gaps identified; do not require unavailable transcripts or invent logging. Fix recurring guidance friction at its authoritative source when authorized and in scope, or recommend that fix rather than compensating case by case. Do not manufacture findings or documents.

Lead with the result. For substantial work, give a concise walkthrough using a representative example and key entry points (such as actual symbols and paths for code). Explain consequential trade-offs, what changed from the proposal and why, and how verification exercises the behavior. Synthesize across delegated units.

Keep routine reports brief. Include checks actually run and results, unassessed qualities, deviations, residual risks and open blockers or decisions as applicable.
