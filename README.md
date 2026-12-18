<div align="center">

<img src="icons/folio/128.png" width="84" height="84" alt="Wordlight Logo" />

# Wordlight

**看懂英文视频，不止字面。**

本地优先的开源 Chrome 英语学习与沉浸双语扩展：<br/>
YouTube 电影双语字幕 · 悬停即查与句末暂停 · 模型实时语境精讲 · DeepSeek 上下文精译 · 豆包一键「听中文」 · 网页沉浸双语

<p>
  <a href="https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/latest">
    <img src="https://img.shields.io/github/v/release/HFUT-zhengjiahao/wordlight-extension?label=Release&color=4f46e5&style=flat-square" alt="Latest Release" />
  </a>
  <a href="https://github.com/HFUT-zhengjiahao/wordlight-extension/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/HFUT-zhengjiahao/wordlight-extension/ci.yml?label=CI&style=flat-square" alt="CI Status" />
  </a>
  <img src="https://img.shields.io/badge/Chrome-MV3%20(120%2B)-0ea5e9?style=flat-square" alt="Chrome MV3" />
  <img src="https://img.shields.io/badge/Privacy-Local%20First-10b981?style=flat-square" alt="Local First" />
  <a href="LICENSE">
    <img src="https://img.shields.io/github/license/HFUT-zhengjiahao/wordlight-extension?style=flat-square&color=64748b" alt="MIT License" />
  </a>
</p>

<p>
  <a href="#-核心亮点">核心亮点</a> ·
  <a href="#-快速安装3-步零门槛">快速安装</a> ·
  <a href="#-版本检测与无损更新">更新机制</a> ·
  <a href="#-快捷键速查">快捷键</a> ·
  <a href="#-可选模型与语音配置">API 配置</a> ·
  <a href="#-隐私与安全">隐私安全</a> ·
  <a href="#-本地开发与一键发版">开发与发版</a>
</p>

<br/>

<img src="docs/assets/hero-preview.jpg" width="100%" alt="Wordlight YouTube 双语字幕与右侧学习栏实景预览" />

</div>

---

## ✨ 核心亮点

<div align="center">
  <img src="docs/assets/features-preview.jpg" width="100%" alt="Wordlight 四大核心场景：模型实时语境精讲、DeepSeek 上下文精译、拖选短语连同语境收藏、全网英文网页沉浸双语" />
</div>

<br/>

| 模块 | 解决什么痛点 | 核心能力 |
| :--- | :--- | :--- |
| **🎬 电影字幕与底置控制栏** | 原生进度条挡字幕、来回拖动易误触暂停 | 独立底置播放栏（进度条、画质、倍速、音轨、章节、剧场/全屏）；中文字幕不可误触暂停；支持 5 组电影字幕配色与字号/位置实时预览 |
| **🔍 悬停即查 & 句末自动暂停** | 查一个词就要手忙脚乱按空格暂停 | 鼠标悬停英文单词秒出离线 **ECDICT** 音标与释义；当前句播完后自动暂停，移开鼠标自然续播 |
| **⚡ 模型实时语境精讲** | 静态词典只给泛泛义项，不知道在当前句怎么讲 | 点击单词自动拼合跨行断句，调用模型**现场流式生成**本句精准义、地道语块与语法作用（如天体物理语境下 `collapse → 坍缩`） |
| **🧠 DeepSeek 上下文精译** | 传统机翻逐句割裂、术语前后打架 | 综合**视频主题 + 相邻上下文 + 术语记忆**整批精译；支持逐句对照 / 自然中文 / 口语解说三种风格与一键切换免费机翻 |
| **🎧 豆包一键「听中文」** | 硬核英文专业课长达一小时，一直盯字幕太累 | 接入**豆包语音合成大模型 3.0**（未配置时自动回退免费中文语音），播放配音时自动压低原声、停读平滑恢复 |
| **🌿 拖选短语 & 生词花园** | 孤立背单词容易忘，脱离语境记不住搭配 | 字幕上直接拖选整组短语查地道释义；收藏时连同**原句、译文、来源视频与跳转时间点**一起留存，支持间隔复习与 Anki TSV / JSON 导入导出 |
| **🌐 网页沉浸双语** | 不止看视频，日常读外文文档 / 论文也想随时双语 | 默认静默零负担；任意外语网页按 `Option + S` 悬停译单段、`Option + A` 整页双语对照，免费通道自动容灾，亦可切换模型精译 |
| **🎨 现代设置中心与主题** | 扩展配置零散难找、深浅色割裂 | 独立侧栏设置中心，支持浅色 / 深色与 5 套协调配色方案，桌面端按 `/` 即可全局快捷键搜索设置项 |

