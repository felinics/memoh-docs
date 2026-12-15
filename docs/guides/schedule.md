---
title: Scheduled tasks
description: Turn any task into one that runs on its own. Just describe when and what, and the bot sets it up.
---

# Scheduled tasks

A scheduled task runs on its own at the times you choose, even when your computer is off. Each run starts the bot with your instruction, and it uses its usual tools, skills, and memory.

**You don't need cron or a form. Describe the task and the bot creates the schedule.**

## Create one

Say **when**, **what**, and **when to tell you**:

```text
Every weekday at 8:00, summarize the new issues in <repo> from the last
24 hours and post the digest here.
```

```text
Every 3 hours, check flights from Hong Kong to Rome in March. Only tell me
if a round trip drops below ¥3,000.
```

```text
On the 1st of every month at 9:00, total last month's invoices in
invoices/ and send me the sheet.
```

The bot confirms the name, the schedule, and when it runs next. Times use the bot's timezone, which you can set on the **General** tab.

::: tip Get it right once, then schedule it
Start with the goal: what should be true when the task is done? The steps you follow today are only one way to get there, and the bot may find a better one. If the task is hard to describe, put everything you know in one long message: the steps you take, what you watch out for, where the information comes from, and how you check the result. Don't worry about organizing it first. Or ask the bot to interview you, one question at a time. Do the task by hand in chat, and when the result looks right, say *"Do this every Monday at 9:00."* The bot reuses what worked.
:::

## When you hear from it

| You say | What happens |
|---|---|
| *"Only tell me if …"* or *"Alert me when …"* | The bot messages you only when the result matters. This is the default and works best for monitoring. |
| *"Send me every result"* | You get a message after every run. Use this for digests and reports. |

Failures and runs that need your approval always reach you. Results can also go to your connected chat platforms, for example *"Send it to my Telegram"*.

## Manage schedules

```text
What scheduled tasks do you have?
```

```text
Move the morning digest to 7:30 and pause the price check.
```

```text
Stop the flight watch after 10 more runs.
```

```text
Delete the monthly invoice task.
```

You can also use the bot's **Schedule** tab to see every task, its run count, and logs. Each run gets its own **Schedule** session in the sidebar, so you can read exactly what happened.

## More options

Mention any of these in your request:

- **Run limit**: *"Stop after 5 runs."*
- **A different model**: *"Use `<model>` for this task."*
- **A coding agent**: *"Run it with Codex."* See [Coding agents](./acp.md).
- **The same session every time**: *"Run it in this conversation so you keep the context."*

Each run has a time budget of one hour by default. If a run is still going when the next one is due, the next run is skipped.

## Slash commands

On a chat platform you can also use [slash commands](./slash-commands.md#schedule):

```text
/schedule list
/schedule create morning-news "0 9 * * *" "Summarize today's top tech news"
/schedule disable morning-news
```

::: details Cron reference
Schedules are saved as five-field cron in the bot's timezone: `minute hour day-of-month month day-of-week`.

| Pattern | Meaning |
|---|---|
| `0 9 * * *` | Every day at 9:00 |
| `*/30 * * * *` | Every 30 minutes |
| `0 9 * * 1-5` | Weekdays at 9:00 |
| `0 8,20 * * *` | 8:00 and 20:00 every day |
| `0 0 1 * *` | First day of each month at midnight |
:::