---
url: /guides/supermarket.md
description: >-
  Install packaged capabilities in one step, including skills, tools, and
  connections to GitHub, Notion, Gmail, and more.
---

# Apps & Supermarket

The **Supermarket** is Memoh's app catalog. An **app** bundles everything a capability needs, so you install it once and you're done:

* **Skills**: how to do the work
* **Dependencies**: tools installed into the workspace
* **Connectors**: sign-ins to services such as GitHub, Notion, or Gmail

## Install by asking

```text
Find an app in the Supermarket that works with Notion and install it.
```

```text
What apps are there for email? Compare the top two.
```

The bot finds the app, shows you what will be installed, and waits for your approval. If the app needs a sign-in, it gives you an authorization link. Open it, finish signing in, then tell the bot to continue.

::: warning Never paste keys into chat
If an app needs an API key, the bot sends you a link to enter it in **Settings**. Don't paste keys or tokens into the conversation.
:::

## Install from the app

1. Open **Supermarket** in the sidebar, then browse or search.
2. Open an app and choose **Install to Bot**.
3. Pick the bot, fill in any required settings, and confirm.

The workspace needs to be running. If an install is interrupted, you can **resume** it.

## Manage installed apps

The bot's **Apps** tab lists each app and the status of its parts.

| Connector status | What to do |
|---|---|
| **Connected** | Nothing. The tools are ready. |
| **Needs authorization** / **Waiting for authorization** | Choose **Authorize** and finish signing in. |
| **Authorization required** / **Authorization failed** | Choose **Reauthorize**. |
| **Disabled** | Turn it back on when you need it. |

Other actions: **Check for updates**, **Update**, **Remove**, enable or disable a connection, and **Disconnect**. Disconnecting also deletes the stored sign-in.

Or ask:

```text
Check my apps for updates and tell me if anything needs re-authorizing.
```

## Building your own

To publish an app for others, submit it to [felinics/supermarket](https://github.com/felinics/supermarket).
