const sidebar = [
  {
    text: 'Get started',
    items: [
      { text: 'Overview', link: '/guides/' },
      { text: 'Quick start', link: '/guides/quick-start' },
      { text: 'Prompt library', link: '/guides/prompts' },
      { text: 'How Memoh works', link: '/guides/how-it-works' },
      { text: 'Desktop app', link: '/guides/desktop' },
    ],
  },
  {
    text: 'Work with your bot',
    items: [
      { text: 'Write good requests', link: '/guides/working-with-bots' },
      { text: 'Sessions', link: '/guides/sessions' },
      { text: 'Files', link: '/guides/files' },
      { text: 'Cloud computer', link: '/guides/container' },
      { text: 'Memory', link: '/guides/memory' },
      { text: 'Scheduled tasks', link: '/guides/schedule' },
      { text: 'Approvals & trust', link: '/guides/approvals' },
    ],
  },
  {
    text: 'Extend your bot',
    items: [
      { text: 'Choosing an extension', link: '/guides/extensions' },
      { text: 'Skills', link: '/guides/skills' },
      { text: 'Apps & Supermarket', link: '/guides/supermarket' },
      { text: 'MCP', link: '/guides/mcp' },
      { text: 'Hooks', link: '/guides/hooks' },
      { text: 'Coding agents', link: '/guides/acp' },
    ],
  },
  {
    text: 'Channels',
    collapsed: true,
    items: [
      { text: 'Overview', link: '/integrations/channels/' },
      { text: 'Telegram', link: '/integrations/channels/telegram' },
      { text: 'Slack', link: '/integrations/channels/slack' },
      { text: 'Discord', link: '/integrations/channels/discord' },
      { text: 'Feishu (Lark)', link: '/integrations/channels/feishu' },
      { text: 'DingTalk', link: '/integrations/channels/dingtalk' },
      { text: 'WeCom', link: '/integrations/channels/wecom' },
      { text: 'WeChat', link: '/integrations/channels/weixin' },
      { text: 'QQ', link: '/integrations/channels/qq' },
      { text: 'LINE', link: '/integrations/channels/line' },
    ],
  },
  {
    text: 'Models & providers',
    collapsed: true,
    items: [
      { text: 'Models (BYOK)', link: '/integrations/providers/llm' },
      { text: 'Web search', link: '/integrations/providers/web-search' },
      { text: 'Video generation', link: '/integrations/providers/video' },
      { text: 'Memory providers', link: '/integrations/providers/memory/builtin' },
    ],
  },
  {
    text: 'Reference',
    collapsed: true,
    items: [
      { text: 'Bot settings', link: '/guides/bot' },
      { text: 'Slash commands', link: '/guides/slash-commands' },
      { text: 'Access control', link: '/guides/access' },
      { text: 'Context compaction', link: '/guides/compaction' },
      { text: 'Glossary', link: '/glossary' },
      { text: 'Feedback', link: '/feedback' },
    ],
  },
]

export const en = {
  '/guides/': sidebar,
  '/integrations/': sidebar,
}
