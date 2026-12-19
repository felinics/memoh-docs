---
url: /zh/guides/compaction.md
description: 长对话如何被自动总结，让它始终装得进模型。
---

# 上下文压缩

对话变长后，Memoh 会总结较早的消息，让会话始终装得进模型的上下文窗口。这个功能**默认开启，无需设置**。

* 历史达到上下文窗口的约 **50%** 时，Memoh 会在后台压缩。
* 如果先达到约 **75%**，Memoh 会在下一次回复前压缩。
* 无论哪种情况，历史都会降回约 **40%**。

这只影响单个会话。要清理 Bot 的长期存储，见[记忆](./memory.md)。

## 立即压缩

输入 `/compact`，或在会话状态面板里选择 **Compact Now**。手动压缩会尽可能缩小会话。`/status` 会显示上下文用了多少，这是估算值。

## 会保留什么

* 工具调用和它的结果总是一起保留或一起总结。
* 图片和文件会变成 `[image]` 和 `[file]` 标记。
* 如果总结结果为空、被截断，或者并不比原文短，就会被丢弃。

## 设置

在 Bot 的 **Compaction** 标签页：

| 字段 | 说明 |
|---|---|
| **Compaction Enabled** | 默认开启 |
| **Compaction Threshold** | `0`（默认）使用上面的自动策略。填数字则改为固定的 token 阈值。 |
| **Compaction Ratio** | 仅在固定阈值时使用 |
| **Compaction Model** | 默认使用对话模型 |

标签页里还有每次压缩的日志，包括状态、摘要和 token 用量。

::: warning Codex 模型
OpenAI Codex 模型不能写摘要。如果对话模型是 Codex 模型，请另选一个 **Compaction Model**，否则自动压缩不会运行。
:::

如果压缩报错 `compaction.model_unavailable`，说明模型不存在、已停用、不是对话模型、是 Codex 模型，或者没有已知的上下文窗口。去[模型](../integrations/providers/llm.md)里检查模型设置。
