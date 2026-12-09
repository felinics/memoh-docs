# 了解 Memoh

Memoh v0.13 是开源的多智能体平台。它让你在一台机器上运行多个 AI Agent，并为每个 Agent 提供自己的 workspace、浏览器、网络、工具和长期记忆。

Agent 可以通过 Telegram、Discord、Slack、飞书、微信、钉钉等渠道对话，也可以直接在 Memoh 客户端里聊；也可以记住上下文、操作浏览器或桌面、调用 MCP 工具、安装技能和连接器、执行定时任务，并按 Bot 执行访问规则。

[Memoh Cloud](https://app.memoh.net) 以托管服务的形式提供 Memoh。

## Desktop

Desktop 是 Memoh Cloud 的原生客户端。它把同一套客户端界面包进带系统托盘与快捷键的原生窗口，并可把所在电脑注册为 Bot 可用的 Computer。它不会运行本地服务端。

## v0.13 重点

### Agent Workspaces

每个 Bot 可以使用隔离容器 workspace，拥有文件、命令、MCP 托管、网络访问、有头浏览器和图形桌面。本地与桌面部署也可以在明确受信任时使用 trusted local workspace。

### 客户端

客户端覆盖了更多日常操作：Bot 设置、会话、模型服务商、渠道、workspace 文件、终端和桌面面板、应用市场、Hooks、定时任务、访问控制和用户偏好。v0.13 也包含英文、简体中文和日文界面支持。

### Hooks、定时任务与自动化

Hooks 让 Bot 在特定事件发生时执行小的自动化规则，Schedule 则让周期性工作不依赖正在进行的聊天。来自应用市场的技能与连接器无需写代码即可扩展 Bot 的能力。

### 访问控制

访问控制分成渠道侧聊天权限和 workspace 侧用户权限。Bot owner 可以允许或屏蔽渠道成员，给注册用户授予 workspace 角色，并在需要更精细匹配时继续使用高级 ACL 规则。

## 从哪开始

- **[Bot](./guides/working-with-bots.md)** - 创建并配置 Bot。
- **[模型服务商与模型](./integrations/providers/llm.md)** - 配置模型访问。
- **[渠道](./integrations/channels/index.md)** - 选择 Bot 出现的位置。
- **[技能](./guides/skills.md)** 和 **[应用市场](./guides/supermarket.md)** - 安装可复用能力。
- **[定时任务](./guides/schedule.md)** 和 **[访问控制](./guides/access.md)** - 运维周期性工作和权限。
- **[帮助中心](https://memoh.ai/help)** - 订阅、账单与账号类问题，以及联系团队的入口。
