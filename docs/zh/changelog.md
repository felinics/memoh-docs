---
title: 更新日志
description: 自 0.1.0 起 Memoh 每个正式版本的改动，用大白话写。
outline: [2, 3]
pageClass: changelog
---

<p class="cl-eyebrow">版本说明</p>

# 更新日志

自 0.1.0 起 Memoh 的每个正式版本，最新的在最上面。每条只写对你有影响的变化，提交级别的明细在 GitHub 上。只看亮点，见[最新动态](./whats-new.md)。

<ChangelogSummary version="1.0.2" date="2026-11-08" :count="39" />

## 2026 年 11 月 {#2026-11}

<p class="cl-count">2 个版本</p>

<Release version="1.0.2" date="2026-11-08">

### Memoh 1.0.2 {#v1.0.2}

定时任务按需提醒与 Claude Code 额度

<h4 class="cl-cat">新增</h4>

- 定时任务默认只在运行需要你关注时提醒，也可改为每次运行都提醒，并能通过已配置的聊天渠道联系你。
- Claude Code Agent 在 workspace 内用 Claude 账号登录，并在设置页显示 5 小时与每周额度。
- 已发送的消息可以在气泡里原位编辑，触屏上长按消息即可复制或编辑。
- 可在 **键盘** 设置中选择用 Enter 还是 Cmd/Ctrl+Enter 发送消息。

<h4 class="cl-cat">改进</h4>

- 网络设置的凭据与控制面地址直接显示在卡片中，不再藏在高级选项里。

<h4 class="cl-cat">修复</h4>

- Bot 与其定时任务现在使用同一时区，cron 时间不再错开。
- 服务重启后，等待你决策的运行会重新显示决策卡片。

</Release>

<Release version="1.0.1" date="2026-11-01" includes="1.0.0-beta.1">

### Memoh 1.0.1 {#v1.0.1}

Memoh 1.0：会话未读与系统通知

<h4 class="cl-cat">新增</h4>

- 在网页端或桌面端发起的会话，在 Bot 完成、失败或需要你处理时会标为未读并发送系统通知，你也可以手动标为已读或未读。
- Bot 可以用 Markdown 引用在对话中发布图片和文件，聊天渠道会以上传文件的形式收到链接的文件。
- 斜杠菜单会列出 Claude Code 中已安装的技能。
- 新增 DeepSeek 搜索提供方，SearXNG 支持自定义请求头。
- 可以把 Memoh 添加到手机主屏幕，像应用一样使用。
- 服务商列表把订阅与其他 LLM 服务商分组显示，模型改由服务端从 models.dev 目录导入。

<h4 class="cl-cat">改进</h4>

- 长任务会在运行中压缩上下文并接着跑，Agent 仍能读回已被折叠进摘要的工具结果。
- Memoh 打开更快：回访账号不再等待网络，输入框立即出现，深色主题也不再闪一下浅色。
- 删除 Bot 时需要输入 Bot URL 确认。

<h4 class="cl-cat">修复</h4>

- 切换 Bot 时，不再中止原 Bot 正在进行的任务。
- Codex 用 ChatGPT 登录恢复正常，Codex 与 Grok 的账号登录现在在 workspace 内完成，Memoh 不再保存登录凭据。
- 桌面客户端自动更新失败后会自动恢复并持续获取新版本，Windows 上的缩放快捷键也恢复可用。
- Telegram 话题群现在按话题区分会话，回复也会发回原话题。
- 外部 Agent 不再因一次推送大量更新而断开连接，工具结果也不再显示为空。
- 对话中的单个 `$` 不再被当作公式。
- 长会话不再丢失 24 小时以前的历史。

</Release>

## 2026 年 10 月 {#2026-10}

<p class="cl-count">2 个版本</p>

<Release version="0.22.0" date="2026-10-19">

### Memoh 0.22.0 {#v0.22.0}

Grok Build 与云桌面剪贴板

<h4 class="cl-cat">新增</h4>

