---
url: /guides/files.md
description: Give files to your bot, get results back, and browse its workspace.
---

# Files

Everything a bot reads or creates lives in its workspace under `/data`, and it stays there across sessions.

## Give the bot files

* **Attach** files to a chat message in the app or on a chat platform.
* **Upload** on the **Files** tab or in the chat side panel.
* **Point to a link** and ask the bot to download it.

```text
Download <url> into research/ and summarize it.
```

## Get results back

Ask for the format you want, and the bot will send the file in the chat:

```text
Export the table as an Excel file and send it to me.
```

```text
Zip everything in reports/2026-q4/ and send me the archive.
```

## Browse and edit

Open the **Files** tab or the side panel of any chat to:

* browse folders, upload, download, rename, and delete
* edit text and code files in the built-in editor, then **Save**
* preview images

You can also ask from chat:

```text
What's in the reports folder? Show me the newest file.
```

::: tip
Keep big projects organized by asking the bot to use folders, for example *"Put everything for this client in clients/acme/."*
:::

To back up or move a whole workspace, use **Export Data** on the **Workspace** tab. See [Cloud computer](./container.md#snapshots-and-backups).
