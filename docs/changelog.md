---
title: Changelog
description: Every stable Memoh release since 0.1.0, in plain language.
outline: [2, 3]
pageClass: changelog
---

<p class="cl-eyebrow">Release notes</p>

# Changelog

Every stable Memoh release since 0.1.0, newest first. Each entry lists what changed for you; commit-level notes are on GitHub. For the highlights only, see [What's new](./whats-new.md).

<ChangelogSummary version="0.1.2" date="2026-02-24" :count="3" />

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
