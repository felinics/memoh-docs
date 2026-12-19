---
url: /zh/integrations/channels.md
description: 在 Telegram、Slack、Discord、飞书、钉钉、企业微信、微信、QQ 和 LINE 上找到你的 Bot。
---

# 渠道

把 Bot 连到你常用的聊天应用。每个渠道找到的都是同一个 Bot，记忆、文件和定时任务都一样。

| 平台 | 私聊 | 群聊 | 准备 |
|---|---|---|---|
| [Telegram](./telegram.md) | ✅ | ✅ | 从 @BotFather 获取 token |
| [Slack](./slack.md) | ✅ | ✅ + 话题 | Slack 应用 |
| [Discord](./discord.md) | ✅ | ✅ | Discord 应用 |
| [飞书（Lark）](./feishu.md) | ✅ | ✅ | 飞书应用 |
| [钉钉](./dingtalk.md) | ✅ | ✅ | 钉钉应用 |
| [企业微信](./wecom.md) | ✅ | ✅ | 企业微信机器人 |
| [微信](./weixin.md) | ✅ | — | 扫码登录 |
| [QQ](./qq.md) | ✅ | ✅ | QQ 机器人 |
| [LINE](./line.md) | ✅ | — | Messaging API channel |

每个平台的页面都写明了它支持什么，比如 Markdown、附件和流式输出。

## 如何连接

1. 在平台上创建机器人或应用，复制它的凭据。
2. 在 Bot 的 **平台** 标签页选择 **Add**，选平台，粘贴凭据。
3. **Save and Enable**，然后在那个平台上给 Bot 发送 `/help`。

## 在聊天应用里使用 Bot

* **私聊**和 Memoh 应用里一样：Bot 回复每一条消息。
* **在群里**，Bot 会旁听，被提到或者有有用的话要说时才回复。见[会话 → Chat 与 Discuss](../../guides/sessions.md#chat-vs-discuss)。
* `/new`、`/stop`、`/status`、`/schedule list` 等**斜杠命令**在所有地方都能用。见[斜杠命令](../../guides/slash-commands.md)。
* **谁能和它说话**在 **Access** 标签页设置。见[访问控制](../../guides/access.md)。

```text
做完后把报告发到我的 Telegram 聊天里。
```
