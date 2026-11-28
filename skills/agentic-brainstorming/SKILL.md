---
name: agentic-brainstorming
description: Resolve a material choice about outcome, scope, compatibility, safety, user-visible behavior, or system direction, including when a prescribed mechanism rests on an unsupported material premise.
---

# Agentic brainstorming

Use this skill only when a material choice remains about outcome, scope, compatibility, safety, user-visible behavior, or system direction—including when a proposed mechanism rests on an unsupported material premise. Proposed solutions, examples, implementation details, and current tuning do not establish requirements by themselves; challenge unsupported premises within the active task boundary. `agentic-code-design` owns internal structure for agreed behavior; `agentic-implementing` owns routine local choices. Do not route routine choices into approval gates.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Resolve the choice

1. State the intended outcome, settled constraints, affected boundary, and needed evidence separately from proposed mechanisms.
2. Separate facts from assumptions and unknowns; do not promote an assumption or unknown into a requirement. Resolve factual questions through `agentic-exploration`.
3. Present only evidence-supported viable options with proportionate trade-offs, risks, reversibility, and compatibility effects. One option suffices when only one is supported; do not manufacture alternatives for balance.
4. Recommend the simplest effective option. Possibility alone is not evidence of need, and an evidenced concern gets the smallest adequate response. If evidence cannot distinguish options responsibly, report the choice as unresolved, name the discriminating evidence needed, and propose a bounded check or trial.
5. Once the proposed direction is concrete and meets the review trigger in `agentic-reviewing`, delegate a fresh-context second opinion to `agentic-premise-checker` unless directly applicable independent review can be reused. This checkpoint authorizes delegation without a separate operator request, within permissions and role boundaries. Brief the direction, evidence, and criteria—not the verdict to confirm. Apply `agentic-reviewing` for reuse, activation, and fallback rules, and `agentic-subagents` when per-launch model or thinking overrides are exposed. Earlier exploration does not replace this check.
6. Reconcile material findings against evidence and settled constraints, and recheck conclusions affected by substantive revisions.

## Steering, trials, and persistence

- **Interactive work:** Confirm a supported direction before dependent work unless the user explicitly delegated the decision within granted authority. Do not force an unresolved choice.
- **Autonomous or unattended work:** Make the best reversible choice, record the assumption and rationale, and continue. Stop and surface choices that are hard to reverse or rest on unresolved requirements that materially change the outcome.
- **Delegated agents:** Return unresolved material choices to the parent.

Surface only concerns grounded in the current task, contract, or observed behavior that would materially affect the solution; omit hypothetical risks. Follow the project's established stance on compatibility, validation, security, recovery, testing, and trust assumptions; resolve any concrete risk that expands scope under the decision authority above.

When consequential uncertainty can be resolved by a proportionate trial, define what observation distinguishes the options and run it within existing task authorization before costly dependent work. Distinguish observed trial results from expectations and from qualities the trial did not assess.

Keep the decision in the active interaction by default; persist it only when requested or required by applicable repository instructions within write authority. Once settled, preserve the boundary and reopen it only on consequential new evidence.
