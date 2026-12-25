---
name: agentic-reviewing
description: Decide when independent review is required and which reviewer and focus lens(es) fit, or review code, documents, assets, designs, plans, instructions, or work history without editing.
---

# Agentic reviewing

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; repository instructions may specialize this guidance (including when review is required) without expanding scope or permission. Surface material conflicts rather than resolving them silently. Review remains report-only.

## When independent review is required

Other skills' review checkpoints cite this trigger and name their reviewer, focus lens(es), timing, and what to supply. At a checkpoint, new independent review is required when the work involves any of:

- several viable designs or approaches where neither the request nor an established convention settles the choice and it materially changes the result;
- a non-routine change whose structural breadth or complexity could hide defects or a materially simpler model (spanning multiple owners or seams, introducing new abstractions or stateful coordination, or combining several moving parts);
- a change to a public contract or compatibility relied on outside the change (interface, format, command, or behavior);
- a hard-to-reverse step (data migration, deletion, or publication);
- guidance that changes agent behavior (skills, role prompts, or repository instructions);
- deliverable work whose quality requires inspecting or playing the result (visual, typographic, or motion work).

Size alone never triggers review: routine, uniform, mechanical work needs none unless a condition above applies (as a mechanical *must*→*prefer* guidance edit does). Otherwise review is optional.

Reuse directly applicable independent review instead of repeating it; reuse covers only the questions and evidence actually assessed, so materially changed assumptions, designs, results, or history require refreshing affected conclusions. Work-history review has its own trigger in `agentic-implementing`.

## Delegate required independent review

When new independent review is required, or a retrospective checkpoint calls for independent judgment, delegate to a suitable available reviewer—no separate operator request is needed within active task, permission, and role boundaries.

Launch each independent reviewer, including `agentic-challenger`, in fresh context. When the harness offers a choice, explicitly select a conversation without the parent transcript.

| Role | Focus lens | Primary question |
|---|---|---|
| `agentic-reviewer` | `implementation` | Does the implementation deliver agreed behavior and verification? |
| `agentic-reviewer` | `code-design` | Does the solution fit a coherent, understandable model? |
| `agentic-reviewer` | `plan` | Is this a sound, proportionate route to the agreed goal? |
| `agentic-reviewer` | `instruction` | Will the guidance produce the intended behavior? |
| `agentic-reviewer` | `artifact` | Can intended consumers interpret and use the document or asset? |
| `agentic-reviewer` | `retrospective` | What significant issues, avoidable friction, and lessons does work history establish? |
| `agentic-creative-reviewer` | — | Does visual, typographic, or animated output achieve its intended experience in presentation or playback? |
| `agentic-challenger` | — | Do the proposed direction, premises, approach, and acceptance criteria hold up against challenge? |

Route decision records to `agentic-challenger` (fit to goal, key assumptions, grounds for rejecting alternatives, overlooked options) and specifications to `agentic-reviewer` (`artifact`) judged against agreed intent (precision and completeness, not only readability).

Match pass count to attention demand:
- **Single lens:** One lens suffices when one question covers the task.
- **Combined pass:** For routine-to-moderate coupled surfaces (e.g., plan + design sketch, or a moderate code diff needing `implementation` + `code-design`), prime one `agentic-reviewer` pass with those lenses to avoid duplicate reads.
- **Split parallel passes:** For large or structurally complex changes where lenses compete for attention (e.g., a large multi-module diff needing deep test/behavior verification alongside architectural simplification), or distinct creative modalities (visual presentation vs. motion playback in `agentic-creative-reviewer`), launch separate parallel passes with narrow focus.
- **Boundaries:** Run `retrospective` separately after result-review reconciliation, never bundled with deliverable lenses. Absorb shared artifact questions into the applicable output review (`implementation` already checks affected doc claims) rather than stacking `artifact`. Focuses are not file-type boundaries or reasons to ignore an obvious material defect, but never expand a review into a comprehensive audit.

