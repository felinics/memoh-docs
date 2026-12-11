#!/usr/bin/env python3
"""Turn removed pages into redirect stubs and repoint stale redirects (all locales)."""
import os, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "docs"
LOCALES = ["", "zh", "ja", "ru"]

# page (no .md) -> target path (without locale prefix)
MOVED = {
    "guides/overview": "/guides/",
    "guides/browser-computer-use": "/guides/container",
    "guides/get-started": "/guides/quick-start",
    "about": "/guides/how-it-works",
    "integrations/index": "/integrations/channels/",
    "self-hosted/index": "/guides/quick-start",
    "self-hosted/docker": "/guides/quick-start",
    "self-hosted/workspace-backends": "/guides/container",
    "self-hosted/desktop": "/guides/desktop",
    "self-hosted/connectors": "/guides/supermarket",
    "installation/index": "/guides/quick-start",
    "installation/docker": "/guides/quick-start",
    "installation/sqlite": "/guides/quick-start",
    "installation/kata-containerd": "/guides/container",
    "installation/workspace-backends": "/guides/container",
    "installation/desktop": "/guides/desktop",
}
# stale redirect targets -> new target
RETARGET = {
    "/self-hosted/workspace-backends": "/guides/container",
    "/self-hosted/docker": "/guides/quick-start",
    "/self-hosted/desktop": "/guides/desktop",
    "/self-hosted/connectors": "/guides/supermarket",
    "/self-hosted/": "/guides/quick-start",
    "/guides/browser-computer-use": "/guides/container",
    "/guides/overview": "/guides/",
}

STUB = """---
layout: false
title: Redirecting
---

<script setup>
import {{ onMounted }} from 'vue'

onMounted(() => {{
  window.location.replace('{t}')
}})
</script>

<meta http-equiv="refresh" content="0; url={t}">

Redirecting to [{t}]({t}).
"""

def pref(loc, p):
    return f"/{loc}{p}" if loc else p

for loc in LOCALES:
    base = ROOT / loc if loc else ROOT
    for page, target in MOVED.items():
        f = base / f"{page}.md"
        if f.exists() or page.startswith(("self-hosted", "installation")):
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(STUB.format(t=pref(loc, target)))
    # repoint existing stubs
    for f in base.rglob("*.md"):
        if loc == "" and any(str(f.relative_to(ROOT)).startswith(l + "/") for l in ("zh", "ja", "ru")):
            continue
        s = f.read_text()
        if "window.location.replace" not in s:
            continue
        m = re.search(r"replace\('([^']*)'\)", s)
        cur = m.group(1)
        bare = cur[len(loc) + 1:] if loc and cur.startswith(f"/{loc}/") else cur
        if bare in RETARGET:
            f.write_text(STUB.format(t=pref(loc, RETARGET[bare])))
print("done")