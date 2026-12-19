---
url: /zh/guides/quick-start.md
description: 安装 Memoh，创建第一个 Bot，交给它一个真实任务，再让它自动重复。
---

# 快速开始

这篇指南带你安装应用、创建 Bot、交给它一个真实任务，并让它自动重复这个任务。大约 10 分钟。

## 1. 安装并登录

从 [memoh.ai/desktop](https://memoh.ai/desktop) 下载 macOS、Windows 或 Linux 版 Memoh 并打开。也可以直接用网页版 [app.memoh.net](https://app.memoh.net)。

选择 **Memoh Cloud** 并登录，或者注册一个账号。托管模型（DeepSeek、Kimi、GPT、Claude 等）登录后就能直接选，不需要 API Key。

::: details 使用自己的 API Key（BYOK）
打开 **Providers → Add Provider**，选一个模板（OpenAI、Anthropic、Gemini、DeepSeek、OpenRouter 等），粘贴你的 Key。然后同步模型列表，在 Bot 的 **General** 标签页选择模型。这部分用量由你的服务商直接计费。见[模型](../integrations/providers/llm.md)。
:::

## 2. 创建一个只做一件事的 Bot

进入 **Bots → New Bot**，起个名字，打开 **Chat**。如果 Bot 没有回复，去它的 **General** 标签页选一个对话模型。然后在第一条消息里告诉它要做什么：

```text
你的工作是帮我做每周阅读摘要。这周我会陆续发文章给你。
每周五按主题分组，每篇写一句话并附上原文链接，
最后加一个简短的“值得重读”部分。不要发布任何内容。
记住这些。
```

一个职责明确的 Bot，比什么都做的助手积累的上下文更有用。如果有另一项工作，来源或权限都不同，就[再建一个 Bot](./working-with-bots.md#one-bot-per-job)。

## 3. 交给它第一个任务

像请同事帮忙一样提要求。说清楚**你要什么结果**、**用哪些资料**、**有什么限制**，以及**什么时候要先问你**。

上传一份文档，试试下面这些：

```text
把这份文档总结成五个要点。然后列出所有日期、决定和待解决问题，
并标注各自出自哪一页。不要修改文件。
```

```text
把我刚上传的 CSV 里 email 列为空的行全部删掉。
把清理后的文件发给我，并告诉我删了多少行。
```

```text
在浏览器里打开这三家竞品的定价页，用表格对比他们的套餐。
每个数字都附上链接。
```

Bot 在自己的[云电脑](./container.md)里工作，里面有文件系统、终端、Python、Node.js 和真实的浏览器。它生成的所有东西都在[文件](./files.md)里。

::: tip 网站需要登录时
Bot 会在可见的桌面上打开页面，请你来操作。选择 **Take over**，自己输入密码或验证码，再把控制权交还。Bot 看不到你的凭据，登录状态也会保留到下次。
:::

## 4. 让它记住

结果不对时，把纠正说成一条规则，而不是一次性的修改：

```text
以后所有摘要：每篇一行，链接放在行内，“值得重读”放在最后。记住这些。
```

## 5. 设成定时任务

结果满意后，让 Bot 重复做：

```text
每周五 17:00 做一次，发到这里。
```

Bot 会创建一个[定时任务](./schedule.md)，并告诉你它什么时候运行。之后想查看，问一句 *“你有哪些定时任务？”*

## 6. 在手机上找到它

打开 Bot 的 **平台** 标签页，选择 **Add**，选一个平台（比如 Telegram 或 Slack），粘贴凭据。然后在那个应用里给 Bot 发消息。还是同一个 Bot，记忆也一样。各平台的详细步骤见[渠道](../integrations/channels/index.md)。

## 下一步

| 我想… | 看这篇 |
|---|---|
| 找现成的提示词 | [提示词目录](./prompts.md) |
| 让请求得到更好的结果 | [写好请求](./working-with-bots.md) |
| 把一套流程存成一句话命令 | [技能](./skills.md) |
| 连接 GitHub、Notion、Gmail… | [应用与 Supermarket](./supermarket.md) |
| 决定哪些操作要我审批 | [审批与信任](./approvals.md) |

套餐或账号有问题？请访问[帮助中心](https://memoh.ai/help)。
