---
url: /guides/skills.md
description: >-
  Save a procedure once and have the bot follow it every time, with a single
  sentence.
---

# Skills

A **skill** is a saved set of instructions for doing a task a particular way: the steps, the rules, the output format, and what needs your approval. Once you've saved one, *"Run weekly-report"* is all it takes.

**Start with a one-off task, get it right, then save it as a skill. If it should run on its own, [schedule it](./schedule.md).**

## Save a skill

Right after a task goes well:

```text
Save what we just did as a skill called weekly-report. Include the sources,
the output format, and the rule that nothing gets sent without my approval.
```

Or describe a skill from scratch:

```text
Create a skill called pr-review: check the diff for missing tests, unclear
names, and security issues, then reply with a checklist. Never push changes.
```

A useful skill covers:

1. When to use it
2. What inputs and access it needs
3. The steps
4. How to check the result
5. What to return
6. What needs approval

## Use a skill

* Ask for it by name: *"Run pr-review on this PR."*
* Type `/` in the app or `/<skill-name>` on a chat platform. `/skill list` shows every skill the bot has.
* Do nothing. The bot loads a skill on its own when its description matches the task.

## Change or remove

```text
Update weekly-report so the summary goes first and the links go last.
```

```text
Which skills do you have? Delete the old-digest skill.
```

## Get ready-made skills

Install packaged skills from the [Supermarket](./supermarket.md). Skills that come with an app are updated and removed with that app. To change one, ask the bot to make your own copy under a new name.

::: details Where skills live
A skill is a folder with a `SKILL.md` file: a short YAML header (`name`, `description`) followed by the instructions.

| Folder | Owner |
|---|---|
| `/data/skills/user/personal/<name>/` | You. Skills you create go here. |
| `/data/skills/<registry>/<app>/` | Installed apps. Don't edit these. |
| `/data/.memoh/skills/` | Built-in skills. These are reset on workspace start. |

A skill's name is its identity. If the same name exists in more than one place, only one copy is used, and your own folder takes priority. A session can load up to 5 skills at once, each up to 64 KiB.
:::
