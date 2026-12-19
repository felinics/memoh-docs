---
url: /zh/guides/mcp.md
description: 把 Bot 连接到任意 Model Context Protocol 服务器，在对话中使用它的工具。
---

# MCP

[Model Context Protocol](https://modelcontextprotocol.io) 服务器能给 Bot 提供额外的工具和数据源。每个 Bot 有自己的一组连接。

::: tip 先看看 Supermarket
很多服务已经打包成[应用](./supermarket.md)，自带登录。目录里没有的服务器，再直接用 MCP。
:::

## 开口连接

```text
连接 https://example.com/mcp 这个 MCP 服务器，告诉我它提供了哪些工具。
```

```text
添加一个 stdio MCP 服务器，运行 `npx -y @modelcontextprotocol/server-memory`。
```

```text
列出我的 MCP 连接，逐个测试一下。
```

Bot 会准备好连接，并请你批准。如果服务器使用 OAuth，它会发给你授权链接。如果需要 API Key 或请求头，它会发给你一个链接，在 **Settings** 里填写。不要把密钥粘贴到聊天里。

## 在应用里连接

在 Bot 的 **MCP** 标签页，选择 **Add**，再选类型：

| 类型 | 字段 |
|---|---|
| **Remote** | URL、请求头和传输方式（`http` 或 `sse`） |
| **Stdio** | 命令、参数、环境变量和工作目录。在 Bot 的工作区里运行。 |

你还可以：

* **Import** 标准的 `mcpServers` JSON 文件，或 **Export** 你的连接
* 对支持的服务器使用 **OAuth → Authorize**，之后查看状态或 **Revoke** 访问
* **Probe** 刷新工具列表
* 关闭某个连接而不删除它

连接生效后，它的工具会出现在连接详情里，Bot 会在相关时使用它们。在聊天平台上发送 `/mcp` 可以查看你的连接。
