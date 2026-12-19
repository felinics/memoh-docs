---
url: /ru/guides/hooks.md
description: >-
  Автоматические проверки и действия в заданные моменты, например перед
  командой, после записи файла или в конце хода.
---

# Hooks

**Hook** — это правило, которое срабатывает автоматически, когда что-то происходит. Например, он может проверить команду перед запуском, записать в журнал каждую запись файла или добавить контекст перед ответом модели. Hooks хранятся отдельно для каждого бота в `/data/.memoh/hooks.json`.

## Настройка просьбой

Бот знает формат hooks, поэтому просто опишите нужное правило:

```text
Добавь hook, который спрашивает моего подтверждения перед запуском любой
команды, содержащей "rm -rf" или "git push --force".
```

```text
Добавь hook, который дописывает каждый записанный тобой файл в
/data/.memoh/write-log.txt.
```

```text
Покажи мои hooks и объясни, что делает каждый. Потом протестируй первый.
```

Проверьте hook, прежде чем включать его. Hooks выполняют настоящий код в рабочем пространстве.

## Редактирование в приложении

Вкладка **Hooks** бота — это JSON-редактор. В нём можно нажать **Reload** и **Save**, вставить стартовый шаблон, посмотреть поддерживаемые события и запустить **Run Test** с примером события. Тесты выполняют настоящие действия, поэтому избегайте разрушительных команд.

## Формат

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

| Поле | Примечания |
|---|---|
| `event` | Обязательное. См. [события](#events). |
| `matcher` | Необязательное регулярное выражение, сопоставляется с именем инструмента, платформой, командой или путём |
| `priority` | Чем больше число, тем раньше срабатывает |
| `actions` | `command` запускает shell-команду в рабочем пространстве, JSON события передаётся в stdin. `tool` вызывает инструмент бота с `input`. |
| `on_error` | `ignore`, `fail` (по умолчанию) или `block` (ошибка считается отказом) |
| `env` | Дополнительные переменные окружения. Команды также получают `MEMOH_HOOK_EVENT`, `MEMOH_HOOK_NAME`, `MEMOH_BOT_ID` и `MEMOH_SESSION_ID`. |

Действие может вернуть JSON с полем `decision`:

| Решение | Эффект |
|---|---|
| `allow` | Продолжить |
| `deny` | Заблокировать операцию, например отклонить вызов инструмента. |
| `ask_approval` | Спросить вас, прежде чем продолжить |
| `append_context` | Добавить текст в промпт, вызов модели или контекст памяти |

## События {#events}

| Область | События |
|---|---|
| Инструменты | `PreToolUse` (может отклонить или спросить), `PostToolUse`, `ToolError` |
| Сессия и ход | `SessionStart`, `UserMessageReceived`, `TurnEnd`, `TurnError` |
| Промпт и модель | `BeforePromptBuild`, `AfterPromptBuild`, `BeforeModelCall`, `AfterModelCall` |
| Память | `BeforeMemorySearch`, `AfterMemorySearch`, `BeforeMemoryWrite`, `AfterMemoryWrite`, `MemoryExtracted` |
| Рабочее пространство | `WorkspaceStart`, `WorkspaceStop`, `BeforeWorkspaceCommand` (может отклонить), `AfterWorkspaceCommand`, `BeforeFileWrite` (может отклонить), `AfterFileWrite` |
| Подтверждения | `BeforeApprovalCreate`, `ApprovalRequested`, `ApprovalResolved`, `ApprovalTimeout` |
| Сжатие и субагенты | `PreCompact`, `PostCompact`, `SubagentStart`, `SubagentStop` |

## Безопасность

* Для всего, что может блокировать работу, например `PreToolUse`, `BeforeWorkspaceCommand` и `BeforeFileWrite`, используйте узкие matcher'ы и короткие тайм-ауты.
* Не храните секреты в `hooks.json`.
* Команды получают событие в stdin, а в нём могут быть текст сообщений, пути и входные данные инструментов.
