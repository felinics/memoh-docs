---
url: /integrations/providers/memory/builtin.md
description: Where a bot's long-term memory is stored, and how to turn on semantic search.
---

# Memory providers

A **memory provider** is where a bot's [memory](../../../guides/memory.md) is stored. The **built-in** provider needs no setup and handles:

* saving memories from conversations automatically
* recalling relevant memories during chat
* adding and editing memories by hand
* compaction and rebuilds

The bot can also read its memory as Markdown in its workspace (`MEMORY.md` plus the `memory/` folder).

## Set up

1. Open **Memory Providers** and choose **Add Memory Provider**. Give it a name and choose the `builtin` type.
2. Optionally, choose an **Embedding Model** from one of your [model providers](../llm.md) to turn on **semantic search** (finding memories by meaning, not just by matching words). Leave it empty to use structured recall only.
3. On the bot's **General** tab, choose the provider under **Memory Provider** and **Save**.

If you change the embedding model later, choose **Rebuild** on the bot's **Memory** tab to re-index.

## Day-to-day use

Once the provider is assigned, manage memories from the bot's **Memory** tab or just by asking. See [Memory](../../../guides/memory.md).