- Grok Build 现在作为一方 Agent 随 Memoh 提供，与 Codex、Claude Code 并列；在 Bot 的 **Agent** 标签页添加，用 Grok 账号登录或填入 xAI API Key 即可。
- 文本可以在你的电脑和 Bot 的云桌面之间双向复制粘贴，本机输入法和 macOS 编辑快捷键在桌面里同样可用。
- 每次运行都新建会话的定时任务不再塞满 **最近**；在 **日程** 面板点开任务卡片，即可打开每次运行创建的会话。
- 在会话菜单中选择 **多选**，勾选多个会话后可一次删除。
- 新对话页会显示针对当前 Bot 的推荐问题，示例提示词会预填进输入框，改好再发送。
- 向 Bot 询问 Memoh 的使用问题时，它会通过内置的 `memoh-help` 技能依据官方文档回答。

<h4 class="cl-cat">改进</h4>

- 长对话命中 prompt 缓存的次数大幅增加：历史只追加，记忆概览也不再每轮改写 prompt。
- Discuss 模式下，Bot 会先确认收到消息，并在长任务中同步进度。
- 飞书回复改为流式写入卡片，Markdown 渲染更准确。
- 网页搜索、语音和视频的配置并入 **Providers**，设置侧栏也重新分组。
- 上下文用量弹层和 Context Inspector 改用方格图展示用量。
- 错误提示更具体，不再显示服务端原文；Codex 失败时会说明原因。

<h4 class="cl-cat">修复</h4>

- 同一 Bot 下的多个 ACP Agent 不再互相覆盖配置。
- Claude Code 等外部 Agent 的思考内容现在会显示在对话中。
- 在聊天渠道中，「正在输入」状态现在会持续整轮回复，Discuss 模式也一样。
- 隐藏工具调用时，工具调用前的文字不再被一起隐藏。

</Release>

<Release version="0.21.0" date="2026-10-05">

### Memoh 0.21.0 {#v0.21.0}

Bot 自助安装应用，会话重启后续跑

<h4 class="cl-cat">新增</h4>

- Bot 可以在处理任务的过程中自行添加 MCP 连接，并在应用市场里查找和安装应用。
- 新增 OpenCode Go 模型服务商；添加模型时可以声明支持的推理强度；记忆可以单独指定模型。
- 定时任务新增最长运行时长，默认 60 分钟，可在 5 分钟到 24 小时之间调整。
- 用 ChatGPT 登录的 Codex Agent 会显示剩余的 Codex 额度和重置时间。
- QQ 单聊现在会流式推送回复。
- 回复里的链接会在正确的地方打开：workspace 文件进入文件页，本地服务进入 workspace 浏览器，外部网站在你的浏览器打开，并显示网站图标。
- 自部署用户可以开启 OpenTelemetry 链路追踪和指标，默认关闭。

<h4 class="cl-cat">改进</h4>

- 因 Server 正常停机而中断的会话，在 Server 恢复后会接着运行。
- 在桌面客户端开启「本机电脑」时可以选择哪些 Bot 能使用它，关闭开关改为暂停，不再删除授权。
- 远程电脑可以以后台服务方式连接，离线的电脑能沿用原有授权恢复连接；新建 Folder 时也能浏览并选择远程电脑上的目录。
- 微信渠道接入后，主人无需配置访问控制即可直接使用，也不用 `/link` 就能执行命令。
- Codex、Claude Code 等外部 Agent 现在自己写入记忆，不再额外触发模型调用。

<h4 class="cl-cat">修复</h4>

- 在 workspace 终端里装好的 Agent，现在在聊天中也能找到。
- 浏览器终端不再 5 分钟后被强制关闭。
- 切回窗口时，设置表单里未保存的修改不再被清空。

<h4 class="cl-cat">移除</h4>

- 移除 Bot 内置的邮件功能。

</Release>

## 2026 年 9 月 {#2026-09}

<p class="cl-count">1 个版本</p>

<Release version="0.20.0" date="2026-09-15">

### Memoh 0.20.0 {#v0.20.0}

原生 Codex 与 Claude Code，应用市场上线 App

<h4 class="cl-cat">新增</h4>

