---
title: Quick start
description: Install Memoh, create your first bot, hand it a real task, and make it repeat that task on its own.
---

# Quick start

In this guide you'll install the app, create a bot, give it a real task, and set it to repeat that task automatically. It takes about 10 minutes.

## 1. Install and sign in

Download Memoh for macOS, Windows, or Linux from [memoh.ai/desktop](https://memoh.ai/desktop) and open it. You can also use the web app at [app.memoh.net](https://app.memoh.net).

Choose **Memoh Cloud** and sign in, or create an account. Hosted models (DeepSeek, Kimi, GPT, Claude, and more) work right away, so you don't need an API key.

::: details Use your own API keys (BYOK)
Open **Providers → Add Provider**, choose a template (OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, and others), and paste your key. Then sync the model list and select a model on the bot's **General** tab. Your provider bills that usage directly. See [Models](../integrations/providers/llm.md).
:::

## 2. Create a bot with one job

Go to **Bots → New Bot**, give it a name, and open **Chat**. If the bot doesn't reply, choose a chat model on its **General** tab. Then tell it what its job is in your first message:

```text
Your job is my weekly reading digest. I'll send you articles during the week.
Every Friday, group them by theme, give each one sentence plus its original
link, and add a short "worth re-reading" section. Never publish anything.
Remember this.
```

A bot with one clear job builds up more useful context than a do-everything helper. When you have a different job with different sources or permissions, [create another bot](./working-with-bots.md#one-bot-per-job).

Not sure how to describe the job? Ask the bot to help:

```text
I'd like to give you a job, but I'm not sure how to describe it. Ask me
questions, one at a time, until we have a job description I'm happy with.
```

## 3. Hand it a first task

Ask the way you'd ask a coworker. Say **what you want back**, **which sources to use**, **any limits**, and **when to check with you**.

Upload a document and try one of these:

```text
Summarize this document into five key points. Then list every date, decision,
and open question, with the page each one came from. Don't edit the file.
```

```text
Remove every row with an empty email column from the CSV I just uploaded.
Give me the cleaned file and tell me how many rows you dropped.
```

```text
Open the pricing pages of these three competitors in the browser and compare
their plans in a table. Include a link for every number.
```

The bot works inside its own [cloud computer](./container.md), which has a filesystem, a terminal, Python, Node.js, and a real browser. Everything it creates appears under [Files](./files.md).

::: tip When a site needs a login
The bot opens the page on its visible desktop and asks you to step in. Choose **Take over**, type the password or code yourself, and then hand control back. The bot never sees the credential, and the session stays signed in for next time.
:::

## 4. Make it stick

When something is off, phrase the correction as a rule rather than a one-time fix:

```text
For all future digests: one line per article, links inline, and the
"worth re-reading" section at the end. Remember this.
```

## 5. Put it on a schedule

Once the result looks right, ask the bot to repeat it:

```text
Do this every Friday at 17:00 and post it here.
```

The bot creates a [scheduled task](./schedule.md) and confirms when it will run. To check on it later, ask *"What schedules do you have?"*

## 6. Reach it from your phone

Open the bot's **Platforms** tab, choose **Add**, pick a platform such as Telegram or Slack, and paste its credentials. Then message the bot from that app. It's the same bot with the same memory. See [Channels](../integrations/channels/index.md) for step-by-step setup for each platform.

## What's next

| I want to… | Read |
|---|---|
| Find ready-made prompts | [Prompt library](./prompts.md) |
| Get better results from requests | [Write good requests](./working-with-bots.md) |
| Save a routine as a one-line command | [Skills](./skills.md) |
| Connect GitHub, Notion, Gmail… | [Apps & Supermarket](./supermarket.md) |
| Decide what needs my approval | [Approvals & trust](./approvals.md) |

Questions about plans or your account? Visit the [Help Center](https://memoh.ai/help).