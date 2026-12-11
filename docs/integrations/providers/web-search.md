# Search Providers

Memoh allows you to connect your Bot to various search engines, enabling it to browse the web for real-time information and external knowledge.

## Concept: Real-Time Knowledge

A **Search Provider** is a connection to a specific search API (like Brave, Google, or Bing). Once configured, it becomes a tool that your Bot can use during conversation.

## Supported Search Engines

Configure your search engines on the **Web Search** tab of the **Providers** page.

| Supported Engines | Notes |
|-------------------|-------|
| **Brave** | Highly recommended for privacy and performance. |
| **Bing** | Microsoft's index; broad global coverage. |
| **Google** | Comprehensive web search. |
| **Tavily** | Designed specifically for AI-powered research. |
| **SearXNG** | Connect to your own self-hosted search aggregator. Supports custom HTTP headers. |
| **DuckDuckGo** | Privacy-focused search. |
| **DeepSeek** | DeepSeek's search API, with a DeepSeek API key. The base URL defaults to `https://api.deepseek.com/v1/tools/search`. |
| **Other Providers**| Sogou, Serper, Jina, Exa, Bocha, Yandex. |

## Configuration Flow

### 1. Setting Up a Search Provider

Every supported engine is already listed under **Search**, turned off until you configure it.

1. Open **Providers** from the sidebar and switch to the **Web Search** tab.
2. Click the engine you want.
3. Fill in its fields:
    - **API Key**: your credentials for that search API.
    - **Base URL** and other engine-specific settings where needed (for example, the instance URL for SearXNG).
4. Turn on **Enable** and save your changes.

### SearXNG Custom Headers {#searxng-headers}

If your SearXNG instance sits behind a proxy that needs authentication, add request headers under **HTTP headers**: click **Add header**, then fill in the header name and value (for example `Authorization` with `Bearer <token>`). Memoh sends these headers with every search request to the instance.

### 2. Managing Providers

- **Edit**: Select a provider in the list and update its configuration in the form.
- **Delete**: Use the **Delete** button in the provider settings form.

## Assigning a Search Provider to a Bot

1. Navigate to the **Bots** page and select your bot.
2. Go to the **General** tab.
3. Find the **Search Provider** dropdown and select the provider you created.
4. Click **Save**.

## Bot Interaction

- When a user's question requires real-time information, the bot will automatically call its assigned **Search Provider**.
- The bot will process the search results to provide a grounded and accurate response.
- Multiple search results can be synthesized to provide a comprehensive answer.
