---
title: 更新日志
description: 自 0.1.0 起 Memoh 每个正式版本的改动，用大白话写。
outline: [2, 3]
pageClass: changelog
---

<p class="cl-eyebrow">版本说明</p>

# 更新日志

自 0.1.0 起 Memoh 的每个正式版本，最新的在最上面。每条只写对你有影响的变化，提交级别的明细在 GitHub 上。只看亮点，见[最新动态](./whats-new.md)。

<ChangelogSummary version="0.7.0" date="2026-04-16" :count="16" />

## 2026 年 4 月 {#2026-04}

<p class="cl-count">3 个版本</p>

<Release version="0.7.0" date="2026-04-16" includes="0.7.0-beta.1 – 0.7.0-beta.4">

### Memoh 0.7.0 {#v0.7.0}

应用市场、图像生成与后台任务

<h4 class="cl-cat">新增</h4>

- 在 **应用市场** 中浏览并安装 MCP 和技能。
- 会话状态面板会显示消息数、上下文用量、缓存统计和已启用的技能，也可以用 `/status` 查看。
- 可以通过按钮或 `/compact` 命令立即压缩会话上下文。
- Bot 可以使用你选择的图像生成模型生成图片。
- Bot 可以在后台执行任务，完成后通知你。
- Bot 现在可以接入 Misskey，GitHub Copilot 也可以通过设备授权登录作为模型服务商使用。
- 访问控制新增 Bot 安全策略预设。
- 可以为每条路由设置 Bot 忙碌时如何处理新消息：注入当前回复、并行处理或排队等待。
- 浏览器自动化可以连接远程 Playwright 会话。
- 自部署用户可以为工作区开放 GPU，并通过 CLI 管理 Bot 和 Docker Compose。

<h4 class="cl-cat">改进</h4>

- 聊天页面新增活动栏和右侧面板，侧边栏可以收起，设置中也新增了关于页面。
- 模型请求失败时 Bot 会更耐心地重试，回复未能开始时你的消息也不会再丢失。
- 在飞书中，Bot 回复时会保留你 @ 的对象。

<h4 class="cl-cat">修复</h4>

- 停止回复现在会立即生效，工具调用一开始就会显示在聊天中。
- Telegram 不会再重复处理同一条消息，只含附件的消息也能正常发送。

</Release>

<Release version="0.6.3" date="2026-04-02">

### Memoh 0.6.3 {#v0.6.3}

无工具模型与媒体修复

<h4 class="cl-cat">修复</h4>

- 不支持工具调用的模型现在可以正常对话，返回的图片也会正常显示。
- 媒体文件可以稳定打开，图库大图预览也会显示你点击的那张图片。

</Release>

<Release version="0.6.2" date="2026-04-01">

### Memoh 0.6.2 {#v0.6.2}

工作区列表分页与聊天修复

<h4 class="cl-cat">改进</h4>

- Bot 列出工作区中的大文件夹时，结果会分页并智能折叠，处理大目录更从容。

<h4 class="cl-cat">修复</h4>

- 包含工具调用的聊天在刷新后不再出现重复的 Bot 回复。
- 代码编辑器的主题不再与聊天中的代码块冲突。

</Release>

## 2026 年 3 月 {#2026-03}

<p class="cl-count">10 个版本</p>

<Release version="0.6.1" date="2026-03-31">

### Memoh 0.6.1 {#v0.6.1}

更干净的回复与附件显示

<h4 class="cl-cat">修复</h4>

- 聊天渠道和网页聊天中的回复不再显示内部标签，刷新页面后附件也会正常显示。

</Release>

<Release version="0.6.0" date="2026-03-30" includes="0.6.0-beta.1 – 0.6.0-beta.5">

### Memoh 0.6.0 {#v0.6.0}

全新网页界面、桌面客户端与微信

<h4 class="cl-cat">新增</h4>

- 全新设计的网页界面，会话侧边栏可调整宽度，聊天旁边还有文件管理面板。
- Memoh 推出了桌面客户端。
- Bot 现在可以扫码接入微信，Matrix 的初步支持也已上线。
- 上下文压缩会自动总结长会话中的较早消息，还可以通过比例设置控制压缩多少。
- 可以为单条消息单独选择模型和推理强度。
- OpenAI Codex 可以作为模型服务商使用，另外新增 15 个服务商预设。
- 定时任务支持时区，每个 Bot 也可以从可搜索的列表中设置自己的时区。
- 访问控制经过重新设计，规则可以限定到特定会话。

<h4 class="cl-cat">改进</h4>

- 模型卡片会显示能力图标和上下文窗口大小。
- 聊天输入框能正确处理输入法组字，发送消息和上传文件也更方便。

<h4 class="cl-cat">修复</h4>

- 图片现在能正确发送给视觉模型，包括 Anthropic 的模型。
- 每个会话现在各自独立流式输出，切换会话不会再打乱正在生成的回复。
- 从聊天中下载文件不再出现授权错误。
- 网页终端现在支持行编辑和命令历史。
- 自部署时，Docker 镜像现在包含服务商预设，安装脚本也只保留运行所需的文件。

</Release>

<Release version="0.5.0" date="2026-03-16" includes="0.5.0-beta.1">

### Memoh 0.5.0 {#v0.5.0}

QQ 渠道、网页终端与语音合成

<h4 class="cl-cat">新增</h4>

