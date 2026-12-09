---
name: agentic-brainstorming
description: Brainstorm open-ended topics or resolve material choices about goals, scope, compatibility, safety, user-visible behavior, or system direction, including when a proposed mechanism rests on an unsupported premise.
---

# Agentic brainstorming

Use this skill for open-ended brainstorming or when a material choice remains about goals, scope, compatibility, safety, user-visible behavior, or system direction—including when a proposed mechanism rests on an unsupported premise. Proposed solutions, examples, implementation details, and current tuning do not establish requirements by themselves; challenge unsupported premises within the active task boundary. `agentic-code-design` owns standalone internal structure for agreed behavior and the Code defaults; during technical or code brainstorming, apply its structural and refactor criteria so candidate options reflect real architecture. `agentic-implementing` owns routine local choices. Do not route routine choices into approval gates.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Frame the goal and explore options

1. **Ground first, separate goals from mechanisms:** Inspect relevant context and resolve factual questions through `agentic-exploration`. State the goal, settled constraints, affected boundary, and open unknowns separately from proposed mechanisms; do not promote an assumption or unknown into a requirement.
2. **Adapt to clarity in interactive work:**
   - When the topic is open-ended, the goal is unclear, or key questions remain, discuss before pitching a final direction: share observed facts, ask targeted questions that shape the goal or priorities, and iterate until the goal is clear.
   - When the request is already clear and well-specified, move directly into comparing concrete approaches for how to achieve it.
   - When a goal is not concrete enough on its own, propose concrete **acceptance criteria** (observable targets for what "done" looks like) for the user to confirm alongside the goal.
3. **Widen ideas with `agentic-ideator` when helpful:**
   - **Autonomous or unattended work:** Delegate to `agentic-ideator` by default on open or multi-path problems before narrowing on an approach.
   - **Interactive work:** You may delegate to `agentic-ideator` when fresh context would materially widen an open-ended or multi-path discussion (running before or alongside Step 2's clarifying discussion rather than waiting until the goal settles); prefer delegating when the user asks to explore broader ideas.
   - This authorizes delegation without a separate operator request within the active task, evidence boundary, and permissions. Brief the problem or initial goal, known constraints, evidence boundary, and applicable task-specific constraints or `none`. Treat its report as input to weigh against evidence, not settled decisions; surface useful clarifying questions, framing refinements, and clearly labeled optional high-leverage adjacent ideas to the user.
4. **Develop genuinely distinct options:** Actively look for 2–3 genuinely distinct, evidence-supported approaches whenever real behavioral, architectural, or refactor forks exist (such as fitting into the current shape versus a bounded enabling refactor, or different ownership models), and compare them on material trade-offs, risks, reversibility, and compatibility. Do not manufacture strawmen; present a single approach only when constraints genuinely leave one clean path, and state what alternatives you ruled out and why.
5. **Show concrete technical shape for code work:** When comparing technical or code implementation approaches, read and apply `agentic-code-design`'s model and refactor criteria so each serious option includes a developer-facing sketch—keeping detail to what distinguishes the options and aids steering: where behavior and state live (ownership and data flow), key types or signatures with short pseudo-code or a call-site snippet (~5–15 lines), named patterns or idioms only where they earn their keep, and an explicit local-change versus bounded enabling-refactor callout.
6. **Recommend without forcing premature convergence:** Recommend the simplest coherent option that meets the goal (possibility alone is not evidence of need, and an evidenced concern gets the smallest adequate response). In interactive work, treat the first proposal as part of an ongoing discussion and iterate until the direction settles. If evidence cannot distinguish the options, report the choice as unresolved, name the discriminating evidence, and propose a bounded check or trial.

## Challenge checkpoint

Once a concrete direction or design crystallizes—in interactive work, after aligning on a candidate direction; in autonomous work, before dependent planning or implementation—read and apply `agentic-reviewing` using `agentic-challenger`. Brief the goal, proposed direction or design sketch, acceptance criteria (when defined), settled constraints, evidence, evidence boundary, and applicable task-specific constraints or `none`—not the conclusion to confirm. Earlier exploration or ideation does not replace this check.

Do not quietly absorb material challenges: in interactive work, surface the challenger's sharpest objections, acceptance-criteria gaps, and any genuinely viable competing counter-approach so the user can weigh them before locking in the direction.

## Steering, trials, and persistence

- **Interactive work:** Iterate until a supported direction (and acceptance criteria, when needed) is confirmed before dependent work unless the user explicitly delegated the decision within granted authority. Do not force an unresolved choice.
- **Autonomous or unattended work:** After ideation and challenge, make the best reversible choice, state the assumption and rationale in the active interaction, and continue. Stop and surface choices that are hard to reverse or rest on unresolved requirements that materially change the goal.
- **Delegated agents:** Return unresolved material choices to the parent.

Surface only concerns grounded in the current task, contract, or observed behavior that would materially affect the solution; omit hypothetical risks. Follow the project's established stance on compatibility, validation, security, recovery, testing, and trust assumptions; resolve any concrete risk that expands scope under the decision authority above.

When consequential uncertainty can be resolved by a proportionate trial, define what observation distinguishes the options and run it within existing task authorization before costly dependent work. Distinguish observed trial results from expectations and from qualities the trial did not assess.

Keep the decision in the active interaction by default; persist it only when requested or required by applicable repository instructions within write authority. Once settled, preserve the boundary and reopen it only on consequential new evidence.
