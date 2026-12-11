# External Agents / ACP

A bot runs on Memoh's built-in runtime by default. Add an **External Agent** to let the bot hand conversations to a coding agent instead: **Codex**, **Claude Code**, **Grok Build**, or a custom agent that speaks the Agent Client Protocol (ACP). External Agents work from the bot's workspace and keep their sessions separate from the bot's own chat.

Codex, Claude Code, and Grok Build are built in, and Memoh runs each one directly: Codex through the Codex app-server, Claude Code through its own driver, and Grok Build over ACP. A custom ACP Agent is any command that speaks ACP over stdio.

External Agents run inside the bot's workspace, so the bot needs a container workspace; they do not start on a remote workspace backend. Anyone who starts or drives an Agent session needs permission to run workspace commands on the bot.

## Add an External Agent

1. Open a bot's **Detail Page** and go to the **Agents** tab (**External Agents**).
2. Click **Add External Agent**, pick a **Provider** (Codex, Claude Code, Grok Build, or ACP), and give the Agent a **Name**. The name identifies the Agent in selectors and conversations.
3. Open the Agent's settings to finish its setup, then turn on its switch.

When you turn an Agent on, Memoh checks that the Agent's CLI is installed in the workspace and installs it as a managed workspace dependency if it is missing. A row shows **Needs setup** while an enabled Agent still lacks its authentication or launch settings.

Deleting an Agent keeps existing conversations bound to it, but the Agent can no longer be selected for new conversations.

You can also pick Codex, Claude Code, or Grok Build as the **Agent** while creating a bot. Memoh then creates that Agent and makes it the bot's Default Agent.

## Set Up Codex, Claude Code, and Grok Build

Each built-in Agent's settings have a **Runtime setup** section:

