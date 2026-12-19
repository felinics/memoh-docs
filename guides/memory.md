---
url: /guides/memory.md
description: >-
  How your bot remembers you across sessions and channels, and how to teach it,
  check it, and clean it up.
---

# Memory

Memory is what a bot knows about you and its work beyond the current conversation. It's shared across all sessions and channels, and the bot recalls relevant memories automatically when it needs them.

## Teach it

```text
Remember: I prefer short answers, and every report should start with a
three-line summary.
```

```text
Remember that the Acme project uses the staging server, never production.
```

The bot also saves useful facts on its own, such as decisions you made or how you like your work done.

## Check and correct it

```text
What do you remember about me?
```

```text
That's outdated. I moved to Shenzhen. Update it.
```

```text
Delete everything about the old pricing plan.
```

## In the app

The bot's **Memory** tab lets you:

* **Search**, **edit**, and **delete** memories
* **Add** a memory by hand, or create one from selected chat messages
* **Compact** to merge duplicates and drop stale entries. A lower ratio is more aggressive, and **Decay Days** limits compaction to older memories.
* **Rebuild** the search index, for example after changing the embedding model

If the tab shows no provider, choose one under **Memory Provider** on the **General** tab. See [Memory providers](../integrations/providers/memory/builtin.md).

## Memory vs. compaction

| | Memory | [Context compaction](./compaction.md) |
|---|---|---|
| Scope | Everything the bot has learned | One conversation |
| Lasts | Until you change it | That session only |
| Use it to | Keep facts and preferences | Make a long chat fit the model |

::: tip What not to store
Don't put passwords or API keys in memory. Enter secrets in **Settings**, or type them yourself when you [take over the browser](./container.md#watch-and-take-over).
:::
