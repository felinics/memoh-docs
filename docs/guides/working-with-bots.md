---
title: Write good requests
description: What to hand off, how to phrase it, where rules should live, and when one bot should become two.
---

# Write good requests

A bot does its best work when it knows what you want back and where it has to stop. This page explains how to give it both.

## What to hand off

A task is a good fit when:

- **You can name the result**, such as a file, a message, or a table.
- **The bot can reach the sources.** They're uploaded, public, or connected through a channel or [app](./supermarket.md).
- **You can check the result quickly**, so reviewing it doesn't take longer than doing it yourself.

Start with tasks that only read and organize. Review a few results, then let the bot do more.

## The four parts of a request

| Part | Ask yourself |
|---|---|
| **Outcome** | What should exist when this is done? |
| **Sources** | Which files, sites, or chats should it use? Can I give it the background up front? |
| **Limits** | What must it avoid? What needs my OK? |
| **Checkpoint** | When should it stop and check with me? |

::: warning Vague
Keep an eye on tech news and send me anything interesting.
:::

::: tip Specific
Every weekday at 8:00, summarize releases and notable issues from the repositories I follow over the last 24 hours. Cite a source for every item, and if something is uncertain, say so instead of guessing.
:::

::: warning Vague
Clean up this spreadsheet.
:::

::: tip Specific
Remove every row with an empty email column from the CSV I just uploaded. Give me the cleaned file and tell me how many rows you dropped. Don't modify the original.
:::

Both rewrites do the same three things: they name the sources, set limits on what the bot can do, and make the result easy to check.

Give the bot the context it needs before it starts, not after it gets something wrong. Point it at the files, pages, or earlier results that matter, or ask it to read them first. That way it works from the right material instead of filling gaps with guesses.

## Restate before it starts

For a bigger or less clear task, ask the bot to repeat the request back before it does anything. A misunderstanding is much cheaper to fix before the work starts.

```text
Before you start, restate in your own words what my goal is and what
problem I'm trying to solve. Don't start yet.
```

Correct anything it got wrong, then tell it to go ahead.

## Ask for proof

A bot can say a task is done when it isn't. For anything that matters, ask it to show evidence: a screenshot, the output file, or the command output. When something is broken, ask it to reproduce the problem first, then fix it and verify the fix.

## Where rules should live

| Kind of instruction | Where it belongs | How |
|---|---|---|
| Standing rules (role, format, constraints) | Memory | End the message with *"Remember this."* |
| A whole routine you repeat | A [skill](./skills.md) | *"Save this as a skill called …"* |
| Something that should run on its own | A [scheduled task](./schedule.md) | *"Do this every …"* |
| Today's one-off details | The message | Just say it |

When you correct the bot, phrase it as a rule: *"For all future reports, …"*, not *"Fix this one."*

## One bot per job

A bot with one focused job builds context that keeps helping it. A do-everything bot waters down its own instructions and memory.

**Create a second bot when** a new task has a different audience, different sources, or needs different permissions. For example, the bot that reads release notes never needs permission to run commands.

## Work alongside it

- **Send follow-ups while it works.** A new message steers the task in progress.
- **Stop it** with `/stop` or the stop button.
- **Start fresh** with `/new` when you change topics. Memory and files stay.
- **Ask for a status update.** *"What are you working on? What's left?"*

## Approval habits

1. Keep writing files, running commands, and sending messages behind approval for new routines.
2. Review the first few runs before giving the bot more freedom.
3. Keep anything that leaves the workspace behind approval, such as messages to other people or posts.

Approving a few requests costs much less than undoing a wrong action. See [Approvals & trust](./approvals.md).