# Context Compaction

**Context Compaction** keeps a long conversation session within the model's context window by folding older turns into a summary. It changes only what the model is sent: the full messages stay in the session history and in the chat view.

This page is about **session context**, not long-term memory storage. If you want to merge or rewrite stored memories in a memory provider, see [Bot Memory Management](./memory.md).

## How Compaction Works {#how-it-works}

Compaction is automatic and has no settings. Before every model request, including between the steps of a single run, Memoh checks whether the request fits the chat model's context window minus the room reserved for the reply. If it does not, Memoh compacts on the spot and continues the same run. The chat shows **Compacting context…** while it works.

- One compaction folds everything it can into a single rolling summary, earlier summaries included, so the session carries one summary rather than a stack of them.
- What the next call needs stays word for word: the message being answered and the most recent complete tool calls with their results, up to about a quarter of the available room (at most 32,000 tokens).
- A tool call is never separated from its results. Folded tool results stay reachable: the summary keeps references the bot can use to read the original result back.
- The session's own chat model writes the summary and reuses the provider's prompt cache where it can. OpenAI Codex models take part like any other model.
- History has no time limit. A session that sat idle for days keeps its full context and is compacted only when it no longer fits.

Compaction applies to web chat sessions, IM channel conversations, and **discuss** conversations.

The one prerequisite: the chat model must declare a **Context Window** in its model settings. Without it, Memoh cannot budget the request, and a run that needs to compact stops with `compaction.model_unavailable`. See [Providers And Models](../integrations/providers/llm.md).

## Edits, Retries, And Forks {#edits-retries-forks}

Memoh saves each compaction as a history checkpoint. Editing or retrying a message, or deleting messages, moves the session back to the last checkpoint before that point, so the context never carries a summary of messages that are gone. A forked session starts from the source session's checkpoint at the fork point instead of compacting the same history again. Clearing a session's history also drops its checkpoints.

## Watch Context Usage {#context-usage}

The session status panel and the `/status` slash command show how much of the context window the session uses. Once usage passes 70%, the panel notes that older conversation will be condensed automatically. Context usage is an estimate, so treat the percentages as guidance rather than exact numbers.

Sessions that run on an external agent (Codex, Claude Code, Grok Build) are compacted by that agent; use its `/compact` command. See [External Agents / ACP](./acp.md).

## Compaction Logs {#compaction-logs}

On the bot's **Advanced** tab, the **Compaction** section opens **Compaction Logs**: each run with its **Status** (OK, Pending, Error), **Time**, **Duration**, **Error**, and token usage. Use it to confirm that compaction runs or to diagnose a failure.

If a request still does not fit after compaction, the run stops and asks you to shorten the request, start a new conversation, or switch to a model with a larger context window.

## Context Compaction vs Memory Compaction

These two features sound similar but solve different problems:

| Feature | Scope | Trigger | Result |
|---------|-------|---------|--------|
| **Context Compaction** | One active session | Automatic, before a request that does not fit | Summarizes older chat history for future requests |
| **Memory Compaction** | Long-term memory provider | Memory tab | Rewrites stored memory entries |

Use **Context Compaction** when one conversation has become too large; it happens on its own.

Use **Memory Compaction** when the bot's stored memories themselves have become noisy or redundant.

## Next Steps

- To inspect session runtime information, see [Sessions](./sessions.md).
- To manage long-term memory instead of session context, see [Bot Memory Management](./memory.md).
