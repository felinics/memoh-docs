---
title: Coding agents
description: Run Claude Code, Codex, or Grok Build inside your bot's workspace, using your own subscription.
---

# Coding agents

Memoh can run **Claude Code**, **Codex**, and **Grok Build** inside a bot's cloud computer. They work on the same files as the bot, while their sessions stay separate from your everyday chats. Memoh connects to them through the Agent Client Protocol (ACP).

## Set up

1. Open the bot's **Agents** tab and turn on an agent.
2. Open its settings and choose how to sign in:

| Agent | API key | Sign in |
|---|---|---|
| **Codex** | OpenAI | ChatGPT account, using a device code |
| **Claude Code** | Anthropic | Claude account, using an authorization code |
| **Grok Build** | xAI | Grok account, using a device code |

3. Save. A green dot means the agent is ready. **Needs setup** means it's still missing credentials.

Account sign-in runs inside the agent's own workspace, and the agent's CLI keeps the login; Memoh doesn't store it. Codex and Grok Build show a one-time code: enter the Codex code only on the OpenAI page shown, and confirm the Grok code only on the accounts.x.ai page shown. For Claude Code, open the authorization page, sign in, and paste the authorization code back.

### Grok Build {#grok-build}

Memoh runs the `grok` CLI in ACP mode, so no adapter is needed.

- Commands: `status` (the session's model and context usage) and `compact`.
- A conversation can be forked only from its latest turn.
- Permission modes: **Ask** (default), **Auto**, and **Always approve**. Memoh's own tool permissions still apply.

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