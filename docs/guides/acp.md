---
title: Coding agents
description: Run Claude Code or Codex inside your bot's workspace, using your own subscription.
---

# Coding agents

Memoh can run **Claude Code** and **Codex** inside a bot's cloud computer. They work on the same files as the bot, while their sessions stay separate from your everyday chats. Memoh connects to them through the Agent Client Protocol (ACP).

## Set up

1. Open the bot's **Agents** tab and turn on an agent.
2. Open its settings and choose how to sign in:

| Agent | API key | Sign in | Self-managed |
|---|---|---|---|
| **Codex** | ✅ | ChatGPT, using a device code | ✅ |
| **Claude Code** | ✅ | Paste a token from `claude setup-token` | ✅ |

3. Save. A green dot means the agent is ready. **Needs setup** means it's still missing credentials.

For Codex, choose **Use Device Code** and approve it on the OpenAI page that appears. Only enter the code on that page.

## Use it

Start an agent session from the chat workspace, or ask the bot:

```text
Use Claude Code to fix the failing tests in <repo>. Show me the diff before
committing.
```

```text
Every night at 2:00, run Codex on <repo> to update dependencies and open a
draft PR. Tell me only if the tests fail.
```

- **Reasoning effort**: hover **Reasoning** in the model picker. The options come from the agent. Codex defaults to `medium` and Claude Code to `high`.
- **Attachments**: images are sent directly when the agent supports them. Files are passed as workspace paths.
- **Default agent**: in the bot's interaction settings, choose whether new one-to-one sessions start with Memoh or a coding agent.

Agent work appears as **ACP Agent** sessions in the sidebar. See [Can I bring my own agent?](https://memoh.ai/help/agents-and-models/bring-your-own-agent) in the Help Center.