---
url: /ja/integrations/channels.md
description: Telegram、Slack、Discord、Feishu、DingTalk、WeCom、WeChat、QQ、LINE から Bot を使います。
---

# チャネル

普段使っているチャットアプリに Bot をつなぎましょう。どのチャネルからも、同じメモリ、ファイル、スケジュールを持つ同じ Bot に届きます。

| プラットフォーム | プライベートチャット | グループ | 準備するもの |
|---|---|---|---|
| [Telegram](./telegram.md) | ✅ | ✅ | @BotFather のトークン |
| [Slack](./slack.md) | ✅ | ✅ + スレッド | Slack アプリ |
| [Discord](./discord.md) | ✅ | ✅ | Discord アプリケーション |
| [Feishu (Lark)](./feishu.md) | ✅ | ✅ | Feishu アプリ |
| [DingTalk](./dingtalk.md) | ✅ | ✅ | DingTalk アプリ |
| [WeCom](./wecom.md) | ✅ | ✅ | WeCom ボット |
| [WeChat](./weixin.md) | ✅ | — | QR コードでログイン |
| [QQ](./qq.md) | ✅ | ✅ | QQ ボット |
| [LINE](./line.md) | ✅ | — | Messaging API channel |

Markdown、添付ファイル、ストリーミングなど、各プラットフォームの対応状況はそれぞれのページに載っています。

## 接続の手順

1. プラットフォーム上でボットやアプリを作り、その資格情報をコピーします。
2. Bot の **プラットフォーム** タブで **追加** を選び、プラットフォームを選んで資格情報を貼り付けます。
3. **Save and Enable** を選び、そのプラットフォームから Bot に `/help` を送ります。

## チャットアプリでの使い方

* **ダイレクトメッセージ** は Memoh アプリと同じように動きます。Bot はメッセージごとに返信します。
* **グループ** では、Bot は会話を聞き、メンションされたときや役に立つことがあるときに返信します。[セッション → chat と discuss](../../guides/sessions.md#chat-vs-discuss) を参照してください。
* `/new`、`/stop`、`/status`、`/schedule list` などの **スラッシュコマンド** はどこでも使えます。[スラッシュコマンド](../../guides/slash-commands.md) を参照してください。
* **誰が話しかけられるか** は **アクセス** タブで設定します。[アクセス制御](../../guides/access.md) を参照してください。

```text
終わったら、完成したレポートを私の Telegram チャットに送ってください。
```
