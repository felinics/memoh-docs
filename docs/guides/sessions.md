# Sessions

A **Session** is an independent conversation thread between a user and a bot. Each session maintains its own context window and message history, allowing the bot to focus on a specific topic or task without interference from other conversations.

## Concept: Conversation Isolation

When you chat with a bot, your messages are grouped into a session. The bot uses the session's history to maintain context. Starting a new session resets this context, giving you a fresh conversation without losing the previous one.

Sessions are scoped per bot: each bot manages its own set of sessions independently.

## Session Types

Memoh uses five session types to separate different kinds of bot activity:

| Type | Description |
|------|-------------|
| **Chat** | Standard user-initiated conversations. This is the default session type when chatting with a bot. |
| **Discuss** | Observation-oriented conversation mode. The bot may stay silent by default and only speaks when it decides to send a real reply into the conversation. |
| **Schedule** | Created when a scheduled task fires. Contains the bot's execution of a cron-triggered command. |
| **Subagent** | Created when the bot delegates a task to a subagent. Contains the subagent's independent work context. |
| **ACP Agent** | Created when an enabled ACP-compatible coding agent is used from the chat workspace. |

Only **Chat** and **Discuss** sessions are directly created from normal user conversation routes such as `/new chat` and `/new discuss`. **ACP Agent** sessions are created and managed by the Agents/ACP workflow, while the other session types are system-managed and appear as read-only records in the session list.

### Chat vs Discuss

`chat` and `discuss` are the two session types you are most likely to see in normal conversation threads.

**Chat** means:

- the conversation behaves like a normal direct assistant exchange
- users expect a visible reply when they send a prompt
- this is the default in the app and in direct-message style conversations

**Discuss** means:

- the bot is observing an ongoing conversation, often in a group
- the model's direct text output is treated as internal monologue
- the bot only speaks to the conversation when it explicitly issues a `send` action
- staying silent is valid and often desirable

In practice, `discuss` is what makes Memoh feel less like a synchronous chatbot and more like a participant that can decide whether to join in.

## Starting a New Session with `/new`

The `/new` slash command creates a fresh session on the current conversation route, resetting the active session context without deleting old history.

Supported forms:

- `/new`: create a new session using the default session type for the current context
- `/new chat`: force a normal chat session
- `/new discuss`: force a discuss session

ACP Agent sessions are not created through `/new`. They are started from the chat workspace after an ACP-compatible agent has been enabled on the bot.

Default routing behavior:

- **Built-in app chat** defaults to `chat`
- **private conversations** default to `chat`
- **group conversations on channel adapters** default to `discuss`

`/new discuss` is not supported from the app's built-in chat channel. Use a real channel adapter such as Telegram or Discord if you want to explicitly create discuss sessions.

This works across supported channels:

### In External Channels (Telegram, Discord, Feishu, etc.)

Send `/new`, `/new chat`, or `/new discuss` as a message to the bot. The bot will:

1. Create a new session of the requested or inferred type.
2. Route all subsequent messages from you to this new session.
3. The previous session's history is preserved but no longer active.

This is especially useful when:

- You want to change topics without the bot referencing old context.
- The conversation has become too long and you want a clean start.
- You are switching between different tasks.

### In the App

The app provides a session sidebar where you can:

- Click the **New Session** button to create a fresh chat session.
- Switch between existing sessions by clicking on them.
- Search sessions by content.
- Filter sessions by type (`chat`, `discuss`, `schedule`, `subagent`, `acp_agent`).
- Rename or delete sessions.

## Managing Sessions

### Viewing Sessions

In the app, the session sidebar lists all sessions for the currently selected bot. Each entry shows:

- **Title**: The session name (auto-generated or user-defined).
- **Type**: The session type icon.
- **Last Activity**: When the session was last active.

For everyday chat use, `chat` and `discuss` sessions are intentionally shown together because they both represent user-facing conversation threads.

### Renaming Sessions

Click on a session title to rename it. This helps organize conversations by topic.

### Deleting Sessions

Remove sessions you no longer need. Deleting a session removes its message history permanently; it does not delete memories already extracted from it.

### Select and delete several sessions {#batch-delete-sessions}