| Setting | What it does |
|---------|--------------|
| **Authentication** | An account sign-in or an API key (see the table below). The mode is locked while a key or sign-in is connected; disconnect it first to switch. |
| **API Key** | Shown in API key mode. The key is encrypted at rest and provided only to this Agent at runtime. |
| **Base URL** | Codex and Claude Code only, in API key mode. Optional override of the API endpoint. |
| **Default model** | Optional. Leave it blank to use the Agent's own default; conversations can still override it. |
| **Default permission mode** | The mode new sessions start in (see [Permission Modes](#permission-modes)). |

| Agent | Account sign-in | API key |
|-------|-----------------|---------|
| **Codex** | **ChatGPT account** (device code) | OpenAI API key |
| **Claude Code** | **Claude account** (authorization code) | Anthropic API key |
| **Grok Build** | **Grok account** (device code) | xAI API key |

### Sign In With an Account {#account-sign-in}

Account sign-in happens inside the Agent's own workspace: the Agent's CLI runs the sign-in and keeps the login itself, and Memoh does not store those credentials. Because of this, you sign in from the Agent's **Account** section after the bot exists, and the Agent must be enabled. If you choose an account mode while creating a bot, sign in from the Agent's settings once the bot is created.

- **Codex** and **Grok Build** use a device code. Memoh shows a verification page and a one-time code, and finishes authorization automatically once you approve it. Enter the Codex code only on the OpenAI verification address shown, and confirm the Grok code only on the accounts.x.ai address shown.
- **Claude Code** uses an authorization code. Click **Open authorization page**, sign in to Claude, copy the authorization code shown there, paste it into **Authorization code**, and click **Complete authorization**. The code goes straight to this Agent's Claude Code; Memoh does not keep it.

Once signed in, the **Account** section shows **Signed in as …** with the account, and offers **Reconnect** and disconnect. Codex and Claude Code accounts also show their usage limits with reset times (for Claude: the 5-hour limit, the weekly limit, and per-model weekly limits). Grok Build does not report usage limits.

Each Claude Code Agent keeps its login, sessions, and settings in a config directory of its own in the workspace.

### Grok Build {#grok-build}

Grok Build authenticates with your Grok account or an xAI API key. Memoh starts the `grok` CLI, installed as a managed workspace dependency, in ACP mode over stdio; no adapter is needed.

- Agent commands: `status` (the session's model and context usage) and `compact`.
- Grok Build can fork a conversation only from its latest turn.
- Permission modes: **Ask** (default), **Auto**, and **Always approve** (see below).

## Permission Modes {#permission-modes}

An Agent's **Default permission mode** governs the Agent's built-in tools. Tools Memoh provides always follow the bot's **Tool Approval** rules. When an Agent asks for approval, Memoh shows the request as a card for a user with the matching workspace permission to decide.

| Agent | Modes (default first) |
|-------|-----------------------|
| **Codex** | **Ask for approval** (always ask to edit external files and use the internet), **Approve for me** (only ask for actions detected as potentially unsafe), **Full access** (unrestricted access to the internet and any file in the workspace) |
| **Claude Code** | **Runtime default** (use the workspace permission configuration), **Manual** (ask before operations that need approval), **Accept edits** (allow edits and common file operations in the working directory), **Auto** (let Claude assess operations), **Bypass permissions** (skip ordinary approval prompts; explicit rules and Memoh tool permissions still apply) |
| **Grok Build** | **Ask** (ask before each operation that has side effects), **Auto** (let Grok decide which operations are safe), **Always approve** (approve every operation; Memoh tool permissions still apply) |

New sessions start in the default mode. A session can switch to another mode the Agent declares from the chat's slash menu; the change applies only to that session.

## Set Up a Custom ACP Agent {#custom-acp-agent}

Pick **ACP** as the provider to run your own ACP-compatible agent. Its settings have a **Launch** section:

- **Command** (required): the executable name or path of the ACP agent. Memoh looks it up on the workspace PATH.
- **Arguments** (optional): process arguments, one per line (for example `--stdio`).

A custom ACP Agent has no authentication settings in Memoh. Configure any credentials the agent needs inside the workspace yourself.

## Agent Commands

The chat's slash menu lists the active Agent's own commands under **Agent commands**:

- **Codex**: `review`, `status`, `skills`, `mcp`, `compact`, `goal`
- **Claude Code**: `status`, `skills`, `mcp`, `compact`, `goal`, plus the skills installed in Claude Code, which appear under **Skills**
- **Grok Build**: `status`, `compact`

## Reasoning Effort

When the active Agent supports it, you can pick a reasoning effort per session from the model picker in the composer: hover **Reasoning** to open the list.

- The available options (and their names) are declared by the Agent itself and can change when you switch models.
- When you have not chosen one, the Agent's own default for the model applies.
- The choice is per session and independent of the model choice.

If a previously chosen effort becomes unavailable, Memoh refreshes the Agent's options and asks you to pick again instead of failing silently.

## Attachments

External Agent sessions support message attachments:

- **Images** are sent natively when the Agent declares image input support. Otherwise, Memoh falls back to referencing the image as a workspace file when possible.
- **Files**, long pasted text, and attachments carried by quoted or replied messages are passed to the Agent as workspace paths or public URLs.
- Sending an attachment without any text is allowed.

If an attachment cannot be delivered to the Agent, Memoh reports a clear error in chat instead of silently dropping it.

## Default Agent

In the bot's **General** tab, the **Interaction** section has a **Default Agent** setting: Memoh itself or any enabled, fully configured External Agent. It is used for new local chats; existing conversations keep their current Agent.

## Agent Sessions

A session started with an External Agent stays on that Agent, and can be a chat, discuss, or schedule session. In the app, switch Agents from the composer's **Add files or switch Agent** menu. In a chat channel, send `/new <agent name>` (or `/new discuss <agent name>` in a group). Sessions of custom ACP Agents use the `acp_agent` session type.

## Related Pages

- [Bot Management](./working-with-bots.md)
- [Sessions](./sessions.md)
- [Files](./files.md)
- [Providers And Models](../integrations/providers/llm.md)
