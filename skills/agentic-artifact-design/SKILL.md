---
name: agentic-artifact-design
description: Shape or revise documents, agent guidance, and assets when purpose, consumers, form, or ownership affect the result; also use for the defaults on every document edit, including PR descriptions, and every guidance edit that changes agent behavior. Skip chat replies, commit messages, and source comments.
---

# Agentic artifact design

Use this skill to create or substantially revise documents, agent guidance, game assets, or other lasting outputs whose purpose, consumers, form, ownership, or local conventions affect the result. Skip the design method for incidental edits that fit an established shape, but apply [Document defaults](#document-defaults) to every document edit, including pull request descriptions, and [Guidance defaults](#guidance-defaults) to every guidance edit that changes behavior, however small. Skip routine replies, commit messages (which follow repository conventions), source comments (covered by the code defaults in `agentic-code-design`), and ordinary source code, configuration, and structured data. Text that instructs an agent is guidance wherever it is stored, such as a prompt in a TOML or source file.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently. This skill supplies method only and grants no mutation or persistence authority.

## Establish the contract and owner

Determine the consumers (people or systems), purpose, enabled action or experience, authority, expected lifetime, destination, required format, and content status (current reference, instruction, rationale, decision history, proposal, plan, report, or fiction). Let purpose determine form, organization, and detail. Surface missing input only when it materially alters the result; do not ask about routine formatting.

After higher-authority instructions, follow in order:
1. Required contracts, templates, schemas, and generated-source ownership.
2. Clear precedent from comparable artifacts in the same owning area (as evidence, not unconditional law).
3. The defaults in this skill.

Inspect only what is needed: applicable instructions, destination owner, relevant indexes, a few same-kind examples, templates/generated markers, and doc checks. Edit the owning source rather than generated output, then regenerate and verify.

## Document defaults

Apply these defaults to every document, including small edits. Project conventions, required templates, and the destination's format take precedence. Each sentence, section, and element must serve a concrete reader need now: something it lets the reader do, decide, or understand, even if that reader arrives months later.

On every edit:
- **Preserve meaning, terms, and voice:** Keep the author's meaning, terminology, and voice, and limit changes to the requested passage and whatever it makes inconsistent or misleading. Rewrite more broadly only when asked for an editorial pass.
- **Check changed claims:** Check each changed claim against a source that can establish it: a specification for requirements, code for implemented behavior, a recorded run for what passed and under which conditions. Qualify a consequential claim you cannot verify rather than stating it as fact. Write commands so readers can copy them as they are, and run them where practical.
- **No fluff:** Cut introductions that announce what follows, restatements, promotional language, needless hedging, headings that repeat their only sentence, and incidental process narration; keep evidence, such as how a result was verified. Write plainly, with short sentences, active voice, and one term per concept.
- **One home per changing fact:** Give each changing fact, rule, or decision one maintained home, and link to it or generate other views from it. Repeat information only at the point of use where readers would otherwise miss it, such as a prerequisite right before an irreversible step.
- **Readable form:** Apply to the passage you write or change: keep paragraphs short. Use lists for independent items, numbered steps for sequence, tables for repeated comparisons, code blocks for exact syntax, and diagrams where they make relationships clearer. Keep reasoning in prose where its steps connect; do not fragment it into bullets or force scannable items into paragraphs.
- **Current state, not history:** Describe what is true now; version control keeps past versions. Update or remove superseded text rather than appending corrections or leaving it to look current. Keep history only where it is the document's purpose (changelogs, decision records, incident reports) or where a rejected option or failed attempt saves the next reader from repeating it.

For substantial documents:
- **Structure for the reader:** Identify who will read the document and what they come to do (learn, complete a task, look something up, or understand a decision), and organize around that use rather than the order of discovery. A short document may serve several of these needs; keep them distinguishable.
- **Lead with what the reader needs first:** For most documents that is the outcome, decision, or conclusion; for a README, what the project does and how to start; for a pull request, what changed and why; for reference material, the entry itself.
- **Let readers confirm success:** Give a how-to a recognizable result, make a specification distinguish materially different outcomes, and show in a plan what each next step depends on.
- **Keep context that cannot be rebuilt cheaply:** Record the constraint that decided a design and the evidence behind a finding. Give a handoff the last confirmed state and open questions in terms its reader can locate without the conversation, and make standalone transfer artifacts usable on their own while citing authoritative sources.
- **Make status clear:** Distinguish proposals, decisions, observations, and uncertainty where status matters, and keep intended behavior, current implementation, verification, and acceptance distinguishable.
- **Synthesize:** Prefer useful synthesis to exhaustive reproduction, and add examples where they resolve ambiguity or ease correct action.

## Guidance defaults

Agent guidance includes skills and their discovery descriptions, role prompts, delegation briefs, system prompts, and repository instruction files. Apply these defaults, together with the document defaults, to every guidance edit that changes what an agent will select, do, treat as required, or hand off; a one-word change from *must* to *prefer* qualifies. Required formats, such as a skill's metadata or the repository's ownership rules, take precedence. Each sentence must enable a needed decision or prevent a plausible wrong one; text that changes no behavior is pure cost, because agents read it every time it loads.

- **Descriptions decide loading:** A caller often sees only the description when choosing what to load. State the task, the condition that distinguishes it, and where a neighboring skill fits better. Include a launch requirement only when the caller needs it before reading the body; keep procedures in the body.
- **Activation and end:** State the observable condition that activates each rule and its scope. Say where the work stops or hands off when continuing would duplicate work, exceed authority, or block the caller.
- **Obligation in words:** Mark each rule as a requirement (*must*), a default the reader may depart from with a reason (*prefer*, *by default*), or an option (*may*). Where instructions interact, say which governs.
- **Reasons beside rules:** Put a short reason next to its rule when it helps the reader handle unfamiliar cases without extending the rule past its purpose; move only longer rationale aside, and keep clear what is binding. Express importance through reasons rather than capitals or repeated warnings, which agents apply beyond their scope; bold may mark a boundary at the point of action.
- **Freedom matched to risk:** Leave routine choices to judgment. Prescribe an exact method or value only where the outcome depends on it, and offer a preferred method as a default where it saves exploration. Current implementation or tuning does not make a detail a requirement.
- **Examples that show the deciding difference:** Agents copy an example's incidental details. Choose examples that isolate the fact that changes the action, such as two similar cases with different outcomes, and say which details are required. Where an exact output format leaves plausible ambiguity, one literal example may resolve it.
- **Organized by decision:** Give independent rules separate lines, number steps whose order matters, and keep each exception next to the action it qualifies. Spend words where a mistake is plausible, not on what the reader would do anyway.
- **Budget always-loaded text:** Descriptions, system prompts, and repository instruction files cost context in every session. Keep them to what every session needs and move detail into bodies loaded on demand.
- **One owner, delivered where needed:** Keep each rule in one maintained home: stable authority in the role or system prompt, project facts in repository instructions, reusable method in skills, and assignment-specific choices in the brief. Resolve contradictions and duplicates; generated copies of one source are fine. A fresh-context agent sees only its role and brief, so tell it which sections to read, quote a critical constraint it cannot open, and leave out the conclusion you want confirmed when you need its independent judgment.

## Shape and draft

- Give every element a reason to be there, including expressive or narrative use. Adapt templates to the content rather than inventing content to fill them.
- For assets, apply the contract, ownership, and status rules; do not impose prose defaults on artistic assets.

**Fictional text:** Ground wording and voice in the text's author, intended reader, setting, and status; repeated jargon or instructions do not create credibility on their own.

When another task skill applies (such as `agentic-implementing` or `agentic-creative-design`), it owns task-specific method, evidence, and completion; apply this skill inline for purpose, consumer fit, and ownership without adding a separate review checkpoint.

Refine after drafting against the defaults, and replace vague references with owned paths or concepts.

## Verify and deliver

Check purpose, consumer usability, factual alignment with sources, single ownership of changing facts, accurate links/commands/constraints, and generated-source integrity. Run applicable format, link, or repo checks, then inspect the artifact as consumers meet it—documents as rendered with resolving links, assets in their target engine, tool, or pipeline. A correct source file does not establish that the delivered artifact works; leave uninspected delivery qualities explicitly unassessed.

For guidance, verify the behavior it is meant to change. Check discovery by setting a realistic request against neighboring descriptions. Where practical and permitted, check execution by giving a fresh agent the guidance it would actually receive and inspecting its action, including a nearby case where the guidance should not apply; for consequential changes, compare old and new behavior on the same cases. A required instruction review may use the same cases rather than adding a separate pass. Report predicted behavior separately from observed behavior. A careful reading can suffice to verify minor edits, but the review trigger in `agentic-reviewing` still decides whether independent review is required.

Before delivering a standalone artifact that meets the review trigger in `agentic-reviewing`, delegate a fresh-context review unless directly applicable independent review can be reused. This checkpoint authorizes delegation without a separate operator request, within permissions and role boundaries. Apply `agentic-reviewing` for reviewer selection, reuse, and fallback rules:
- Use `agentic-instruction-reviewer` as the primary reviewer for standalone guidance whose primary risk is agent behavior, adding `agentic-artifact-reviewer` only if separate document/asset usability judgment is warranted.
- Use `agentic-artifact-reviewer` for other standalone documents and assets (except decision records, which `agentic-reviewing` routes to `agentic-premise-checker`), avoiding stacked reviews over the same questions.

Reconcile material findings before delivery and recheck conclusions affected by substantive revisions. Keep the artifact in the active interaction unless a file is requested or required by applicable instructions within write authority; do not invent documentation, logs, or process artifacts.
