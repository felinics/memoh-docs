---
title: 用語集
description: "Memoh ドキュメントでよく使う用語（IM、BYOK、ACP、MCP など）の説明です。"
outline: [2, 2]
pageClass: glossary
---

# 用語集

このドキュメントで繰り返し出てくる用語を、一、二文で説明します。各項目から詳しいページへ移動できます。

## 基本 {#basics}

| 用語 | 意味 |
|------|------|
| **[Bot](./guides/working-with-bots.md)** | Memoh で作成する AI アシスタントです。Bot ごとにモデル設定、ワークスペース、メモリ、チャットチャネルを持ちます。 |
| **[ワークスペース](./guides/container.md)** | Bot 専用のコンピューターです。ファイルシステムとターミナルがあり、Node.js と Python がプリインストールされ、画面付きのデスクトップも使えます。ファイルやインストールしたツールはセッションをまたいで残ります。 |
| **[セッション](./guides/sessions.md)** | Bot との一つの会話スレッドです。セッションごとにメッセージ履歴とコンテキストを持ちます。 |
| **[Chat / Discuss](./guides/sessions.md)** | 日常的に使う二つのセッションタイプです。Chat では Bot がすべてのメッセージに返信し、Discuss では会話を見守って必要なときだけ発言します。グループチャットの既定は Discuss です。 |
| **[Memoh Cloud](./guides/overview.md)** | 公式がホストする Memoh サービスです。アプリからサインインすれば、サーバーや API Key を管理せずにホスト済みモデルを使えます。 |

## モデルとコンテキスト {#models}

