# 模型服务商与模型

日常用 Memoh，多半要配好：

- 一个或多个 **模型服务商**（怎么连上游 API）
- 其下的 **模型**
- 若要朗读，再配 **语音合成**（见 **语音合成** 设置页）
- 若要把语音转文字，再配 **语音转写**

聊天与 embedding 在 **服务商** 页的 **模型** 标签里管理；语音合成模型在 TTS 流程里单走，语音转写模型在 Transcription 设置页管理。

## 模型服务商基础

**模型服务商**里存的是某一类上游的连法，例如：

- 协议（`client_type`）
- 需要时的 base URL
- API Key 或 OAuth 等凭据

常见有 OpenAI 兼容站、Anthropic、Google、Codex、GitHub Copilot、OpenCode Go 等。

### 新建模型服务商

在设置侧栏打开 **服务商**。**模型** 标签是一个可搜索的服务商列表，每页 20 张卡片，分三组：

- **已配置**：你已经配好的服务商，始终排在最前。
- **订阅**：用你已付费的账号登录的服务：OpenAI Codex、GitHub Copilot 和 OpenCode Go。
- **其他 LLM 服务商**：180 多个 API 服务商和自建网关（Ollama、LM Studio、New API、Azure OpenAI 等），大部分来自 [models.dev](https://models.dev) 目录。

从列表添加服务商：

1. 点它的卡片。models.dev 收录的服务商会先在详情里预览目录中的模型，这时还没有创建任何东西。
2. 填 API 密钥；卡片需要时再填接口地址（如 Azure OpenAI、Cloudflare Workers AI）。
3. 保存或启用。Memoh 创建服务商，并把目录里的模型以停用状态全部导入，要用哪个再开哪个（见下文「模型启用开关」）。

注意 **Zhipu AI**（`open.bigmodel.cn`，国内账号）和 **Z.AI GLM**（`api.z.ai`，国际账号）是两张卡片、两套 key 体系，按你的 key 是哪边发的来选。

页头的 **添加** 按钮打开 **添加服务商** 对话框：可以选一个 **预设**（订阅排在最前），也可以选 **自定义服务商**，自己定客户端类型和接口地址。开着 **自动导入模型** 时，创建后会立刻从服务商拉取模型列表。

常用字段：

| 字段 | 说明 |
|------|------|
| **Name** | 展示名，如 `OpenAI`。 |
| **Client Type** | 本模型服务商用的协议。 |
| **Base URL** | 部分协议必填的根地址。 |
| **API Key** | 走密钥时填。 |

### 客户端类型

| Client Type | 常见用途 |
|-------------|----------|
| `openai-responses` | OpenAI Responses 风格 |
| `openai-completions` | Chat Completions 兼容 |
| `anthropic-messages` | Anthropic Messages |
| `google-generative-ai` | Google Gemini |
| `openai-codex` | Codex / ChatGPT 那套，OAuth |
| `github-copilot` | Copilot，设备码 OAuth |
| `opencode-go` | OpenCode Go 订阅，每个模型走 Go 为它提供的协议 |
| `edge-speech` | Edge 朗读 |
| `openai-speech` | OpenAI 兼容语音合成 |
| `openai-transcription` | OpenAI 兼容语音转写 |
| `openrouter-speech` | OpenRouter 语音合成 |
| `openrouter-transcription` | OpenRouter 语音转写 |
| `elevenlabs-speech` | ElevenLabs 语音合成 |
| `elevenlabs-transcription` | ElevenLabs 语音转写 |
| `deepgram-speech` | Deepgram 语音合成 |
| `deepgram-transcription` | Deepgram 语音转写 |
| `minimax-speech` | MiniMax 语音合成 |
| `volcengine-speech` | 火山引擎语音合成 |
| `alibabacloud-speech` | 阿里云语音合成 |
| `microsoft-speech` | Microsoft 语音合成 |
| `google-transcription` | Google 语音转写 |

语音合成与语音转写类型不能当主聊天用。语音合成走 **语音合成** 设置页，语音转写走 Transcription 设置页。具体模型、音色和语言取决于 provider 模板与上游账号。

## 走 OAuth 的模型服务商

多数类型用普通 API Key。`openai-codex` 和 `github-copilot` 例外：两个都走**设备码授权**，同一套流程，都没有 API Key 输入框：

1. 先建好并**保存**模型服务商。授权入口只在已保存模型服务商的详情面板里。
2. **Account** 区点 **Connect**，界面给出验证 URL、一次性用户码和过期倒计时。
3. 点 **Copy & Open**，去验证页输码，Memoh 自动完成收尾。

> 一次性码只在显示的官方验证 URL 上输。

连上后模型服务商上会显示当前账号，**Revoke** 断开。

### OpenAI Codex

- 类型 `openai-codex`，模板指向 `https://chatgpt.com/backend-api`
- 用 ChatGPT 账号登录

偏写代码、走 Codex 那套时合适。

### GitHub Copilot

- 类型 `github-copilot`
- 用 GitHub 账号登录

你本来就有 Copilot 时，可复用进 Memoh。

::: warning 升级提醒
Copilot 凭据以前按用户存，现在和 Codex 一样是模型服务商级的一份。老部署升级后要把 Copilot 模型服务商**重新授权一次**。
:::

### 托管模型目录

两个 OAuth 模型服务商的模型列表都是**托管目录**，从上游实时拉取（Codex 干脆没有静态清单，永远反映你 ChatGPT 账号实际能用什么）：

- 设备授权完成后目录自动同步，之后也可以随时重新导入。
- 上游目录里消失的模型标记为不可用，不会被删。
- 重复导入是增量合并：补上新发现的能力，不覆盖你自己的模型配置。

## OpenCode Go {#opencode-go}

OpenCode Go 是第三个订阅。它用 API 密钥，不走设备码授权：

1. 在 **模型** 标签的 **订阅** 分组里点 **OpenCode Go**。
2. 填 OpenCode Go 的 API 密钥。接口地址是 `https://opencode.ai/zen/go/v1`。
3. 保存。模型从 models.dev 目录导入，默认停用，要用哪个开哪个。

Memoh 按 OpenCode 为每个模型标明的协议（Chat Completions、Responses 或 Anthropic Messages）发请求，所以一个服务商就能覆盖 Go 的全部模型。每个模型的推理控制取自目录；目录没声明控制的模型会自行推理，聊天里不显示推理控制。

## 导入模型

建完模型服务商后，可以在它下面导入或手动添加模型。服务商详情页的模型列表上有一个按钮：还没有模型时是 **导入模型**，已有模型后是 **刷新模型**。

来自 models.dev 目录的服务商，弹窗会让你选模型从哪里来：

- **从 models.dev 目录导入**（默认）：添加你还没有的目录模型，并更新已有模型的参数（上下文窗口、输出上限、推理档位）。
- **从服务商接口拉取**：直接问服务商自己的 API，适合目录里没收录的模型。

两种方式下新模型都默认停用，已有模型的启用状态和你自己的设置都会保留。OpenAI Codex 和 GitHub Copilot 的 **刷新模型** 会拉取账号当前能用的模型，并把已不可用的模型从模型选择器里移除。

models.dev 目录由 Memoh 服务端拉取并缓存，浏览器不会直接访问 models.dev。刷新失败时，Memoh 使用缓存的目录并提示你。服务端无法联网时，运维可以在服务端配置里把 `[model_catalog] url` 指向一个镜像。

已知上游模型 ID 时，也可以手动添加。Codex 和 Copilot 例外：它们的模型列表由上游托管。

### 模型启用开关

模型服务商详情页里每个模型一行，各带**启用开关**。禁用的模型仍留在这页方便再开，但会从所有模型选择器（Bot 设置、聊天、embedding 等）里消失。

默认值看模型怎么来的：

- **手动**添加的模型默认启用。
- **批量导入**的模型默认**禁用**，这样导一大目录不至于把每个选择器刷爆，要用哪个自己开哪个。

## 聊天里的服务商报错 {#provider-errors}

服务商拒绝或处理失败时，聊天里的报错卡片会在 **详情** 下显示服务商原始的报错信息，**复制** 会连同请求 ID 一起复制，方便排查。来自服务商账号的问题，例如凭据被拒，或账号余额、额度用完时的 **模型服务商余额不足**，卡片上还有 **模型服务设置** 按钮，直接打开 **服务商** 页。

## 模型类型

| 类型 | 用途 |
|------|------|
| `chat` | 对话、工具、推理、文生图等 |
| `embedding` | 向量化、记忆检索 |
| `speech` | 朗读，挂在 TTS |
| `transcription` | 语音转文字，挂在 Transcription |

**模型** 标签主要管 chat / embedding；speech 在 **语音合成** 设置页，transcription 在 Transcription 设置页。

## 聊天模型上要注意的项

添加或编辑聊天模型时，主要字段有：

| 字段 | 说明 |
|------|------|
| **模型 ID** | 上游真实 id，如 `gpt-4o`。 |
| **显示名称** | 界面展示名。 |
| **模型说明** | 可选说明文字，模型列表里悬停可见，选择器里还能按它搜。 |
| **输入** / **输出** | 模型接受和产出的模态：文本、图片、音频、视频、PDF。输入含图片表示能看图，输出含图片表示能出图。 |
| **能力** | **工具调用**、**结构化输出**、**推理**。 |
| **上下文窗口** | 模型的上下文上限。 |
| **最大输出 Token** | 可选，模型的输出 token 上限。 |

从目录导入的模型会自带这些字段。

### 推理设置 {#reasoning-settings}

打开 **推理** 后，下面这些设置描述怎么控制这个模型：

- **支持的推理强度**：聊天里能选的档位，从 `minimal`、`low`、`medium`、`high`、`xhigh` 到 `max`。聊天只给出模型声明过的档位。
- **可以开关推理**：聊天里是否为这个模型显示开关。
- **请求形式**：强度档位、Token 预算、仅开关或自适应；选 **自动** 时按模型判断。
- **推理预算范围**：按预算推理的模型的最小和最大思考 token。
- **默认推理** 与 **默认强度**：模型第一次被选中时用的设置，之后以聊天或 Bot 的设置为准。

打开了推理、却既没有强度也没有开关的模型会一直推理，聊天里不显示它的推理控制。

### `context_window`

`context_window` 很重要，Memoh 用它来：

- 在网页上算当前会话占了多少上下文
- 驱动 `/status` 等
- 判断是否逼近上限
- 决定何时需要 [会话上下文压缩](../../guides/compaction.md)

不填也能用，但**百分比**会没法精确给。

### 文生图模型

Bot 上可单挂 **Image Generation Model**，须是 **输出** 含 **图片** 的 chat 模型。需要时与默认聊天模型分开。

## Embedding 模型

Embedding 模型用于语义索引与检索。

必填字段：

| 字段 | 说明 |
|------|------|
| **Dimensions** | embedding 输出的向量维数，如 `1536`。 |

配合记忆提供方，或任何依赖向量检索的能力使用。

## 语音合成与转写模型

语音合成在 **语音合成** 设置页 配，不走普通的 chat 服务商流程。当前语音合成类别包括：

- Edge：`edge-speech`
- OpenAI 兼容：`openai-speech`
- OpenRouter：`openrouter-speech`
- ElevenLabs：`elevenlabs-speech`
- Deepgram：`deepgram-speech`
- MiniMax：`minimax-speech`
- 火山引擎：`volcengine-speech`
- 阿里云：`alibabacloud-speech`
- Microsoft：`microsoft-speech`

语音转写在 Transcription 设置页配。当前语音转写类别包括：

- OpenAI 兼容：`openai-transcription`
- OpenRouter：`openrouter-transcription`
- ElevenLabs：`elevenlabs-transcription`
- Deepgram：`deepgram-transcription`
- Google：`google-transcription`

音频模型有 provider 专属的音色、格式、语速、音高、语言和识别设置，和 chat/embedding 不是一路设置。

## 怎么记省事

对多数 Bot，可以分几条线想：

- **Chat**：日常说人话
- **Embedding**：记忆
- **Speech / Transcription / 生图模型**：负责朗读、转写、生图这类外围能力

不必强行一模型全包。

## 接下来

- 给 Bot 绑聊天、生图、记忆、朗读等：[Bot](../../guides/working-with-bots.md)
- 配语音服务商与语音模型：**语音合成** 设置页
- 配语音转文字：打开客户端的 Transcription 设置页