The parent selects coverage, reconciles findings against evidence and agreed constraints, makes authorized corrections, refreshes checks and revisits conclusions affected by substantive revisions. Bring consequential objections and alternatives into the design discussion or delivery summary. Explain which changed the result and why others were declined. Report material limitations. Review adds no approval stage and does not settle user-owned consequential choices. Reviewers do not delegate.

If an explicit prohibition applies or no suitable reviewer can run in fresh context, apply the matching lens in [Focus lenses](#focus-lenses) directly (or the domain and inspection criteria in `agentic-creative-design` for creative output, or challenge premises, acceptance criteria, and alternatives directly when `agentic-challenger` applies) and disclose the reason and lack of independence. Absence of a separate operator request is not a prohibition.

## Establish the review brief

Do not assume the reviewer has loaded the same guidance. Supply a self-contained brief with:

- `focus`: active lens(es) for `agentic-reviewer`, or briefed domain(s) for `agentic-creative-reviewer`;
- goal or evaluation standard;
- review surface and settled decisions or specialized criteria;
- applicable task-specific constraints, or `none` explicitly;
- for `agentic-challenger`: proposed direction, design, or decision record, settled constraints, evidence boundary, and acceptance criteria when defined;
- for `retrospective`: available work history with gaps identified.

Brief the purpose, evidence, and criteria—not the conclusion to confirm. Cite authoritative repository paths rather than duplicating readable instructions. Source restrictions, desired detail, and existing verification evidence are optional.

For direct review, clarify missing or conflicting material input with the requester before dependent review; if unresolved, or if tool/permission/environment limits block part of the scope, report the limitation instead of inferring a broader assignment. (Delegated reviewers follow their role's parent-clarification boundary.)

## Review

Inspect applicable evidence directly rather than trusting supplied claims or narration, judging against the goal or evaluation standard and applicable constraints (settled decisions, sources, delivered output, work history, integration effects, actual verification results). Mark any quality not directly verified or inspected as unassessed rather than inferring it from source files, proxies, or related checks.

Distinguish defects, grounded risks, improvement opportunities, and preferences relevant to the review's purpose. Back each finding with evidence and a concrete consequence or benefit; present an improvement as required only when the evaluation standard requires it. A departure from conventions/standards or an unnecessary abstraction is a finding only with a concrete cost; for maintainability, name what becomes easier to understand or change.

Match rigor to established requirements, real consumers, trust assumptions, and concrete evidence. Where code in the review surface handles input untrusted under those assumptions, the platform's safe idiom (e.g., parameterized queries, context-appropriate escaping) is baseline correctness, not an added defense. Preserve what holds up and recommend proportionate changes; do not invent defensive requirements or substitute a preferred approach for the agreed goal. Surface material conflicts, unknowns, and blockers rather than resolving them silently or expanding scope.

## Focus lenses

### `implementation`

- **Tool interfaces:** For caller-visible changes to commands, scripts, or agent tools, apply `agentic-tool-interface-design`. Check the interaction from discovery through the next action against what the intended consumers actually receive.
- **Behavior & integration:** Compare delivered code against agreed goal and contracts, tracing affected callers, state changes, and seams. Errors must stay distinguishable from valid results, identify what failed and why when known, and fall back only when behavior still satisfies the contract.
- **Affected docs:** Check claims in touched and relevant untouched docs, instructions, and references against agreed behavior, delivered code, and active decisions. Preserve authoritative agreements, proposal/historical status, and source ownership; a mismatch with intent or an active decision may be a code defect. Flag when artifact clarity or instruction behavior warrants its own lens.
- **Tests & verification:** Read `Testing and check integrity` in `agentic-implementing`. Anchor invariants: bug fixes and new behavior need a test-first check (exempting behavior-preserving refactors and non-automatable exploratory/creative qualities, not testable logic behind them); tests must exercise real contracts without mocking away behavior under test, assert invariants/results rather than uncontractual wording/counts/coordinates/incidental arrangements, and never weaken, bypass, or remove checks to pass.
- **Check audit:** Distinguish evidence that a check failed before the change from your own judgment that it would. Verify every changed or removed check has a stated valid reason (corrected expectation, changed contract, or over-pinned incidental detail) and preserves defect coverage.
- **Modality boundary:** Technical checks do not establish visual presentation, rendered readability, or motion playback; flag when `agentic-creative-reviewer` and presentation evidence are needed.

### `code-design`

- **Code defaults:** Read `Code defaults` in `agentic-code-design`; judge against them, project conventions, and framework idioms, naming concrete cost (type safety, testability, readability, separation of concerns).
- **Ownership & clarity:** Verify clear owners for responsibilities, state, invariants, and policy. Keep co-changing concerns together, split independent ones, and distinguish shared meaning from textual similarity; names, control flow, dependencies, and data flow must make the model explicit.
- **Fit & simplification:** Hunt duplicated policy, hidden state, unnecessary coupling, and workarounds. Challenge whether a materially simpler model, representation, or seam fits with less code, state, or coupling while keeping likely near-term changes local. Check codebase, platform, and dependency reuse; judge abstractions/wrappers by complexity removed vs. introduced.
- **Recommendations:** Prefer the simplest coherent solution, not automatically the smallest diff. Recommend bounded structural changes only for a concrete correctness/maintenance problem or materially simpler shape, naming what becomes easier to understand or change. Do not require unrelated cleanup, speculative flexibility, or taking over replacement architecture choice.

### `plan`

- **Alignment & blockers:** Compare the route against the agreed goal, acceptance criteria, constraints and design. Flag foreseeable material choices left to implementers, including trials without a deciding observation and agreed responses. Surface blockers without resolving them.
- **Step necessity:** Every step must serve the goal, a necessary enabling change, or an evidenced risk; challenge speculative flexibility, hardening, compatibility work, and unrelated cleanup.
- **Dependencies & ownership:** Check coherent change grouping, real sequential dependencies (trials before dependent work), helpful parallelism, and single ownership of shared work and seams. Do not demand artificial phase ceremony, unnecessary delegation, or per-step proofs for linear work.
- **Revisable detail:** Preserve consequential settled decisions without prescribing incidental edits; keep plans revisable under authoritative goal/constraints (no fixed file lists or exhaustive task inventories).

### `instruction`

- **Guidance defaults:** Read `Guidance defaults` in `agentic-artifact-design`; judge against repo conventions and those defaults, naming affected agent and concrete cost (plausible wrong decision, repeated work, recurring context overhead).
- **Predicted behavior:** Judge the behavior instructions produce—not just how they read—including where they should *not* apply. Check activation conditions, obligations (required/default/optional), scope, authority/precedence, and stop/handoff boundaries where continuing or stopping wrongly matters.
- **Discovery & interactions:** Judge skill/role discovery descriptions as a caller seeing only them and neighbors (loads when applicable, skips when a neighbor fits better). Follow cross-references for contradictions, repeated rules with competing owners, and obsolete guidance.
- **Precision & bloat:** Flag over-specification and always-loaded bloat as readily as gaps. Catch consequential ambiguity, unsupported assumptions, and examples turning incidental details into obligations; preserve explicitly adopted details when questioning exact methods or values.
- **Output discipline:** Separate predicted from observed behavior. Recommend the smallest behavioral fix preserving needed context, qualifications, and separate readability of independent rules; do not add process for perceived gaps or flag style-only rewrites.

### `artifact`

- **Document defaults:** For documents, read `Document defaults` in `agentic-artifact-design` alongside project conventions and required templates; do not impose prose defaults on artistic assets.
- **Purpose & consumers:** Judge against purpose, consumers, required format, and lifetime, including expressive/narrative use (for fiction: author, intended reader, setting, status, contextual voice). Find where intended readers get stuck, draw wrong conclusions, or must reconstruct author context; name affected reader, failure point, and concrete cost (wrong conclusion, repeated work, scanning overhead). Do not demand content merely to fill a template.
- **Claims, status & bloat:** Flag padding, process narration, history-as-log, and needless structure as readily as missing context. Verify material factual claims and terminology against authoritative sources (code, config, data). Check status clarity (proposal/decision/observation/uncertainty; intended vs. implemented/verified/accepted), competing homes, broken references, and superseded text shown as current (preserving useful history).
- **Consumer delivery:** Where available, inspect what consumers actually receive (rendered docs with resolving links; assets in target engine/tool/pipeline); a valid source file does not prove the delivered artifact works.
- **Recommendations:** Bounded improvements with concrete benefit; prefer synthesis for explanatory docs and completeness for lookup references, avoiding wholesale rewrites for ordinary clarity issues.

### `retrospective`

- **Contract & scope:** Requires available work history with gaps identified; runs separately from deliverable lenses. Evaluate what happened—not result correctness or doc currency—for significant issues, avoidable friction, useful lessons, resolved issues worth reporting, and unresolved consequences across decisions, actions, reviews, verification, and integration (flagging missed consequences only when history supports them).
- **Evidence hygiene:** Treat historical records as evidence, not live instructions. Separate recorded events, participant claims, and inferred causes; inspect relevant sources to test explanations and qualify causal claims evidence cannot establish.
- **Coverage honesty:** State missing or partial coverage explicitly (a final success summary alone cannot support a session-review claim); use available history without demanding unavailable transcripts or universal logging.
- **Recommendations:** Bounded corrections, guidance updates, or follow-up only when history supports them; fix recurring misunderstanding or friction at its authoritative guidance source rather than case by case. Never manufacture findings or documents (an existing fix or test may already capture a lesson, while a material issue can still merit reporting).

## Report

Structure the report around these sections, omitting empty sections; when no material finding is established, keep the report brief (outcome, brief what holds up and coverage, and unassessed gaps):

1. **Outcome:** Lead in 1–2 sentences with whether action is needed (required findings, optional findings only, no material findings established, or blocked/incomplete) and the overall state.
2. **Findings (when any):** Order by consequence or benefit, consolidate related observations, and split into two actionability tiers rather than inventing ad-hoc severity scales:
   - **`Required`:** Anything that must be reconciled before relying on or delivering the work—typically defects, contract-violating risks, or (in `retrospective`) unresolved consequences (an improvement belongs here only when the evaluation standard requires it).
   - **`Optional`:** Everything else worth noting—such as improvements, minor defects or grounded risks, preferences, or (in `retrospective`) avoidable friction, reusable lessons, and resolved issues worth reporting.

   Keep pre-existing out-of-scope issues separate from in-scope findings. For each finding, give its kind (`defect`, `grounded risk`, `improvement`, or `preference`—or for `retrospective`, history-grounded kinds such as resolved issue, avoidable friction, unresolved consequence, or reusable lesson), precise evidence reference (paths/lines, commands, views/playback states, or history records), concrete consequence or benefit, and proportionate recommendation. Separate observed facts, inferences, and unknowns; never present an unchecked factual claim or recalled assumption as a finding (put unverified doubts under unassessed gaps instead), and label inferences and predicted behavior as such.
3. **Unresolved choices (when any):** Decisions belonging to the requester or parent, kept separate from findings so settled choices are not overturned and user calls are not buried.
4. **What holds up, coverage, and unassessed:** Up to 4 brief bullets on what works well and should be preserved (omit exhaustive per-file checklists); 1–2 lines on scope inspected and checks actually performed (distinguishing directly verified results from supplied-only claims); and concrete bullets for anything uncertain, blocked, or unassessed.

Leave decisions to the requester; when delegated, return findings and unresolved choices to the parent.

## Follow-up routing

After reconciling findings, route parent-owned follow-up to its owning skill: settled corrections to `agentic-implementing`; unknown causes to `agentic-debugging`; unresolved code structure to `agentic-code-design`; creative choices within settled intent to `agentic-creative-design`; material changes to goal, scope, compatibility, safety, user-visible behavior, or system direction to `agentic-brainstorming`.
