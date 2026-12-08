---
name: agentic-reviewing
description: Independently review code, documents, assets, designs, implementations, or work history for defects, grounded risks, and useful improvements without editing.
---

# Agentic reviewing

Use this skill to review code, documents, assets, designs, proposed changes, implementations, or work history.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; repository instructions may specialize this guidance (including when review is warranted) without expanding scope or permission. Surface material conflicts rather than resolving them silently. Review remains report-only.

## When independent review is warranted

Other skills' review checkpoints cite this trigger; each checkpoint names its reviewer, scope, and timing. New independent review is warranted when the work under assessment involves any of:

- several viable designs or approaches, where neither the request nor an established convention settles the choice and it would materially change the result;
- a non-routine change whose structural breadth or complexity could hide defects or a materially simpler model—such as spanning multiple owners or seams, introducing new abstractions or stateful coordination, or combining several moving parts;
- a change to a public contract or compatibility, such as an interface, format, command, or behavior relied on outside the change;
- a step that is hard to reverse, such as a data migration, deletion, or publication;
- guidance that changes how agents behave, such as skills, role prompts, or repository instructions;
- work meant for delivery whose quality can be judged only by inspecting or playing the result, such as visual, typographic, or motion work.

Routine and uniform mechanical work need no review, whatever the size, **except** for public-contract/compatibility changes or hard-to-reverse steps (where mistakes reach others or cannot be taken back). Outside these cases, review is optional at your judgment.

Reuse directly applicable independent review instead of repeating it. Reuse covers only the questions and evidence actually assessed; materially changed assumptions, designs, results, or history require refreshing affected conclusions. Work-history review has its own trigger in `agentic-implementing`.

## Delegate required independent review

When new independent review is warranted, delegate it to a suitable available reviewer. This instruction authorizes the coordinating agent to launch that review without a separate operator request, within the active task, permissions, and role boundaries.

Select the reviewer whose primary question matches the assignment:

| Reviewer | Primary question |
|---|---|
| `agentic-implementation-reviewer` | Does the implementation deliver the agreed behavior? |
| `agentic-code-design-reviewer` | Does the solution fit a coherent, understandable model? |
| `agentic-plan-reviewer` | Is this a sound, proportionate route to the settled outcome? |
| `agentic-instruction-reviewer` | Will the guidance produce the intended behavior? |
| `agentic-artifact-reviewer` | Can the intended people or systems interpret and use the document or asset correctly? |
| `agentic-creative-reviewer` | Does the delivered visual, typographic, or animated output achieve its intended experience in actual presentation or playback? |
| `agentic-retrospective-reviewer` | What significant issues, avoidable friction, and useful lessons does the work history establish? |
| `agentic-premise-checker` | Does the proposed direction serve the intended outcome on supported premises? |

Route decision records to `agentic-premise-checker` (fit to outcome, material assumptions, and grounds for rejecting alternatives). Route specifications to `agentic-artifact-reviewer` with the agreed intent as the evaluation standard (whether the specification makes that intent precise and complete, not only readable).

One specialist is sufficient when one focus covers the task. Use multiple specialists (or separate `agentic-creative-reviewer` passes with distinct briefs, such as visual presentation vs. motion playback) only when distinct questions warrant separate judgment, not merely because roles exist. Absorb shared artifact questions into the applicable output review rather than automatically stacking `agentic-artifact-reviewer`. Focuses are not file-type boundaries or reasons to ignore an obvious material defect, but do not silently expand a review into a comprehensive audit.

The parent selects coverage, consolidates related findings, reconciles them against evidence and agreed constraints, makes authorized corrections, refreshes affected checks, and reports material limitations. Review adds no approval stage and does not settle user-owned consequential choices. Reviewers do not delegate.

If an explicit prohibition applies or no suitable reviewer is available, apply the relevant focus directly and disclose the reason and lack of independence. Absence of a separate operator request is not a prohibition.

## Establish the review brief

Children start with a fresh conversation, without the parent transcript or the parent's loaded guidance. Supply a self-contained brief containing:

- the outcome or evaluation standard;
- the review surface and any settled decisions or specialized criteria needed to assess it;
- applicable task-specific constraints, or `none` explicitly;
- for `agentic-retrospective-reviewer`, the available work history with gaps identified.

Brief the purpose, evidence, and criteria—not the conclusion to confirm—so the reviewer judges the work rather than inheriting the author's reasoning. Cite authoritative repository paths where available rather than duplicating readable instructions. Source restrictions, desired detail, and existing verification evidence are optional.

For direct review, clarify missing or conflicting material input with the requester before dependent review; if it cannot be resolved—or if missing tools, permissions, or environment constraints prevent assessing part of the scope—report that limitation directly rather than inferring a broader assignment. (Delegated reviewers follow their role's parent-clarification boundary.)

## Review

Inspect applicable evidence directly rather than trusting supplied claims or narration. Compare the outcome or evaluation standard and applicable constraints against the relevant evidence: settled decisions, sources, delivered output, work history, integration effects, and actual verification results.

Leave any quality that was not directly verified or inspected explicitly unassessed rather than inferring it from source files, proxies, or related checks. In particular, source settings, isolated previews, stills, or passing technical checks do not establish visual composition, rendered readability, or motion playback quality.

Distinguish defects, grounded risks, improvement opportunities, and preferences relevant to the review's purpose. Support each finding with evidence and a concrete consequence or benefit. Do not present an optional improvement as required unless the evaluation standard requires it. For maintainability claims, identify what becomes easier to understand or change; pattern preference or taste alone does not establish a finding. A departure from established project conventions or an applicable standard (such as the code defaults in `agentic-code-design`), or an abstraction the problem does not need, is a finding when you can name its concrete cost.

Match rigor to established requirements, real consumers, trust assumptions, and concrete evidence. Preserve what holds up and recommend proportionate changes. Do not invent defensive requirements or substitute a preferred approach for the intended outcome. Surface material conflicts, unknowns, and tool or environment blockers rather than silently resolving them or expanding scope.

## Report

Report material findings first, ordered by consequence or benefit. Consolidate related observations; do not optimize for finding count. For each finding, state its kind, precise evidence reference (paths and lines, commands, or historical records), consequence or benefit, and a proportionate recommendation. Separate observed facts, inferences, and unknowns, and qualify uncertainty that affects the conclusion.

Then state coverage, checks actually performed, and remaining uncertainty—including material questions or qualities that could not be assessed. Clearly state when no finding was established. Do not make edits or take over decisions during review; when delegated, return findings and unresolved choices to the parent.

## Follow-up routing

After reconciling findings, route parent-owned follow-up to its owning skill: settled corrections to `agentic-implementing`; unknown causes to `agentic-debugging`; unresolved code structure to `agentic-code-design`; creative choices within settled intent to `agentic-creative-design`; and material changes to outcome, scope, compatibility, safety, user-visible behavior, or system direction to `agentic-brainstorming`.
