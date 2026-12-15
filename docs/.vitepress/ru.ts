const sidebar = [
  {
    text: 'Начало работы',
    items: [
      { text: 'Обзор', link: '/ru/guides/' },
      { text: 'Быстрый старт', link: '/ru/guides/quick-start' },
      { text: 'Библиотека промптов', link: '/ru/guides/prompts' },
      { text: 'Как работает Memoh', link: '/ru/guides/how-it-works' },
      { text: 'Настольное приложение', link: '/ru/guides/desktop' },
    ],
  },
  {
    text: 'Работа с ботом',
    items: [
      { text: 'Как писать запросы', link: '/ru/guides/working-with-bots' },
      { text: 'Сессии', link: '/ru/guides/sessions' },
      { text: 'Файлы', link: '/ru/guides/files' },
      { text: 'Облачный компьютер', link: '/ru/guides/container' },
      { text: 'Память', link: '/ru/guides/memory' },
      { text: 'Задачи по расписанию', link: '/ru/guides/schedule' },
      { text: 'Подтверждения и доверие', link: '/ru/guides/approvals' },
    ],
  },
  {
    text: 'Расширение бота',
    items: [
      { text: 'Выбор расширения', link: '/ru/guides/extensions' },
      { text: 'Навыки', link: '/ru/guides/skills' },
      { text: 'Приложения и Supermarket', link: '/ru/guides/supermarket' },
      { text: 'MCP', link: '/ru/guides/mcp' },
      { text: 'Hooks', link: '/ru/guides/hooks' },
      { text: 'Агенты для кода', link: '/ru/guides/acp' },
    ],
  },
  {
    text: 'Каналы',
    collapsed: true,
    items: [
      { text: 'Обзор', link: '/ru/integrations/channels/' },
      { text: 'Telegram', link: '/ru/integrations/channels/telegram' },
      { text: 'Slack', link: '/ru/integrations/channels/slack' },
      { text: 'Discord', link: '/ru/integrations/channels/discord' },
      { text: 'Feishu (Lark)', link: '/ru/integrations/channels/feishu' },
      { text: 'DingTalk', link: '/ru/integrations/channels/dingtalk' },
      { text: 'WeCom', link: '/ru/integrations/channels/wecom' },
      { text: 'WeChat', link: '/ru/integrations/channels/weixin' },
      { text: 'QQ', link: '/ru/integrations/channels/qq' },
      { text: 'LINE', link: '/ru/integrations/channels/line' },
    ],
  },
  {
    text: 'Модели и провайдеры',
    collapsed: true,
    items: [
      { text: 'Модели (BYOK)', link: '/ru/integrations/providers/llm' },
      { text: 'Веб-поиск', link: '/ru/integrations/providers/web-search' },
      { text: 'Генерация видео', link: '/ru/integrations/providers/video' },
      { text: 'Провайдеры памяти', link: '/ru/integrations/providers/memory/builtin' },
    ],
  },
  {
    text: 'Справочник',
    collapsed: true,
    items: [
      { text: 'Настройки бота', link: '/ru/guides/bot' },
      { text: 'Слэш-команды', link: '/ru/guides/slash-commands' },
      { text: 'Контроль доступа', link: '/ru/guides/access' },
      { text: 'Сжатие контекста', link: '/ru/guides/compaction' },
      { text: 'Глоссарий', link: '/ru/glossary' },
      { text: 'Обратная связь', link: '/ru/feedback' },
    ],
  },
]

export const ru = {
  '/ru/guides/': sidebar,
  '/ru/integrations/': sidebar,
}