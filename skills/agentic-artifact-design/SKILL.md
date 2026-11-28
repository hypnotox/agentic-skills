---
name: agentic-artifact-design
description: Shape or revise substantial documents and assets when purpose, consumers, form, ownership, or repository conventions affect the result; skip routine replies and incidental edits.
---

# Agentic artifact design

Use this skill to create or substantially revise documents, game assets, or other lasting outputs whose purpose, consumers, form, ownership, or local conventions affect the result. Skip routine replies, incidental edits with an established shape, commit messages, source comments, source code, configuration, and structured data.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently. This skill supplies method only and grants no mutation or persistence authority.

## Establish the contract and owner

Determine the consumers (people or systems), purpose, enabled action or experience, authority, expected lifetime, destination, required format, and content status (current reference, instruction, rationale, decision history, proposal, plan, report, or fiction). Let purpose determine form, organization, and detail. Surface missing input only when it materially alters the result; do not ask about routine formatting.

After higher-authority instructions, follow in order:
1. Required contracts, templates, schemas, and generated-source ownership.
2. Clear precedent from comparable artifacts in the same owning area (as evidence, not unconditional law).
3. The defaults in this skill.

Inspect only what is needed: applicable instructions, destination owner, relevant indexes, a few same-kind examples, templates/generated markers, and doc checks. Edit the owning source rather than generated output, then regenerate and verify.

## Shape and draft

- Give every element a reason to be there, including expressive or narrative use. Adapt templates to the content rather than inventing content to fill them.
- Give each changing fact, rule, or decision one authoritative home; reference or derive other views rather than creating competing owners.
- Preserve context needed to interpret, use, and maintain the artifact (reasoning, design intent, usage constraints). Make standalone transfer artifacts independently usable while citing authoritative sources.
- Distinguish proposals, decisions, observations, history, and uncertainty where status matters; keep intended behavior, current implementation, verification, and acceptance distinguishable.
- For documents, prefer useful synthesis over exhaustive reproduction; add examples when they resolve ambiguity or materially ease correct action.

**Explanatory and operational prose:** Lead with the outcome, rule, decision, or conclusion the reader needs; organize around reader use rather than discovery order. Use connected paragraphs by default, bullets for independent items, numbering for sequence or priority, tables for repeated comparisons, code blocks for exact syntax, and diagrams when relationships become clearer. Match repository terms, spelling, and formatting; cut promotional language, filler, tool narration, and stale-prone detail while preserving essential qualifications.

**Fictional text:** Ground wording and voice in the text's author, intended reader, setting, and status; repeated jargon or instructions do not create credibility on their own.

**Agent guidance and instructions:** State intended behavior directly and make applicability, precedence, and obligation (requirement, default, or option) explicit. Express obligation in words and importance through reasons—avoid capitals or repeated warnings that over-trigger beyond their scope. Prescribe a method or exact value only when required for the outcome, not merely because the current implementation uses it. Separate instructions from rationale and examples, clarify required vs. incidental example details, and resolve contradictions or duplicate rules.

When another task skill applies (such as `agentic-implementing` or `agentic-creative-design`), it owns task-specific method, evidence, and completion; apply this skill inline for purpose, consumer fit, and ownership without adding a separate review checkpoint.

Refine after drafting: remove repetition and filler, replace vague references with owned paths or concepts, and keep maintained artifacts current without leaving superseded material looking current.

## Verify and deliver

Check purpose, consumer usability, factual alignment with sources, single ownership of changing facts, accurate links/commands/constraints, and generated-source integrity. Run applicable format, link, or repo checks, then inspect the artifact as consumers meet it—documents as rendered with resolving links, assets in their target engine, tool, or pipeline. A correct source file does not establish that the delivered artifact works; leave uninspected delivery qualities explicitly unassessed. For guidance whose behavior matters, assess how agents following it would act (including where it should not apply) through instruction review or observation where practical.

Before delivering a standalone artifact that meets the review trigger in `agentic-reviewing`, delegate a fresh-context review unless directly applicable independent review can be reused. This checkpoint authorizes delegation without a separate operator request, within permissions and role boundaries. Apply `agentic-reviewing` for reviewer selection, reuse, activation, and fallback rules:
- Use `agentic-instruction-reviewer` as the primary reviewer for standalone guidance whose primary risk is agent behavior, adding `agentic-artifact-reviewer` only if separate document/asset usability judgment is warranted.
- Use `agentic-artifact-reviewer` for other standalone documents and assets (except decision records, which `agentic-reviewing` routes to `agentic-premise-checker`), avoiding stacked reviews over the same questions.

Reconcile material findings before delivery and recheck conclusions affected by substantive revisions. Keep the artifact in the active interaction unless a file is requested or required by applicable instructions within write authority; do not invent documentation, logs, or process artifacts.
