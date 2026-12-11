---
title: Bot settings
description: Every tab on a bot's detail page, and which settings you can change just by asking.
---

# Bot settings

Open **Bots** and select a bot to see its detail page. Many settings can also be changed from chat. The **Or ask** column shows how.

## Create, rename, delete

- **Create**: **Bots → New Bot**, then set a display name, avatar, timezone, and an access preset. See [Access control](./access.md#creation-presets).
- **Delete**: **General** tab → **Danger Zone** → **Delete Bot**. This permanently removes the bot's workspace files, memory, and history.

## Tabs

| Tab | What's there | Or ask |
|---|---|---|
| **Overview** | Health of the workspace, channels, and memory | *"Is everything working?"* |
| **General** | Chat model, title and image models, memory, search, and speech providers, timezone, language, reasoning effort | *"Switch to `<model>`"* or `/model set` |
| **Workspace** | Start and stop the cloud computer, snapshots, import and export | *"Take a snapshot before you start"* |
| **Files** / **Terminal** | Browse and edit files, or open a shell | *"Show me what's in reports/"* |
| **Desktop** | The visible desktop and browser, with take-over controls | *"Open `<url>` in the browser"* |
| **Network** | Workspace network status | |
| **Memory** | Browse, search, add, edit, and compact memories | *"Remember …"* or *"Forget …"* |
| **Platforms** | Connect Telegram, Slack, Discord, Feishu, and more | |
| **Access** | Who can chat with, use, and manage the bot | |
| **Tool Approval** | Which tools need your confirmation | |
| **Agents** | Claude Code and Codex | *"Use Codex for this"* |
| **Apps** | Installed apps and connector authorization | *"Install the GitHub app"* |
| **MCP** | MCP server connections | *"Connect the MCP server at …"* |
| **Hooks** | Automatic rules (`/data/.memoh/hooks.json`) | *"Add a hook that …"* |
| **Schedule** | Scheduled tasks and run logs | *"Every Monday at 9, …"* |
| **Skills** | Skills the bot can use | *"Save this as a skill"* |
| **Compaction** | How long conversations get summarized | `/compact` |

You'll also find files, a terminal, and the desktop in the side panel of any chat, so you can check on the bot without leaving the conversation.

## General tab fields

| Field | Notes |
|---|---|
| **Chat Model** | The main model. Its context window controls when [compaction](./compaction.md) runs. |
| **Title Model** | Optional. Names your sessions. |
| **Image Generation Model** | Optional. Must support `image-output`. |
| **Memory Provider** | Where [memory](./memory.md) is stored. |
| **Search Provider** | Used for web search. See [Web search](../integrations/providers/web-search.md). |
| **TTS Model** | Optional voice output. |
| **Timezone** | Used for schedules. If you leave it empty, your account timezone is used. |
| **Language** | The bot's main language. |
| **Reasoning Effort** | Appears when the model supports reasoning. |