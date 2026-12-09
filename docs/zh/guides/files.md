# 文件

每个 Bot 都有自己的 **workspace 文件系统**。服务端部署里通常在容器型 workspace 内；受信任的桌面/本地模式下也可能是本地 workspace 目录。在 **Files** 标签页里可以直接管理。

## 能做什么

**FileManager** 提供熟悉的文件浏览体验：工具栏、目录树和内嵌编辑器。

### 浏览

- **路径导航**：点路径里的上一级目录，快速回到上层
- **Refresh** 看 Bot 刚写的文件
- **New Folder** 建目录

### 文件

- **Upload** 本机文件打进 workspace
- **Rename** / **Delete**（目录可递归删）
- **Download** 从 workspace 拉回本机

## 看与改

**FileViewer** 里：

- 文本文件在 **Monaco** 里打开，支持常见编程语言和配置格式的语法高亮；改动后点 **Save** 写回 workspace。
- 图（`.png` 等）可预览。
- PDF（`.pdf`）和 Word 文档（`.docx`）直接在查看器里内联预览；聊天附件面板里的 PDF、DOCX 附件也一样。内联预览上限：PDF 50 MB，DOCX 20 MB。超出时会给出提示，文件照样可以下载。

## 在聊天里发文件和图片 {#markdown-media}

Bot 在回复里用 Markdown 加 workspace 绝对路径引用文件，就能把文件放进回复：`![图表](/data/chart.png)` 显示图片，`[报告](/data/report.pdf)` 给出文件链接。只有 `/data/` 下的路径和 `http(s)` 图片地址算数；代码块里的内容保持原样。

- **网页版和 Desktop**：图片内联显示，并在消息发布时随消息保存，workspace 里的源文件改了或删了，历史里照样能看。文件链接点开是 workspace 里该文件的当前版本。
- **外部渠道**（Telegram、Discord 等）：图片按图片发，文件按文件上传，跟在引用它的那段文字后面。不支持图片的渠道会把图片当文件发。
- **限制**：每条消息最多 20 个不同文件，远程图片单张不超过 20 MiB。SVG 不作为图片发布。

想拿到文件，直接说，比如：「把图表存成 `/data/chart.png`，在回复里给我看。」

## Bot 怎么动文件

Bot 自己也能用技能、MCP 等改这些文件；**Files** 标签页是你查看和手动修改 Bot workspace 的入口。
