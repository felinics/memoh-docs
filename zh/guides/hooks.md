---
url: /zh/guides/hooks.md
description: 在固定时机自动执行检查和动作，比如命令运行前、文件写入后，或一轮对话结束时。
---

# Hooks

**Hook** 是一条在某件事发生时自动运行的规则。比如，它可以在命令运行前检查它、记录每次文件写入，或者在模型回复前补充上下文。Hooks 按 Bot 存放在 `/data/.memoh/hooks.json`。

## 开口设置

Bot 了解 hook 的格式，描述你想要的规则就行：

```text
加一个 hook：运行任何包含 “rm -rf” 或 “git push --force” 的命令前，先让我审批。
```

```text
加一个 hook：把你写入的每个文件都追加记录到 /data/.memoh/write-log.txt。
```

```text
列出我的 hooks，解释每个是做什么的。然后测试第一个。
```

开启 hook 之前先检查一遍。Hooks 会在工作区里运行真实的代码。

## 在应用里编辑

Bot 的 **Hooks** 标签页是一个 JSON 编辑器。可以 **Reload**、**Save**、插入入门模板、查看支持哪些事件，以及用示例事件 **Run Test**。测试会执行真实操作，避免使用破坏性命令。

## 格式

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

| 字段 | 说明 |
|---|---|
| `event` | 必填。见[事件](#events)。 |
| `matcher` | 可选的正则，匹配工具名、平台、命令或路径 |
| `priority` | 数字越大越先运行 |
| `actions` | `command` 在工作区里运行 shell 命令，事件 JSON 通过 stdin 传入。`tool` 用 `input` 调用一个 Bot 工具。 |
| `on_error` | `ignore`、`fail`（默认）或 `block`（把出错当作拒绝） |
| `env` | 额外的环境变量。命令还会收到 `MEMOH_HOOK_EVENT`、`MEMOH_HOOK_NAME`、`MEMOH_BOT_ID` 和 `MEMOH_SESSION_ID`。 |

动作可以返回带 `decision` 的 JSON：

| Decision | 效果 |
|---|---|
| `allow` | 继续 |
| `deny` | 阻止这次操作，比如拒绝工具调用。 |
| `ask_approval` | 继续之前先问你 |
| `append_context` | 往提示词、模型调用或记忆上下文里追加文本 |

## 事件 {#events}

| 范围 | 事件 |
|---|---|
| 工具 | `PreToolUse`（可拒绝或询问）、`PostToolUse`、`ToolError` |
| 会话与轮次 | `SessionStart`、`UserMessageReceived`、`TurnEnd`、`TurnError` |
| 提示词与模型 | `BeforePromptBuild`、`AfterPromptBuild`、`BeforeModelCall`、`AfterModelCall` |
| 记忆 | `BeforeMemorySearch`、`AfterMemorySearch`、`BeforeMemoryWrite`、`AfterMemoryWrite`、`MemoryExtracted` |
| 工作区 | `WorkspaceStart`、`WorkspaceStop`、`BeforeWorkspaceCommand`（可拒绝）、`AfterWorkspaceCommand`、`BeforeFileWrite`（可拒绝）、`AfterFileWrite` |
| 审批 | `BeforeApprovalCreate`、`ApprovalRequested`、`ApprovalResolved`、`ApprovalTimeout` |
| 压缩与子智能体 | `PreCompact`、`PostCompact`、`SubagentStart`、`SubagentStop` |

## 安全

* 凡是会阻塞工作的事件，比如 `PreToolUse`、`BeforeWorkspaceCommand` 和 `BeforeFileWrite`，都用尽量窄的 matcher 和较短的超时。
* 不要在 `hooks.json` 里存密钥。
* 命令通过 stdin 收到事件，其中可能包含消息文本、路径和工具输入。
