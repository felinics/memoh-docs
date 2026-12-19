---
url: /zh/guides/acp.md
description: 用你自己的订阅，在 Bot 的工作区里运行 Claude Code、Codex 或 Grok Build。
---

# ACP

Memoh 可以在 Bot 的云电脑里运行 **Claude Code**、**Codex** 和 **Grok Build**。它们和 Bot 操作同一批文件，但会话和你的日常聊天分开。Memoh 通过 Agent Client Protocol（ACP）连接它们。

## 设置

1. 打开 Bot 的 **Agents** 标签页，开启一个 Agent。
2. 打开它的设置，选择登录方式：

| Agent | API Key | 账号登录 |
|---|---|---|
| **Codex** | OpenAI | ChatGPT 账号，使用设备码 |
| **Claude Code** | Anthropic | Claude 账号，使用授权码 |
| **Grok Build** | xAI | Grok 账号，使用设备码 |

3. 保存。绿点表示 Agent 已就绪。**Needs setup** 表示还缺凭据。

账号登录在 Agent 自己的工作区里完成，登录状态由 Agent 的 CLI 保存，Memoh 不保存。Codex 和 Grok Build 会显示一次性代码：Codex 的代码只在显示的 OpenAI 页面上输入，Grok 的代码只在显示的 accounts.x.ai 页面上确认。Claude Code 则打开授权页登录，再把授权码粘贴回来。

### Grok Build {#grok-build}

Memoh 以 ACP 模式运行 `grok` CLI，不需要 adapter。

* 命令：`status`（查看会话的模型和上下文用量）和 `compact`。
* 只能从最新一轮分叉对话。
* 权限模式：**每次询问**（默认）、**自动判断** 和 **全部批准**。Memoh 自己的工具权限仍然生效。

## 使用

在聊天工作区里新开一个 Agent 会话，或者直接让 Bot 去做：

```text
用 Claude Code 修复 <仓库> 里失败的测试。提交前先把 diff 给我看。
```

```text
每天夜里 2:00，在 <仓库> 上运行 Codex 更新依赖，并开一个草稿 PR。
只有测试失败时才告诉我。
```

* **推理强度**：在模型选择器里把鼠标悬停在 **Reasoning** 上。选项来自 Agent 本身。Codex 默认 `medium`，Claude Code 默认 `high`。
* **附件**：Agent 支持时，图片会直接发送。文件以工作区路径的形式传入。
* **默认 Agent**：在 Bot 的交互设置里，选择新的一对一会话默认由 Memoh 还是某个编程 Agent 接手。

Agent 的工作会以 **ACP Agent** 会话出现在侧边栏。见帮助中心的 [Can I bring my own agent?](https://memoh.ai/help/agents-and-models/bring-your-own-agent)。
