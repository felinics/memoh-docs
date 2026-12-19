---
url: /ja/guides/mcp.md
description: Bot を任意の Model Context Protocol サーバーにつなぎ、そのツールを会話の中で使います。
---

# MCP

[Model Context Protocol](https://modelcontextprotocol.io) サーバーは、Bot にツールやデータソースを追加します。接続は Bot ごとに管理されます。

::: tip まずマーケットプレイスを確認する
多くのサービスは、サインインまで含んだ [アプリ](./supermarket.md) としてすでにパッケージ化されています。カタログにないサーバーには、MCP で直接つなぎます。
:::

## 頼んで接続する

```text
https://example.com/mcp の MCP サーバーに接続して、どんなツールが使えるように
なったか教えてください。
```

```text
`npx -y @modelcontextprotocol/server-memory` を実行する stdio の MCP サーバーを
追加してください。
```

```text
MCP の接続を一覧にして、それぞれテストしてください。
```

Bot が接続を準備し、あなたの承認を求めます。サーバーが OAuth を使う場合は、認証用リンクを送ります。API Key やヘッダーが必要な場合は、**設定** で入力するためのリンクを送ります。シークレットをチャットに貼り付けないでください。

## アプリから接続する

Bot の **MCP** タブで **Add** を選び、種類を選びます。

| 種類 | 項目 |
|---|---|
| **Remote** | URL、ヘッダー、トランスポート（`http` または `sse`） |
| **Stdio** | コマンド、引数、環境変数、作業ディレクトリ。Bot のワークスペース内で実行されます。 |

ほかにも次のことができます。

* 標準的な `mcpServers` JSON ファイルの **Import**、接続の **Export**
* 対応しているサーバーでは **OAuth → Authorize** を使い、状態の確認やアクセスの **Revoke** を行う
* **Probe** でツール一覧を更新する
* 接続を削除せずにオフにする

接続が有効になると、そのツールが接続の詳細に表示され、Bot は関係があるときにそれを使います。チャットプラットフォームでは `/mcp` で接続を表示できます。