| 用語 | 意味 |
|------|------|
| **LLM** | 大規模言語モデル（Large Language Model）です。会話を読んで返信を書く AI モデルで、GPT、Claude、DeepSeek などがあります。 |
| **[モデルプロバイダー](./integrations/providers/llm.md)** | OpenAI、Anthropic、OpenRouter などのモデルを提供するサービスです。Memoh でプロバイダーを追加し、そこからモデルを選びます。 |
| **[API Key](./integrations/providers/llm.md)** | プロバイダーが発行する秘密の文字列で、Memoh はこれを使ってあなたのアカウントでモデルを呼び出します。料金はそのアカウントに請求されます。 |
| **[BYOK](./guides/quick-start.md#byok)** | Bring Your Own Key の略で、ホスト済みモデルの代わりに自分の API Key やモデルサービスを使うことです。料金はプロバイダーから直接、その料金体系で請求されます。 |
| **トークン** | モデルがテキストを数える単位で、おおよそ短い単語一つか数文字分です。使用量、料金、コンテキストの長さはすべてトークンで測ります。 |
| **コンテキストウィンドウ** | モデルが一度に読み込めるテキストの最大量で、トークンで数えます。長いセッションはいずれこれを使い切ります。 |
| **[コンテキスト圧縮](./guides/compaction.md)** | セッションの古いやり取りを要約してコンテキストウィンドウに収め、Bot が作業を続けられるようにすることです。 |
| **プロンプトキャッシュ** | プロバイダーがリクエストの変わっていない先頭部分を再利用し、処理し直さない仕組みです。長い会話ほど安く、速くなります。 |
| **[長期メモリ](./guides/memory.md)** | Bot が会話から抜き出して保存する情報です。後のセッションで関係があるときに思い出します。 |
| **[埋め込み（Embedding）](./integrations/providers/memory/builtin.md)** | テキストの意味を数値の並びで表したものです。メモリ検索は埋め込みを使って関連する記憶を探します。 |

## エージェントと拡張機能 {#extensions}

| 用語 | 意味 |
|------|------|
| **[エージェント](./guides/acp.md)** | ツールを使いながらタスクを一歩ずつ進めるプログラムです。Memoh では Memoh 自身か、Codex、Claude Code、Grok Build などの外部コーディングエージェントを指します。 |
| **[ACP](./guides/acp.md)** | Agent Client Protocol の略で、Memoh が外部のコーディングエージェントを接続し、Bot のワークスペースで動かすためのプロトコルです。 |
| **サブエージェント** | Bot がタスクの一部を任せるために起動する補助役です。バックグラウンドで動くこともあり、終わると結果を返します。 |
| **ツール呼び出し** | モデルがツールを通じて行う一回の操作です。コマンドの実行、ファイルの読み込み、ウェブ検索などがあります。 |
| **[MCP](./guides/mcp.md)** | Model Context Protocol の略で、外部のツールやデータソースを Bot に接続するためのオープンなプロトコルです。Bot ごとに MCP 接続を持てます。 |
| **[スキル](./guides/skills.md)** | `SKILL.md` ファイルに書かれた再利用できる手順です。タスクで必要になると Bot がそれに従うので、決まった流れは一度説明すれば済みます。 |
| **[コネクター](./self-hosted/connectors.md)** | GitHub や Notion などのサードパーティサービスへの接続で、Bot がそのツールを使えるようになります。コネクターはアプリと一緒に入り、Connect-It が動かします。 |
| **[アプリ](./guides/supermarket.md)** | マーケットプレイスにあるパッケージで、スキル、ワークスペースの依存関係、コネクターをまとめたものです。一度にインストールできます。 |
| **[マーケットプレイス](./guides/supermarket.md)** | Memoh に組み込まれたアプリのカタログです。 |
| **[Hooks](./guides/hooks.md)** | ツール呼び出し、会話のターン、承認など、Bot の作業の各段階の前後で自動的に動くルールです。 |
| **[承認](./guides/approvals.md)** | Bot が操作を実行する前に止まり、許可を求めることです。承認しても、すでに実行された作業は取り消せません。 |
| **[Browser Use / Computer Use](./guides/browser-computer-use.md)** | Bot が画面を見ながらクリックや入力をして、ブラウザやワークスペースのデスクトップ上のアプリを操作することです。 |
| **[スケジュールタスク / cron](./guides/schedule.md)** | 決めた時刻に Bot が自分で実行するタスクです。時刻は cron 式で書きます。たとえば `0 9 * * 1-5` は平日の 9 時です。 |
| **[スラッシュコマンド](./guides/slash-commands.md)** | `/help` や `/new` のように `/` で始まるコマンドで、チャットで送って Bot を操作します。すべてのプラットフォームで使えるわけではありません。 |

## チャネルとアカウント {#channels}

| 用語 | 意味 |
|------|------|
| **[IM](./integrations/channels/index.md)** | インスタントメッセージング（Instant Messaging）の略で、Telegram、Slack、Discord、Feishu、WeChat、QQ などのチャットアプリを指します。そこでも Bot と話せます。 |
| **[チャネル](./integrations/channels/index.md)** | Bot と一つの IM プラットフォームとの接続です。設定すると、そのプラットフォームで Bot にメッセージを送れます。 |
| **[Webhook](./integrations/channels/feishu.md)** | プラットフォームが呼び出す URL で、新しいメッセージやイベントが起きたときにすぐ Memoh へ送ります。Feishu などのチャネルは Webhook モードで接続できます。 |
| **OAuth** | サービスにサインインし、パスワードを渡さずに Memoh へアカウントへのアクセスを許可する標準的な方法です。 |
| **[デバイスコード](./guides/acp.md)** | Memoh が短いコードとリンクを表示するサインイン方法です。リンクを開いてコードを入力し、承認すると Memoh がサインインを完了します。 |
| **[ACL](./guides/access.md)** | アクセス制御リスト（Access Control List）の略で、誰が Bot と話せるか、誰が管理できるかを決めるルールです。たいていは Bot の **Access** ページだけで足ります。 |

## デプロイ {#deploy}

| 用語 | 意味 |
|------|------|
| **[セルフホスト](./self-hosted/index.md)** | Memoh Cloud を使わず、自分のサーバーで Memoh を動かすことです。Server Deploy がそのための構成です。 |
| **[コンテナ](./guides/container.md)** | ワークスペースが動く隔離された環境です。ある Bot のファイルやコマンドは、他の Bot やサーバー本体から切り離されます。 |
| **[Workspace バックエンド](./self-hosted/workspace-backends.md)** | セルフホストのサーバーがワークスペースを動かすための基盤技術で、containerd や Docker などがあります。 |
| **[Connect-It](./self-hosted/connectors.md)** | Memoh と一緒にデプロイされる補助サービスで、コネクターを動かし、その認証情報を保管します。Memoh が記録するのは、どの Bot がどの接続を使うかだけです。 |
