# 应用市场（Supermarket）

应用市场是 Memoh 内置的应用目录。这里的**应用（App）**是一个打包好的能力单元：一个 App 里可以带若干 **Skill**（可复用的流程说明）、若干**依赖**（要装进 workspace 的工具），以及若干**连接器**（GitHub、Notion 这类第三方服务的绑定）。装的是整个 App，不用再分别找 Skill 或连接器。

在客户端侧边栏打开 **应用市场**：应用按分类陈列，可搜索、按标签筛选。点进详情页能看到应用的说明、组件构成（多少个 Skill、依赖、连接器）、作者、版本、来源 Registry 和链接。

## 安装一个应用

1. 在 **应用市场** 挑一个应用，进入详情页。
2. 点 **安装到 Bot**，选择目标 Bot。
3. 应用声明了环境变量的，先把需要的值填好。
4. 确认安装。

安装和更新需要该 Bot 的 workspace 处于运行状态：Skill 会写进 workspace，依赖装进 workspace，连接器建立绑定。安装过程有进度展示，中断了可以**继续安装**或**恢复安装**。

## 装好之后：Bot 的「应用」标签

Bot 详情页的 **应用** 标签列出已安装的 App，按组件展示状态：

| 组件 | 去向 |
|------|------|
| **Skill** | 写进 workspace 的受管目录 `/data/skills/<registry>/<app>/`，由应用管理——更新、卸载时一起处理，别手动改（见[技能](./skills.md)） |
| **依赖** | 装进该 Bot 的 workspace，并与同 workspace 里需要它们的其他应用共享 |
| **连接器** | 标注**需要授权**、**可选**或**所有 workspace 共享**；点**去授权**完成 OAuth 或填入 API Key（见[连接器](../self-hosted/connectors.md)） |

常用操作：**检查更新**、**更新**、**卸载**。部分组件失败或还没授权时，应用会标成"需要处理"，点开组件列表补齐即可。

## 市场内容从哪来

应用市场的内容来自上游 Registry，默认是 `supermarket.memoh.ai`。自部署实例可以把 `supermarket.base_url` 指向其它可信目录，见 [Server Deploy](../self-hosted/docker.md) 的配置参考。

## 贡献

新的应用可提交到：

- [felinics/supermarket](https://github.com/felinics/supermarket)
