# Desktop

Memoh Desktop is the native client for Memoh Cloud or a self-hosted Memoh server. It packages the same client interface into an Electron shell with native windows, tray, menus, and keyboard integration, and it can register the computer it runs on as a **Computer** that your bots can use.

Desktop does **not** run its own local server or database. You always connect it to a Memoh server: either [Memoh Cloud](https://memoh.ai) or your own [Server Deploy](./docker.md).

## When to use Desktop

Choose Desktop when you want:

- a native app window and system tray instead of a browser tab
- native menus and keyboard shortcuts for the daily Memoh workflow
- to let server-side bots use this computer's files, shell, and browser without running a separate runtime process

Use the web client directly if you only need occasional access from a browser.

## Install

1. Download the installer for your platform (macOS DMG, Windows NSIS, or Linux AppImage/deb/rpm) from the [Memoh Desktop download page](https://memoh.ai/desktop).
2. Open Memoh.
3. On the connect screen, enter your server address (or pick Memoh Cloud).
4. Sign in with your Memoh account.

If you opened a link to a specific Memoh page before signing in, you land on that page after sign-in.

## Connecting to a server

On the connect screen, enter the server address and connect:

- A bare domain such as `memoh.example.com` is assumed to be `https://` (only localhost addresses default to `http://`).
- The `/api` path suffix is appended automatically when missing, so entering just the domain is enough.
- Desktop probes the server's `/ping` endpoint (5-second timeout) before proceeding, then takes you to sign-in.

Switching to a different server clears the local sign-in state, so you will authenticate against the new server.

## Sharing this computer with bots

Desktop can register the machine it runs on as a **Computer** that server-side bots can work on, without running a separate runtime process. Enable **This computer**, give it a name, and Desktop keeps the connection alive in the background using the embedded Memoh runtime SDK. Credentials are stored with the OS secure storage.

Access is granted per bot, and write/execute actions require approval by default. See [Access Control](../guides/access.md).

## Use Memoh on a phone {#add-to-home-screen}

Desktop has no mobile build. On a phone, open your Memoh web address in the browser and add it to the home screen (Safari: **Share** > **Add to Home Screen**; Chrome on Android: menu > **Add to Home screen**). Memoh then opens from its own icon in a full-screen window without the browser bar, and the status bar follows the app's theme. It is the same web client, so it still needs a connection to your server.

## What Desktop manages

- the application window, tray icon, reopen and quit behavior
- native menus wired to the same command registry as the web client
- the connection to the selected server and its cached sign-in state
- the optional Remote Runtime connection for **This computer**

Everything else (bots, sessions, memory, workspaces, channels) lives on the server you connected to. Workspace runtimes are configured server-side; see [Workspace Backends](./workspace-backends.md).