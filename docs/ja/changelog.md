---
title: 変更履歴
description: Memoh 0.1.0 以降のすべての正式リリースの変更点。
outline: [2, 3]
pageClass: changelog
---

<p class="cl-eyebrow">リリースノート</p>

# 変更履歴

Memoh 0.1.0 以降のすべての正式リリースを新しい順に掲載しています。各エントリには使う側に関わる変更だけを載せ、コミット単位の詳細は GitHub にあります。主な新機能だけを見るには[新着情報](./whats-new.md)へ。

<ChangelogSummary version="0.1.2" date="2026-02-24" :count="3" />

## 2026 年 2 月 {#2026-02}

<p class="cl-count">3 件のリリース</p>

<Release version="0.1.2" date="2026-02-24">

### Memoh 0.1.2 {#v0.1.2}

リリースパッケージの修正

<h4 class="cl-cat">修正</h4>

- リリースのパッケージングと成果物公開の安定性を改善しました。

</Release>

<Release version="0.1.1" date="2026-02-24">

### Memoh 0.1.1 {#v0.1.1}

ログイン維持とビルド済みバイナリ

<h4 class="cl-cat">新機能</h4>

- リリースに Web アプリを組み込んだビルド済みバイナリが含まれるようになりました。

<h4 class="cl-cat">改善</h4>

- Web アプリがセッションを自動更新するため、ログインしたままでいられるようになりました。

<h4 class="cl-cat">修正</h4>

- MCP ツール一覧が正しく読み込まれるようになりました。

</Release>

<Release version="0.1.0" date="2026-02-23" includes="0.1.0-beta.1 – 0.1.0-beta.7">

### Memoh 0.1.0 {#v0.1.0}

初の安定版：マルチチャネル Bot と長期メモリ

<h4 class="cl-cat">新機能</h4>

- 複数の Bot を作成でき、それぞれ独自のモデル・チャネル・設定を持ち、`SOUL.md`・`IDENTITY.md`・`TOOLS.md` で人格を形作れるようになりました。
- Web アプリで Bot と会話できるほか、Telegram・Discord・Feishu（Webhook モード対応）に接続できるようになりました。
- グループチャットでは @メンションされたときに返信し、見逃したメッセージは受信箱から把握します。
- OpenAI 互換・OpenAI Responses・Anthropic などのモデルプロバイダーを追加して接続テストを行い、チャット・メモリ・埋め込みに別々のモデルを選べるようになりました。
- 思考に対応したモデルは、返信の前に推論できるようになりました。
- 長期メモリにより、Bot は会話から重要な内容をバックグラウンドで抽出し、必要なときに検索します。
- 各 Bot は Node.js と Python を備えた専用コンテナで動作し、ファイルの読み書きやコマンド実行ができます。containerd と Apple container に対応しています。
- スキルで Bot を拡張したり、サブエージェントに作業を任せたりでき、どちらも Web アプリから管理できます。
- Bot ごとに MCP サーバーを追加・インポート・エクスポートでき、接続のヘルスチェックも行えます。
- Bot がスケジュールタスクを自動で実行できるようになりました。
- Bot が Brave・Bing・Google でウェブ検索し、ウェブページを読めるようになりました。
- Bot に画像やファイルを送れるほか、Web アプリやチャネルで Bot からファイルを受け取れるようになりました。
- Web アプリはストリーミング Markdown 表示、ダークモード、多言語 UI に対応し、Bot・モデル・MCP・スキル・履歴の管理ページを備えています。
- containerd を同梱した Docker Compose、または `install.sh` スクリプトでセルフホストできます。

</Release>