- Codex 与 Claude Code 会话现在支持各自原生的权限模式、计划模式、`/goal`、`/compact`，运行中也能补充输入。
- 创建 Bot 时就能登录 Codex 或 Claude Code，Memoh 会自动安装该 Agent 并设为默认。
- 回复进行中，`/steer` 可以给当前运行追加指示，`/queue` 可以排队一条后续消息；输入框上方的队列支持编辑、调整顺序和删除。
- 应用市场的内容统一为应用（App），一个 App 打包 Skill、依赖和连接器；可以在聊天侧边栏直接安装，安装时即可完成连接器授权。
- 桌面客户端会在后台下载更新，侧边栏显示进度，重启或退出时完成安装。
- 新增阿里云 Qwen ASR 语音转写；设置默认转写模型后，输入框会出现语音输入。
- `memoh-runtime enroll` 会保存连接信息，`memoh-runtime service install` 可在 macOS、Linux 和 Windows 上以后台服务的方式保持电脑连接。

<h4 class="cl-cat">改进</h4>

- 每个 Agent 都单独加密保存自己的凭据，同一个 Bot 上的两个 Codex Agent 可以登录不同的 ChatGPT 账号。
- Bot 现在能看懂 Telegram 贴纸的内容，包括动画贴纸。
- 模型选择器改为两级菜单，每个会话都会记住自己的模型和推理强度。
- 工具对文件的修改会在聊天里以 diff 形式展示，上下文用量也按类别细分显示。
- Workspace 镜像不再预装 Codex 和 Claude Code，改为由各个 Bot 作为 workspace 依赖安装，依赖也可以完整卸载。

<h4 class="cl-cat">修复</h4>

- 在聊天渠道里回答提问或审批后，后续回复不再丢失；Telegram 里的提问也能直接打字作答，不会提前显示过期。
- 模型流式输出中途失败时，Memoh 会持续退避重试，最终失败时会说明具体原因。
- Docker 部署下，容器化的 Server 现在能连上 workspace bridge，workspace 镜像版本也与 Server 版本保持一致。

<h4 class="cl-cat">移除</h4>

- 移除 `/now`、`/btw` 和 `/next` 命令，请改用 `/steer` 和 `/queue`。

</Release>

## 2026 年 8 月 {#2026-08}

<p class="cl-count">2 个版本</p>

<Release version="0.19.0" date="2026-08-30">

### Memoh 0.19.0 {#v0.19.0}

可配置的 Bot Agent 与拖拽上传

<h4 class="cl-cat">新增</h4>

- 在 Bot 的 **Agent** 标签页添加和管理 Agent，再选择默认、某个会话或某个定时任务使用哪一个。
- 可以把文件直接拖进 workspace 的文件浏览器或聊天里上传。
- 定时任务运行时，现在可以实时看到它的提示、进度和工具调用。
- 通过连接器发起的工具调用会显示该连接器的图标。

<h4 class="cl-cat">改进</h4>

- 测试服务商连接时，如果服务商没有模型列表接口，现在会显示「无法确认」，不再判定失败或误报 API Key 无效。
- 切回标签页时，正在生成的回复会立即追上最新进度。
- 会话标题现在基于完整的第一条消息生成，不会再统一显示成占位名称。
- 登录 Codex 时现在优先使用 OAuth，并与其他服务商共用同一个设备码面板。

<h4 class="cl-cat">修复</h4>

- 在手机上，Bot 每次使用浏览器或电脑时，聊天界面不会再被切到桌面面板。
- 桌面客户端中，workspace 的浏览器面板不会再跳到系统浏览器里打开。
- 来自聊天渠道的消息，现在在 Bot 回复过程中就会显示在网页端。
- 在回复前卡住的回合不会再无声挂起或无限重试，中断也会记录在对话中。
- 设置了自定义 Base URL 的 Anthropic 服务商，现在聊天等所有请求都能正常使用，不再只有导入模型可用。
- 模型无法识别的图片格式不会再发送给模型。

</Release>

<Release version="0.18.0" date="2026-08-17">

### Memoh 0.18.0 {#v0.18.0}

连接器、工作目录与手机端

