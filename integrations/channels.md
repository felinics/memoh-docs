---
url: /integrations/channels.md
description: >-
  Reach your bot from Telegram, Slack, Discord, Feishu, DingTalk, WeCom, WeChat,
  QQ, and LINE.
---

# Channels

Connect a bot to the chat apps you already use. Every channel reaches the same bot, with the same memory, files, and schedules.

| Platform | Private chats | Groups | Setup |
|---|---|---|---|
| [Telegram](./telegram.md) | ✅ | ✅ | Token from @BotFather |
| [Slack](./slack.md) | ✅ | ✅ + threads | Slack app |
| [Discord](./discord.md) | ✅ | ✅ | Discord application |
| [Feishu (Lark)](./feishu.md) | ✅ | ✅ | Feishu app |
| [DingTalk](./dingtalk.md) | ✅ | ✅ | DingTalk app |
| [WeCom](./wecom.md) | ✅ | ✅ | WeCom bot |
| [WeChat](./weixin.md) | ✅ | — | QR code login |
| [QQ](./qq.md) | ✅ | ✅ | QQ bot |
| [LINE](./line.md) | ✅ | — | Messaging API channel |

Each platform's page lists what it supports, such as Markdown, attachments, and streaming.

## How to connect

1. Create a bot or app on the platform and copy its credentials.
2. On your bot's **Platforms** tab, choose **Add**, pick the platform, and paste the credentials.
3. **Save and Enable**, then send `/help` to the bot from that platform.

## Using a bot in chat apps

* **Direct messages** work like the Memoh app: the bot replies to each message.
* **In groups**, the bot listens and replies when it's mentioned or when it has something useful to say. See [Sessions → Chat vs. discuss](../../guides/sessions.md#chat-vs-discuss).
* **Slash commands** such as `/new`, `/stop`, `/status`, and `/schedule list` work everywhere. See [Slash commands](../../guides/slash-commands.md).
* **Who can talk to it** is set on the **Access** tab. See [Access control](../../guides/access.md).

```text
Send the finished report to my Telegram chat when you're done.
```
