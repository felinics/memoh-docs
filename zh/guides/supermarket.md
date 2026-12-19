---
url: /zh/guides/supermarket.md
description: 一步安装打包好的能力，包括技能、工具，以及与 GitHub、Notion、Gmail 等服务的连接。
---

# 应用与 Supermarket

**Supermarket** 是 Memoh 的应用目录。一个**应用**打包了某项能力所需的一切，装一次就好：

* **技能**：怎么干活
* **依赖**：装进工作区的工具
* **连接器**：GitHub、Notion、Gmail 等服务的登录授权

## 开口安装

```text
在 Supermarket 里找一个能配合 Notion 用的应用，装上。
```

```text
有哪些处理邮件的应用？比较一下排名前两个的。
```

Bot 会找到应用，给你看要安装哪些内容，并等你批准。如果应用需要登录，它会给你一个授权链接。打开链接完成登录，再告诉 Bot 继续。

::: warning 不要把密钥粘贴到聊天里
如果应用需要 API Key，Bot 会发给你一个链接，让你在 **Settings** 里填写。不要把密钥或 token 粘贴到对话里。
:::

## 在应用里安装

1. 在侧边栏打开 **Supermarket**，浏览或搜索。
2. 打开一个应用，选择 **Install to Bot**。
3. 选择 Bot，填好必填设置，确认。

工作区需要处于运行中。安装中断了可以**继续**。

## 管理已安装的应用

Bot 的 **Apps** 标签页列出每个应用及其各部分的状态。

| 连接器状态 | 怎么做 |
|---|---|
| **Connected** | 不用管。工具已就绪。 |
| **Needs authorization** / **Waiting for authorization** | 选择 **Authorize**，完成登录。 |
| **Authorization required** / **Authorization failed** | 选择 **Reauthorize**。 |
| **Disabled** | 需要时重新开启。 |

其他操作：**Check for updates**、**Update**、**Remove**，启用或停用某个连接，以及 **Disconnect**。断开连接会同时删除保存的登录信息。

或者直接说：

```text
检查一下我的应用有没有更新，有需要重新授权的就告诉我。
```

## 自己做一个

想发布应用给别人用，提交到 [felinics/supermarket](https://github.com/felinics/supermarket)。