<h4 class="cl-cat">新增</h4>

- 可以在应用市场里通过 OAuth 或 API Key 把 GitHub、Notion 等服务连接到 Bot，Bot 在对话中就能直接使用它们的工具。
- 应用市场现在以技能包为单位安装：先查看包里有哪些技能，再安装你选中的那个版本。
- 可以为 Bot 设置命名的工作目录，新会话在创建时选定一个，之后一直在其中工作。
- 每个定时任务都可以选择在新会话或已有会话中运行，并单独指定模型或 ACP Agent、推理强度和工作目录。
- 在输入框里就能选择在哪台电脑上继续，也可以控制哪些 Bot 能使用每台电脑。
- 可以实时查看子智能体的工作过程，也能直接和它们对话。
- 网页端现已适配手机，提供移动端导航，输入框也会随键盘上移。

<h4 class="cl-cat">改进</h4>

- 设置现在自动保存，不再需要点保存按钮。
- 新建的 Bot 默认开启桌面，Browser Use 和 Computer Use 开箱即用。
- 上下文压缩无需配置即可使用，并会根据每个模型的上下文窗口自动调整。
- 服务器或 workspace 重启后，Codex 和 Claude Code 能接着之前的原生会话继续工作。
- 中途停止回复时，已经生成的文字和步骤会保留在对话中。
- Docker 安装会自动部署 Connect-It 并生成凭据，连接器无需额外配置即可使用。

<h4 class="cl-cat">修复</h4>

- 通过 HTTP 访问 Memoh 时，复制到剪贴板现在也能正常使用。
- 同一个 Bot 开在多个浏览器窗口里时，各窗口的会话和 workspace 布局不会再互相干扰。

<h4 class="cl-cat">移除</h4>

- 旧的插件市场已下线，由技能包取代。

</Release>

## 2026 年 7 月 {#2026-07}

<p class="cl-count">3 个版本</p>

<Release version="0.17.0" date="2026-07-29">

### Memoh 0.17.0 {#v0.17.0}

Bot 用上你的电脑，会话并排打开

<h4 class="cl-cat">新增</h4>

- Bot 现在不只在服务器 workspace 里干活，也能在你连接的电脑上读写文件、执行命令，可以设默认电脑，并为每台电脑单独设置审批规则。
- Memoh Desktop 可以把所在的这台电脑共享给 Bot，其他机器也能用一条 `npx` 命令连接。
- 网页端可以并排打开多个会话，每个会话的草稿互不干扰。
- Bot 向你提问时，在任何聊天渠道里都能直接作答，Telegram 上还会显示原生按钮。
- OpenAI Codex 和 GitHub Copilot 支持设备码登录，模型列表会自动保持最新。
- Codex 和 Claude Code Agent 现在支持附件，推理强度也可以和模型分开选择。
- 子智能体几乎可以使用 Bot 的全部工具，可以由 Bot 指定模型，也可以选择继承当前对话的上下文。
- 桌面客户端可以在「关于」页面检查、下载并安装更新。

<h4 class="cl-cat">改进</h4>

- 待处理的审批、命令结果和错误现在统一显示在输入框上方，Bot 的提问也以紧凑的选择器形式出现在这里。
- Bot 开始使用浏览器或电脑时，桌面面板会自动打开，方便你实时观看。
- Bot 能判断长时间运行的服务或监听进程何时已就绪，不必再等它退出。
- 安装脚本现在会生成随机的管理员密码，不再使用默认密码。

<h4 class="cl-cat">修复</h4>

- 在反向代理后面同时打开很多标签页或会话时，网页端不会再卡住。
- Bot 从 workspace 发送的文件，现在会和消息一起送达聊天渠道。
- 恢复暂停的回合时，现在会沿用该会话最近使用的聊天模型。
- 桌面客户端现在会在服务器地址缺少 `/api` 时自动补上。

</Release>

<Release version="0.16.0" date="2026-07-11">

### Memoh 0.16.0 {#v0.16.0}

桌面端连接远程服务器与全新登录页

<h4 class="cl-cat">新增</h4>

