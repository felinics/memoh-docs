---
title: Prompt library
description: Copy-and-paste prompts for everyday work, automation, and setting up your bot without opening a single settings page.
---

# Prompt library

Most things in Memoh can be done just by asking. Copy a prompt, change the parts in `<angle brackets>`, and send it to your bot. Each section links to the full guide.

::: tip A good prompt has four parts
**What you want back** · **which sources to use** · **what's off-limits** · **when to check with you**. For more, see [Write good requests](./working-with-bots.md).
:::

## Everyday work

```text
Sort the files I uploaded today into folders by project, and give me a
one-line summary of each. Don't delete anything.
```

```text
Draft a reply to this email. Keep it under 120 words and friendly but firm.
Show me the draft and don't send anything.
```

```text
Turn these meeting notes into a list of action items with owners and due
dates, then save it as notes/<date>-actions.md.
```

## Research and monitoring

```text
Research <topic>. Give me five findings with a source link for each, and
mark anything you couldn't verify as unconfirmed.
```

```text
Check <competitor 1>, <competitor 2>, and <competitor 3> for anything they
launched or repriced this week. Send a short list with links and what it
means for us.
```

```text
Check whether <claim> is still true. Verify it against the live <page or
source>, and attach the link or a screenshot as proof.
```

## Files and data

```text
Clean up the CSV I just uploaded: remove duplicate rows and rows with no
email, then give me the cleaned file and a count of what you removed.
```

```text
Write a Python script that turns data.xlsx into a chart of monthly revenue,
run it, and send me the PNG.
```

Learn more: [Files](./files.md) · [Cloud computer](./container.md)

## Browser and desktop

```text
Open <url> in the browser, log in when I hand you the page, and download
last month's invoices into the invoices/ folder.
```

```text
Fill in this form at <url> with the details in profile.md. Stop before
submitting and show me a screenshot.
```

```text
Open <url> in the browser and compare it with the attached screenshot,
which shows the correct layout. List every difference and send screenshots
as proof.
```

Learn more: [Cloud computer → Browser and desktop](./container.md#browser-and-desktop)

## Schedules and automation

```text
Every weekday at 8:00, summarize the new issues in <repo> from the last
24 hours and send them here.
```

```text
Every 3 hours, check <url> for a price under <amount>. Only message me when
it drops below that.
```

```text
What scheduled tasks do you have? Pause the one called <name>.
```

```text
Change the morning digest to 7:30 and stop it after 10 runs.
```

Learn more: [Scheduled tasks](./schedule.md)

## Automating a workflow

```text
This is how I usually <task>: <describe the steps, what you watch for, and
how you check the result>. Before you begin, restate my goal and process in
simple English so I can confirm it. Don't start yet.
```

```text
I want to automate <goal>, but I'm not sure I've explained everything. Ask
me questions, one at a time, about how I decide, where I get the
information, and when you should check with me.
```

```text
Review how we handle <task> against my original goal: <goal>. If you see a
better or faster way to reach it, tell me before changing anything.
```

Learn more: [Scheduled tasks](./schedule.md) · [Write good requests](./working-with-bots.md)

## Memory

```text
Remember: I prefer short answers and metric units.
```

```text
Save this rule to your global configuration.
```

Learn more: [Memory](./memory.md)

## Skills

```text
Save what we just did as a skill called weekly-report. Include the sources,
the output format, and the rule that nothing gets sent without my approval.
```

```text
Which skills do you have? Show me what weekly-report does.
```

Learn more: [Skills](./skills.md)

## Apps, MCP, and hooks

```text
Find an app in the Supermarket that connects to GitHub and install it.
```

```text
Connect the MCP server at <https://example.com/mcp> and tell me which tools
it gives you.
```

```text
Add a hook that asks for my approval before you run any command containing
"rm -rf".
```

Learn more: [Apps & Supermarket](./supermarket.md) · [MCP](./mcp.md) · [Hooks](./hooks.md)

## Messaging and channels

```text
Send the finished report to my Telegram chat, not here.
```

```text
In the team group, only reply when someone mentions you or asks a direct
question.
```

Learn more: [Channels](../integrations/channels/index.md) · [Sessions](./sessions.md)

## Bigger jobs

```text
Split this research into three parallel subagents, one per region, then
merge their findings into one report.
```

```text
Use Claude Code in the workspace to fix the failing tests in <repo>. Show me
the diff before committing.
```

```text
Use Claude Code in the workspace to fix <bug> in <repo>. Reproduce it first,
then fix it and verify the fix. Show me the output and the diff.
```

Learn more: [Coding agents](./acp.md)

## Things you still do in the app

A few actions require you to be present, so a prompt can only take you as far as the right screen. These include, but aren't limited to:

- **Signing in** to a website, OAuth app, or coding agent. The bot gives you a link or opens the page, and you finish the step yourself.
- **Entering API keys and secrets.** Add these in **Settings** or on the relevant tab, never in chat.
- **Approving** actions you've marked as needing confirmation. See [Approvals & trust](./approvals.md).
- **Connecting a chat platform** on the **Platforms** tab.
- **Plans and billing** in the [Help Center](https://memoh.ai/help).