- Bot 现在可以接入 QQ，并支持收发图片。
- 在网页端打开交互式终端，直接在 Bot 的工作区里操作。
- 通过语音合成（TTS）提供方，Bot 可以用语音回复。
- 回复生成过程中可以随时停止。
- Gmail 账号可以通过 OAuth 登录接入。
- 访问控制可以允许访客与 Bot 聊天，并按消息来源决定谁能触发 Bot。
- Bot 可以对消息添加表情回应。
- 在 Discord 和飞书中，Bot 现在能看到你回复时引用的消息。

<h4 class="cl-cat">改进</h4>

- 网页聊天中，每种内置工具调用都有专属的展示样式。
- 聊天中的工作区文件附件会在文件管理器中打开，OpenRouter 等长模型列表也不再卡顿。

<h4 class="cl-cat">修复</h4>

- 群聊中的斜杠命令现在只会触发被指定的 Bot。
- Telegram 中的 Markdown 渲染保持一致，附件也会保留原文件名，不再重复发送。
- 重建工作区时数据会被保留，网络故障也不会再让工作区无法访问。

</Release>

<Release version="0.4.3" date="2026-03-11">

### Memoh 0.4.3 {#v0.4.3}

更安全的容器重建与记忆修复

<h4 class="cl-cat">修复</h4>

- 重建 Bot 容器时，现在会从遗留的快照中恢复数据，不再丢失。
- 长期记忆的索引更加可靠。
- 截断文本时不再把中文、表情符号等多字节字符截坏。

</Release>

<Release version="0.4.2" date="2026-03-07">

### Memoh 0.4.2 {#v0.4.2}

容器网络修复

<h4 class="cl-cat">修复</h4>

- 容器网络无法配置时，Bot 容器现在会自动回退，而不是直接失败。

</Release>

<Release version="0.4.1" date="2026-03-07">

### Memoh 0.4.1 {#v0.4.1}

Docker 浏览器与样式修复

<h4 class="cl-cat">修复</h4>

- Docker 部署中的内置浏览器现在可以正常启动。
- Web 端样式恢复正常加载。

</Release>

<Release version="0.4.0" date="2026-03-07">

### Memoh 0.4.0 {#v0.4.0}

内置浏览器与容器快照

<h4 class="cl-cat">新增</h4>

- Bot 可以使用内置浏览器浏览网页。
- 可以把 Bot 的容器回滚到之前的快照，并为快照命名。
- 删除或重建 Bot 容器时，可以选择保留、导出、导入或恢复其数据。

<h4 class="cl-cat">修复</h4>

- Web 端聊天在有新消息时会自动滚动到底部。
- 同一账号重复提交同一个绑定码不再报错。
- Web 端 Docker 镜像现在可以正常构建和运行。

</Release>

<Release version="0.3.1" date="2026-03-04">

### Memoh 0.3.1 {#v0.3.1}

升级迁移修复

<h4 class="cl-cat">修复</h4>

- 升级时数据库迁移现在可以正常执行。

</Release>

<Release version="0.3.0" date="2026-03-04">

### Memoh 0.3.0 {#v0.3.0}

MCP OAuth 与循环检测

<h4 class="cl-cat">新增</h4>

- 支持连接需要 OAuth 登录的 MCP 服务器。
- 新增循环检测：Bot 反复输出相同内容或重复调用同一工具时会收到提醒，持续循环则会停止运行。
- Bot 可以查看工作区中的图片。
- 支持批量导入模型，无需逐个添加，并可通过搜索快速找到模型。
- 可以单独测试每个模型，并直接看到其状态和延迟。
- 聊天消息显示时间，悬停可查看完整日期和时间。
- Web 端聊天中，内置工具调用会以易读的卡片展示。

<h4 class="cl-cat">改进</h4>

- Telegram 私聊的流式回复更流畅，Bot 能知道消息是回复谁、转发自谁，并支持为反向代理设置自定义 API 地址。
- Bot 容器中的文件访问和命令执行更加可靠，自部署用户需要更新 MCP 容器镜像。

<h4 class="cl-cat">修复</h4>

- 过长的流式回复现在会拆分成多条消息发送，不再在渠道中发送失败。
- 使用 OpenAI Chat Completions 接口的模型现在也能正常思考。
- Bot 容器重启后仍能保持网络连接。
- 生成绑定码时现在可以选择 Discord，并修复了 Web 端多处布局问题。

</Release>

<Release version="0.2.0" date="2026-03-01" includes="0.2.0-beta.1">

### Memoh 0.2.0 {#v0.2.0}

心跳、邮件与 Token 用量

<h4 class="cl-cat">新增</h4>

- 新增心跳：Bot 可以按固定间隔自主唤醒。
- Bot 可以通过 SMTP/IMAP 或 Mailgun 收发和查看邮件，新邮件到达会立即触发对话。
- 新增 Token 用量统计，可以查看每个 Bot 随时间消耗的 Token。
- 聊天页面新增文件管理器，可以浏览和预览 Bot 的文件。
- Web 端新增定时任务页面。
- 新增 9 个搜索提供方：Tavily、Serper、SearXNG、Jina、Exa、DuckDuckGo、Yandex、搜狗和博查。
- Discord 渠道支持收发文件附件。

<h4 class="cl-cat">改进</h4>

- Bot 读取大文件时会分页读取，不再一次性载入整个文件。
- MCP 详情页更清晰，搜索提供方也显示了品牌图标。
- 升级脚本改为通过 Docker 镜像更新 Memoh。

<h4 class="cl-cat">修复</h4>

- Discord 的流式回复不再包含模型的思考内容。
- Bot 在调用工具前会先发出已生成的文字，Telegram 在流式回复时也能正确显示“正在输入”。
- Bot 容器现在能兼容更多容器镜像。
- 用量图表不再只显示当天数据，并修复了多处 Web 端界面问题。

</Release>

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
