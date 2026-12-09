# 外部 Agent / ACP

Bot 默认使用 Memoh 内置的运行时。添加一个**外部 Agent**，Bot 就可以把对话交给编码智能体处理：**Codex**、**Claude Code**、**Grok Build**，或任何支持 Agent Client Protocol（ACP）的自定义智能体。外部 Agent 在 Bot 的 workspace 里工作，它的会话和 Bot 自己的聊天分开。

Codex、Claude Code 和 Grok Build 是内置的，Memoh 直接运行它们：Codex 通过 Codex app-server，Claude Code 通过它自己的驱动，Grok Build 通过 ACP。自定义 ACP Agent 可以是任何通过 stdio 支持 ACP 的命令。

外部 Agent 在 Bot 的 workspace 里运行，所以 Bot 需要容器 workspace；远程 workspace backend 上不会启动。启动或操作 Agent 会话的人，需要有在这个 Bot 上运行 workspace 命令的权限。

## 添加外部 Agent

1. 打开 Bot **详情页**，进入 **Agent** tab（**外部 Agent**）。
2. 点 **添加外部 Agent**，选择 **类型**（Codex、Claude Code、Grok Build 或 ACP），填写 **名称**。名称用于在选择器和对话里识别这个 Agent。
3. 打开这个 Agent 的设置完成配置，然后打开它的开关。

打开 Agent 时，Memoh 会检查 workspace 里是否装了这个 Agent 的 CLI，没装就作为受管 workspace 依赖自动安装。已启用的 Agent 还缺授权或启动配置时，这一行会显示 **需要配置**。

删除 Agent 后，已有对话仍然绑定它，但新对话不能再选它。

创建 Bot 时也可以直接把 **Agent** 选成 Codex、Claude Code 或 Grok Build。Memoh 会创建这个 Agent，并把它设为 Bot 的默认 Agent。

## 配置 Codex、Claude Code 和 Grok Build

每个内置 Agent 的设置里都有 **运行时配置** 部分：

