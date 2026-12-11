---
title: 扩展方式怎么选
description: 技能、应用、MCP、Hooks 和编程 Agent，各自什么时候用。
---

# 扩展方式怎么选

| 我想让 Bot… | 用 | 这样说 |
|---|---|---|
| 每次都按我的流程做 | [技能](./skills.md) | *“把这个存成一个叫……的技能”* |
| 使用我的 GitHub、Notion 或 Gmail 账号 | [应用](./supermarket.md) | *“装一个 GitHub 应用”* |
| 使用某个 MCP 服务器的工具 | [MCP](./mcp.md) | *“连接……的 MCP 服务器”* |
| 在固定时机自动检查或执行操作 | [Hook](./hooks.md) | *“执行任何带 rm -rf 的命令前，先问我”* |
| 用 Claude Code 或 Codex 写代码 | [编程 Agent](./acp.md) | *“这个仓库用 Codex”* |
| 定时做某件事 | [定时任务](./schedule.md) | *“每周一 9:00，……”* |

它们可以组合使用。一个应用可以同时带来技能和连接器，hook 可以守住来自 MCP 的工具，定时任务可以运行某个技能。

**不知道从哪开始？** 去逛逛 [Supermarket](./supermarket.md)。装好的应用会告诉你一套完整的配置长什么样。
