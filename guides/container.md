---
url: /guides/container.md
description: >-
  Your bot's persistent workspace, with files, a terminal, installed tools, and
  a real browser you can watch and take over.
---

# Cloud computer

Every bot has its own computer in the cloud. It's a persistent Linux machine with a filesystem, a terminal, preinstalled tools, and an optional desktop with a real browser. Anything the bot installs or saves stays there, and it keeps running when your computer is off.

## What it can do

```text
Install ffmpeg, then convert every .mov file in videos/ to mp4.
```

```text
Clone <repo>, run the tests, and tell me what fails.
```

```text
Build a small web page that shows today's weather and give me a preview link.
```

* **Python** and **Node.js** are preinstalled, with `pip`, `uv`, and `npm` on the PATH.
* Packages and tools the bot installs stay installed.
* Long-running jobs keep going in the background.
* Work you started yesterday can pick up where it left off.

## Browser and desktop

When a task needs a real browser, such as a site that blocks automation or a page behind a login, the bot uses a visible Chrome browser on its desktop.

```text
Open <url> in the browser and take a screenshot of the pricing table.
```

Turn on the desktop on the bot's **Desktop** tab. The bot then has two ways to work:

| Mode | Best for |
|---|---|
| **Browser use** | Web pages, forms, navigation, screenshots |
| **Computer use** | Native dialogs, broken browser states, and other desktop apps |

Screenshots are saved to the workspace, not sent to the chat automatically. Ask *"Send me the screenshot"* when you want to see one.

## Watch and take over

The **Desktop** pane shows exactly what the bot sees.

1. Watch the bot work in real time.
2. Choose **Take over** to use the keyboard and mouse yourself, for example to type a password or pass a CAPTCHA.
3. Hand control back and tell the bot to continue.

The browser stays signed in for later tasks, and the bot never sees the password you typed.

## Snapshots and backups

On the **Workspace** tab:

* **Create Snapshot** saves the current state before a big change. **Restore** rolls back to it.
* **Export Data** downloads the workspace files. **Import Data** uploads an archive.
* **Reset** returns the data directory to a clean state.
* **Stop** the workspace to save resources when it's idle. Nothing is lost.

```text
Take a snapshot before you upgrade the project dependencies.
```

Most features, including the terminal, desktop, and app installs, need the workspace to be **running**.

## Limits

Disk size, CPU, and memory depend on your plan. See [What's inside an agent's cloud computer?](https://memoh.ai/help/cloud-computer/whats-inside) and [Can I add more resources?](https://memoh.ai/help/cloud-computer/scale-up-bot) in the Help Center.
