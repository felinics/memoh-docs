---
url: /guides/access.md
description: >-
  Who can chat with a bot from chat platforms, and who can use, edit, and manage
  it in Memoh.
---

# Access control

Access is managed on the bot's **Access** tab in two layers:

| Layer | Who | Controls |
|---|---|---|
| **Channel Members** | People on Telegram, Slack, Discord, and other platforms | Whether they can chat with the bot, and whether they can manage it with slash commands |
| **Workspace Members** | Memoh accounts | Whether they can chat in the app, read or write files, run commands, or manage settings |

## Common setups

**Public chat bot.** In **Channel Members**, set **Access Mode** to **Blacklist Mode** (everyone allowed) and add only the people you want to block.

**Private chat bot.** Set **Whitelist Mode** (everyone blocked) and add the people who should be able to chat. Grant **Manage** if they should also control the bot from chat.

**Team bot in the app.** In **Workspace Members**, add specific people or **Everyone**, then choose their permissions.

**Manager on both sides.** Grant **Can manage** in Workspace Members, then have that person [link their chat account](#link-a-chat-account). Their chat identity inherits Manage.

## Channel Members

Each row is a person or a whole **group chat**, with two separate checkboxes:

* **Chat**: their messages can trigger the bot. For a group row, this applies to everyone in the group.
* **Manage**: they can use owner-level slash commands. This doesn't include Chat, and it isn't available for groups.

| Access Mode | Default | Rows you add |
|---|---|---|
| **Blacklist Mode** | Allow | Block those people |
| **Whitelist Mode** | Deny | Allow those people |

Advanced rules can target a whole platform or one person, and can be limited to private chats, groups, threads, or a specific conversation.

## Workspace Members

| Permission | Allows |
|---|---|
| **Can chat** | Use the bot in the app |
| **Read files** | Read workspace files |
| **Write files** | Change files (includes Read) |
| **Run commands** | Run commands in the workspace |
| **Can manage** | Change settings and access (includes everything else) |

The bot owner always has full access.

## Link a chat account

Linking connects your chat identity to your Memoh account. On its own, it doesn't grant any access.

1. Go to **Profile → Connected Accounts → Connect**.
2. Copy the `/link <code>` command and send it to a Memoh bot on that platform. The code expires quickly.

After linking, Workspace **Can manage** carries over to that chat identity. To stop it for one identity, turn off **Manage** in Channel Members, or choose **Reset to inherited** to undo that change.

## Creation presets

| Preset | Starts as |
|---|---|
| `allow_all` | Everyone can chat |
| `private_only` | Private chats only |
| `group_only` | Group chats only |
| `group_and_thread_only` | Groups and threads |
| `deny_all` | No one can chat |

Presets only set Channel Members chat access. You can change them anytime.

## Troubleshooting

1. **Which layer?** Messages on chat platforms use Channel Members. The app uses Workspace Members.
2. **Which mode?** Blacklist allows by default. Whitelist denies by default.
3. **Chat or Manage?** They're separate. A manager still needs Chat to send normal messages.
4. **Ask the bot.** Send `/access` on a chat platform to see how it sees you.
