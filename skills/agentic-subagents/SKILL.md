---
name: agentic-subagents
description: Choose model capability and thinking settings before a subagent launch when the active harness exposes supported controls, within user preferences.
---

# Agentic subagents

Use this skill to configure delegation authorized by a calling workflow when the active harness exposes supported per-launch model or thinking overrides. Preserve the workflow's scope, role boundaries, permissions, harness constraints, and user preferences. Do not change persistent configuration, and retain environment-supplied settings when controls are unavailable without claiming control over them.

Use supported discovery and activation within applicable permissions when inspecting available agents, models, or thinking levels. If explicit selection is unavailable, retain environment-supplied defaults; follow the calling workflow's fallback if delegation itself is unavailable.

## Assess the contribution

Evaluate the delegated unit, not the whole project:

- **Complexity:** Interpretation, ambiguity, and judgment required.
- **Scope:** Interacting concerns that must be understood together, rather than file count.
- **Impact:** Consequence of error, downstream reliance, correction cost, and how readily verification would catch mistakes.

Gathering references for a consequential decision usually needs less capability than making that decision.

## Choose supported settings

Before passing a model override, inspect the models exposed by the active harness through its supported discovery mechanism and use a reported identifier; never infer identifiers from memory, examples, or another environment. If availability cannot be established, retain the environment-supplied model and note that explicit selection was unavailable.

From verified options, follow established user preferences and match capability to the contribution's demands, reserving exceptional-reasoning models for concrete needs beyond normal high-complexity work.

Choose thinking separately from model capability. Before passing a thinking override, inspect which levels the harness reports as supported for the chosen model; if support cannot be established, do not override. Where available, treat **low**, **medium**, **high**, and **xhigh** as a relative scale: low for trivial, fully specified, directly checkable work; medium as the normal starting point; high for deeper reasoning, interacting concerns, or consequential judgment; xhigh for exceptional deliberation. Extra deliberation does not automatically substitute for a more capable model.
