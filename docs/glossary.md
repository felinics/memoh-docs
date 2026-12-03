---
title: Glossary
description: "Plain definitions of the terms used across the Memoh docs, such as IM, BYOK, ACP, and MCP."
outline: [2, 2]
pageClass: glossary
---

# Glossary

Plain definitions of the terms that come up across these docs. Each entry links to the page that covers it in detail.

## Basics {#basics}

| Term | Meaning |
|------|------|
| **[Bot](./guides/working-with-bots.md)** | An AI assistant you create in Memoh. Each bot has its own model settings, workspace, memory, and chat channels. |
| **[Workspace](./guides/container.md)** | The bot's own computer: a filesystem, a terminal, preinstalled Node.js and Python, and optionally a visible desktop. Files and installed tools stay there across sessions. |
| **[Session](./guides/sessions.md)** | One conversation thread with a bot. Each session keeps its own message history and context. |
| **[Chat / Discuss](./guides/sessions.md)** | The two everyday session types. In Chat the bot replies to every message; in Discuss it follows the conversation and speaks only when it has something to add. Group chats default to Discuss. |
| **[Memoh Cloud](./guides/overview.md)** | The hosted Memoh service. Sign in from the app and use hosted models without managing a server or API keys. |

## Models and context {#models}

| Term | Meaning |
|------|------|
| **LLM** | Large language model: the AI model that reads the conversation and writes the replies, such as GPT, Claude, or DeepSeek. |
| **[Provider](./integrations/providers/llm.md)** | A service that supplies models, such as OpenAI, Anthropic, or OpenRouter. You add providers in Memoh and pick models from them. |
| **[API key](./integrations/providers/llm.md)** | A secret string from a provider that lets Memoh call its models on your account. Usage is billed to that account. |
| **[BYOK](./guides/quick-start.md#byok)** | Bring Your Own Key: use your own API key or model service instead of the hosted models. Your provider bills you directly at its own rates. |
| **Token** | The unit models count text in, roughly a short word or a few characters. Usage, cost, and context size are all measured in tokens. |
| **Context window** | The most text, in tokens, a model can take in at once. Long sessions eventually fill it. |
| **[Context compaction](./guides/compaction.md)** | Summarizing older turns of a session so it fits in the context window and the bot can keep working. |
| **Prompt cache** | Providers reuse the unchanged start of a request instead of processing it again, so long conversations cost less and answer faster. |
| **[Long-term memory](./guides/memory.md)** | Facts the bot pulls out of conversations and stores, then recalls in later sessions when they are relevant. |
| **[Embedding](./integrations/providers/memory/builtin.md)** | A list of numbers that represents the meaning of a piece of text. Memory search uses embeddings to find related memories. |

## Agents and extensions {#extensions}

| Term | Meaning |
|------|------|
| **[Agent](./guides/acp.md)** | The program that carries out a task step by step with tools. In Memoh it is either Memoh itself or an external coding agent such as Codex, Claude Code, or Grok Build. |
| **[ACP](./guides/acp.md)** | Agent Client Protocol: the standard Memoh uses to connect external coding agents and run them in the bot's workspace. |
| **Subagent** | A helper the bot starts to handle one part of a task, sometimes in the background, then reports back. |
| **Tool call** | One action the model takes through a tool, such as running a command, reading a file, or searching the web. |
| **[MCP](./guides/mcp.md)** | Model Context Protocol: an open standard for connecting external tools and data sources to a bot. Each bot can have its own MCP connections. |
| **[Skill](./guides/skills.md)** | A reusable procedure written in a `SKILL.md` file. The bot follows it whenever the task calls for it, so you describe a routine once. |
| **[Connector](./self-hosted/connectors.md)** | A link to a third-party service such as GitHub or Notion, so the bot can use its tools. Connectors come with Apps and are run by Connect-It. |
| **[App](./guides/supermarket.md)** | A package in the Supermarket that bundles skills, workspace dependencies, and connectors. You install it in one step. |
| **[Supermarket](./guides/supermarket.md)** | Memoh's built-in catalog of Apps. |
| **[Hooks](./guides/hooks.md)** | Rules that run automatically before or after tool calls, conversation turns, approvals, and other steps of a bot's work. |
| **[Approval](./guides/approvals.md)** | A pause where the bot asks you to allow an action before it runs. Approving cannot undo work that already ran. |
| **[Browser Use / Computer Use](./guides/browser-computer-use.md)** | The bot operating a web browser, or apps on its workspace desktop, by looking at the screen and clicking and typing. |
| **[Scheduled task / cron](./guides/schedule.md)** | A task the bot runs on its own at set times. Schedules are written as cron expressions, for example `0 9 * * 1-5` for 9:00 on weekdays. |
| **[Slash command](./guides/slash-commands.md)** | A command that starts with `/`, such as `/help` or `/new`, sent in chat to control the bot. Not every platform supports them. |

## Channels and accounts {#channels}

| Term | Meaning |
|------|------|
| **[IM](./integrations/channels/index.md)** | Instant messaging: chat apps such as Telegram, Slack, Discord, Feishu, WeChat, and QQ, where you can also talk to your bot. |
| **[Channel](./integrations/channels/index.md)** | A connection between a bot and one IM platform. Once it's set up, people can message the bot there. |
| **[Webhook](./integrations/channels/feishu.md)** | A URL that a platform calls to push new messages and events to Memoh as they happen. Some channels, such as Feishu, can run in webhook mode. |
| **OAuth** | A standard way to sign in to a service and give Memoh access to your account there without sharing your password. |
| **[Device code](./guides/acp.md)** | A sign-in flow where Memoh shows a short code and a link. You open the link, enter the code, and approve, and Memoh finishes signing in. |
| **[ACL](./guides/access.md)** | Access control list: the rules that decide who may talk to or manage a bot. Most setups only need the bot's **Access** page. |

## Deployment {#deploy}

| Term | Meaning |
|------|------|
| **[Self-hosting](./self-hosted/index.md)** | Running Memoh on your own server instead of using Memoh Cloud. Server Deploy is the self-hosted setup. |
| **[Container](./guides/container.md)** | An isolated environment that a workspace runs in, so one bot's files and commands stay separate from other bots and from the server. |
| **[Workspace backend](./self-hosted/workspace-backends.md)** | The technology a self-hosted server uses to run workspaces, such as containerd or Docker. |
| **[Connect-It](./self-hosted/connectors.md)** | The companion service that runs connectors and keeps their credentials. Memoh only stores which bot uses which connection. |
