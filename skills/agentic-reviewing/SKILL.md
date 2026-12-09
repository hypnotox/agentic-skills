---
name: agentic-reviewing
description: Decide when independent review is required and which reviewer fits, or review code, documents, assets, designs, implementations, or work history for defects, grounded risks, and useful improvements without editing.
---

# Agentic reviewing

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; repository instructions may specialize this guidance (including when review is required) without expanding scope or permission. Surface material conflicts rather than resolving them silently. Review remains report-only.

## When independent review is required

Other skills' review checkpoints cite this trigger and name their reviewer, timing, and what to supply. At a checkpoint, new independent review is required when the work that checkpoint assesses involves any of:

- several viable designs or approaches, where neither the request nor an established convention settles the choice and it would materially change the result;
- a non-routine change whose structural breadth or complexity could hide defects or a materially simpler model—such as spanning multiple owners or seams, introducing new abstractions or stateful coordination, or combining several moving parts;
- a change to a public contract or compatibility, such as an interface, format, command, or behavior relied on outside the change;
- a step that is hard to reverse, such as a data migration, deletion, or publication;
- guidance that changes how agents behave, such as skills, role prompts, or repository instructions;
- work meant for delivery whose quality can be judged only by inspecting or playing the result, such as visual, typographic, or motion work.

Size alone never triggers review: routine, uniform, mechanical work needs none unless a condition above applies, as a mechanical *must*→*prefer* edit to guidance does. When no condition applies, review is optional.

Reuse directly applicable independent review instead of repeating it. Reuse covers only the questions and evidence actually assessed; materially changed assumptions, designs, results, or history require refreshing affected conclusions. Work-history review has its own trigger in `agentic-implementing`.

## Delegate required independent review

When new independent review is required, or a retrospective checkpoint calls for independent judgment, delegate it to a suitable available reviewer. This authorizes the coordinating agent to launch the review without a separate operator request, within the active task, permissions, and role boundaries.

Select the reviewer whose primary question matches the assignment:

| Reviewer | Primary question |
|---|---|
| `agentic-implementation-reviewer` | Does the implementation deliver the agreed behavior? |
| `agentic-code-design-reviewer` | Does the solution fit a coherent, understandable model? |
| `agentic-plan-reviewer` | Is this a sound, proportionate route to the agreed goal? |
| `agentic-instruction-reviewer` | Will the guidance produce the intended behavior? |
| `agentic-artifact-reviewer` | Can the intended people or systems interpret and use the document or asset correctly? |
| `agentic-creative-reviewer` | Does the delivered visual, typographic, or animated output achieve its intended experience in actual presentation or playback? |
| `agentic-retrospective-reviewer` | What significant issues, avoidable friction, and useful lessons does the work history establish? |
| `agentic-challenger` | Do the proposed direction, premises, approach, and acceptance criteria hold up against challenge, or is there a stronger alternative? |

Route decision records to `agentic-challenger` (fit to goal, key assumptions, grounds for rejecting alternatives, and overlooked options). Route specifications to `agentic-artifact-reviewer` with the agreed intent as the evaluation standard (whether the specification makes that intent precise and complete, not only readable).

One specialist suffices when one focus covers the task. Add specialists, or separate `agentic-creative-reviewer` passes such as visual presentation and motion playback, only when distinct questions warrant separate judgment. Absorb shared artifact questions into the applicable output review rather than stacking `agentic-artifact-reviewer`. Focuses are not file-type boundaries or reasons to ignore an obvious material defect, but do not expand a review into a comprehensive audit.

The parent selects coverage, consolidates and reconciles findings against evidence and agreed constraints, makes authorized corrections, refreshes affected checks, rechecks conclusions affected by substantive revisions, and reports material limitations. Review adds no approval stage and does not settle user-owned consequential choices. Reviewers do not delegate.

If an explicit prohibition applies or no suitable reviewer is available, apply the relevant focus directly and disclose the reason and lack of independence. Absence of a separate operator request is not a prohibition.

## Establish the review brief

Children start with a fresh conversation, without the parent transcript or the parent's loaded guidance. Supply a self-contained brief containing:

- the goal or evaluation standard;
- the review surface and any settled decisions or specialized criteria needed to assess it;
- applicable task-specific constraints, or `none` explicitly;
- for `agentic-challenger`, the proposed direction, design, or decision record, settled constraints, evidence boundary, and acceptance criteria when defined;
- for `agentic-retrospective-reviewer`, the available work history with gaps identified.

Brief the purpose, evidence, and criteria—not the conclusion to confirm. Cite authoritative repository paths rather than duplicating readable instructions. Source restrictions, desired detail, and existing verification evidence are optional.

For direct review, clarify missing or conflicting material input with the requester before dependent review. If it cannot be resolved, or missing tools, permissions, or environment constraints prevent assessing part of the scope, report that limitation rather than inferring a broader assignment. (Delegated reviewers follow their role's parent-clarification boundary.)

## Review

Inspect applicable evidence directly rather than trusting supplied claims or narration, and judge it against the goal or evaluation standard and applicable constraints: settled decisions, sources, delivered output, work history, integration effects, and actual verification results. Mark any quality you did not directly verify or inspect as unassessed rather than inferring it from source files, proxies, or related checks.

Distinguish defects, grounded risks, improvement opportunities, and preferences relevant to the review's purpose. Support each finding with evidence and a concrete consequence or benefit, and present an improvement as required only when the evaluation standard requires it. A departure from project conventions or an applicable standard, or an abstraction the problem does not need, is a finding only when you can name its concrete cost; for maintainability, name what becomes easier to understand or change.

Match rigor to established requirements, real consumers, trust assumptions, and concrete evidence. Preserve what holds up and recommend proportionate changes; do not invent defensive requirements or substitute a preferred approach for the agreed goal. Surface material conflicts, unknowns, and tool or environment blockers rather than resolving them silently or expanding scope.

## Report

Report material findings first, ordered by consequence or benefit, consolidating related observations. For each, give its kind, a precise evidence reference (paths and lines, commands, or historical records), the consequence or benefit, and a proportionate recommendation. Separate observed facts, inferences, and unknowns, and qualify uncertainty that affects the conclusion.

Then state coverage, checks actually performed, and what remains uncertain or unassessed. State clearly when no finding was established. Leave decisions to the requester; when delegated, return findings and unresolved choices to the parent.

## Follow-up routing

After reconciling findings, route parent-owned follow-up to its owning skill: settled corrections to `agentic-implementing`; unknown causes to `agentic-debugging`; unresolved code structure to `agentic-code-design`; creative choices within settled intent to `agentic-creative-design`; and material changes to goal, scope, compatibility, safety, user-visible behavior, or system direction to `agentic-brainstorming`.