- 桌面客户端可以连接远程 Memoh 服务端：在 **Connect** 页面填写地址，之后可在 **About** > **Advanced** 中修改。

<h4 class="cl-cat">改进</h4>

- 登录页面换上了更简洁的新设计。
- `/help` 的快捷操作更完整且可直接点击；Bot 设置页也更清楚地标出了更换对话模型的位置。

<h4 class="cl-cat">修复</h4>

- 使用 DashScope 和火山引擎服务商时可以正常生成图片。
- Edge 等语音选项能正确显示已选值，创建 Bot 的卡片恢复显示，加载会话时也不再闪现欢迎页。

</Release>

<Release version="0.15.0" date="2026-07-08">

### Memoh 0.15.0 {#v0.15.0}

对话分叉、编辑与重试，以及 Hermes

<h4 class="cl-cat">新增</h4>

- 可以从任意一轮对话分叉、编辑你发过的消息或重试回复，并在由此产生的分支之间切换。
- Hermes 加入 Codex 和 Claude Code 的行列，可以作为 Agent 添加到 Bot。
- 可以把 Codex 或 Claude Code 设为 Bot 默认的对话运行时，Telegram 等渠道里的对话同样适用。
- 在网页输入框输入 `/` 可调出快捷操作和技能；在渠道里发送 `/<skill-name>` 即可在本轮使用该技能。
- 可以在 Bot 的 **Access** 页允许或屏蔽整个群聊。
- Codex 支持设备码登录。
- 新增服务商模板：智谱 AI、Z.AI、Together AI、Fireworks AI、Perplexity、Cerebras、Cloudflare Workers AI 和 Azure OpenAI。

<h4 class="cl-cat">改进</h4>

- Workspace 预装了 Python。
- 在侧栏右键点击会话或文件，可以在新标签页或侧边打开。
- 在 macOS 上，双击安装包里的应用即可自动拷贝到「应用程序」文件夹。

<h4 class="cl-cat">修复</h4>

- 向上翻看会话时，较早的消息会按正确顺序加载；选择的 Mermaid 主题也会生效。

</Release>

## 2026 年 6 月 {#2026-06}

<p class="cl-count">5 个版本</p>

<Release version="0.14.0" date="2026-06-24">

### Memoh 0.14.0 {#v0.14.0}

LINE 渠道与视频生成

<h4 class="cl-cat">新增</h4>

- Bot 可以接入 LINE。
- 添加视频提供方后，Bot 就能生成视频。
- 每个 workspace 都内置了用于创建技能和配置 Hooks 的技能。
- **最近** 可以在聊天、定时任务和 Agent 会话之间切换，会话信息面板也会列出正在运行的子 Agent。
- 文件会先在预览标签页中打开，编辑或固定前会被下一个文件替换；每个会话也有各自的聊天标签页。
- 聊天或终端里的 localhost 链接会在 workspace 的浏览器标签页中打开。

<h4 class="cl-cat">改进</h4>

- 带格式的回复会在各个聊天应用中以原生样式呈现。
- 过大的工具输出和 workspace 文件会先截断再交给模型，单个结果不会再把上下文撑爆。
- 邮件提供方改为按用户归属，新账号默认会配好 Gmail 提供方。
- Bot 编辑文件后，文件列表和编辑器会立即刷新；Shell 退出时终端标签页会自动关闭。

<h4 class="cl-cat">修复</h4>

- 图片只会发送给支持视觉的模型。
- Workspace 桌面画面的启动、重连和缩放更稳定。

</Release>

<Release version="0.13.1" date="2026-06-18">

### Memoh 0.13.1 {#v0.13.1}

可单独启用或停用模型

<h4 class="cl-cat">新增</h4>

- 可以单独启用或停用某个模型，停用的模型不会出现在任何模型列表中。

<h4 class="cl-cat">改进</h4>

- Bot 诊断会显示 workspace 创建失败的原因。

<h4 class="cl-cat">修复</h4>

- 插件授权会在浏览器中打开，插件附带的技能也会一并列出。
- Workspace 的会话标签页会保留标题，新建 Bot 页面也恢复居中。

