---
title: 术语表
description: "Memoh 文档里常见术语的解释，例如 IM、BYOK、ACP、MCP。"
outline: [2, 2]
pageClass: glossary
---

# 术语表

这些文档里反复出现的术语，用一两句话解释清楚。每条都链接到详细介绍它的页面。

## 基本概念 {#basics}

| 术语 | 解释 |
|------|------|
| **[Bot](./guides/working-with-bots.md)** | 你在 Memoh 里创建的 AI 助手。每个 Bot 都有自己的模型设置、workspace、记忆和聊天渠道。 |
| **[Workspace](./guides/container.md)** | Bot 自己的电脑：有文件系统、终端，预装 Node.js 和 Python，还可以开一个看得见的桌面。文件和装好的工具跨会话保留。 |
| **[会话（Session）](./guides/sessions.md)** | 和 Bot 的一条独立对话。每个会话有自己的消息历史和上下文。 |
| **[Chat / Discuss](./guides/sessions.md)** | 最常用的两种会话类型。Chat 里 Bot 每条都回复；Discuss 里 Bot 旁听对话，只在有话要说时才发言。群聊默认是 Discuss。 |
| **[Memoh Cloud](./guides/overview.md)** | 官方托管的 Memoh 服务。在应用里登录就能用托管模型，不用自己维护服务器或 API Key。 |

## 模型与上下文 {#models}

| 术语 | 解释 |
|------|------|
| **LLM** | 大语言模型（Large Language Model），读对话、写回复的那个 AI 模型，例如 GPT、Claude、DeepSeek。 |
| **[模型服务商（Provider）](./integrations/providers/llm.md)** | 提供模型的服务，例如 OpenAI、Anthropic、OpenRouter。在 Memoh 里添加服务商，再从中选择模型。 |
| **[API Key](./integrations/providers/llm.md)** | 服务商发给你的一串密钥，Memoh 用它以你的账号调用模型，费用记在这个账号上。 |
| **[BYOK](./guides/quick-start.md#byok)** | Bring Your Own Key，自带密钥：不用托管模型，改用你自己的 API Key 或模型服务，费用由你的服务商按它的价格直接收取。 |
| **Token** | 模型计算文本的单位，大约是一个短词或几个字。用量、费用和上下文长度都按 token 计算。 |
| **上下文窗口** | 模型一次能读进去的最大文本量，按 token 计。会话很长时迟早会被填满。 |
| **[上下文压缩](./guides/compaction.md)** | 把会话里较早的内容总结成摘要，让它装得进上下文窗口，Bot 可以继续往下做。 |
| **Prompt 缓存** | 服务商对请求里没变的开头部分直接复用，不再重新处理，长对话因此更便宜、回复更快。 |
| **[长期记忆](./guides/memory.md)** | Bot 从对话里提取并保存的信息，之后在其他会话里用得上时会想起来。 |
| **[嵌入（Embedding）](./integrations/providers/memory/builtin.md)** | 用一串数字表示一段文字的意思。记忆检索靠嵌入找出相关的记忆。 |

## Agent 与扩展能力 {#extensions}

| 术语 | 解释 |
|------|------|
| **[Agent](./guides/acp.md)** | 调用工具、一步步完成任务的程序。在 Memoh 里可以是 Memoh 本身，也可以是外部编码 Agent，例如 Codex、Claude Code、Grok Build。 |
| **[ACP](./guides/acp.md)** | Agent Client Protocol，Memoh 接入外部编码 Agent 并让它们在 Bot 的 workspace 里运行所用的协议。 |
| **Subagent（子 Agent）** | Bot 为处理任务的某一部分而启动的帮手，有时在后台运行，做完后把结果交回来。 |
| **工具调用** | 模型借助工具做的一次操作，例如执行命令、读文件、搜索网页。 |
| **[MCP](./guides/mcp.md)** | Model Context Protocol，把外部工具和数据源接给 Bot 的开放协议。每个 Bot 可以有自己的一组 MCP 连接。 |
| **[技能（Skill）](./guides/skills.md)** | 写在 `SKILL.md` 文件里、可以反复使用的做法。任务用得上时 Bot 就照着做，一套流程只需要讲一次。 |
| **[连接器（Connector）](./self-hosted/connectors.md)** | 接到 GitHub、Notion 等第三方服务的连接，让 Bot 能用这些服务的工具。连接器随 App 安装，由 Connect-It 提供。 |
| **[应用（App）](./guides/supermarket.md)** | 应用市场里的一个能力包，打包了技能、workspace 依赖和连接器，一次装好。 |
| **[应用市场](./guides/supermarket.md)** | Memoh 内置的 App 目录。 |
| **[Hooks](./guides/hooks.md)** | 在工具调用、对话轮次、审批等环节前后自动执行的规则。 |
| **[审批](./guides/approvals.md)** | Bot 在执行某个操作前停下来请你同意。审批不能撤销已经执行过的操作。 |
| **[Browser Use / Computer Use](./guides/browser-computer-use.md)** | Bot 看着屏幕、点鼠标、敲键盘，操作浏览器或 workspace 桌面上的应用。 |
| **[定时任务 / cron](./guides/schedule.md)** | Bot 按设定的时间自己执行的任务。时间用 cron 表达式写，例如 `0 9 * * 1-5` 表示工作日 9 点。 |
| **[斜杠命令](./guides/slash-commands.md)** | 以 `/` 开头的命令，例如 `/help`、`/new`，在聊天里发送来控制 Bot。并非所有平台都可用。 |

## 渠道与账号 {#channels}

| 术语 | 解释 |
|------|------|
| **[IM](./integrations/channels/index.md)** | 即时通讯（Instant Messaging），指 Telegram、Slack、Discord、飞书、微信、QQ 这类聊天软件，也可以在里面和 Bot 对话。 |
| **[渠道（Channel）](./integrations/channels/index.md)** | Bot 和某个 IM 平台之间的连接。接好之后，大家就能在那个平台上给 Bot 发消息。 |
| **[Webhook](./integrations/channels/feishu.md)** | 平台主动调用的一个网址，有新消息或事件时立刻推给 Memoh。飞书等渠道可以用 Webhook 模式接入。 |
| **OAuth** | 一种通用的授权登录方式：登录某个服务并授权 Memoh 访问你的账号，不用把密码交出来。 |
| **[设备码](./guides/acp.md)** | 一种登录方式：Memoh 显示一个短码和一个链接，你打开链接、输入短码并确认，Memoh 就自动完成登录。 |
| **[ACL](./guides/access.md)** | 访问控制列表（Access Control List），决定谁能和 Bot 说话、谁能管理 Bot 的规则。大多数情况下用 Bot 的 **Access** 页就够了。 |

## 部署 {#deploy}

| 术语 | 解释 |
|------|------|
| **[自部署](./self-hosted/index.md)** | 不用 Memoh Cloud，把 Memoh 部署在你自己的服务器上。Server Deploy 就是自部署方案。 |
| **[容器](./guides/container.md)** | workspace 运行所在的隔离环境，一个 Bot 的文件和命令不会影响其他 Bot，也碰不到服务器本身。 |
| **[Workspace 后端](./self-hosted/workspace-backends.md)** | 自部署服务器用来运行 workspace 的底层技术，例如 containerd、Docker。 |
| **[Connect-It](./self-hosted/connectors.md)** | 和 Memoh 一起部署的配套服务，负责运行连接器、保存它们的凭据。Memoh 只记录哪个 Bot 用哪个连接。 |