---

## 🚀 快速安装（3 步零门槛）

> **无需安装 Node.js 或任何构建工具**，直接下载打包好的干净运行包即可使用。

1. **下载最新版运行包**  
   前往右侧 [**Releases**](https://github.com/HFUT-zhengjiahao/wordlight-extension/releases/latest) 页面，下载最新版 **`Wordlight-vX.Y.Z.zip`** 并解压，得到 `Wordlight` 文件夹（文件夹内直接包含 `manifest.json`）。

2. **加载到 Chrome / Edge / Arc 等 Chromium 浏览器**  
   在地址栏打开扩展管理页：
   ```text
   chrome://extensions
   ```
   开启右上角 **「开发者模式」** → 点击左上角 **「加载已解压的扩展程序」** → 选择刚解压的 **`Wordlight`** 文件夹。

3. **开始使用**  
   将浏览器工具栏中的 **Wordlight** 图标固定，打开任意带英文字幕的 YouTube 视频页即可开始学习（安装前已打开的标签页请先刷新一次）；在任意英文网页按 `Option + A`（Windows 为 `Alt + A`）即可开启沉浸双语阅读。

---

## 🔄 版本检测与无损更新

Wordlight 采用**「推送提醒 + 由你自主决定」**的开源更新机制——不会在后台偷偷替换代码，每次新版本都能先看清改了什么再决定要不要升级。

### 你会如何收到更新提醒？
- 后台每 **12 小时**轻量核对一次 GitHub Latest Release（也可随时在 **「设置 → 关于 → 检查更新」** 手动立即核对）。
- 当仓库发布新版本时：
  1. 浏览器右上角 Wordlight 图标自动亮起 **`NEW`** 角标；
  2. 扩展弹窗与设置中心顶部会出现更新卡片，直接展示**新版本号与本次核心改动摘要**；
  3. 你可以点击 **「查看与下载」** 升级，也可以点击 **「暂不更新」** 忽略当前版本（后续发布更新的版本时才会再次提醒）。

### 3 步无损升级（数据绝不丢失）
1. 在提醒卡片点击下载最新 `Wordlight-vX.Y.Z.zip` 并解压；
2. 将解压后的文件**覆盖**到你之前加载的 `Wordlight` 文件夹中；
3. 打开 `chrome://extensions`，点击 Wordlight 卡片右下角的 **刷新图标（↻）** 即可完成升级。

> [!TIP]
> **生词本、偏好设置、样式配置与 API Key 均独立保存在本机浏览器的 `chrome.storage` 中**，覆盖文件夹刷新扩展完全不会丢失任何个人数据。建议平时也可在生词本页定期导出 JSON 备份。

---

## ⌨️ 快捷键速查

### YouTube 视频精听
| 快捷键 | 功能说明 |
| :---: | :--- |
| **`A`** / **`D`** | 跳到上一句 / 下一句 |
| **`S`** | 从头重听当前句 |
| **`W`** | 播放 / 暂停 |
| **`Q`** | 开关「句末自动暂停」 |
| **`L`** | 开关「当前句单句循环」 |
| **长按 `→`** | 临时 2× 倍速快进，松手恢复原速 |
| **`1` / `2` / `3`** | 快速切换常用倍速（可在播放设置中开启） |

### 全网英文网页沉浸双语
| macOS | Windows / Linux | 功能说明 |
| :---: | :---: | :--- |
| **`Option + S`** | **`Alt + S`** | 翻译 / 还原鼠标悬停所在的**单个段落** |
| **`Option + A`** | **`Alt + A`** | 翻译 / 还原**当前整个网页** |

---

## 🔑 可选模型与语音配置

Wordlight 坚持 **离线核心零门槛 + 在线能力自带密钥（BYOK）**，你可以按需启用：

| 功能级别 | 是否需要 API Key | 包含能力 |
| :--- | :---: | :--- |
| **开箱即用（免费）** | **不需要** | YouTube 双语字幕、离线 ECDICT 悬停查词、拖选短语、底置播放控制栏、全部快捷键、生词花园与复习、免费网页双语翻译、免费中文朗读 |
| **模型精译与语境精讲** | 按需自填 | 支持 **DeepSeek** 或任意 **OpenAI 兼容接口**（含本地 Ollama / LM Studio）。在弹窗 →「AI 翻译」填入自己的 Key，点击「测试连接」并保存即可 |
| **豆包高品质「听中文」** | 按需自填 | 支持火山引擎 **豆包语音合成大模型 3.0**。在弹窗 →「听中文」选择豆包并填入自己的语音 API Key；合成异常时自动回退免费语音 |

---

## 🔒 隐私与安全

- **零内置密钥**：本仓库代码与发布的 `.zip` 运行包不包含任何个人或共享 API Key。
- **本地优先存储**：你的生词本、学习进度、外观偏好与个人 API Key 仅保存在当前 Chrome 浏览器的本地扩展存储中，绝不会上传至任何第三方收集服务器。
- **最小权限原则**：仅向你主动启用的目标直连发请求（YouTube 字幕、离线/在线词典、你填写的模型与语音接口，以及只读的 GitHub Releases 版本检查接口），无任何广告、埋点或遥测代码。

---

## 🛠️ 本地开发与一键发版

本项目采用**零第三方构建依赖**架构，仅需 **Node.js 18+**，从 `src/` 单一源码模块编译输出全部扩展产物：

```bash
# 1. 从 src/ 编译生成全部扩展 JS/CSS 产物并做语法检查
npm run build

# 2. 运行完整单元测试套件（255+ 项测试）
npm test

# 3. 打包干净的 Chrome 可加载目录 dist/（剔除源码、测试与文档）
npm run package

# 4. 一次性执行打包 + 全量测试（CI 同步执行）
npm run check
```

### 目录结构
```text
wordlight-extension/
├── .github/workflows/      # CI 自动验证 & Tag 触发自动打包发布 GitHub Release
├── src/
│   ├── entries/            # background / content / page-translate / app / popup 入口模板
│   ├── shared/             # 共享核心：模型客户端、语境翻译、网页翻译、生词辅助、版本检查器
│   ├── player/             # YouTube 播放器交互、底置控制栏、双语字幕、中文配音同步
│   ├── immersive/          # 全网网页沉浸双语渲染与样式引擎
│   ├── app/                # 设置中心、生词花园、更新提醒组件
│   └── styles/             # 浅/深双色与主题样式模块
├── scripts/
│   ├── build.cjs           # 零依赖模块化构建脚本
│   ├── package-dist.cjs    # 产出干净的 dist/ 扩展运行包
│   └── release.cjs         # 一键升版本、跑测试、打 Tag 发版脚本
├── tests/                  # Node 原生测试套件
└── manifest.json           # Chrome Manifest V3 清单
```

### 维护者一键发版（自动推送更新给所有老用户）

每次完成新功能或修复并提交到 `main` 后，只需执行一条命令：

```bash
# 自动同步 manifest.json 与 package.json 版本号 -> 跑全量构建与测试 -> 提交并打 Tag 推送
npm run release -- 1.0.1 --push
```

推送标签后，GitHub Actions（[`.github/workflows/release.yml`](.github/workflows/release.yml)）会自动：
1. 校验 `manifest.json`、`package.json` 与 Tag 版本号完全一致；
2. 运行 `npm run check`（全量构建 + 255 项测试）；
3. 将干净的 `dist/` 打包为 **`Wordlight-v1.0.1.zip`**（含 SHA-256 校验文件）并自动发布 GitHub Release；
4. 所有已安装旧版 Wordlight 的用户会在下次检查更新时自动看到 **`v1.0.1`** 新版本提示与更新日志，自主选择是否更新。

---

## 📄 开源协议与致谢

- 本项目基于 [**MIT License**](LICENSE) 开源。
- 内置离线英汉词典数据基于开源项目 **ECDICT**，第三方声明详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- 更多详细功能说明与历史演进可查阅 [安装与使用.md](安装与使用.md) 及 `docs/` 目录。
