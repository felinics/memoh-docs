# Bot Files Management

Every Memoh bot has its own workspace filesystem. In server deployments this usually lives inside the bot's container-backed workspace; in trusted desktop/local mode it may be a local workspace directory. You can manage this filesystem directly from the **Files** tab in the bot detail page.

## Operations

The **FileManager** component provides a familiar file-browsing experience with a toolbar, directory tree, and integrated editor.

### Browsing and Navigation

- **Breadcrumb Navigation**: Quickly move between parent directories.
- **Refresh**: Reload the file list to see the latest changes (e.g., files created by the bot).
- **New Folder**: Create a directory within the current path.

### Managing Files

- **Upload**: Select files from your local computer to transfer them into the bot workspace.
- **Rename**: Click on a file or folder and use the rename action to update its identifier.
- **Delete**: Remove files or folders (with recursive support for directories).
- **Download**: Retrieve a file from the bot workspace back to your local machine.

## Viewing and Editing

The integrated **FileViewer** allows you to interact with the bot's files without leaving the app.

### Text Files

- **Read/Edit**: Click a text file (e.g., `.md`, `.js`, `.py`, `.toml`) to open it in the built-in **Monaco Editor**.
- **Syntax Highlighting**: Supports common programming languages and configuration formats.
- **Save**: Modify the file's content and click **Save** to apply the changes to the bot workspace filesystem.

### Images

- **Preview**: Click an image file (e.g., `.png`, `.jpg`, `.webp`) to see a visual preview directly in the file manager.

### PDF and Word Documents

- **Preview**: Click a `.pdf` or `.docx` file to read it inline in the file viewer. PDF and DOCX attachments open the same way in the chat's attachment panel.
- **Size limits**: Inline preview covers PDFs up to 50 MB and DOCX files up to 20 MB. Larger files show a notice instead; you can still download them.

## Share Files and Images in Chat {#markdown-media}

The bot can put workspace files into a reply by linking them in Markdown with an absolute workspace path: `![Chart](/data/chart.png)` shows an image, and `[Report](/data/report.pdf)` links a file. Only paths under `/data/` and `http(s)` image URLs are treated this way; anything inside code blocks stays plain text.

- **Web and Desktop**: Images appear inline and are saved with the message when it is published, so they keep showing in history after the workspace file changes or is deleted. File links open the current version of the file in the workspace.
- **External channels** (Telegram, Discord, and so on): Images are sent as images and linked files are uploaded as files, right after the paragraph that references them. Channels without image support receive images as files.
- **Limits**: Up to 20 different files per message, and up to 20 MiB per remote image. SVG files are not published as images.

To get a file delivered, ask for it directly, for example: "Save the chart as `/data/chart.png` and show it in your reply."

## Bot Interaction with Files

Remember that the bot itself can also perform these operations:
- Use its **Skills** or **MCP tools** to read, write, and manage its own files.
- The **Files** tab is your portal to monitor and manually intervene in the bot's workspace.
