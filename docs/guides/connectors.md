# Connectors (Connect-It)

Connectors let bots use tools from third-party services such as GitHub and Notion. Memoh runs [Connect-It](https://github.com/memohai/connect-it) as the companion service behind them, and all credentials (OAuth tokens, API keys) live on the Connect-It side. Memoh only records which bot is bound to which connection, what the tool namespace is called, and whether it is enabled.

Connectors are not installed on their own: they arrive as components of an [App](./supermarket.md). An App's manifest declares which connector types it uses and whether each is required; after installing, you authorize them on the bot's **Apps** tab.

## Authorization and management

After installing an App that carries connectors, the bot's **Apps** tab lists them among the App's components, marked **Needs authorization**, **Optional**, or **Shared across workspaces**. Click **Authorize** to complete the binding. OAuth runs through a popup (allow popups for the page if the browser blocks it); API-key connectors ask for the credential fields instead.

Each connection shows a status:

| Status | Meaning |
|--------|---------|
| **Connected** | Healthy; tools are available to the bot |
| **Waiting for authorization** | The connection exists but OAuth never finished; complete it or disconnect |
| **Authorization required** | Credentials expired or were revoked; click **Reauthorize** |
| **Authorization failed** | The last authorization attempt failed; **Reauthorize** retries it |
| **Disabled** | Turned off; tools are not given to the bot |

You can **enable / disable** a connection without deleting it. **Disconnect** removes the binding from the bot **and** deletes the stored connection (credentials included) on the Connect-It side, and Apps that used it will need to be reauthorized.

## How tools reach the bot

During conversation, Memoh aggregates all of a bot's enabled, healthy connections into one MCP session and hands it to the agent as a tool source. Connector tools appear alongside workspace and MCP tools.

Each connection receives a **tool namespace** generated from its connector type at binding time: a GitHub connection is `github`, a second one becomes `github-2`. The namespace stays fixed for the lifetime of the binding: adding or removing other connections later never changes the tool names of existing ones.

## Related pages

- [Supermarket](./supermarket.md): where Apps (connector components included) are installed from.
- [MCP](./mcp.md): manage MCP connections directly.