| 设置 | 作用 |
|------|------|
| **授权方式** | 账号登录或 API Key（见下表）。连接了 Key 或账号后不能切换方式，要先断开。 |
| **API Key** | API Key 方式下显示。Key 加密保存，只在运行时提供给这个 Agent。 |
| **基础 URL** | 仅 Codex 和 Claude Code 的 API Key 方式。可选，用来覆盖 API 地址。 |
| **默认模型** | 可选。留空就用 Agent 自己的默认模型；对话里仍然可以改。 |
| **默认权限模式** | 新会话使用的模式（见 [权限模式](#permission-modes)）。 |

| Agent | 账号登录 | API Key |
|-------|----------|---------|
| **Codex** | **ChatGPT 账号**（设备码） | OpenAI API Key |
| **Claude Code** | **Claude 账号**（授权码） | Anthropic API Key |
| **Grok Build** | **Grok 账号**（设备码） | xAI API Key |

### 用账号登录 {#account-sign-in}

账号登录在 Agent 自己的 workspace 里完成：由 Agent 的 CLI 执行登录并自己保存登录状态，Memoh 不保存这些凭据。所以要等 Bot 创建好、Agent 已启用之后，在 Agent 的 **账号** 部分登录。创建 Bot 时选了账号方式的，Bot 创建完成后到 Agent 设置里登录。

- **Codex** 和 **Grok Build** 用设备码。Memoh 显示验证页面和一次性代码，你确认后授权自动完成。Codex 的代码只在显示的 OpenAI 验证地址上输入，Grok 的代码只在显示的 accounts.x.ai 地址上确认。
- **Claude Code** 用授权码。点 **打开授权页面**，登录 Claude，复制页面上显示的授权码，粘贴到 **授权码**，再点 **完成授权**。授权码直接交给这个 Agent 的 Claude Code，Memoh 不保存。

登录后，**账号** 部分会显示 **已登录：…**，并提供 **重新连接** 和断开。Codex 和 Claude Code 账号还会显示额度和重置时间（Claude 显示 5 小时额度、每周额度和按模型计的每周额度）。Grok Build 不提供额度信息。

每个 Claude Code Agent 在 workspace 里使用自己独立的配置目录，保存它的登录、会话和设置。

### Grok Build {#grok-build}

Grok Build 用 Grok 账号或 xAI API Key 认证。Memoh 以 ACP 模式通过 stdio 启动 `grok` CLI，这个 CLI 作为受管 workspace 依赖安装，不需要 adapter。

- Agent 命令：`status`（查看会话的模型和上下文用量）和 `compact`。
- Grok Build 只能从最新一轮分叉对话。
- 权限模式：**每次询问**（默认）、**自动判断** 和 **全部批准**（见下文）。

## 权限模式 {#permission-modes}

Agent 的 **默认权限模式** 约束 Agent 自带的工具。Memoh 提供的工具始终遵循 Bot 的 **工具审核** 规则。Agent 请求批准时，Memoh 会以卡片展示，由持有对应 workspace 权限的用户决定。

| Agent | 模式（第一个是默认） |
|-------|----------------------|
| **Codex** | **请求批准**（编辑外部文件和使用互联网时始终询问）、**帮我批准**（仅在检测到可能不安全的操作时询问）、**完全访问**（不受限制地访问互联网和 workspace 中的任何文件） |
| **Claude Code** | **跟随工作区配置**（使用 workspace 中的权限配置）、**手动确认**（需要授权的操作由你确认）、**自动接受编辑**（自动允许工作目录内的编辑和常见文件操作）、**自动审批**（由 Claude 判断操作是否允许）、**跳过权限检查**（跳过普通审批；显式规则和 Memoh 工具权限仍然生效） |
| **Grok Build** | **每次询问**（执行有副作用的操作前先确认）、**自动判断**（由 Grok 判断哪些操作可以安全执行）、**全部批准**（所有操作直接批准；Memoh 工具权限仍然生效） |

新会话使用默认模式。会话可以通过聊天的斜杠菜单切换到 Agent 声明的其他模式，只对这个会话生效。

## 配置自定义 ACP Agent {#custom-acp-agent}

类型选 **ACP**，就可以运行你自己的 ACP 兼容智能体。它的设置里有 **启动配置** 部分：

- **命令入口**（必填）：ACP 智能体的可执行文件名或路径。Memoh 在 workspace 的 PATH 里查找。
- **启动参数**（可选）：进程参数，每行一个（例如 `--stdio`）。

自定义 ACP Agent 在 Memoh 里没有授权设置。智能体需要的凭据由你自己在 workspace 里配置。

## Agent 命令

聊天的斜杠菜单会在 **Agent 命令** 下列出当前 Agent 自己的命令：

- **Codex**：`review`、`status`、`skills`、`mcp`、`compact`、`goal`
- **Claude Code**：`status`、`skills`、`mcp`、`compact`、`goal`，另外 Claude Code 里已安装的技能会列在 **Skills** 下
- **Grok Build**：`status`、`compact`

## 推理力度

当前 Agent 支持时，可以在 composer 的模型选择器里悬停 **推理**，按会话选择推理力度。

- 可选项（以及它们的名字）由 Agent 自己声明，换模型时可能变化。
- 没有选择时，使用 Agent 对该模型的默认值。
- 选择按会话独立，和模型选择互不影响。

之前选的力度失效时，Memoh 会刷新 Agent 的选项并让你重选，而不是悄悄失败。

## 附件

外部 Agent 会话支持消息附件：

- **图片**：Agent 声明支持图片输入时原生发送；不支持时，尽可能降级为引用 workspace 文件。
- **文件**、长文本粘贴、引用或回复消息里带的附件，以 workspace 路径或公开 URL 的形式传给 Agent。
- 可以只发附件不带文字。

附件送不到 Agent 时会在聊天里报明确错误，不会静默丢弃。

## 默认 Agent

Bot **通用** tab 的 **交互方式** 部分有 **默认 Agent** 设置，可以选 Memoh 本身，或任一已启用且配置完成的外部 Agent。它只用于新建本地聊天，已有会话继续使用原来的 Agent。

## Agent 会话

用外部 Agent 开始的会话会一直使用这个 Agent，可以是 chat、discuss 或 schedule 会话。在客户端里，通过 composer 的 **添加文件或切换 Agent** 菜单切换 Agent。在聊天渠道里，发送 `/new <agent name>`（群聊里用 `/new discuss <agent name>`）。自定义 ACP Agent 的会话使用 `acp_agent` 会话类型。

## 相关页面

- [Bot](./working-with-bots.md)
- [会话](./sessions.md)
- [文件](./files.md)
- [模型服务商与模型](../integrations/providers/llm.md)