</Release>

<Release version="0.13.0" date="2026-06-17">

### Memoh 0.13.0 {#v0.13.0}

Hooks、记忆整理与日语界面

<h4 class="cl-cat">新增</h4>

- Bot Hooks 可以在 Bot 工作的特定节点运行你自己的命令或工具。
- 可以整理 Bot 的长期记忆：相近的记忆会被合并，原始条目归档保存。
- 界面新增日语。
- 可以选择网页抓取提供方，用来读取网页内容。
- 模型选择器里的思考选项会按各模型的实际能力显示。
- 子 Agent 可以在后台运行，Bot 也能逐个查看和控制它们。
- 通过 ACP 接入的 Agent 会在聊天中显示工具调用和思考过程，并在使用工具前征求你的批准。
- 定时任务可以在聊天旁的独立标签页中打开和编辑。
- 应用市场的插件可以自带文件、技能和 Hooks，并运行安装脚本。

<h4 class="cl-cat">改进</h4>

- 来自 Telegram、飞书、Discord 和 Slack 的粗体、链接、@提及和代码会保留格式传给 Bot。
- 渠道访问权限和已关联账号的设置页面经过重新设计。
- 外观设置新增字体和字号，以及代码高亮和 Mermaid 图表主题；快捷键也有了单独的设置页。
- 长对话旁新增带缩略大纲的滚动条，方便在对话中跳转。
- Workspace 桌面换上了带程序坞的类 macOS 外观。
- 新的 Docker 安装默认使用 Memoh 打包的 workspace 镜像，workspace 连接也改用严格的双向 TLS 保护。

<h4 class="cl-cat">修复</h4>

- 流式回复不再抖动，深色模式下代码块和表格显示正常。

</Release>

<Release version="0.12.0" date="2026-06-09">

### Memoh 0.12.0 {#v0.12.0}

插件与 workspace 资源限制

<h4 class="cl-cat">新增</h4>

- 应用市场现在提供插件，可以安装到 Bot 并在 Bot 设置中管理；插件需要授权时会自动发起登录。
- 可以为 Bot 的 workspace 设置 CPU、内存和存储上限。
- 添加模型服务商时可以从预设列表中选择。
- 引导流程可以把 Codex 或 Claude Code 设为 Agent，桌面客户端也支持使用你自己的 API Key。
- 自部署时可以让 workspace 运行在 containerd 的 Kata 运行时下，隔离更强。

<h4 class="cl-cat">改进</h4>

- 创建 Bot 时会实时显示 workspace 的准备进度。
- `Cmd/Ctrl+W`、`Cmd/Ctrl+S` 等快捷键在网页端和桌面客户端中行为一致。
- 外部 Agent 的启动和停止更稳定，流式回复的渲染也更流畅。

<h4 class="cl-cat">修复</h4>

- Bot 正在等你回答的问题会显示在聊天中。
- 模型服务商和 Agent 的登录授权不再过早超时。
- Docker 部署中，网页前端作为 nginx 的默认站点监听 8082 端口。

</Release>

<Release version="0.11.0" date="2026-06-03">

### Memoh 0.11.0 {#v0.11.0}

Claude Code Agent 与 Bot 主动提问

<h4 class="cl-cat">新增</h4>

- Claude Code 可以通过 ACP 作为 Bot 的 Agent 运行。
- Bot 可以暂停下来向你提问，等你回答后再继续。
- 可以在 Bot 的 **Access** 页为 workspace 成员授予权限。
- 网页端新增浏览器标签页，可以查看 Bot workspace 里的浏览器。
- 支持 MiniMax 对话模型。

<h4 class="cl-cat">改进</h4>

- 斜杠命令全面改版：Telegram 支持交互按钮，回复跟随你的语言，不支持按钮的平台也能用文本完成同样的操作。

<h4 class="cl-cat">修复</h4>

- 渠道有新消息时会话列表会及时刷新，微信也能重新正常发送文件。
- 从服务商导入模型更可靠，聊天里的 Markdown 样式也恢复正常。

</Release>

## 2026 年 5 月 {#2026-05}

