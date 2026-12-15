const sidebar = [
  {
    text: 'はじめに',
    items: [
      { text: '概要', link: '/ja/guides/' },
      { text: 'クイックスタート', link: '/ja/guides/quick-start' },
      { text: 'プロンプト集', link: '/ja/guides/prompts' },
      { text: 'Memoh のしくみ', link: '/ja/guides/how-it-works' },
      { text: 'デスクトップアプリ', link: '/ja/guides/desktop' },
    ],
  },
  {
    text: 'Bot と働く',
    items: [
      { text: '上手な頼み方', link: '/ja/guides/working-with-bots' },
      { text: 'セッション', link: '/ja/guides/sessions' },
      { text: 'ファイル', link: '/ja/guides/files' },
      { text: 'クラウドコンピューター', link: '/ja/guides/container' },
      { text: 'メモリ', link: '/ja/guides/memory' },
      { text: 'スケジュールタスク', link: '/ja/guides/schedule' },
      { text: '承認と信頼', link: '/ja/guides/approvals' },
    ],
  },
  {
    text: 'Bot を拡張する',
    items: [
      { text: '拡張機能の選び方', link: '/ja/guides/extensions' },
      { text: 'スキル', link: '/ja/guides/skills' },
      { text: 'アプリとマーケットプレイス', link: '/ja/guides/supermarket' },
      { text: 'MCP', link: '/ja/guides/mcp' },
      { text: 'Hooks', link: '/ja/guides/hooks' },
      { text: 'コーディングエージェント', link: '/ja/guides/acp' },
    ],
  },
  {
    text: 'チャネル',
    collapsed: true,
    items: [
      { text: '概要', link: '/ja/integrations/channels/' },
      { text: 'Telegram', link: '/ja/integrations/channels/telegram' },
      { text: 'Slack', link: '/ja/integrations/channels/slack' },
      { text: 'Discord', link: '/ja/integrations/channels/discord' },
      { text: 'Feishu (Lark)', link: '/ja/integrations/channels/feishu' },
      { text: 'DingTalk', link: '/ja/integrations/channels/dingtalk' },
      { text: 'WeCom', link: '/ja/integrations/channels/wecom' },
      { text: 'WeChat', link: '/ja/integrations/channels/weixin' },
      { text: 'QQ', link: '/ja/integrations/channels/qq' },
      { text: 'LINE', link: '/ja/integrations/channels/line' },
    ],
  },
  {
    text: 'モデルとプロバイダー',
    collapsed: true,
    items: [
      { text: 'モデル（BYOK）', link: '/ja/integrations/providers/llm' },
      { text: 'ウェブ検索', link: '/ja/integrations/providers/web-search' },
      { text: '動画生成', link: '/ja/integrations/providers/video' },
      { text: 'メモリプロバイダー', link: '/ja/integrations/providers/memory/builtin' },
    ],
  },
  {
    text: 'リファレンス',
    collapsed: true,
    items: [
      { text: 'Bot の設定', link: '/ja/guides/bot' },
      { text: 'スラッシュコマンド', link: '/ja/guides/slash-commands' },
      { text: 'アクセス制御', link: '/ja/guides/access' },
      { text: 'コンテキスト圧縮', link: '/ja/guides/compaction' },
      { text: '用語集', link: '/ja/glossary' },
      { text: 'フィードバック', link: '/ja/feedback' },
    ],
  },
]

export const ja = {
  '/ja/guides/': sidebar,
  '/ja/integrations/': sidebar,
}