---
title: Bot 设置
description: Bot 详情页的每个标签页，以及哪些设置直接开口就能改。
---

# Bot 设置

打开 **Bots**，选择一个 Bot，进入它的详情页。很多设置也能在聊天里改，**或者直接说** 一列写了怎么说。

## 创建、重命名、删除

- **创建**：**Bots → New Bot**，然后设置显示名称、头像、时区和访问预设。见[访问控制](./access.md#creation-presets)。
- **删除**：**General** 标签页 → **Danger Zone** → **Delete Bot**。这会永久删除 Bot 的工作区文件、记忆和历史记录。

## 标签页

| 标签页 | 内容 | 或者直接说 |
|---|---|---|
| **Overview** | 工作区、渠道和记忆的健康状态 | *“一切正常吗？”* |
| **General** | 对话模型、标题和图像模型，记忆、搜索和语音服务商，时区、语言、推理强度 | *“切换到 `<模型>`”* 或 `/model set` |
| **Workspace** | 启动和停止云电脑，快照，导入和导出 | *“开始前先拍个快照”* |
| **Files** / **Terminal** | 浏览和编辑文件，或打开 shell | *“看看 reports/ 里有什么”* |
| **Desktop** | 可见的桌面和浏览器，带接管控制 | *“在浏览器里打开 `<网址>`”* |
| **Network** | 工作区网络状态 | |
| **Memory** | 浏览、搜索、添加、编辑和压缩记忆 | *“记住……”* 或 *“忘掉……”* |
| **平台** | 连接 Telegram、Slack、Discord、飞书等 | |
| **Access** | 谁能和 Bot 聊天、使用和管理它 | |
| **Tool Approval** | 哪些工具需要你确认 | |
| **Agents** | Claude Code 和 Codex | *“这个用 Codex 做”* |
| **Apps** | 已安装的应用和连接器授权 | *“装上 GitHub 应用”* |
| **MCP** | MCP 服务器连接 | *“连接……的 MCP 服务器”* |
| **Hooks** | 自动规则（`/data/.memoh/hooks.json`） | *“加一个 hook，……”* |
| **Schedule** | 定时任务和运行日志 | *“每周一 9 点，……”* |
| **Skills** | Bot 能用的技能 | *“把这个存成技能”* |
| **Compaction** | 长对话如何被总结 | `/compact` |

任何聊天的侧边面板里也有文件、终端和桌面，不用离开对话就能查看 Bot 的情况。

## General 标签页字段

| 字段 | 说明 |
|---|---|
| **Chat Model** | 主模型。它的上下文窗口决定[上下文压缩](./compaction.md)何时运行。 |
| **Title Model** | 可选。给会话起名。 |
| **Image Generation Model** | 可选。必须支持 `image-output`。 |
| **Memory Provider** | [记忆](./memory.md)存在哪里。 |
| **Search Provider** | 用于网页搜索。见[网页搜索](../integrations/providers/web-search.md)。 |
| **TTS Model** | 可选，语音输出。 |
| **Timezone** | 定时任务使用。留空则使用你账号的时区。 |
| **Language** | Bot 的主要语言。 |
| **Reasoning Effort** | 模型支持推理时出现。 |