<p class="cl-count">4 个版本</p>

<Release version="0.10.0" date="2026-05-31" includes="0.10.0-alpha.1">

### Memoh 0.10.0 {#v0.10.0}

Codex Agent、Computer Use 与 Bot 备份

<h4 class="cl-cat">新增</h4>

- Codex 可以通过 ACP 作为 Bot 的 Agent 运行，并能调用 Memoh 的工具。
- Computer Use 让 Bot 能看到并操作 workspace 桌面上的应用。
- 可以把 Bot 导出为备份，之后再导入，并自选要恢复的部分。
- 管理员可以在新的 **People** 设置页管理成员：添加账号、停用、重置密码或移除。
- 新用户会进入引导流程，依次设置外观、模型服务商和第一个 Bot。
- Bot 页面的网址改用 Bot 名称，例如 `/bot/<name>`。
- Workspace 的文件查看器可以切换预览 Markdown 和 HTML 文件。

<h4 class="cl-cat">改进</h4>

- Bot 一开始调用工具，聊天里就会出现对应卡片；模型列表很长时选择器也打开得更快。

<h4 class="cl-cat">修复</h4>

- Computer Use 可以正确输入中文、日文等 CJK 文本，桌面画面的重连也更稳定。
- Docker 部署的服务端容器会沿用宿主机的代理环境变量。
- Workspace 中的命令会返回真实的退出码，定时任务表单也不会再填错值。

</Release>

<Release version="0.8.3" date="2026-05-29">

### Memoh 0.8.3 {#v0.8.3}

0.9.0 之前构建的补打标签

