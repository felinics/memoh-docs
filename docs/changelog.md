---
title: Changelog
description: Every stable Memoh release since 0.1.0, in plain language.
outline: [2, 3]
pageClass: changelog
---

<p class="cl-eyebrow">Release notes</p>

# Changelog

Every stable Memoh release since 0.1.0, newest first. Each entry lists what changed for you; commit-level notes are on GitHub. For the highlights only, see [What's new](./whats-new.md).

<ChangelogSummary version="1.0.2" date="2026-11-08" :count="39" />

## November 2026 {#2026-11}

<p class="cl-count">2 releases</p>

<Release version="1.0.2" date="2026-11-08">

### Memoh 1.0.2 {#v1.0.2}

Smarter schedule alerts and Claude Code quota

<h4 class="cl-cat">New</h4>

- Scheduled tasks now alert you only when a run needs your attention, or on every run if you prefer, and can also reach you through your connected chat channels.
- Claude Code agents sign in with your Claude account inside the workspace and show your 5-hour and weekly quota in their settings.
- Edit a sent message right in its bubble, and on touch screens long-press a message to copy or edit it.
- Choose whether Enter or Cmd/Ctrl+Enter sends a message in **Keyboard** settings.

<h4 class="cl-cat">Improved</h4>

- Network settings show the auth key and control URL right on the card instead of hiding them under advanced options.

<h4 class="cl-cat">Fixed</h4>

- The bot and its scheduled tasks now use the same time zone, so cron times no longer drift apart.
- Runs waiting for your decision show their decision card again after a server restart.

</Release>

<Release version="1.0.1" date="2026-11-01" includes="1.0.0-beta.1">

### Memoh 1.0.1 {#v1.0.1}

Memoh 1.0 with unread sessions and notifications

<h4 class="cl-cat">New</h4>

- Sessions you start in the web or desktop app are marked unread and send a system notification when the bot finishes, fails, or needs your input, and you can mark them read or unread yourself.
- Bots can share images and files in the conversation by linking them in Markdown, and chat channels receive linked files as uploads.
- The slash menu lists the skills installed in Claude Code.
- DeepSeek is available as a search provider, and SearXNG accepts custom headers.
- Add Memoh to your phone's home screen to use it like an app.
- The provider list separates subscriptions from other LLM providers, and models import from the models.dev catalog through your server.

<h4 class="cl-cat">Improved</h4>

- Long tasks compact their context mid-run and keep going, and the agent can still read back tool results that were folded into a summary.
- Memoh opens faster: returning accounts no longer wait on the network, the composer appears right away, and dark theme no longer flashes light.
- Deleting a bot now asks you to type its URL to confirm.

<h4 class="cl-cat">Fixed</h4>

- Switching to another bot no longer stops the task the first bot was working on.
- Codex sign-in with ChatGPT works again, and Codex and Grok account logins now happen inside the workspace without Memoh storing the credentials.
- The desktop app recovers from a failed auto-update and keeps picking up new versions, and zoom shortcuts work again on Windows.
- In Telegram groups with topics, each topic now has its own session and replies go back to the original topic.
- External agents no longer disconnect when they send many updates at once, and their tool results no longer show up empty.
- A single `$` in chat no longer turns text into a formula.
- Long sessions no longer lose history older than 24 hours.

</Release>

## October 2026 {#2026-10}

<p class="cl-count">2 releases</p>

<Release version="0.22.0" date="2026-10-19">

### Memoh 0.22.0 {#v0.22.0}

Grok Build and cloud desktop clipboard

<h4 class="cl-cat">New</h4>

- Grok Build now ships as a first-party agent next to Codex and Claude Code; add it on a bot's **Agents** tab and sign in with your Grok account or an xAI API key.
- Text copies and pastes both ways between your computer and the bot's cloud desktop, and your local input method and macOS editing shortcuts work there too.
- Scheduled tasks that start a new session on every run no longer crowd **Recents**; click a task's card in the **Schedule** panel to open the session from each run.
- Choose **Select** from a session's menu to tick several sessions and delete them in one go.
- New chats suggest questions tailored to the bot, and example prompts fill the composer so you can adjust them before sending.
- Ask a bot how Memoh works and it answers from the official docs, using the built-in `memoh-help` skill.

<h4 class="cl-cat">Improved</h4>

- Long conversations hit the prompt cache far more often: history is append-only, and the memory overview no longer rewrites the prompt every turn.
- In Discuss mode, the bot acknowledges your message first and shares progress during long tasks.
- Feishu replies stream into a card and render Markdown more faithfully.
- Web search, voice, and video settings now live under **Providers**, and the settings sidebar is regrouped.
- The context usage popover and Context Inspector show usage as a grid.
- Error messages are more specific and no longer show raw server output, and Codex failures tell you what went wrong.

<h4 class="cl-cat">Fixed</h4>

- Several ACP agents on the same bot no longer overwrite each other's settings.
- External agents such as Claude Code now show their thinking in the chat.
- In chat channels, the typing indicator now stays on for the whole turn, including in Discuss mode.
- Hiding tool calls no longer hides the text the bot wrote before them.

</Release>

<Release version="0.21.0" date="2026-10-05">

### Memoh 0.21.0 {#v0.21.0}

Bots install their own Apps, sessions survive restarts

<h4 class="cl-cat">New</h4>

- The bot can add MCP connections and find and install Supermarket Apps on its own while working on a task.
- OpenCode Go is available as a model provider, you can declare a model's supported reasoning efforts when adding it, and memory can use its own model.
- Scheduled tasks have a maximum run time, 60 minutes by default and adjustable from 5 minutes to 24 hours.
- Codex Agents signed in with ChatGPT show your remaining Codex quota and when it resets.
- QQ direct messages now stream replies as they are written.
- Links in replies open in the right place: workspace files in Files, local servers in the workspace browser, and websites in your browser with their site icon.
- Self-hosters can turn on OpenTelemetry tracing and metrics, which are off by default.

<h4 class="cl-cat">Improved</h4>

- Sessions interrupted by a server shutdown pick up where they left off once the server is back.
- On the desktop app, turning on your local computer lets you choose which bots may use it, and turning it off now pauses access instead of removing it.
- Remote computers can connect as a background service, offline ones can be reconnected with their existing access, and you can browse their folders when creating a Folder.
- The WeChat channel works for its owner without access control setup, and the owner can run commands without `/link`.
- Codex, Claude Code, and other external Agents now save memories themselves instead of triggering extra model calls.

<h4 class="cl-cat">Fixed</h4>

- Agents you install from the workspace terminal are now found in chat.
- The browser terminal no longer closes after 5 minutes.
- Switching back to the window no longer clears unsaved changes in settings forms.

<h4 class="cl-cat">Removed</h4>

- Built-in bot email support has been removed.

</Release>

## September 2026 {#2026-09}

<p class="cl-count">1 release</p>

<Release version="0.20.0" date="2026-09-15">

### Memoh 0.20.0 {#v0.20.0}

Native Codex and Claude Code, plus Supermarket Apps

<h4 class="cl-cat">New</h4>

- Codex and Claude Code sessions now offer their own permission modes, plan mode, `/goal`, `/compact`, and extra input while they work.
- When you create a bot, you can sign in to Codex or Claude Code right away, and Memoh installs that Agent and makes it the default.
- While a reply is running, `/steer` adds guidance to the current run and `/queue` lines up a follow-up message; the queue in the composer lets you edit, reorder, and delete items.
- The Supermarket now offers Apps that bundle Skills, dependencies, and connectors; you can install them from the chat sidebar and authorize connectors during installation.
- The desktop app downloads updates in the background, shows progress in the sidebar, and installs them when you restart or quit.
- Alibaba Cloud Qwen ASR is available for transcription, and voice input appears in the composer once a default transcription model is set.
- `memoh-runtime enroll` saves your connection, and `memoh-runtime service install` keeps your computer connected as a background service on macOS, Linux, and Windows.

<h4 class="cl-cat">Improved</h4>

- Each Agent keeps its own encrypted credentials, so two Codex Agents on one bot can use different ChatGPT accounts.
- The bot can now see the content of Telegram stickers, including animated ones.
- The model picker is now a two-level menu, and each session remembers its model and reasoning effort.
- File edits made by tools appear as a diff in the chat, and context usage is broken down by category.
- The workspace image no longer ships Codex and Claude Code; each bot installs them as workspace dependencies, which can now be fully uninstalled.

<h4 class="cl-cat">Fixed</h4>

- Replies in chat channels no longer go missing after you answer a question or an approval, and Telegram questions accept typed answers without expiring early.
- When a model stream fails midway, Memoh keeps retrying with backoff and reports the specific reason if it still fails.
- In Docker deployments, containerized servers can reach the workspace bridge, and workspace images now match the server release.

<h4 class="cl-cat">Removed</h4>

- The `/now`, `/btw`, and `/next` commands are gone; use `/steer` and `/queue` instead.

</Release>

## August 2026 {#2026-08}

<p class="cl-count">2 releases</p>

<Release version="0.19.0" date="2026-08-30">

### Memoh 0.19.0 {#v0.19.0}

Configurable bot agents and drag-and-drop uploads

<h4 class="cl-cat">New</h4>

- Add and manage a bot's agents on its **Agents** tab, then choose which one runs by default, in a session, or for a scheduled task.
- Drag and drop files to upload them to the workspace file browser or into a chat.
- Scheduled task runs now show their prompt, progress, and tool calls live while they run.
- Tool calls made through a connector show that connector's logo.

<h4 class="cl-cat">Improved</h4>

- Testing a provider connection now says it can't confirm when the provider has no model list, instead of failing or reporting an invalid API key.
- Returning to a tab catches up on a streaming reply instantly.
- Session titles are now based on your full first message and no longer default to a generic placeholder name.
- Signing in to Codex now leads with OAuth and uses the same device code panel as other providers.

<h4 class="cl-cat">Fixed</h4>

- On phones, the chat no longer jumps to the Desktop panel each time the bot uses the browser or computer.
- In the desktop app, the workspace browser panel no longer pops out to your system browser.
- Messages that arrive from chat channels now appear in the web app while the bot is still replying.
- A turn that stalls before replying no longer hangs silently or retries endlessly, and the interruption is shown in the conversation.
- Anthropic providers with a custom base URL now work for chat and every other request, not only for importing models.
- Images in formats a model can't read are no longer sent to it.

</Release>

<Release version="0.18.0" date="2026-08-17">

### Memoh 0.18.0 {#v0.18.0}

Connectors, workdirs, and Memoh on your phone

<h4 class="cl-cat">New</h4>

- Connect a bot to services like GitHub and Notion from Supermarket with OAuth or an API key, and the bot can use their tools in chat.
- Supermarket now installs skill packages: preview the skills in a package, then install the exact version you picked.
- Give a bot named working directories, and each new session stays in the one you choose when it starts.
- Each scheduled task can run in a new or existing session, with its own model or ACP agent, reasoning effort, and working directory.
- Choose which computer to continue on right from the message box, and control which bots may use each computer.
- Watch subagents work in real time and chat with them directly.
- The web app now works on phones, with mobile navigation and a message box that stays above the keyboard.

<h4 class="cl-cat">Improved</h4>

- Settings now save automatically, so there are no more Save buttons.
- New bots have the desktop turned on by default, so Browser Use and Computer Use work right away.
- Context compaction works out of the box and adapts to each model's context window, with no setup needed.
- Codex and Claude Code pick up their own conversation where they left off after a server or workspace restart.
- When you stop a reply, the text and steps produced so far are kept in the conversation.
- The Docker install sets up Connect-It and its credentials for you, so connectors work without extra setup.

<h4 class="cl-cat">Fixed</h4>

- Copying to the clipboard now works when Memoh is served over plain HTTP.
- Browser windows open on the same bot no longer switch each other's sessions or workspace layout.

<h4 class="cl-cat">Removed</h4>

- The old plugin marketplace has been replaced by skill packages.

</Release>

## July 2026 {#2026-07}

<p class="cl-count">3 releases</p>

<Release version="0.17.0" date="2026-07-29">

### Memoh 0.17.0 {#v0.17.0}

Bots on your computers and side-by-side chats

<h4 class="cl-cat">New</h4>

- Bots can now read files and run commands on computers you connect, not just in their server workspace, with a default computer and separate approval rules for each.
- Memoh Desktop can share the computer it runs on with your bots, and other machines can connect with a single `npx` command.
- Open several chat sessions side by side in the web app, each with its own draft.
- When the bot asks you a question, you can answer it in any chat channel, with native buttons on Telegram.
- Sign in to OpenAI Codex and GitHub Copilot with a device code, and their model lists stay up to date automatically.
- Codex and Claude Code agents now accept attachments and let you pick reasoning effort separately from the model.
- Subagents can use almost all of the bot's tools, run on a model of the bot's choosing, and optionally start from the current conversation.
- The desktop app can check for, download, and install updates from its About page.

<h4 class="cl-cat">Improved</h4>

- Pending approvals, command results, and errors now appear together just above the message box, and the bot's questions show up as a compact selector there.
- When the bot starts using the browser or computer, the Desktop panel opens automatically so you can watch.
- The bot can tell when a long-running server or watcher is ready, instead of waiting for it to exit.
- The installer now generates a random admin password instead of using a default one.

<h4 class="cl-cat">Fixed</h4>

- Keeping many tabs or sessions open no longer stalls the web app behind a reverse proxy.
- Files the bot sends from its workspace now arrive together with its message in chat channels.
- Resuming a paused turn now uses the session's last chat model.
- The desktop app now adds `/api` to the server URL when it is missing.

</Release>

<Release version="0.16.0" date="2026-07-11">

### Memoh 0.16.0 {#v0.16.0}

Desktop remote connections and a new sign-in

<h4 class="cl-cat">New</h4>

- The desktop app can connect to a remote Memoh server: enter its address on the **Connect** screen, and change it later under **About** > **Advanced**.

<h4 class="cl-cat">Improved</h4>

- The sign-in page has a cleaner, redesigned look.
- `/help` quick actions are complete and clickable, and the bot settings page makes it clearer where to change the chat model.

<h4 class="cl-cat">Fixed</h4>

- Image generation works with DashScope and Volcano Engine providers.
- Voice selections such as Edge voices display correctly, the create-bot tile is back, and the welcome screen no longer flashes while a session loads.

</Release>

<Release version="0.15.0" date="2026-07-08">

### Memoh 0.15.0 {#v0.15.0}

Fork, edit, and retry turns, plus Hermes

<h4 class="cl-cat">New</h4>

- Fork a conversation from any turn, edit a message you sent, or retry a reply, and switch between the resulting branches.
- Hermes joins Codex and Claude Code as an agent you can add to a bot.
- Make Codex or Claude Code the bot's default chat runtime, including for chats from channels like Telegram.
- Type `/` in the web composer for quick actions and skills, or send `/<skill-name>` in a chat channel to use a skill for that turn.
- Allow or block a whole group chat on a bot's **Access** page.
- Sign in to Codex with a device code.
- New provider templates include Zhipu AI, Z.AI, Together AI, Fireworks AI, Perplexity, Cerebras, Cloudflare Workers AI, and Azure OpenAI.

<h4 class="cl-cat">Improved</h4>

- Workspaces come with Python preinstalled.
- Right-click a session or file in the sidebar to open it in a new tab or to the side.
- On macOS, double-click the app in the installer and it copies itself to Applications.

<h4 class="cl-cat">Fixed</h4>

- Older messages load in the right order when you scroll back through a session, and the chosen Mermaid theme now applies.

</Release>

## June 2026 {#2026-06}

<p class="cl-count">5 releases</p>

<Release version="0.14.0" date="2026-06-24">

### Memoh 0.14.0 {#v0.14.0}

LINE channel and video generation

<h4 class="cl-cat">New</h4>

- Connect a bot to LINE.
- Add a video provider so the bot can generate videos.
- Every workspace comes with built-in skills for creating new skills and setting up hooks.
- **Recents** can switch between chats, scheduled tasks, and agent sessions, and the session info panel lists active subagents.
- Files open in preview tabs that are replaced until you edit or pin them, and each session gets its own chat tab.
- Localhost links in chat or the terminal open in the workspace browser tab.

<h4 class="cl-cat">Improved</h4>

- Replies with rich formatting render natively in each chat app.
- Very large tool outputs and workspace files are trimmed before they reach the model, so a single result can no longer overflow the context.
- Email providers belong to each user, and new accounts get a Gmail provider set up by default.
- Files and the editor refresh right after the bot edits them, and terminal tabs close when the shell exits.

<h4 class="cl-cat">Fixed</h4>

- Images are only sent to models that can see them.
- The workspace desktop display starts, reconnects, and resizes more reliably.

</Release>

<Release version="0.13.1" date="2026-06-18">

### Memoh 0.13.1 {#v0.13.1}

Turn individual models on or off

<h4 class="cl-cat">New</h4>

- Turn individual models on or off, and disabled models stay out of every model list.

<h4 class="cl-cat">Improved</h4>

- Bot diagnostics show why a workspace failed to set up.

<h4 class="cl-cat">Fixed</h4>

- Plugin sign-in opens in your browser, and a plugin's skills are listed with it.
- Workspace session tabs keep their titles, and the new bot page is centered.

</Release>

<Release version="0.13.0" date="2026-06-17">

### Memoh 0.13.0 {#v0.13.0}

Hooks, memory compaction, and Japanese

<h4 class="cl-cat">New</h4>

- Bot hooks run your own commands or tools at set points in a bot's work.
- Compact a bot's long-term memory: similar memories are merged and the originals are archived.
- The interface is now available in Japanese.
- Choose a web fetch provider for reading web pages.
- Thinking options in the model picker match what each model supports.
- Subagents can run in the background, and the bot can check on and steer each one.
- Agents over ACP show their tool calls and thinking in the chat and ask for your approval before using tools.
- Open and edit scheduled tasks in their own tabs next to the chat.
- Supermarket plugins can bring their own files, skills, and hooks, and run install scripts.

<h4 class="cl-cat">Improved</h4>

- Bold text, links, mentions, and code from Telegram, Feishu, Discord, and Slack reach the bot with their formatting intact.
- Channel access and connected accounts have a redesigned settings page.
- Appearance settings add font family and size plus themes for code highlighting and Mermaid diagrams, and shortcuts get their own settings page.
- Long chats have a scroll rail with a minimap outline for jumping around the conversation.
- The workspace desktop gets a polished macOS-like look with a dock.
- New Docker installs use the packaged Memoh workspace image by default, and the workspace connection is protected by strict mutual TLS.

<h4 class="cl-cat">Fixed</h4>

- Streaming replies no longer jitter, and code blocks and tables look right in dark mode.

</Release>

<Release version="0.12.0" date="2026-06-09">

### Memoh 0.12.0 {#v0.12.0}

Plugins and workspace resource limits

<h4 class="cl-cat">New</h4>

- The Supermarket now offers plugins you can install on a bot and manage from its settings, with sign-in started automatically when a plugin needs it.
- Set CPU, memory, and storage limits for a bot's workspace.
- Pick a provider from a list of presets when adding a model provider.
- Onboarding can set up Codex or Claude Code as your agent, and the desktop app lets you bring your own key.
- Self-hosters can run workspaces under the containerd Kata runtime for stronger isolation.

<h4 class="cl-cat">Improved</h4>

- Creating a bot shows live progress while its workspace is set up.
- Keyboard shortcuts such as `Cmd/Ctrl+W` and `Cmd/Ctrl+S` behave the same in the web and desktop apps.
- External agents start and stop more reliably, and streaming replies render more smoothly.

<h4 class="cl-cat">Fixed</h4>

- A question from the bot that is waiting for your answer now shows up in the chat.
- Provider and agent sign-in no longer time out early.
- The web frontend in Docker answers as nginx's default server on port 8082.

</Release>

<Release version="0.11.0" date="2026-06-03">

### Memoh 0.11.0 {#v0.11.0}

Claude Code agent and bot questions

<h4 class="cl-cat">New</h4>

- Claude Code can run as an agent for your bot over ACP.
- The bot can stop to ask you a question and continue once you answer.
- Grant workspace members access to a bot from its **Access** page.
- A browser tab in the web app shows the bot's workspace browser.
- MiniMax chat models are supported.

<h4 class="cl-cat">Improved</h4>

- Slash commands are reworked: Telegram gets interactive buttons, replies follow your language, and platforms without buttons get the same options as text.

<h4 class="cl-cat">Fixed</h4>

- Sessions refresh when new messages arrive from chat channels, and WeChat delivers files again.
- Model import from providers is more reliable, and Markdown in chat is styled correctly again.

</Release>

## May 2026 {#2026-05}

<p class="cl-count">4 releases</p>

<Release version="0.10.0" date="2026-05-31" includes="0.10.0-alpha.1">

### Memoh 0.10.0 {#v0.10.0}

Codex agent, Computer Use, and bot backups

<h4 class="cl-cat">New</h4>

- Codex can run as an agent for your bot over ACP, with access to Memoh's tools.
- Computer Use lets the bot see and operate apps on its workspace desktop.
- Export a bot as a backup and import it later, choosing which parts to restore.
- Admins can manage members from a new **People** settings page: add accounts, disable them, reset passwords, or remove them.
- New users get a guided setup that walks through appearance, a model provider, and their first bot.
- Bot pages use the bot's name in the URL, like `/bot/<name>`.
- Preview Markdown and HTML files rendered in the workspace file viewer.

<h4 class="cl-cat">Improved</h4>

- Tool calls appear in the chat as soon as the bot starts them, and the model picker opens faster with long lists.

<h4 class="cl-cat">Fixed</h4>

- Computer Use types Chinese, Japanese, and other CJK text correctly, and the desktop display reconnects more reliably.
- The Docker server container picks up your host's proxy settings.
- Commands in the workspace report their real exit codes, and the scheduled task form keeps the values you enter.

</Release>

<Release version="0.8.3" date="2026-05-29">

### Memoh 0.8.3 {#v0.8.3}

Late tag of a pre-0.9.0 build

This tag was published after 0.9.1 but points to a development build from before 0.9.0. Everything in it shipped in [Memoh 0.9.0](#v0.9.0), so there is nothing new here.

</Release>

<Release version="0.9.1" date="2026-05-20">

### Memoh 0.9.1 {#v0.9.1}

Session renaming and better file uploads

<h4 class="cl-cat">New</h4>

- Rename a session from its menu in the web app.

<h4 class="cl-cat">Improved</h4>

- The file manager handles uploads and archives better.
- Self-hosters can point the bundled nginx at a custom upstream.

<h4 class="cl-cat">Fixed</h4>

- After creating a bot, the app waits until its workspace is ready before opening it.
- Bot overview pagination lays out correctly and shows a loading placeholder.

</Release>

<Release version="0.9.0" date="2026-05-16" includes="0.9.0-beta.1 – 0.9.0-beta.5">

### Memoh 0.9.0 {#v0.9.0}

Desktop app runs Memoh locally

<h4 class="cl-cat">New</h4>

- The desktop app can run Memoh entirely on your computer, with its own server, a local workspace, and a bundled memory store.
- The desktop app adds a tray menu, full-screen mode, and the Memoh CLI bundled alongside it.
- Self-hosters can run Memoh on SQLite.
- Replies and forwarded messages from chat channels show a compact preview, and clicking one in the web app jumps to the original message.
- Pick a color scheme under Appearance settings, and create bots from a full-page form instead of a dialog.

<h4 class="cl-cat">Improved</h4>

- Anthropic models use prompt caching, so long conversations cost less and respond faster.
- The workspace desktop display now runs over VNC inside the workspace, including Docker workspaces, with a mirror fallback for the image download.
- Chat message times are shown in your language's format.

<h4 class="cl-cat">Fixed</h4>

- The desktop app now works on Windows, including file paths and the desktop display.
- Installing an MCP server from the Supermarket fills in its full configuration, and MCP and Codex sign-in work in the desktop app.
- Slash commands that change settings now work from QQ and WeChat.
- Switching chat tabs no longer shows a blank screen, and the terminal keeps its contents across tab switches.
- Feishu connections, WeChat QR login, and model import for Anthropic providers work reliably again.
- Background commands stream their output live, and files and chats in the web app stay in sync as the bot changes them.

</Release>

## April 2026 {#2026-04}

<p class="cl-count">7 releases</p>

<Release version="0.8.0" date="2026-04-30">

### Memoh 0.8.0 {#v0.8.0}

Tool approvals and a tabbed chat workspace

<h4 class="cl-cat">New</h4>

- Tool calls can require your approval before they run.
- The chat page has been redesigned in the style of VS Code, with multiple tabs and a richer sidebar.

<h4 class="cl-cat">Improved</h4>

- Messages the bot sends and Markdown replies look cleaner and match the rest of the app.

<h4 class="cl-cat">Fixed</h4>

- When a reply is interrupted, the text generated so far is kept.
- Parallel calls to the same tool now appear separately in chat, and images the bot reads for itself no longer show up as messages.
- Loading older messages in a chat works again.
- On macOS, the desktop app opens settings in a separate window.
- One-click upgrades succeed even when the install directory has local changes, and the installer no longer runs as root by default.

</Release>

<Release version="0.7.3" date="2026-04-26">

### Memoh 0.7.3 {#v0.7.3}

Desktop app build fix

<h4 class="cl-cat">Fixed</h4>

- The desktop app builds and ships correctly again.

</Release>

<Release version="0.7.2" date="2026-04-26">

### Memoh 0.7.2 {#v0.7.2}

Electron desktop app and usage details

<h4 class="cl-cat">New</h4>

- The desktop app has been rebuilt on Electron.
- See a workspace's current resource usage at a glance.
- Token usage is recorded for every model call and shown in a table.

<h4 class="cl-cat">Fixed</h4>

- Model selectors now show full model names, and long names no longer break the provider details layout.

</Release>

<Release version="0.7.1" date="2026-04-23">

### Memoh 0.7.1 {#v0.7.1}

Slack, transcription, and live tool-call updates

<h4 class="cl-cat">New</h4>

- Bots can now join Slack.
- Voice messages can be transcribed, and more speech providers are supported.
- In chat channels, tool calls appear as a tidy status message that updates in place.
- Scheduled tasks are created and edited in a structured form.
- Each bot can set its own skill paths.

<h4 class="cl-cat">Fixed</h4>

- Stopping a reply mid-stream now works reliably, and long histories no longer bloat the context.
- Browser automation no longer fails when switching between pages.

</Release>

<Release version="0.7.0" date="2026-04-16" includes="0.7.0-beta.1 – 0.7.0-beta.4">

### Memoh 0.7.0 {#v0.7.0}

Supermarket, image generation, and background tasks

<h4 class="cl-cat">New</h4>

- Browse and install MCP servers and skills from the **Supermarket**.
- A session status panel shows message count, context usage, cache stats, and active skills, also available with `/status`.
- Compact a session's context right away with a button or the `/compact` command.
- Bots can generate images with an image generation model you choose.
- Bots can run tasks in the background and notify you when they finish.
- Bots can now join Misskey, and GitHub Copilot is available as a model provider with device sign-in.
- Access control offers security policy presets for bots.
- Choose how each route handles new messages while the bot is busy: inject them into the current reply, run them in parallel, or queue them.
- Browser automation can use a remote Playwright session.
- Self-hosters can give workspaces GPU access and manage bots and Docker Compose from the CLI.

<h4 class="cl-cat">Improved</h4>

- The chat page gains an activity bar, a right-side panel, and a collapsible sidebar, and settings have a new About page.
- Bots retry failed model requests more patiently, and your message is no longer lost when a reply fails to start.
- On Feishu, the bot keeps the people you @mentioned when it replies.

<h4 class="cl-cat">Fixed</h4>

- Stopping a reply now halts it right away, and tool calls appear in chat as soon as they start.
- Telegram no longer handles the same message twice, and messages with only an attachment now go through.

</Release>

<Release version="0.6.3" date="2026-04-02">

### Memoh 0.6.3 {#v0.6.3}

Fixes for models without tools and media

<h4 class="cl-cat">Fixed</h4>

- Models that cannot call tools now chat normally, and images they return are shown.
- Media files open reliably, and the gallery lightbox now shows the image you clicked.

</Release>

<Release version="0.6.2" date="2026-04-01">

### Memoh 0.6.2 {#v0.6.2}

Paged workspace listings and chat fixes

<h4 class="cl-cat">Improved</h4>

- When the bot lists a large folder in its workspace, results are paged and collapsed so it can work through big directories.

<h4 class="cl-cat">Fixed</h4>

- Refreshing a chat after tool calls no longer duplicates the bot's reply.
- The code editor theme no longer clashes with code blocks in chat.

</Release>

## March 2026 {#2026-03}

<p class="cl-count">10 releases</p>

<Release version="0.6.1" date="2026-03-31">

### Memoh 0.6.1 {#v0.6.1}

Cleaner replies and attachment display

<h4 class="cl-cat">Fixed</h4>

- Replies in chat channels and the web chat no longer show internal tags, and attachments still appear after you refresh the page.

</Release>

<Release version="0.6.0" date="2026-03-30" includes="0.6.0-beta.1 – 0.6.0-beta.5">

### Memoh 0.6.0 {#v0.6.0}

New web UI, desktop app, and WeChat

<h4 class="cl-cat">New</h4>

- A completely redesigned web UI, with a resizable session sidebar and a file manager panel beside the chat.
- Memoh is now available as a desktop app.
- Bots can now join WeChat by scanning a QR code, and early Matrix support has arrived.
- Context compaction automatically summarizes older messages in long sessions, and a ratio setting controls how much gets compacted.
- Pick a different model and reasoning effort for an individual message.
- OpenAI Codex can be used as a model provider, along with 15 new provider presets.
- Scheduled tasks follow a timezone, and each bot can have its own timezone, picked from a searchable list.
- Access control has been redesigned, so rules can be scoped to specific conversations.

<h4 class="cl-cat">Improved</h4>

- Model cards show capability icons and the context window size.
- The chat input handles IME composition properly and makes sending and uploading files easier.

<h4 class="cl-cat">Fixed</h4>

- Images now reach vision models correctly, including Anthropic models.
- Each session now streams on its own, so switching sessions no longer mixes up replies in progress.
- Downloading files from chat no longer fails with an authorization error.
- The web terminal now supports line editing and command history.
- Self-hosted installs now include provider presets in the Docker image, and the install script keeps only the files needed to run.

</Release>

<Release version="0.5.0" date="2026-03-16" includes="0.5.0-beta.1">

### Memoh 0.5.0 {#v0.5.0}

QQ channel, web terminal, and text-to-speech

<h4 class="cl-cat">New</h4>

- Bots can now join QQ, including sending and receiving images.
- Open an interactive terminal in the web app to work directly in a bot's workspace.
- Bots can reply with synthesized speech through a text-to-speech (TTS) provider.
- You can stop a reply while it is still being generated.
- Gmail accounts can be connected with OAuth sign-in.
- Access control can let guests chat with a bot and decide who may trigger it based on where a message comes from.
- Bots can react to messages with emoji.
- On Discord and Feishu, the bot now sees the message you quoted in your reply.

<h4 class="cl-cat">Improved</h4>

- Every built-in tool call has its own dedicated view in the web chat.
- Workspace file attachments in chat open in the file manager, and long model lists such as OpenRouter's no longer lag.

<h4 class="cl-cat">Fixed</h4>

- Slash commands in group chats now reach only the bot they target.
- Markdown now renders consistently in Telegram, and attachments keep their file names without being sent twice.
- Rebuilding a workspace now keeps its data, and network failures no longer leave a workspace unreachable.

</Release>

<Release version="0.4.3" date="2026-03-11">

### Memoh 0.4.3 {#v0.4.3}

Safer container rebuilds and memory fixes

<h4 class="cl-cat">Fixed</h4>

- Rebuilding a bot's container now recovers data from leftover snapshots instead of losing it.
- Long-term memory indexing is more reliable.
- Shortened text no longer breaks Chinese characters, emoji, or other multi-byte characters.

</Release>

<Release version="0.4.2" date="2026-03-07">

### Memoh 0.4.2 {#v0.4.2}

Container network fixes

<h4 class="cl-cat">Fixed</h4>

- Bot containers now fall back gracefully when container networking cannot be set up.

</Release>

<Release version="0.4.1" date="2026-03-07">

### Memoh 0.4.1 {#v0.4.1}

Docker browser and styling fixes

<h4 class="cl-cat">Fixed</h4>

- The built-in browser now starts correctly in Docker deployments.
- Web app styles load correctly again.

</Release>

<Release version="0.4.0" date="2026-03-07">

### Memoh 0.4.0 {#v0.4.0}

Built-in browser and container snapshots

<h4 class="cl-cat">New</h4>

- Bots can browse the web with a built-in browser.
- Roll a bot's container back to an earlier snapshot, and give snapshots names.
- When deleting or recreating a bot's container, choose to keep, export, import, or restore its data.

<h4 class="cl-cat">Fixed</h4>

- The web chat now scrolls to the bottom when new messages arrive.
- Entering the same bind code again from the same account no longer fails.
- The web app Docker image now builds and runs correctly.

</Release>

<Release version="0.3.1" date="2026-03-04">

### Memoh 0.3.1 {#v0.3.1}

Upgrade migration fix

<h4 class="cl-cat">Fixed</h4>

- Database migrations now run correctly when upgrading.

</Release>

<Release version="0.3.0" date="2026-03-04">

### Memoh 0.3.0 {#v0.3.0}

MCP OAuth and loop detection

<h4 class="cl-cat">New</h4>

- Connect MCP servers that require OAuth sign-in.
- Loop detection warns a bot that keeps repeating itself or the same tool call, and stops the run if it continues.
- Bots can open and look at images in their workspace.
- Import models in bulk instead of adding them one by one, and find them quickly with model search.
- Test each model individually and see its status and latency at a glance.
- Chat messages show timestamps, with the full date and time on hover.
- Built-in tool calls are shown as readable cards in the web chat.

<h4 class="cl-cat">Improved</h4>

- Telegram streams replies in private chats more smoothly, tells the bot which message is being replied to or forwarded, and supports a custom API base URL for reverse proxies.
- File access and commands in bot containers are more reliable, and self-hosters need to update the MCP container image.

<h4 class="cl-cat">Fixed</h4>

- Long streamed replies are now split into multiple messages instead of failing on channels.
- Thinking now works with OpenAI Chat Completions models.
- Bot containers keep their network access after a restart.
- Discord can now be chosen when generating a bind code, and several layout issues in the web app are resolved.

</Release>

<Release version="0.2.0" date="2026-03-01" includes="0.2.0-beta.1">

### Memoh 0.2.0 {#v0.2.0}

Heartbeat, email, and token usage

<h4 class="cl-cat">New</h4>

- Heartbeat lets a bot wake up on its own at regular intervals.
- Bots can send, list, and read email through SMTP/IMAP or Mailgun, and new mail starts a conversation right away.
- A token usage view shows how many tokens each bot uses over time.
- Browse and preview the bot's files from a file manager on the chat page.
- A new schedule page lets you manage scheduled tasks in the web app.
- Nine more search providers: Tavily, Serper, SearXNG, Jina, Exa, DuckDuckGo, Yandex, Sogou, and Bocha.
- Bots can receive and send file attachments on Discord.

<h4 class="cl-cat">Improved</h4>

- Bots read large files page by page instead of loading the whole file at once.
- The MCP details page is clearer, and search providers show their brand icons.
- The upgrade script now updates Memoh from Docker images.

<h4 class="cl-cat">Fixed</h4>

- Discord no longer posts the model's reasoning in streamed replies.
- Bots now send pending text before they start calling tools, and Telegram shows the typing indicator correctly while streaming.
- Bot containers now start with a wider range of container images.
- The usage chart now shows data beyond today, along with several other web UI fixes.

</Release>

## February 2026 {#2026-02}

<p class="cl-count">3 releases</p>

<Release version="0.1.2" date="2026-02-24">

### Memoh 0.1.2 {#v0.1.2}

Release packaging fix

<h4 class="cl-cat">Fixed</h4>

- Stability fixes for release packaging and asset publishing.

</Release>

<Release version="0.1.1" date="2026-02-24">

### Memoh 0.1.1 {#v0.1.1}

Stay signed in and prebuilt binaries

<h4 class="cl-cat">New</h4>

- Releases now include prebuilt binaries with the web app built in.

<h4 class="cl-cat">Improved</h4>

- The web app refreshes your session automatically, so you stay signed in.

<h4 class="cl-cat">Fixed</h4>

- MCP tool lists now load correctly.

</Release>

<Release version="0.1.0" date="2026-02-23" includes="0.1.0-beta.1 – 0.1.0-beta.7">

### Memoh 0.1.0 {#v0.1.0}

First stable release: bots, channels, and memory

<h4 class="cl-cat">New</h4>

- Create multiple bots, each with its own models, channels, and settings, and shape their personality with `SOUL.md`, `IDENTITY.md`, and `TOOLS.md`.
- Chat with your bots in the web app, or connect them to Telegram, Discord, and Feishu (including webhook mode).
- In group chats, the bot replies when @mentioned and catches up on the messages it missed through its inbox.
- Add model providers, including OpenAI-compatible, OpenAI Responses, and Anthropic APIs, test the connection, and choose separate models for chat, memory, and embeddings.
- Models that support thinking can reason before they reply.
- With long-term memory, bots extract what matters from conversations in the background and search it when it is relevant.
- Each bot works in its own container with Node.js and Python, where it can read and edit files and run commands, on containerd or Apple container.
- Extend bots with skills and hand work off to subagents, both manageable from the web app.
- Add, import, and export MCP servers for each bot, with connection health checks.
- Bots can run scheduled tasks on their own.
- Bots can search the web with Brave, Bing, or Google and read web pages.
- Send images and files to a bot, and receive files from it in the web app and on channels.
- The web app offers streaming Markdown replies, dark mode, multiple interface languages, and pages to manage bots, models, MCP, skills, and history.
- Self-host with Docker Compose, which bundles containerd, or with the `install.sh` script.

</Release>
