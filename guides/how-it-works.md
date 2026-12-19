---
url: /guides/how-it-works.md
description: >-
  Bots, cloud computers, memory, sessions, channels, and approvals, and how they
  fit together.
---

# How Memoh works

Memoh is built from a handful of pieces. Once you understand them, the rest of the docs are easier to follow.

## Bots

A **bot** is an AI teammate with one job. Each bot has its own:

* **Cloud computer**: a persistent workspace with files, a terminal, and a browser
* **Memory**: what it has learned about you and its work
* **Channels**: where people can reach it
* **Permissions**: who can talk to it and what it's allowed to do

Bots are isolated from each other. One bot can't see another bot's files or memory. How many bots you can create depends on your [plan](https://memoh.ai/help).

## The cloud computer

Every bot works on its own Linux machine in the cloud. That machine keeps:

* the files you give the bot and the files it produces (under `/data`)
* the tools and packages it installs (Python and Node.js come preinstalled)
* browser sessions, so it stays signed in to the sites it uses

The machine keeps running when your computer is off. You can browse its files, open a terminal, or watch its desktop at any time. See [Cloud computer](./container.md).

## Memory

Memory is how a bot remembers you between conversations. It stores your preferences, project context, and anything you ask it to keep, and recalls them automatically when they're relevant. Memory is shared across all of a bot's sessions and channels. See [Memory](./memory.md).

## Sessions

A **session** is one conversation thread with its own short-term context. Starting a new session (`/new`) gives you a clean slate, but the bot still has its memory and files. Scheduled runs, subagents, and coding agents each get their own sessions so they don't clutter your chats. See [Sessions](./sessions.md).

## Channels

The Memoh app is one way to reach your bot. Connect a bot to Telegram, Slack, Discord, Feishu, and other platforms, and every one of them reaches the same bot. In group chats, the bot listens and only speaks up when it's useful. See [Channels](../integrations/channels/index.md).

## Capabilities

A new bot can already read and write files, run code, browse the web, search, remember, schedule work, and message you. You can add more:

| Add | What it does |
|---|---|
| [Skills](./skills.md) | Saved procedures the bot follows on request |
| [Apps](./supermarket.md) | One-click packages that can include skills, tools, and service connections such as GitHub or Notion |
| [MCP](./mcp.md) | Tools from any MCP server |
| [Hooks](./hooks.md) | Automatic checks and actions at fixed moments |
| [Coding agents](./acp.md) | Claude Code or Codex working in the bot's workspace |

Not sure which one to use? See [Choosing an extension](./extensions.md).

## Approvals and access

You decide who can talk to a bot and what it can do without asking. Actions such as writing files, running commands, or sending messages can require your approval first. See [Approvals & trust](./approvals.md) and [Access control](./access.md).
