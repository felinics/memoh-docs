# 搜索服务商

给 Bot 接 **Search Provider** 后，它能在对话里**实时**查网，用搜索引擎 API 当工具。

## 在做什么

每个 Search Provider 是某一家的搜索 API（如 Brave、Google）。配好并绑到 Bot 后，需要新鲜事实时由模型去调。

## 支持哪些

在 **服务商** 页的 **搜索引擎** 标签里配置搜索引擎。支持的引擎：

| 引擎 | 说明 |
|------|------|
| **Brave** | 隐私和性能都好，最推荐 |
| **Bing** | 覆盖面大 |
| **Google** | 传统网页搜 |
| **Tavily** | 偏 AI 研究向 |
| **SearXNG** | 自建聚合，支持自定义 HTTP Header |
| **DuckDuckGo** | 偏隐私 |
| **DeepSeek** | DeepSeek 的搜索 API，填 DeepSeek API Key；接口地址默认 `https://api.deepseek.com/v1/tools/search` |
| 其它 | 如搜狗、Serper、Jina、Exa、Bocha、Yandex 等 |

## 建一个

所有支持的引擎都已列在 **搜索** 下，配置前处于关闭状态。

1. 侧栏打开 **服务商**，切到 **搜索引擎** 标签。
2. 点要用的引擎。
3. 填 **API Key**；有的引擎还要 **Base URL** 等设置（如 SearXNG 的实例地址）。
4. 打开 **启用** 并保存。

改配置：在列表里选中服务商，到同一个表单里改。删除：用表单里的 **删除** 按钮。

### SearXNG 自定义 Header {#searxng-headers}

SearXNG 实例放在需要鉴权的代理后面时，在 **HTTP headers** 里加请求头：点 **添加 Header**，填 Header 名称和值（如 `Authorization` 和 `Bearer <token>`）。Memoh 每次向该实例发搜索请求都会带上这些 Header。

## 绑到 Bot

1. **Bots** → Bot
2. **General**
3. **Search Provider** 下拉选中
4. 保存

## Bot 怎么用

用户的问题需要较新的公开信息时，Bot 会自动调用绑定的 **Search Provider**，再把搜索结果综合成回答。
