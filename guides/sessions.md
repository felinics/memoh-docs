---
url: /guides/sessions.md
description: Conversation threads, chat vs. discuss mode, and starting fresh.
---

# Sessions

A **session** is one conversation thread. It has its own short-term context, while the bot's memory and files are shared across every session.

## Start fresh

Send `/new` or choose **New Session** in the app when you change topics or a conversation gets long. Your old session stays in the sidebar.

| Command | Result |
|---|---|
| `/new` | New session using the default type for this chat |
| `/new chat` | New session where the bot replies to every message |
| `/new discuss` | New session where the bot listens and speaks only when useful. Available on chat platforms, not in the app. |

## Chat vs. discuss

* **Chat** is the default in the app and in direct messages. You send a message and the bot replies.
* **Discuss** is the default in group chats. The bot follows the conversation and decides when to speak. Staying quiet is normal.

```text
In this group, only jump in when someone mentions you, asks a direct
question, or says something that's factually wrong.
```

## Session types

| Type | Created by |
|---|---|
| **Chat** / **Discuss** | You, in the app or on a chat platform |
| **Schedule** | Each run of a [scheduled task](./schedule.md) |
| **Subagent** | The bot handing part of a task to a helper |
| **ACP Agent** | A [coding agent](./acp.md) such as Claude Code or Codex |

Use the sidebar to switch, search, filter by type, rename, or delete sessions. Deleting a session permanently removes its messages.

## Session status

Type `/status` or open the status panel to see the message count, context usage, cache hit rate, and active skills. **Compact Now** (or `/compact`) summarizes older messages so the session can continue. See [Context compaction](./compaction.md).

## Subagents

For large tasks, the bot can split the work among subagents that run in parallel:

```text
Research these five companies in parallel, one subagent each, then merge the
results into one comparison table.
```

Subagents have nearly all of the bot's tools, but they can't message you, ask you questions, or start their own subagents. The session panel shows any that are currently running.
