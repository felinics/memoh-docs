---
url: /guides/hooks.md
description: >-
  Run automatic checks and actions at fixed moments, such as before a command,
  after a file write, or when a turn ends.
---

# Hooks

A **hook** is a rule that runs automatically when something happens. For example, it can check a command before it runs, log every file write, or add context before the model replies. Hooks are stored per bot in `/data/.memoh/hooks.json`.

## Set up by asking

The bot knows the hook format, so describe the rule you want:

```text
Add a hook that asks for my approval before you run any command containing
"rm -rf" or "git push --force".
```

```text
Add a hook that appends every file you write to /data/.memoh/write-log.txt.
```

```text
Show me my hooks and explain what each one does. Then test the first one.
```

Review a hook before you turn it on. Hooks run real code in the workspace.

## Edit in the app

The bot's **Hooks** tab is a JSON editor. Use it to **Reload**, **Save**, insert a starter template, see which events are supported, and **Run Test** with a sample event. Tests run real actions, so avoid destructive commands.

## Format

```json
{
  "version": 1,
  "enabled": true,
  "defaults": { "timeout": "10s", "on_error": "fail" },
  "hooks": [
    {
      "name": "review shell commands",
      "event": "PreToolUse",
      "matcher": "^exec$",
      "priority": 10,
      "actions": [
        { "type": "command", "command": "python3 /data/.memoh/review.py", "on_error": "block" }
      ]
    }
  ]
}
```

| Field | Notes |
|---|---|
| `event` | Required. See [events](#events). |
| `matcher` | Optional regex, matched against the tool name, platform, command, or path |
| `priority` | Higher numbers run first |
| `actions` | `command` runs a shell command in the workspace, with the event JSON on stdin. `tool` calls a bot tool with `input`. |
| `on_error` | `ignore`, `fail` (the default), or `block` (treats an error as a deny) |
| `env` | Extra environment variables. Commands also get `MEMOH_HOOK_EVENT`, `MEMOH_HOOK_NAME`, `MEMOH_BOT_ID`, and `MEMOH_SESSION_ID`. |

An action can return JSON with a `decision`:

| Decision | Effect |
|---|---|
| `allow` | Continue |
| `deny` | Block the operation. For example, reject the tool call. |
| `ask_approval` | Ask you before continuing |
| `append_context` | Add text to the prompt, model call, or memory context |

## Events

| Area | Events |
|---|---|
| Tools | `PreToolUse` (can deny or ask), `PostToolUse`, `ToolError` |
| Session and turn | `SessionStart`, `UserMessageReceived`, `TurnEnd`, `TurnError` |
| Prompt and model | `BeforePromptBuild`, `AfterPromptBuild`, `BeforeModelCall`, `AfterModelCall` |
| Memory | `BeforeMemorySearch`, `AfterMemorySearch`, `BeforeMemoryWrite`, `AfterMemoryWrite`, `MemoryExtracted` |
| Workspace | `WorkspaceStart`, `WorkspaceStop`, `BeforeWorkspaceCommand` (can deny), `AfterWorkspaceCommand`, `BeforeFileWrite` (can deny), `AfterFileWrite` |
| Approvals | `BeforeApprovalCreate`, `ApprovalRequested`, `ApprovalResolved`, `ApprovalTimeout` |
| Compaction and subagents | `PreCompact`, `PostCompact`, `SubagentStart`, `SubagentStop` |

## Safety

* Use narrow matchers and short timeouts for anything that can block work, such as `PreToolUse`, `BeforeWorkspaceCommand`, and `BeforeFileWrite`.
* Don't store secrets in `hooks.json`.
* Commands receive the event on stdin, which can include message text, paths, and tool inputs.
