---
name: agentic-tool-interface-design
description: Design, change, or review the caller-visible behavior of CLIs, scripts, and agent tools such as MCP tools, including inputs, help, output, and errors. Skip when simply using a tool.
---

# Agentic tool interface design

Apply this method to the interaction in scope, even for a small utility. Follow established project conventions and consumer contracts. Adopt only the options that serve the intended use.

## Trace the interaction

1. **Identify the caller and each consumer.** Check the request, existing callers, help, schemas, and usage. An agent may build a tool for people or run a command whose output goes straight to a parser. If it remains unclear who will invoke the tool or consume its results, ask the user before making dependent choices. Delegates return that question to the parent.
2. **Work from the next action.** Sketch how the caller discovers the operation, invokes it, interprets what reaches them, and uses the result. Include a case where an omission or failure could change their decision. For an existing tool, trace what callers rely on before changing it.
3. **Show consequential choices.** Include representative invocations and expected results in the design discussion under `agentic-brainstorming`. For routine changes, apply the relevant defaults internally. This method adds no separate document or approval step.

## Shape the operation and inputs

- Group related operations under familiar domain names. Keep command hierarchies shallow. Split operations when callers need them independently. Reuse names, argument meanings, and defaults across the family. Add aliases only for a concrete benefit.
- Prefer positional arguments for the main subject, a collection of peers (`jobs retry j71 j63`), or a familiar sequence. Name qualifiers and roles that are easy to swap (`jobs move j71 --to staging`).
- Choose defaults for the established common case. Make consequential context such as the active account or project discoverable. Avoid widening scope silently when an argument is omitted. Distinguish limits on what changes from limits on what gets displayed.
- Accept identifiers callers already have and return identifiers the next operation accepts. Support selection, batches, files, stdin, or structured inputs where they save callers from reconstructing data or repeating work.
- Prefer non-interactive invocation for agents, automation, and shared tools. Avoid unexpected prompts, pickers, and pagers. For consequential actions, choose explicit targets, previews, or confirmation according to the actual risk. If confirmation is required, an unattended call must have a defined way to supply it or fail clearly.
- Let callers choose and use the operation from its help or tool definition. Cover required inputs, allowed values, defaults, scope, effects, results, and available detail controls as relevant. Keep agent descriptions short and distinguish neighboring tools. Put parameter constraints in the schema where supported.

## Decide what to return

**Favor brevity over saving a follow-up call.** Keep the information needed to interpret and act on the result. Leave investigation detail available on demand. A successful operation may need no text at all.

- **Select for the question.** A scan for problems might report “500 checked, 3 failed” and list only the failures. A lookup of five named files should account for all five, including misses. A data extraction should return the requested data directly.
- **Disclose progressively.** Filter rows, select fields, expand a specific detail, or drill into one item as the use case warrants. Prefer targeted expansion over general verbosity when callers need different details. For recurring investigations, a project workflow can teach `jobs list --status failed --include reason` without making every listing carry reasons.
- **Choose the representation for the consumer.** Prefer compact, scannable text for people and agents when it serves both. Reserve richer presentation for explicitly human-facing tools where the user or project calls for it. Keep meaning independent of color, alignment, or icons. Avoid banners, narration, ornamental borders, and repeated labels that add no information.
- **Respect program contracts.** Use stable, unambiguous values, boundaries, and status signals for parsers. A pipeline may need just one ID on stdout. An agent tool may already have a structured result schema. Add another format only for an identified need.

## Order and group the result

Choose section order, record order, and field order separately. These defaults depend on what the consumer is trying to do.

| Task | Useful order |
|---|---|
| Search or browse an inventory | Rank search by relevance. Use a predictable key such as name for lookup. |
| Check or diagnose | Lead with the outcome, then actionable findings. Prioritize likely causes or consequences over repeated symptoms. |
| Match answers to inputs | Preserve input order and associate each result with its subject. |
| Review recent activity or reconstruct events | Newest first for recency, chronological for reconstruction and execution logs. |
| Navigate a hierarchy or extract data | Preserve meaningful parent-child relationships and source order. |
| Perform a change or follow instructions | Report outcome, affected resources, then detail. Give steps in execution order. |

Within records, lead with identity and the requested value or outcome, then supporting context. Keep diagnostics beside their subjects. Group shared information when the association stays clear. Use stable tie-breakers when comparing results or paging through them.

For example, the same jobs can appear in different orders in a recent failures list and a subsequent retry report.

```text
$ jobs list --status failed --limit 2
Showing 2 of 17 failed jobs, newest first
j71  build-api
j63  build-docs

$ jobs retry j63 j71
1 queued, 1 skipped
j63  queued as j82
j71  skipped, retry j81 already running
```

## Distinguish delivery limits, effects, and failures

- **Coverage.** Make filtering, omissions, and continuation clear where they affect interpretation. Distinguish what was selected, what completed, and what is shown. For example, an MCP link checker returning one page of findings can supply a next cursor and separately identify unreadable paths. Fetching the next page cannot resolve an unreadable file.
- **Delivery.** Check what a terminal, pipeline, or agent harness actually retains. For large results, prefer bounded, selectable output with a way to retrieve the rest. Account for known clipping behavior without assuming every harness preserves the same end.
- **Outcome.** Distinguish no matches, findings from a completed check, incomplete work, and execution failure. Follow the host's result and error conventions. For CLIs, keep results on stdout, diagnostics and progress on stderr, and define meaningful exit statuses. A completed check can report findings on stdout and still exit nonzero.
- **Recovery.** Say what failed, why when known, and how to proceed when useful. Report completed effects even if a later step failed. Identify what was skipped, what can be retried, and any uncertain effects that need checking before retrying.

## Verify the delivered interaction

During implementation, exercise representative calls through the actual interface. Check discovery, ordinary results, relevant limits and failure cases, and the next action using only what the consumer receives. For a pipeline, inspect the streams and status separately. For an agent tool, inspect the exposed schema and delivered response. For mutations, compare reported effects with actual state in an authorized test setting.

During review, judge the same interaction against the intended consumers and available evidence. Distinguish observed behavior from predictions. Keep checks proportional to the contract and flag any material delivery behavior that remains unverified.
