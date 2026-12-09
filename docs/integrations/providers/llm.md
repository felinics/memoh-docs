# Providers And Models

To use Memoh effectively, you usually configure:

- one or more **providers** that define how Memoh talks to upstream APIs
- one or more **models** under those providers
- optional **speech providers** if you want text-to-speech
- optional **transcription providers** if you want speech-to-text

Chat and embedding providers/models are managed from the **Models** tab of the **Providers** page in the app. Speech models are managed from the **Speech** settings page, and transcription models are managed from the Transcription settings page.

## Provider Basics

A **provider** stores connection information for one upstream service, such as:

- the API protocol (`client_type`)
- the base URL if the protocol needs one
- credentials such as an API key or OAuth token

Typical examples include OpenAI-compatible endpoints, Anthropic, Google Gemini, OpenAI Codex, GitHub Copilot, and OpenCode Go.

### Creating A Provider

Open **Providers** from the settings sidebar. The **Models** tab is a searchable provider gallery, 20 cards per page, in three groups:

- **Configured**: providers you have already set up, always listed first.
- **Subscriptions**: services you sign into with a plan you already pay for: OpenAI Codex, GitHub Copilot, and OpenCode Go.
- **Other LLM providers**: 180+ API providers and self-hosted gateways (Ollama, LM Studio, New API, Azure OpenAI, and more). Most of them come from the [models.dev](https://models.dev) catalog.

To add a provider from the gallery:

1. Click its card. For a provider listed on models.dev, the detail view previews the catalog's models before anything is created.
2. Fill in the API key, plus the base URL where the card needs one (for example Azure OpenAI or Cloudflare Workers AI).
3. Save or enable the provider. Memoh creates it and imports the catalog's models, all disabled; enable the ones you want (see Enabling Models below).

Note that **Zhipu AI** (`open.bigmodel.cn`, mainland-China accounts) and **Z.AI GLM** (`api.z.ai`, international accounts) are separate cards with separate API-key namespaces, so pick the one matching where your key was issued.

The **Add** button in the page header opens the **Add Provider** dialog. Pick a **Preset** (subscriptions are listed first), or **Custom Provider** to set the client type and base URL yourself. With **Auto Import Models** on, Memoh fetches the provider's model list right after creating it.

Common fields:

| Field | Description |
|-------|-------------|
| **Name** | Friendly display name, such as `OpenAI` or `Copilot`. |
| **Client Type** | API protocol used by this provider. |
| **Base URL** | Root API endpoint, when required by the selected client type. |
| **API Key** | Token-based authentication, when the client type uses direct credentials. |

### Client Types

Memoh currently supports these client types:

| Client Type | Typical Use |
|-------------|-------------|
| `openai-responses` | OpenAI Responses API style providers |
| `openai-completions` | OpenAI Chat Completions compatible providers |
| `anthropic-messages` | Anthropic Messages API |
| `google-generative-ai` | Google Gemini API |
| `openai-codex` | OpenAI Codex / ChatGPT-backed coding workflow with OAuth |
| `github-copilot` | GitHub Copilot with device OAuth |
| `opencode-go` | OpenCode Go subscription; each model goes over the protocol Go serves it on |
| `edge-speech` | Speech provider type for Microsoft Edge Read Aloud |
| `openai-speech` | OpenAI-compatible text-to-speech providers |
| `openai-transcription` | OpenAI-compatible speech-to-text providers |
| `openrouter-speech` | OpenRouter speech providers |
| `openrouter-transcription` | OpenRouter transcription providers |
| `elevenlabs-speech` | ElevenLabs speech providers |
| `elevenlabs-transcription` | ElevenLabs transcription providers |
| `deepgram-speech` | Deepgram speech providers |
| `deepgram-transcription` | Deepgram transcription providers |
| `minimax-speech` | MiniMax speech providers |
| `volcengine-speech` | Volcengine speech providers |
| `alibabacloud-speech` | Alibaba Cloud speech providers |
| `microsoft-speech` | Microsoft speech providers |
| `google-transcription` | Google transcription providers |

Speech and transcription client types are for audio workflows, not for chat. Configure speech through the **Speech** settings page and transcription through the Transcription settings page. Exact model and voice availability depends on the configured provider template and upstream account.

## OAuth-Based Providers

Most provider types use a normal API key. Two notable exceptions are `openai-codex` and `github-copilot`. Both authenticate with **device authorization** through the same flow, and neither shows an API key field:

1. Create and **save** the provider first. Authorization is only available from the saved provider's details panel.
2. In the **Account** section, click **Connect**. Memoh shows a verification URL and a one-time user code with an expiry countdown.
3. Click **Copy & Open**, enter the code on the provider's verification page, and Memoh completes authorization automatically.

> Only enter the code on the displayed verification URL.

The connected account is shown on the provider afterwards, and **Revoke** disconnects it.

### OpenAI Codex

- Uses the `openai-codex` client type; the bundled template points at `https://chatgpt.com/backend-api`
- Signs in with your ChatGPT account

This is a good fit when you want Codex-style model access for coding-oriented workflows.

### GitHub Copilot

- Uses the `github-copilot` client type
- Signs in with your GitHub account

GitHub Copilot is especially useful if you already have access to Copilot-backed chat and embedding models and want to reuse that access from Memoh.

::: warning Upgrade note
Copilot credentials used to be stored per user. They are now a single provider-level credential, the same as Codex. After upgrading an existing deployment, re-authorize the Copilot provider once.
:::

### Managed Model Catalogs

For both OAuth providers, the model list is a **managed catalog** fetched live from the upstream service (Codex has no static model list at all; it always reflects what your ChatGPT account can use):

- The catalog syncs automatically after device authorization, and you can re-import at any time.
- Models that disappear from the upstream catalog are marked unavailable rather than deleted.
- Re-importing is an upsert: newly discovered capabilities are filled in without overwriting your own model configuration.

## OpenCode Go {#opencode-go}

OpenCode Go is the third subscription. It uses an API key instead of device authorization:

1. On the **Models** tab, click **OpenCode Go** under **Subscriptions**.
2. Enter your OpenCode Go API key. The base URL is `https://opencode.ai/zen/go/v1`.
3. Save the provider. Its models are imported from the models.dev catalog, disabled; enable the ones you want.

Memoh sends each Go model over the protocol OpenCode documents for it (Chat Completions, Responses, or Anthropic Messages), so one provider covers all of them. Each model's reasoning controls come from the catalog. A model that declares none reasons on its own and shows no reasoning control in chat.

## Importing Models

After creating a provider, you can import or add models under it. The model list on the provider's detail page has one button for this: **Import Models** while the provider has no models, **Refresh Models** once it has some.

For a provider created from the models.dev catalog, the dialog asks where to read models from:

- **Import from the models.dev catalog** (default): adds the catalog models you do not have yet and updates the specs (context window, output limit, reasoning levels) of the ones you do.
- **List the provider's endpoint**: asks the provider's own API, for models the catalog does not list.

Either way, new models start disabled, and existing models keep their enabled state and your own settings. For OpenAI Codex and GitHub Copilot, **Refresh Models** fetches what your account can use now and removes unavailable models from model pickers.

The Memoh server fetches and caches the models.dev catalog itself; browsers never contact models.dev. If a refresh fails, Memoh uses the cached catalog and tells you so. On a server without internet access, an operator can point `[model_catalog] url` in the server config at a mirror.

You can also add models manually when you already know the upstream model ID. Codex and Copilot are the exception: their model lists are managed upstream.

### Enabling Models

Each model row on the provider detail page has an **enable switch**. Disabled models stay visible there for re-enabling, but they disappear from every model picker (bot settings, chat, embedding, and so on).

The defaults differ by how the model was created:

- Models you add **manually** start enabled.
- Models created by **bulk import** start **disabled**, so importing a large catalog does not flood every picker. Enable the ones you actually want to expose.

## Provider Errors In Chat {#provider-errors}

When a provider rejects or fails a request, the error card in chat shows the provider's own error message under **Details**, and **Copy** copies it together with the request ID for troubleshooting. Errors that come from the provider account, such as rejected credentials or **Provider balance is exhausted** when the account has no balance or quota left, also get a **Provider settings** button that opens the **Providers** page.

## Model Types

Memoh distinguishes four model types:

| Type | Purpose |
|------|---------|
| `chat` | Main LLMs for conversation, tool use, reasoning, and image generation |
| `embedding` | Vector models for memory and retrieval |
| `speech` | Text-to-speech models used by TTS providers |
| `transcription` | Speech-to-text models used by transcription providers |

Important distinction:

- The **Models** tab is primarily where you manage `chat` and `embedding` models.
- `speech` models are exposed through the **Speech** settings page.
- `transcription` models are exposed through the Transcription settings page.

## Chat Model Configuration

When adding or editing a chat model, the main fields are:

| Field | Description |
|-------|-------------|
| **Model ID** | Exact upstream identifier, such as `gpt-4o` or `claude-sonnet-4.6`. |
| **Display Name** | Friendly name shown in the UI. |
| **Description** | Optional free text shown as a tooltip in model lists and searchable in model pickers. |
| **Input** / **Output** | Modalities the model accepts and produces: Text, Image, Audio, Video, PDF. Image input lets the model see images; image output lets it generate them. |
| **Capabilities** | **Tool calling**, **Structured output**, and **Reasoning**. |
| **Context Window** | Maximum context budget for the model. |
| **Max Output Tokens** | Optional output-token limit for the model. |

Models imported from a catalog arrive with these fields filled in.

### Reasoning Settings {#reasoning-settings}

When **Reasoning** is on, these settings describe how the model can be steered:

- **Supported efforts**: the levels chat can offer, from `minimal`, `low`, `medium`, `high`, and `xhigh` up to `max`. Chat only offers the levels the model declares.
- **Reasoning can be switched on and off**: whether chat shows an on/off control for the model.
- **Request shape**: effort level, token budget, switch only, or adaptive. **Automatic** picks one from the model.
- **Reasoning budget range**: minimum and maximum thinking tokens for budget-based models.
- **Reasoning by default** and **Default effort**: what applies when the model is first picked; after that the chat or bot setting is used.

A model with reasoning on but no efforts and no switch always reasons, and chat shows no reasoning control for it.

### `context_window`

`context_window` is important because Memoh uses it to:

- calculate session context usage in the app
- power `/status` output
- decide when a session is approaching its prompt limit
- guide [Context Compaction](../../guides/compaction.md)

If you leave `context_window` empty, the model can still be used, but Memoh cannot show an exact usage percentage for that model.

### Image Generation Models

Memoh now lets you assign an **Image Generation Model** to a bot. This model must be a chat model whose **Output** includes **Image**.

That keeps image generation separate from your default chat model when needed.

## Embedding Models

Embedding models are used for semantic indexing and retrieval.

The required field is:

| Field | Description |
|-------|-------------|
| **Dimensions** | Vector size for the embedding output, such as `1536`. |

Use embedding models with memory providers or any feature that relies on vector search.

## Speech And Transcription Models

Speech models are managed from the **Speech** settings page, not from the standard chat provider flow.

Current speech provider categories include:

- Edge via `edge-speech`
- OpenAI-compatible via `openai-speech`
- OpenRouter via `openrouter-speech`
- ElevenLabs via `elevenlabs-speech`
- Deepgram via `deepgram-speech`
- MiniMax via `minimax-speech`
- Volcengine via `volcengine-speech`
- Alibaba Cloud via `alibabacloud-speech`
- Microsoft via `microsoft-speech`

Transcription models are managed from the Transcription settings page. Current transcription provider categories include:

- OpenAI-compatible via `openai-transcription`
- OpenRouter via `openrouter-transcription`
- ElevenLabs via `elevenlabs-transcription`
- Deepgram via `deepgram-transcription`
- Google via `google-transcription`

This separation matters because audio models have provider-specific voice, format, speed, pitch, language, and recognition settings that do not apply to chat or embedding models.

## Recommended Mental Model

For most bots, think in terms of parallel model roles:

- **Chat model** for normal conversations
- **Embedding model** for memory search
- **Speech / transcription / image models** for side capabilities such as TTS, speech-to-text, and image generation

You do not need to force one model to do everything.

## Next Steps

- To assign chat, image, memory, and TTS settings to a bot, see [Bot Management](../../guides/working-with-bots.md).
- To configure speech providers and speech models, see the **Speech** settings page.
- To configure speech-to-text, open the Transcription settings page in the app.
