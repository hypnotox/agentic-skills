---
name: agentic-implementing
description: Implement and verify a settled change while preserving unrelated work and surfacing newly material choices.
---

# Agentic implementing

Use this skill when the requested outcome and material choices are settled. Proposed mechanisms, examples, implementation details, or current tuning do not establish requirements by themselves: if a prescribed mechanism's complexity serves neither a settled purpose nor an evidenced risk and materially affects the solution, apply `agentic-brainstorming` first. Preserve explicitly settled behavior and structure unless consequential new evidence reopens them.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Implement and verify

1. **Inspect and respect scope:** Inspect current state and affected contracts before editing. Preserve unrelated and concurrent changes (including by other people or agents) and surface adjacent defects or cleanup rather than expanding into them. Confirm before hard-to-reverse or externally visible actions (deleting unrecoverable data, publishing, pushing, sending messages) unless explicitly authorized by the task or repository workflow.
2. **Check structural fit:** For non-trivial code changes, assess fit against current ownership, state, contracts, and dependencies. Apply `agentic-code-design` first when a structural question remains or the proposed structure itself meets the review trigger in `agentic-reviewing` (not merely because a routine settled edit will need post-implementation review). Selecting design guidance does not expand edit authority.
3. **Steer unsettled shape:** If substantial implementation shape is unsettled, follow `agentic-code-design`'s steering guidance (concise outline before editing in interactive work; best reversible choice with recorded assumption and rationale in autonomous/unattended work, stopping only for hard-to-reverse or requirement-blocked choices). Skip for settled outlines or mechanical edits.
4. **Implement cleanly:** Make the smallest coherent change at the semantic owner and clean integration point. Make routine local choices directly; perform bounded enabling refactors only within task authority. Follow the project's stance on compatibility, validation, security, recovery, testing, and trust assumptions; when none is defined, implementing agreed behavior and checking normal operation and relevant edge cases suffices—do not add speculative abstraction, validation, compatibility, hardening, or recovery for hypothetical risks. Where code handles untrusted input under those trust assumptions, using the platform's safe idiom (such as parameterized queries or context-appropriate escaping) is baseline correctness. Route newly material outcome, scope, compatibility, safety, or direction choices to `agentic-brainstorming`.
5. **Iterate and handle blockers:** Run focused checks while iterating. If unexpected behavior arises with an unknown cause, stop speculative edits and apply `agentic-debugging`. When an approach keeps failing or an understood cause shows it cannot work, reconsider the approach rather than layering corrections. When missing tools, permissions, or environment constraints block the work, surface the blocker directly rather than silently improvising around it or weakening the goal.
6. **Keep documentation and generated outputs current:** Update affected documentation and generated files when their authoritative source changes, including relevant documents outside the initial diff. Preserve active decisions, proposal/historical status, and source ownership; a doc mismatch may indicate an implementation defect.
7. **Verify the delivered output:** Inspect the final diff and delivered output, and run terminal checks proportionate to risk. Apply `agentic-creative-design` when visual presentation, rendered text, or motion matters. Leave any quality not directly verified or inspected explicitly unassessed rather than inferring it from source files, proxies, or related checks.
8. **Run independent result review when triggered:** When the delivered result meets the review trigger in `agentic-reviewing`, delegate fresh-context review unless directly applicable independent review can be reused. This checkpoint authorizes delegation without a separate operator request, within permissions and role boundaries. Apply `agentic-reviewing` for reviewer selection, reuse, and fallback rules. Cover affected documentation claims (including relevant untouched docs) against agreed behavior and active decisions. `agentic-implementation-reviewer` covers behavior and contracts; add other specialists only for distinct judgments, absorbing shared artifact questions into the applicable review. Reconcile material findings and refresh affected checks before completion. The parent owns combined review and completion; delegated children return without separate completion cycles.

## Testing and check integrity

- Each added test or validator should protect an identifiable requirement, real consumer contract, destructive operation, or demonstrated failure.
- Exercise the real contract under test: **do not mock or stub away the behavior under test so a check passes synthetically.**
- Choose assertions that detect meaningful violations while surviving contract-preserving changes; pin exact wording, structure, counts, coordinates, or tuning only when contractual. Control incidental test arrangements unless the authored scene or dataset is itself the contract.
- Never weaken, bypass, or remove tests, fixtures, goldens, or checks to make a result pass. Change a check only when its expectation was wrong or no longer reflects agreed behavior or contracts (such as a requested behavior change, removed feature, or over-pinned incidental detail), and explain why the new expectation is correct. Preserve meaningful defect coverage when simplifying suites.

## Delegating settled units

The coordinating agent may delegate a settled unit to `agentic-implementer` when fresh context offers concrete benefit (parallel independent work or isolating bulky edits) and the brief can convey what it needs. This instruction authorizes that choice without a separate operator request, within the active task, write boundary, and permissions. Children do not delegate further.

A fresh child starts without conversation context or loaded guidance. Supply: outcome, settled constraints, relevant specialized principles or criteria, explicit write boundary, applicable task-specific constraints or `none` (citing repository paths for load-bearing constraints), and acceptance checks. Source restrictions, desired detail, and existing verification evidence are optional.

For parallel delegates, assign non-overlapping write scopes or isolated workspaces, and make ownership of shared integration seams explicit. Keep overlapping edits, cross-unit generated outputs, repository-state operations, integration, and final combined verification with the parent (an explicit non-overlapping generated output may stay inside a child's boundary when source ownership permits). If a child hits a required refactor or consequential choice outside its brief, it stops and returns the blocker; it reports optional improvements without widening scope. Treat child reports as claims to verify against the brief and evidence.

On failure, stop broadening work, inventory affected state, preserve successful and unrelated edits, and recover only known offending paths explicitly—never use blanket reset, restore, clean, or stash operations.

## Retrospective and reporting

Run a work-history retrospective when the task was **long-running or multi-stage**, or when a **systemic, costly, or unresolved issue** arose (such as recurring guidance or tooling friction, a failed approach that cost significant work, or an unresolved consequence). Routine work and isolated, cleanly resolved misunderstandings or expected failing tests need none.

When required, run it after implementation, documentation updates, verification, result-review reconciliation, and any in-task integration (waiting for a merge the task performs, not a later PR merge), before final reporting. Delegate to a fresh-context `agentic-retrospective-reviewer` when the accumulated history merits independent judgment; this authorizes delegation without a separate operator request, applying `agentic-reviewing` for reuse and fallback. Supply available history explicitly (relevant excerpts, decisions, review/verification/integration outcomes) with gaps identified; do not require unavailable transcripts or invent logging. Fix recurring guidance friction at its authoritative source when authorized and in scope, or recommend that fix rather than compensating case by case. Do not manufacture findings or documents.

Lead final reports with the outcome, then changed paths, checks actually run and their results, qualities left unassessed, deviations or residual risks, and open blockers or decisions—in proportion to the work.