1. Open a session's **⋯** menu, or right-click it, and choose **Select**.
2. Tick the sessions to remove. You can select across **Recents** and folders.
3. Click **Delete** in the bar above the list, then confirm.

The session you have open is deleted last. Sessions that could not be deleted stay ticked so you can retry. Click **Cancel**, or untick the last session, to leave selection mode. Batch deletion is permanent like single deletion, and it does not delete memories already extracted from those sessions.

## Unread sessions and notifications {#unread-notifications}

When a session you are not viewing gets a reply, has a failed run, or waits for your decision, it is marked unread with a dot in the session list. The **Needs you** card at the top of the sidebar collects unread sessions from all your bots and shows the latest state of each: **Reply ready**, **Run failed**, or **Waiting for your input**. Opening a session marks it read. The **×** on the card header marks everything read after you confirm.

To come back to a session later, open its **⋯** menu or right-click it and choose **Mark as unread** (or **Mark as read**).

To also get system notifications for these events, go to **Settings** > **Appearance** and turn on the notification switch:

- In Memoh Desktop the switch is called **Desktop notifications** and is on by default.
- In a browser it is called **Browser notifications**. Turning it on asks for the browser's notification permission, and it only works over HTTPS or on localhost. If notifications are blocked, allow them in the browser's site settings, then turn the switch on again.

The switch applies to the current device only. Unread dots work whether notifications are on or off.

## Edit a sent message {#edit-message}

In the app you can edit your latest message in a session. Hover it and click **Edit** (on a touch screen, long-press the message). The message turns into an input box in place.

- **Save** (or Ctrl/⌘+Enter) replaces that message and the reply after it, and the conversation continues from there. Saving unchanged text reruns the turn.
- **Cancel** (or Esc) keeps the original.

Messages with attachments cannot be edited. To regenerate only the latest reply, use **Try again** under it.

## Choose the send key {#send-key}

By default, Enter sends a message and Shift+Enter inserts a line break. To change this, go to **Settings** > **Keyboard** and, under **Chat**, set **Send with** to Ctrl+Enter (⌘+Enter on macOS). Enter then inserts a line break.

## Inline interactive views {#generative-ui}

In `chat` sessions in the Memoh web app and Desktop, the bot can answer with an interactive view rendered inside the message: cards, metrics, tables, charts, step lists, tabs, and controls such as sliders or option switches that update the results live. It can also draw diagrams, curves, and wireframes as vector graphics (SVG). While a view streams in, the message shows **Building this view**.

The bot uses a view when layout or controls make the answer clearer (comparisons, estimates, dashboards, architecture diagrams) and replies in plain Markdown otherwise. Ask for plain text if you prefer it. Inline views are not used in external channels (Telegram, Discord, and so on), `discuss` sessions, scheduled runs, subagents, or ACP coding agents.

## Session Status Panel

The session status panel provides a compact runtime summary for the active session. It is the same information surfaced by `/status`.

Key fields include:

- **Messages**: total message count in the session
- **Context Usage**: current used tokens relative to the selected model's `context_window`
- **Cache Hit Rate**: how much of the input came from cache reads
- **Cache Read / Cache Write**: token counts associated with caching
- **Skills**: effective skills used by the session

When the context runs short, Memoh compacts it automatically. See [Context Compaction](./compaction.md).

## How Sessions Relate to Other Features

- **Discuss** sessions are optimized for channels where the bot should observe and selectively speak, especially in group conversations.
- **Schedule** sessions are created when a scheduled task runs. Check these to see the results of cron-triggered commands.
- **Subagent** sessions track delegated tasks. They show the independent work context of each subagent invocation. Subagents get nearly the parent bot's full tool set (including workspace, browser, memory, and MCP tools), but they cannot message users directly, ask the user questions, or spawn further subagents. When delegating, the bot can pick a different chat model per subagent and optionally fork its current conversation context into the subagent. The session info panel shows the bot's currently active subagents.
- **ACP Agent** sessions track coding-agent work started from the chat workspace through the Agents/ACP integration.
- **Memory** is shared across all sessions for a bot: memories extracted from one session are available in all others.
