---
url: /guides/mcp.md
description: >-
  Connect your bot to any Model Context Protocol server and use its tools in
  conversation.
---

# MCP

[Model Context Protocol](https://modelcontextprotocol.io) servers give your bot extra tools and data sources. Each bot has its own set of connections.

::: tip Check the Supermarket first
Many services are already packaged as [apps](./supermarket.md), which include sign-in. Use MCP directly for servers that aren't in the catalog.
:::

## Connect by asking

```text
Connect the MCP server at https://example.com/mcp and tell me which tools
it gives you.
```

```text
Add a stdio MCP server that runs `npx -y @modelcontextprotocol/server-memory`.
```

```text
List my MCP connections and test each one.
```

The bot prepares the connection and asks for your approval. If the server uses OAuth, it sends you an authorization link. If it needs an API key or headers, it sends a link to enter them in **Settings**. Don't paste secrets into chat.

## Connect from the app

On the bot's **MCP** tab, choose **Add** and pick a type:

| Type | Fields |
|---|---|
| **Remote** | URL, headers, and transport (`http` or `sse`) |
| **Stdio** | Command, arguments, environment variables, and working directory. Runs inside the bot's workspace. |

You can also:

* **Import** a standard `mcpServers` JSON file or **Export** your connections
* Use **OAuth → Authorize** for servers that support it, then check the status or **Revoke** access
* **Probe** to refresh the tool list
* Toggle a connection off without deleting it

Once a connection is active, its tools appear in the connection details and the bot uses them when they're relevant. `/mcp` on a chat platform shows your connections.
