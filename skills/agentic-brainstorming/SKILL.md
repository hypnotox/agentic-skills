---
name: agentic-brainstorming
description: Brainstorm open questions, resolve material choices about goals, scope, compatibility, safety, behavior or direction, and agree on a design before substantial work in any medium, even for a clear request.
---

# Agentic brainstorming

Use this skill for open-ended discussion, material choices and upfront design. Judge the **whole change**. Treat a new feature, a contract change, a new ownership model or a substantial artifact as a design decision even when each edit follows a convention. Reuse designs already accepted by the user. Leave routine local choices and mechanical edits to `agentic-implementing`.

Safety, permissions, harness constraints, explicit requests, and applicable repository instructions remain authoritative; surface material conflicts rather than resolving them silently.

## Guide the conversation

Answer the user's latest question and connect it back to the goal of the brainstorm. As the discussion progresses, weave what you've agreed and what remains open into your replies. Distinguish suggestions from decisions. After a side question, return to any material choice that still needs the user's input.

When you have enough to move forward, briefly recap what's settled and say what you're ready to do. Offer that concrete next step, or proceed if it's already authorized and the necessary decisions are settled. If the goal was simply to explore, summarize where the discussion led without forcing a decision or inventing a follow-up.

## Frame the goal and explore options

1. Use `agentic-exploration` to establish how things work now. Separate the goal, constraints and acceptance criteria from suggested mechanisms, examples and current tuning. Respect explicit requirements. Identify the consequential decisions across the whole change, including integration and verification.
2. Share relevant facts and ask targeted questions where priorities are unclear. Propose observable acceptance criteria when the goal needs them. For a clear goal, go straight to concrete options.
3. You may delegate to `agentic-ideator` when fresh context would materially widen an open-ended or multi-path discussion, including before or alongside clarification. Prefer doing so when the user asks for broader ideas.
   - No separate operator request is needed within the active task, evidence boundary, and permissions. Brief the problem or initial goal, known constraints, evidence boundary, and applicable task-specific constraints or `none`.
   - Weigh the report against evidence. Surface useful clarifying questions, framing refinements, and clearly labeled optional high-leverage adjacent ideas to the user.
4. Challenge the user's suggestion and your own preferred approach on equal terms, even when both work. Look for 2–3 genuinely different approaches and compare them against the same constraints. Show how each would work, what it simplifies or costs, and the implications for compatibility and reversibility. If only one path fits, explain what rules out plausible alternatives without inventing any.
5. Apply the relevant design methods inline. Use `agentic-code-design` for architecture and refactor boundaries, `agentic-tool-interface-design` for how callers invoke commands or tools and consume results, `agentic-artifact-design` for outlines or specimens, and `agentic-creative-design` for visual or motion studies. Teach an experienced collaborator by naming and explaining techniques where they illuminate a choice or a surprising consequence. Skip generic tutorials.

## Resolve uncertainty before committing

- For consequential unknowns, state what observation would distinguish the options. Investigate or run a proportionate, authorized probe now. Report what it showed and what it could not establish. Keep probes separate from production work. If the study itself requires substantial implementation, agree on its scope and purpose first.
- When the outcome can only be observed later, settle the goal, observable trigger and response to each relevant outcome upfront. If no sound decision is possible yet, surface the blocker and the next discriminating check.
- Recommend the simplest coherent design that meets the goal. Explain the deciding evidence and what would change your recommendation. Address concrete risks under the project's established compatibility, validation, security, recovery, testing and trust assumptions. Avoid speculative scope.

## Challenge checkpoint

Once there is a concrete candidate, before asking for a decision or relying on it, read and apply `agentic-reviewing` using `agentic-challenger`. Brief the goal, proposed direction or design sketch, acceptance criteria (when defined), settled constraints, evidence, evidence boundary and applicable task-specific constraints or `none`. Earlier exploration or ideation does not replace this check.

Bring the strongest material objections, gaps and viable counterproposals into the discussion. Explain how they affect the recommendation. Could two people follow the design and still deliver materially different behavior, architecture or experiences? Resolve those choices before execution.

## Agree on the design

Walk the user through the design, trade-offs and acceptance criteria. For code, include the `agentic-code-design` walkthrough with pseudocode in the proposal. Invite input and wait for confirmation before dependent work, including writing tests, drafting the deliverable or assigning writes. A clear goal, a suggested solution or an announcement of intent does not establish agreement.

If the user explicitly delegates a decision, explain your choice and proceed within that authority. Delegated agents return unresolved material choices to the parent. While a decision is open, continue independent work.

Keep the decision in the active interaction by default; persist it only when requested or required by applicable repository instructions within write authority. Once settled, preserve the boundary and reopen it only on consequential new evidence.
