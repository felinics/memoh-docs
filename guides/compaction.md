---
url: /guides/compaction.md
description: >-
  How long conversations are summarized automatically so they keep fitting the
  model.
---

# Context compaction

When a conversation gets long, Memoh summarizes the older messages so the session keeps fitting in the model's context window. It's **on by default and needs no setup**.

* When the history reaches about **50%** of the context window, Memoh compacts it in the background.
* If it reaches about **75%** first, Memoh compacts it before the next reply.
* Either way, the history goes back down to about **40%**.

This affects one session only. To clean up what the bot has stored long-term, see [Memory](./memory.md).

## Compact now

Type `/compact` or choose **Compact Now** in the session status panel. Compacting by hand shrinks the session as much as possible. `/status` shows how full the context is. This is an estimate.

## What's preserved

* A tool call and its result are always kept or summarized together.
* Images and files become `[image]` and `[file]` markers.
* Summaries that come back empty, truncated, or no smaller than the original are discarded.

## Settings

On the bot's **Compaction** tab:

| Field | Notes |
|---|---|
| **Compaction Enabled** | On by default |
| **Compaction Threshold** | `0` (the default) uses the automatic policy above. A number switches to a fixed token threshold. |
| **Compaction Ratio** | Only used with a fixed threshold |
| **Compaction Model** | Defaults to the chat model |

The tab also shows a log of each compaction run, with its status, summary, and token usage.

::: warning Codex models
OpenAI Codex models can't write summaries. If the chat model is a Codex model, choose a different **Compaction Model**, or automatic compaction won't run.
:::

If compaction fails with `compaction.model_unavailable`, the model is either missing, disabled, not a chat model, a Codex model, or doesn't have a known context window. Check the model settings in [Models](../integrations/providers/llm.md).
