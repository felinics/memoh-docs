---
url: /zh/integrations/providers/memory/builtin.md
description: Bot 的长期记忆存在哪里，以及如何开启语义搜索。
---

# 记忆提供方

**记忆提供方**决定 Bot 的[记忆](../../../guides/memory.md)存在哪里。**内置**提供方不用任何配置，负责：

* 自动从对话中保存记忆
* 聊天时想起相关的记忆
* 手动添加和编辑记忆
* 压缩和重建

Bot 也可以在工作区里以 Markdown 形式读取自己的记忆（`MEMORY.md` 加上 `memory/` 文件夹）。

## 设置

1. 打开 **Memory Providers**，选择 **Add Memory Provider**。起个名字，类型选 `builtin`。
2. 可选：从你的某个[模型服务商](../llm.md)里选一个 **Embedding Model**，开启**语义搜索**（按意思查找记忆，而不只是匹配字词）。留空则只用结构化召回。
3. 在 Bot 的 **General** 标签页，在 **Memory Provider** 里选中这个提供方，然后 **Save**。

之后如果更换嵌入模型，在 Bot 的 **Memory** 标签页选择 **Rebuild** 重新索引。

## 日常使用

指定提供方后，在 Bot 的 **Memory** 标签页管理记忆，或者直接开口。见[记忆](../../../guides/memory.md)。
