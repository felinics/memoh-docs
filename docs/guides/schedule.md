# Scheduled Tasks

Scheduled Tasks allow you to automate recurring bot actions using cron expressions. This is useful for sending periodic reports, checking external data, performing maintenance, or triggering any routine task without manual intervention.

## Concept: Cron-Based Automation

A **Schedule** is a cron-triggered rule bound to a specific bot. When a schedule fires, it sends a command to the agent, which executes it using its available tools, skills, and context. The bot can then deliver results to any connected channel.

## Schedule Fields

| Field | Description |
|-------|-------------|
| **Name** | A display name for the task (e.g., "Morning News Summary"). |
| **Description** | A brief explanation of what the task does. |
| **Pattern** | A cron expression that defines when the task runs (e.g., `0 9 * * *` for daily at 9:00 AM). |
| **Command** | The natural-language instruction sent to the agent when the schedule triggers (e.g., "Summarize today's top tech news and send it to the Telegram channel"). |
| **Enabled** | Whether the schedule is currently active. |
| **Max Calls** | Optional limit on the total number of executions. Leave empty for unlimited. |
| **Current Calls** | The number of times this schedule has already fired. |

## Cron Pattern Reference

The `pattern` field uses standard cron syntax with five fields. It is evaluated in the bot's timezone: the **Timezone** field on the bot's **General** tab. When that field is empty, the bot follows its owner's timezone, and then the server's top-level `timezone` config (`UTC` by default). The agent uses the same timezone when it writes a cron pattern, so a schedule runs at the time you asked for even when someone other than the owner sets it up.

```
┌───────────── minute (0–59)
│ ┌───────────── hour (0–23)
│ │ ┌───────────── day of month (1–31)
│ │ │ ┌───────────── month (1–12)
│ │ │ │ ┌───────────── day of week (0–6, Sun=0)
│ │ │ │ │
* * * * *
```

**Common examples:**

| Pattern | Meaning |
|---------|---------|
| `0 9 * * *` | Every day at 9:00 AM |
| `*/30 * * * *` | Every 30 minutes |
| `0 0 * * 1` | Every Monday at midnight |
| `0 8,20 * * *` | Every day at 8:00 AM and 8:00 PM |
| `0 0 1 * *` | First day of every month at midnight |

## Viewing Schedules

1. Navigate to the Bot **Detail Page**.
2. Select the **Schedule** tab.
3. The list shows all schedules for this bot, including their name, cron pattern, enabled status, and execution counts.
4. Click **Refresh** to reload the list.

### Open a schedule's runs {#schedule-runs}

In the chat sidebar's **Schedule** panel, click a schedule card to expand it into one row per run, newest first. Each row opens the session that run created; a running run shows a spinner and a failed run shows an alert. A schedule that always runs in one existing conversation opens that conversation instead of expanding.

Sessions created by schedule runs are listed only under their schedule, not in **Recents**; search still finds them. Deleting a schedule does not delete those sessions, but they no longer show under **Schedule** either, so only search finds them afterwards.

## Creating Schedules

Schedules are primarily created in two ways:

### Via the Bot (Conversational)

The bot itself has access to a `schedule` tool. You can ask the bot to create a schedule in natural language:

> "Create a schedule called 'Daily Digest' that runs every day at 8 AM and sends me a summary of yesterday's repository activity."

The bot will translate this into a cron expression and register the schedule automatically.

### Via the API

You can also create schedules programmatically using the REST API:

```
POST /api/bots/{bot_id}/schedule
```

```json
{
  "name": "Daily Digest",
  "description": "Summarize repository activity every morning",
  "pattern": "0 8 * * *",
  "command": "Summarize yesterday's repository activity and send the result to Telegram.",
  "enabled": true,
  "max_calls": null,
  "notify_policy": "important",
  "contact_via_channels": true
}
```

## Execution Flow

When a schedule fires:

1. The cron service triggers the schedule.
2. The `current_calls` counter is incremented.
3. If `max_calls` is set and reached, the schedule is automatically disabled.
4. The agent receives the `command` along with the schedule context.
5. The agent executes the command using its tools (e.g., web search, file read, send message).
6. Results can be delivered to any connected channel.

## Choose how a schedule notifies you {#notifications}

The schedule form has a **Notifications** section:

| Setting | Behavior |
|---------|----------|
| **Notify me in Memoh** | **When it needs me** (default): the bot decides whether a run is worth telling you; failures and runs waiting for your confirmation always notify you. **After every run**: every finished run notifies you. |
| **Reach me on configured platforms when there is an update** | On by default. A run with something for you may also message you on the platforms the bot is connected to (its **Platforms** tab). Turn it off to follow the schedule only in Memoh. |

With **When it needs me**, the bot gets a `notify_user` tool during scheduled runs and calls it when the result is something you would want to know now; the transcript shows the call as **Notified you**. Runs that notify you appear in **Needs you**, grouped into one row per schedule with a count of unread runs. The schedule card also counts its unread runs.

You can also ask the bot to change these settings; the `schedule` tool and the API take them as `notify_policy` (`important` or `every_run`) and `contact_via_channels`.
