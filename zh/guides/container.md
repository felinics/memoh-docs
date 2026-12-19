---
url: /zh/guides/container.md
description: Bot 的持久工作区：文件、终端、装好的工具，以及一个你能观看和接管的真实浏览器。
---

# 云电脑

每个 Bot 在云端都有一台自己的电脑。这是一台持久的 Linux 机器，有文件系统、终端、预装工具，还可以开一个带真实浏览器的桌面。Bot 装的、存的东西都留在这里，你的电脑关机时它也照常运行。

## 它能做什么

```text
安装 ffmpeg，然后把 videos/ 里所有 .mov 文件转成 mp4。
```

```text
克隆 <仓库>，跑一遍测试，告诉我哪些失败了。
```

```text
做一个显示今天天气的小网页，给我一个预览链接。
```

* 预装 **Python** 和 **Node.js**，`pip`、`uv` 和 `npm` 都在 PATH 上。
* Bot 安装的软件包和工具会一直保留。
* 长时间运行的任务会在后台继续。
* 昨天开始的工作，今天可以接着做。

## 浏览器与桌面 {#browser-and-desktop}

当任务需要真实浏览器时，比如网站会拦截自动化，或者页面需要登录，Bot 会使用桌面上一个可见的 Chrome 浏览器。

```text
在浏览器里打开 <网址>，给定价表截个图。
```

在 Bot 的 **Desktop** 标签页里开启桌面。之后 Bot 有两种工作方式：

| 模式 | 适合 |
|---|---|
| **Browser use** | 网页、表单、跳转、截图 |
| **Computer use** | 系统对话框、浏览器卡死等情况，以及其他桌面应用 |

截图保存在工作区里，不会自动发到聊天。想看时说一句 *“把截图发给我”*。

## 观看与接管 {#watch-and-take-over}

**Desktop** 面板显示的就是 Bot 看到的画面。

1. 实时观看 Bot 工作。
2. 选择 **Take over**，自己用键盘和鼠标操作，比如输入密码或通过验证码。
3. 交还控制权，告诉 Bot 继续。

浏览器会保持登录，供之后的任务使用，Bot 也看不到你输入的密码。

## 快照与备份 {#snapshots-and-backups}

在 **Workspace** 标签页：

* **Create Snapshot**：大改之前保存当前状态。**Restore** 可以回滚到这个快照。
* **Export Data**：下载工作区文件。**Import Data**：上传一个归档。
* **Reset**：把数据目录恢复到干净状态。
* **Stop**：工作区闲置时停掉以节省资源。不会丢东西。

```text
升级项目依赖之前，先拍个快照。
```

终端、桌面、安装应用等大多数功能，都需要工作区处于**运行中**。

## 限制

磁盘、CPU 和内存大小取决于你的套餐。见帮助中心的 [What's inside an agent's cloud computer?](https://memoh.ai/help/cloud-computer/whats-inside) 和 [Can I add more resources?](https://memoh.ai/help/cloud-computer/scale-up-bot)。
