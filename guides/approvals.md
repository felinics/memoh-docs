---
url: /guides/approvals.md
description: >-
  What a bot can touch, when it asks you first, and what approval does and
  doesn't cover.
---

# Approvals & trust

A bot that can write files, run commands, and send messages needs limits you understand. This page explains them from your side. For member lists and rules, see [Access control](./access.md).

## What a bot can reach

* **Only its own workspace.** Bots can't see each other's files or memory.
* **Only the channels you connected** on the **Platforms** tab, and only the people [access](./access.md) allows.
* **Only the permission level each person was given**: chat, read files, write files, run commands, or manage.

## When it asks you

On the bot's **Tool Approval** tab, choose which tools need your confirmation. When one of them comes up:

1. The bot shows you the exact action before anything runs.
2. You approve or reject it.
3. Only approved actions run.

Approval requests can time out. If you missed one, ask the bot to try again.

For finer control, a [hook](./hooks.md) can request approval for one specific pattern:

```text
Add a hook that asks for my approval before any command that deletes files.
```

## Keep these behind approval

These are recommendations. Memoh doesn't enforce them for you.

* Messages to other people and public posts
* Deleting or overwriting files the bot didn't create
* Installs and long-running commands
* Anything that spends money or touches production

Tasks that stay inside the workspace, such as drafting, organizing, and reading, are the first ones to let run without approval.

## Passwords and sign-ins

* **Websites**: when the bot hits a login, you [take over](./container.md#watch-and-take-over) the browser and type the password yourself. The bot never sees it.
* **Apps and MCP servers**: the bot sends you an authorization link or a **Settings** link. Never paste keys into chat.

::: warning Approval isn't undo
Approval happens before an action. It can't reverse work that already ran or recall a message that was already sent. Grant the minimum access, review a few runs, and then give the bot more room. Trust a bot the way you'd trust a new teammate: step by step.
:::
