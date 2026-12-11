---
title: Desktop app
description: The native Memoh app for macOS, Windows, and Linux, and how to let your bots use this computer.
---

# Desktop app

Memoh Desktop is the native app for macOS, Windows, and Linux. It works the same as the [web app](https://app.memoh.net), and adds a tray icon, native menus, keyboard shortcuts, and the option to share **this computer** with your bots.

## Install

1. Download Memoh from [memoh.ai/desktop](https://memoh.ai/desktop). It's available as a macOS DMG, a Windows installer, or a Linux AppImage, deb, or rpm.
2. Open it, choose **Memoh Cloud**, and sign in.

Your bots, sessions, memory, and workspaces live in Memoh Cloud. The app is a window into them, so everything stays in sync with the web app and your chat platforms.

## Let bots use this computer

By default, bots work on their own [cloud computers](./container.md). You can also let them use your local machine, for example to work with local files or apps.

1. In the desktop app, turn on **This computer** and give it a name.
2. Choose which bots can use it.

The app keeps the connection open in the background and stores credentials in your system's secure storage. Writing files and running commands **require your approval by default**. See [Approvals & trust](./approvals.md).

```text
On my laptop, find the latest PDF in ~/Downloads and summarize it.
```