这个标签在 0.9.1 之后才发布，指向的却是 0.9.0 之前的一个开发构建。其中的改动都已包含在 [Memoh 0.9.0](#v0.9.0) 里，没有新内容。

</Release>

<Release version="0.9.1" date="2026-05-20">

### Memoh 0.9.1 {#v0.9.1}

会话重命名与更好用的文件上传

<h4 class="cl-cat">新增</h4>

- 在网页端可以通过会话菜单重命名会话。

<h4 class="cl-cat">改进</h4>

- 文件管理器的上传和压缩包处理更好用了。
- 自部署时可以为内置的 nginx 配置自定义上游地址。

<h4 class="cl-cat">修复</h4>

- 创建 Bot 后会等 workspace 准备好再跳转。
- Bot 概览的分页布局恢复正常，加载时也会显示占位骨架。

</Release>

<Release version="0.9.0" date="2026-05-16" includes="0.9.0-beta.1 – 0.9.0-beta.5">

### Memoh 0.9.0 {#v0.9.0}

桌面客户端本地运行 Memoh

<h4 class="cl-cat">新增</h4>

- 桌面客户端可以完全在你的电脑上运行 Memoh，自带服务端、本地 workspace 和内置的记忆存储。
- 桌面客户端新增系统托盘菜单、全屏模式，并随附 Memoh CLI。
- 自部署时可以使用 SQLite 作为数据库。
- 来自渠道的回复和转发消息会显示紧凑预览，在网页端点击即可跳到原消息。
- 外观设置中可以选择配色方案；创建 Bot 改为完整页面表单。

<h4 class="cl-cat">改进</h4>

- Anthropic 模型支持提示词缓存，长对话更省钱、响应更快。
- Workspace 的桌面画面改为在 workspace 内通过 VNC 运行，Docker workspace 同样支持；VNC 镜像拉取失败时会自动切换到备用源。
- 聊天消息的时间按你的语言格式显示。

<h4 class="cl-cat">修复</h4>

- 桌面客户端在 Windows 上可以正常使用，文件路径和桌面画面都已适配。
- 从应用市场安装 MCP 服务器时会带上完整配置，桌面客户端里的 MCP 和 Codex 登录授权也恢复正常。
- QQ 和微信里可以使用会修改设置的斜杠命令。
- 切换聊天标签页不再白屏，终端内容在切换后也会保留。
- 飞书连接、微信扫码登录和 Anthropic 服务商的模型导入恢复正常。
- 后台命令的输出会实时显示；Bot 修改文件或会话后，网页端会同步更新。

</Release>

## 2026 年 4 月 {#2026-04}

<p class="cl-count">7 个版本</p>

<Release version="0.8.0" date="2026-04-30">

### Memoh 0.8.0 {#v0.8.0}

工具审批与多标签聊天工作台

<h4 class="cl-cat">新增</h4>

- 工具调用可以设置为需要你批准后才执行。
- 聊天页面改为 VS Code 风格，支持多标签页，侧边栏也更丰富。

<h4 class="cl-cat">改进</h4>

- Bot 发送的消息和 Markdown 回复样式更清爽，与整体界面保持一致。

<h4 class="cl-cat">修复</h4>

- 回复被中断时，已经生成的内容会被保留。
- 同名工具的并行调用现在会在聊天中分开显示，Bot 自己读取的图片也不再作为消息出现。
- 聊天中加载更早的消息恢复正常。
- 在 macOS 上，桌面客户端会在独立窗口中打开设置。
- 安装目录有本地改动时，一键升级也能顺利完成；安装脚本默认也不再以 root 身份运行。

</Release>

<Release version="0.7.3" date="2026-04-26">

### Memoh 0.7.3 {#v0.7.3}

桌面客户端构建修复

<h4 class="cl-cat">修复</h4>

- 桌面客户端可以重新正常构建和发布。

</Release>

<Release version="0.7.2" date="2026-04-26">

### Memoh 0.7.2 {#v0.7.2}

Electron 桌面客户端与用量明细

<h4 class="cl-cat">新增</h4>

- 桌面客户端改用 Electron 重新打造。
- 可以一眼看到 workspace 当前的资源占用。
- 每次模型调用的 Token 用量都会被记录，并以表格展示。

<h4 class="cl-cat">修复</h4>

- 模型选择器现在会显示完整的模型名称，过长的名称也不会再撑乱服务商详情页的布局。

</Release>

<Release version="0.7.1" date="2026-04-23">

### Memoh 0.7.1 {#v0.7.1}

Slack、语音转写与实时工具调用展示

<h4 class="cl-cat">新增</h4>

- Bot 现在可以接入 Slack。
- 语音消息可以转写成文字，并支持更多语音提供方。
- 在聊天渠道中，工具调用会以结构化的状态消息呈现，并在原消息上实时更新。
- 定时任务改为通过结构化表单创建和编辑。
- 每个 Bot 可以设置自己的技能路径。

<h4 class="cl-cat">修复</h4>

- 在流式输出中途停止回复现在更可靠，较长的历史记录也不会再撑爆上下文。
- 浏览器自动化在切换页面时不再失败。

</Release>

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
- 自部署用户可以为 workspace 开放 GPU，并通过 CLI 管理 Bot 和 Docker Compose。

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

Workspace 列表分页与聊天修复

<h4 class="cl-cat">改进</h4>

- Bot 列出 workspace 中的大文件夹时，结果会分页并智能折叠，处理大目录更从容。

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
- 在网页端打开交互式终端，直接在 Bot 的 workspace 里操作。
- 通过语音合成（TTS）提供方，Bot 可以用语音回复。
- 回复生成过程中可以随时停止。
- Gmail 账号可以通过 OAuth 登录接入。
- 访问控制可以允许访客与 Bot 聊天，并按消息来源决定谁能触发 Bot。
- Bot 可以对消息添加表情回应。
- 在 Discord 和飞书中，Bot 现在能看到你回复时引用的消息。

<h4 class="cl-cat">改进</h4>

- 网页聊天中，每种内置工具调用都有专属的展示样式。
- 聊天中的 workspace 文件附件会在文件管理器中打开，OpenRouter 等长模型列表也不再卡顿。

<h4 class="cl-cat">修复</h4>

- 群聊中的斜杠命令现在只会触发被指定的 Bot。
- Telegram 中的 Markdown 渲染保持一致，附件也会保留原文件名，不再重复发送。
- 重建 workspace 时数据会被保留，网络故障也不会再让 workspace 无法访问。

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
- Bot 可以查看 workspace 中的图片。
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
