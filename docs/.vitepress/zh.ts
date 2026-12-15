const sidebar = [
  {
    text: '开始使用',
    items: [
      { text: '概览', link: '/zh/guides/' },
      { text: '快速开始', link: '/zh/guides/quick-start' },
      { text: '提示词目录', link: '/zh/guides/prompts' },
      { text: 'Memoh 如何运作', link: '/zh/guides/how-it-works' },
      { text: '桌面客户端', link: '/zh/guides/desktop' },
    ],
  },
  {
    text: '与 Bot 协作',
    items: [
      { text: '写好请求', link: '/zh/guides/working-with-bots' },
      { text: '会话', link: '/zh/guides/sessions' },
      { text: '文件', link: '/zh/guides/files' },
      { text: '云电脑', link: '/zh/guides/container' },
      { text: '记忆', link: '/zh/guides/memory' },
      { text: '定时任务', link: '/zh/guides/schedule' },
      { text: '审批与信任', link: '/zh/guides/approvals' },
    ],
  },
  {
    text: '扩展 Bot',
    items: [
      { text: '扩展方式怎么选', link: '/zh/guides/extensions' },
      { text: '技能', link: '/zh/guides/skills' },
      { text: '应用与 Supermarket', link: '/zh/guides/supermarket' },
      { text: 'MCP', link: '/zh/guides/mcp' },
      { text: 'Hooks', link: '/zh/guides/hooks' },
      { text: '编程 Agent', link: '/zh/guides/acp' },
    ],
  },
  {
    text: '渠道',
    collapsed: true,
    items: [
      { text: '概览', link: '/zh/integrations/channels/' },
      { text: 'Telegram', link: '/zh/integrations/channels/telegram' },
      { text: 'Slack', link: '/zh/integrations/channels/slack' },
      { text: 'Discord', link: '/zh/integrations/channels/discord' },
      { text: '飞书（Lark）', link: '/zh/integrations/channels/feishu' },
      { text: '钉钉', link: '/zh/integrations/channels/dingtalk' },
      { text: '企业微信', link: '/zh/integrations/channels/wecom' },
      { text: '微信', link: '/zh/integrations/channels/weixin' },
      { text: 'QQ', link: '/zh/integrations/channels/qq' },
      { text: 'LINE', link: '/zh/integrations/channels/line' },
    ],
  },
  {
    text: '模型与提供方',
    collapsed: true,
    items: [
      { text: '模型（BYOK）', link: '/zh/integrations/providers/llm' },
      { text: '网页搜索', link: '/zh/integrations/providers/web-search' },
      { text: '视频生成', link: '/zh/integrations/providers/video' },
      { text: '记忆提供方', link: '/zh/integrations/providers/memory/builtin' },
    ],
  },
  {
    text: '参考',
    collapsed: true,
    items: [
      { text: 'Bot 设置', link: '/zh/guides/bot' },
      { text: '斜杠命令', link: '/zh/guides/slash-commands' },
      { text: '访问控制', link: '/zh/guides/access' },
      { text: '上下文压缩', link: '/zh/guides/compaction' },
      { text: '术语表', link: '/zh/glossary' },
      { text: '反馈', link: '/zh/feedback' },
    ],
  },
]

export const zh = {
  '/zh/guides/': sidebar,
  '/zh/integrations/': sidebar,
}
