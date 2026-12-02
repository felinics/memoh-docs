---
title: 更新日志
description: 自 0.1.0 起 Memoh 每个正式版本的改动，用大白话写。
outline: [2, 3]
pageClass: changelog
---

<p class="cl-eyebrow">版本说明</p>

# 更新日志

自 0.1.0 起 Memoh 的每个正式版本，最新的在最上面。每条只写对你有影响的变化，提交级别的明细在 GitHub 上。只看亮点，见[最新动态](./whats-new.md)。

<ChangelogSummary version="0.1.2" date="2026-02-24" :count="3" />

## 2026 年 2 月 {#2026-02}

<p class="cl-count">3 个版本</p>

<Release version="0.1.2" date="2026-02-24">

### Memoh 0.1.2 {#v0.1.2}

发布打包修复

<h4 class="cl-cat">修复</h4>

- 修复发布打包和产物上传的稳定性问题。

</Release>

<Release version="0.1.1" date="2026-02-24">

### Memoh 0.1.1 {#v0.1.1}

保持登录与预构建二进制包

<h4 class="cl-cat">新增</h4>

- 发布版本现在提供内置 Web 端的预构建二进制包。

<h4 class="cl-cat">改进</h4>

- Web 端会自动刷新登录状态，不再频繁要求重新登录。

<h4 class="cl-cat">修复</h4>

- MCP 工具列表现在可以正常加载。

</Release>

<Release version="0.1.0" date="2026-02-23" includes="0.1.0-beta.1 – 0.1.0-beta.7">

### Memoh 0.1.0 {#v0.1.0}

首个正式版：多渠道 Bot 与长期记忆

<h4 class="cl-cat">新增</h4>

- 可以创建多个 Bot，各自拥有独立的模型、渠道和设置，并通过 `SOUL.md`、`IDENTITY.md` 和 `TOOLS.md` 塑造性格。
- 可以在 Web 端和 Bot 对话，也可以把 Bot 接入 Telegram、Discord 和飞书（支持 Webhook 模式）。
- 在群聊中，Bot 被 @ 时才回复，并通过收件箱了解期间错过的消息。
- 可以添加模型服务商（支持 OpenAI 兼容接口、OpenAI Responses 和 Anthropic），测试连接，并分别为对话、记忆和嵌入选择模型。
- 支持思考的模型可以先思考再回复。
- 长期记忆：Bot 会在后台从对话中提取要点，并在需要时检索。
- 每个 Bot 都在自己的容器中工作，内置 Node.js 和 Python，可以读写文件、执行命令，支持 containerd 和 Apple container。
- 可以用技能扩展 Bot，也可以把任务交给 Subagent，两者都能在 Web 端管理。
- 可以为每个 Bot 添加、导入和导出 MCP 服务器，并带有连接健康检查。
- Bot 可以按计划自动执行定时任务。
- Bot 可以通过 Brave、Bing 或 Google 搜索网络，并读取网页内容。
- 可以给 Bot 发送图片和文件，也能在 Web 端和各渠道中收到 Bot 发来的文件。
- Web 端支持流式 Markdown 回复、深色模式和多语言界面，并提供 Bot、模型、MCP、技能和历史记录的管理页面。
- 可以用 Docker Compose（已内置 containerd）或 `install.sh` 脚本自部署。

</Release>
