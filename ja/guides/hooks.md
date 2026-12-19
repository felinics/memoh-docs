---
url: /ja/guides/hooks.md
description: コマンドの実行前、ファイルの書き込み後、ターンの終了時など、決まったタイミングで自動的にチェックや処理を行います。
---

# Hooks

**hook** は、何かが起きたときに自動で実行されるルールです。たとえば、コマンドを実行前にチェックしたり、ファイルの書き込みをすべて記録したり、モデルが返信する前にコンテキストを追加したりできます。Hooks は Bot ごとに `/data/.memoh/hooks.json` に保存されます。

## 頼んで設定する

Bot は hook の形式を知っているので、欲しいルールを説明するだけです。

```text
「rm -rf」または「git push --force」を含むコマンドを実行する前に、私の承認を
求める hook を追加してください。
```

```text
書き込んだファイルをすべて /data/.memoh/write-log.txt に追記する hook を
追加してください。
```

```text
私の hooks を見せて、それぞれ何をするのか説明してください。そのあと、
最初の 1 つをテストしてください。
```

有効にする前に hook の内容を確認してください。Hooks はワークスペースで実際のコードを実行します。

## アプリで編集する

Bot の **Hooks** タブは JSON エディターです。**Reload**、**Save**、スターターテンプレートの挿入、対応しているイベントの確認、サンプルイベントでの **Run Test** ができます。テストでは実際の処理が動くので、破壊的なコマンドは避けてください。

## 形式

```json
{
  "version": 1,
  "enabled": true,
  "defaults": { "timeout": "10s", "on_error": "fail" },
  "hooks": [
    {
      "name": "review shell commands",
      "event": "PreToolUse",
      "matcher": "^exec$",
      "priority": 10,
      "actions": [
        { "type": "command", "command": "python3 /data/.memoh/review.py", "on_error": "block" }
      ]
    }
  ]
}
```

| フィールド | 説明 |
|---|---|
| `event` | 必須。[イベント](#events) を参照してください。 |
| `matcher` | 任意の正規表現。ツール名、プラットフォーム、コマンド、パスに対して照合されます。 |
| `priority` | 数字が大きいほど先に実行されます。 |
| `actions` | `command` はワークスペースでシェルコマンドを実行し、イベントの JSON を stdin に渡します。`tool` は `input` を指定して Bot のツールを呼び出します。 |
| `on_error` | `ignore`、`fail`（デフォルト）、`block`（エラーを拒否として扱う） |
| `env` | 追加の環境変数。コマンドには `MEMOH_HOOK_EVENT`、`MEMOH_HOOK_NAME`、`MEMOH_BOT_ID`、`MEMOH_SESSION_ID` も渡されます。 |

アクションは `decision` を含む JSON を返せます。

| decision | 効果 |
|---|---|
| `allow` | そのまま続ける |
| `deny` | 操作をブロックする。たとえばツール呼び出しを拒否する。 |
| `ask_approval` | 続ける前にあなたに確認する |
| `append_context` | プロンプト、モデル呼び出し、メモリのコンテキストにテキストを追加する |

## イベント {#events}

| 分野 | イベント |
|---|---|
| ツール | `PreToolUse`（拒否・確認が可能）、`PostToolUse`、`ToolError` |
| セッションとターン | `SessionStart`、`UserMessageReceived`、`TurnEnd`、`TurnError` |
| プロンプトとモデル | `BeforePromptBuild`、`AfterPromptBuild`、`BeforeModelCall`、`AfterModelCall` |
| メモリ | `BeforeMemorySearch`、`AfterMemorySearch`、`BeforeMemoryWrite`、`AfterMemoryWrite`、`MemoryExtracted` |
| ワークスペース | `WorkspaceStart`、`WorkspaceStop`、`BeforeWorkspaceCommand`（拒否が可能）、`AfterWorkspaceCommand`、`BeforeFileWrite`（拒否が可能）、`AfterFileWrite` |
| 承認 | `BeforeApprovalCreate`、`ApprovalRequested`、`ApprovalResolved`、`ApprovalTimeout` |
| 圧縮とサブエージェント | `PreCompact`、`PostCompact`、`SubagentStart`、`SubagentStop` |

## 安全のために

* `PreToolUse`、`BeforeWorkspaceCommand`、`BeforeFileWrite` など、仕事を止める可能性があるものには、狭い matcher と短いタイムアウトを使ってください。
* `hooks.json` にシークレットを保存しないでください。
* コマンドは stdin でイベントを受け取ります。そこにはメッセージの本文、パス、ツールの入力が含まれることがあります。
