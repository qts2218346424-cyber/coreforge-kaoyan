<div align="center">

<a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核（本地开源版 · `coreforge-kaoyan`）

**Local-First AI 研学操作系统与 Obsidian 原生双链知识大脑 — 面向 CS 开发者与硬核备考者，100% 本地闭环 · 免登录 · 深度可编程定制**

<p>
  <strong>简体中文</strong> · <a href="README.en.md">English</a>
</p>

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![CI Check](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Docker Ready](https://img.shields.io/badge/Docker-Self--Hosted-2496ED?style=flat-square&logo=docker&logoColor=white)](#方式二docker-一键挂载本地-obsidian-vault-部署)
[![Local-First](https://img.shields.io/badge/Local--First-Zero_Login-6366F1?style=flat-square)](#-开发者与独立用户自定义中心)
[![Cloud Live](https://img.shields.io/badge/Cloud_SaaS-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)

<p>
  <a href="#-官方产品宣传片与实机演示">🎬 宣传视频</a> ·
  <a href="#-硬核内容弹药库--真实数据基线">📊 内容规模</a> ·
  <a href="#-核心画面矩阵">🖼️ 界面矩阵</a> ·
  <a href="#%EF%B8%8F-开发者与独立用户自定义中心">🛠️ 开发者自定义</a> ·
  <a href="#-核心架构设计">🧠 技术架构</a> ·
  <a href="#-快速开始">🚀 快速开始</a> ·
  <a href="#-百校自命题与真题勘误共建">🤝 勘误共建</a>
</p>

<br />

<a href="#-官方产品宣传片与实机演示">
  <img src="docs/screenshots/hero_bento_banner.png" width="100%" alt="CoreForge 研核本地开源版实机概览：指挥驾驶舱、开发者自定义中心、408/高数仿真实验室、Obsidian 3D 热力图谱" />
</a>

<sub>
  <strong>「刷题软件只卖题目，笔记软件只存文本，大模型聊完即忘；CoreForge 把『系统学透 → 交互仿真 → 实弹模考 → 错因闭环 → 双链复利』真正拧成同一条飞轮。」</strong>
</sub>

</div>

> **💡 一句话定位**：拒绝把学习笔记、做题轨迹与复盘记忆锁死在第三方云端 App 中。CoreForge 开源版将你的 **本地 Obsidian `.md` 知识库**、**29 个 408/高数交互式单步仿真实验室**、**历年真题与 1/3/7/15 天 SM-2 错题闭环**，以及 **免付费四级本地 AI 导师引擎** 统一收口于本地磁盘，支持源码、Docker 与桌面端一键跑通，且开放完整的「🛠️ 开发者与独立用户自定义中心」。
>
> 如果你暂不想在本地安装环境，想立即体验完整产品形态，可直接访问官方托管云端版 [**claudexxb.online**](https://claudexxb.online) 点击 **「⚡ 1 秒免注册体验」**（对应云端仓库：[qts2218346424-cyber/coreforge-web](https://github.com/qts2218346424-cyber/coreforge-web)）。

---

## 🎬 官方产品宣传片与实机演示

> 点击下方视觉封面，即可直接观看/下载高清 H.264 完整发布会大片（已针对 Web 播放开启 `faststart` 流式优化）。

<div align="center">
  <a href="docs/media/coreforge_flagship_demo.mp4">
    <img src="docs/media/cover_flagship_16x9.png" width="92%" alt="CoreForge 研核完整旗舰发布会大片封面（点击观看 16:9 完整演示）" />
  </a>
  <p>
    <sub>
      📺 <b><a href="docs/media/coreforge_flagship_demo.mp4">点击播放 / 下载完整旗舰发布会大片（16:9 · 5 分 02 秒 · 720p H.264）</a></b><br />
      完整呈现 <b>四科系统课堂、光学实验台、真题演练、双链笔记串联知识库、AI 追问伴学、萌宠灵动岛</b> 等核心飞轮（部分云端托管能力详见 <a href="https://github.com/qts2218346424-cyber/coreforge-web">coreforge-web</a>）。
    </sub>
  </p>
</div>

<details>
<summary>🎞️ <strong>展开本地开源版实机录屏动图与高清演示视频（<code>127.0.0.1:3001</code> · 八大核心场景）</strong></summary>

<br />

<div align="center">
  <img src="docs/demo.gif" width="92%" alt="CoreForge 研核本地开源版八大核心实机场景演示" />
  <p>
    <sub>📺 <b><a href="docs/demo.mp4">点击下载 / 播放 1280×720 本地开源版实机演示视频 (docs/demo.mp4)</a></b> · 极简驾驶舱 → 开发者自定义 → 双向笔记 → 真题中心 → AVL 实验室 → 3D 热力图谱 → AI 伴学 → 外刊精读</sub>
  </p>
</div>

</details>

---

## 🆕 最新版本亮点（v1.8.0 · 2026-12-14）

- **全端沉浸与电脑大宽屏排版重构**：手机/平板全屏自动隐藏冗余壳层、修复平板答题栏悬空错位；电脑大宽屏首页双栏等高齐平，学科卡片改用 2×2 宽裕布局消除文字挤压；仿真实验支持「小窗 / 标准 / 全屏」三档舒适视窗与 `Esc`/遮罩关闭。
- **分层非真题题库 & 公式乱码自愈**：内置 `mathSanitizer` 自动修复 LaTeX 乱码符号，新增 408 / 数学非真题专项精炼与「全部 / 历年真题 / 非真题专项」筛选，408 章节专项与数学分层精练错题本严格隔离。
- **无界演草纸 & 多用户导师自进化**：演草纸支持原题区批注与掌压/穿透锁死，英语作文 OCR 清洗精准批改，自定义模型与按用户隔离的导师自进化引擎就绪（完整历史见 [更新日志](CHANGELOG.md)）。

---

## 📊 硬核内容弹药库 · 真实数据基线

> 所有数量均统计自前端构建与核心题库源码基线，**拒绝虚标**：

<table>
  <thead>
    <tr>
      <th width="22%">核心维度</th>
      <th width="18%" align="center">真实规模</th>
      <th width="60%">覆盖范围与闭环能力</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>🎓 系统图文交互课堂</strong></td>
      <td align="center"><strong>7 大科目<br />192 节完整课时</strong></td>
      <td>数据结构 <code>33</code> 节 · 计组 <code>26</code> 节 · 操作系统 <code>20</code> 节 · 计网 <code>22</code> 节 · 考研数学 22 章 <code>84</code> 节 · 英语与政治专题；<strong>100% 映射 <code>242</code> 条官方考纲知识点</strong>（含考纲守卫与 SVG 原理解析图）</td>
    </tr>
    <tr>
      <td><strong>🔬 光学实验台仿真实验室</strong></td>
      <td align="center"><strong>29 个动态仿真<br />4 套质感主题</strong></td>
      <td>AVL 树四旋 / KMP 状态机 / Dijkstra / PV 信号量 / 两级页表 / Cache 映射 / TCP 拥塞控制 / IEEE 754 / 泰勒逐阶逼近 / 施密特正交化 / 旋转体体积等；支持 <strong>小窗 / 标准 / 全屏</strong> 三档舒适视窗与指针防穿透</td>
    </tr>
    <tr>
      <td><strong>🎯 全科真题整卷与专项</strong></td>
      <td align="center"><strong>84 套真题整卷<br />2,328 道整卷真题</strong></td>
      <td>涵盖 1987–2026 数一 / 数二 / 408 历年整卷与全真模拟冲刺卷，另含 <strong><code>37</code> 套英语一/二真题</strong>、408 章节分层精练题池 <code>288</code> 题 &amp; 第 42 题 C/C++ 算法沙盒 <code>18</code> 题、考研数学 <code>1,022</code> 题、政治 <code>570</code> 选择 + <code>50</code> 主观真题精解</td>
    </tr>
    <tr>
      <td><strong>📚 精选核心讲义与外刊</strong></td>
      <td align="center"><strong>66 篇深度讲义<br />10 篇精读外刊</strong></td>
      <td>支持按科归档与双向链接沉淀；外刊支持长难句切分探针、即点即查词汇本与流式 AI 伴读</td>
    </tr>
    <tr>
      <td><strong>🧭 史纲时空地图与导师</strong></td>
      <td align="center"><strong>237 条史纲事件<br />81 枚地理坐标</strong></td>
      <td>1839–2026 近现代史纲要互动地理拓扑 + <strong>9 位分科 AI 导师</strong>，直连本地 Obsidian 笔记、错题本与薄弱考点画像</td>
    </tr>
  </tbody>
</table>

---

## ✨ 为什么选择 CoreForge 开源版

| 能力维度 | 传统商业刷题 App | Anki / 孤立卡片工具 | 纯 Obsidian + 手动插件 | **CoreForge 研核（Local-First 开源版）** |
| :--- | :---: | :---: | :---: | :--- |
| **数据与资产主权** | 锁定云端私有库 | 封闭 SQLite 数据库 | 本地 `.md` 文件夹 | **100% 本地 `.md` + SQLite，无登录门禁与商业付费墙** |
| **AI 引擎与调用成本** | 按月会员限额提问 | 无原生上下文引擎 | 需折腾插件配 API Key | **四级零费用 AI 降级（本地 CLI / Ollama / 外部 API / 零 AI 核心）** |
| **CS 408 / 高数抽象原理** | 静态文字或录播视频 | 仅记忆静态卡片 | 需外跳第三方网站 | **内置 29 个暗夜单步仿真实验室（AVL 旋转 / 页表 / Cache / 泰勒）** |
| **笔记、刷题与抗遗忘联动** | 笔记与题库割裂 | 制卡成本极高 | 缺乏标准化刷题与排期 | **3 步秒录纸质错题 + SM-2 可编程间隔 + 3D 红黄绿热力图谱** |
| **可编程自定义深度** | 固定 UI 不可定制 | 仅可改卡片模板 | 需多插件拼接易冲突 | **内置「开发者与自定义中心」，引擎/目录/Prompt/SM-2/CSS 全参数热生效** |

---

## 🖼️ 核心画面矩阵

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_02_dev_settings.png" width="100%" alt="开发者与独立用户深度自定义中心实机截图" />
      <p><strong>1. 🛠️ 开发者与独立用户自定义中心</strong><br /><sub>独立配置页支持自由指定默认推理引擎、12 个工作区模块按需显隐、Obsidian 路径约定、Vault 规则文件注入、SM-2 参数与实时生效自定义 CSS。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_05_study_lab.png" width="100%" alt="408 AVL 平衡二叉树四种旋转暗夜交互仿真实验室" />
      <p><strong>2. 🔬 29 个 408 / 高数暗夜交互仿真实验室</strong><br /><sub>覆盖 AVL 树 <b>LL / RR / LR / RL 失衡琥珀光环高亮与单步回放</b>、KMP 自动机、Cache 映射、两级页表、PV 信号量及高等数学泰勒/特征值可视化。</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_03_editor.png" width="100%" alt="Obsidian 双向无损编辑器与 KaTeX 渲染" />
      <p><strong>3. 📝 无损双向 Obsidian 笔记工作台</strong><br /><sub>直连本机 Vault <code>.md</code> 文件，严格遵循 CommonMark 词内下划线边界保护（<code>max_size_t</code> 不误转斜体），原生支持 <code>[[WikiLink]]</code> 与 KaTeX 数学公式。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_06_knowledge_graph.png" width="100%" alt="3D 掌握度红黄绿热力图谱实机截图" />
      <p><strong>4. 🕸️ 3D 掌握度红黄绿热力图谱</strong><br /><sub>实时聚合知识库双链与做题正确率，按「红（高危 <50%）/ 黄（进阶）/ 绿（稳固）」着色，一键进入提分急救舱或联动对应仿真实验室。</sub></p>
    </td>
  </tr>
</table>

<details>
<summary>📸 <strong>点击展开全部其余 4 大实机界面（极简驾驶舱 · 全科真题中心 · AI 伴学工作台 · 考研英语外刊精读）</strong></summary>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_01_dashboard.png" width="100%" alt="极简左侧导轨与今日五步提分闭环" />
      <p><strong>5. 🧭 极简驾驶舱 × 今日五步提分闭环</strong><br /><sub>左侧 <code>RailSidebar</code> 导轨 + 顶部「锚定配比 → Obsidian 沉淀 → 真题诊断 → 错题清零 → SM-2 抗遗忘」五步推进条，一屏洞察当天进度。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_04_quiz_center.png" width="100%" alt="历年真题整卷与专项刷题中心" />
      <p><strong>6. 🎯 真题整卷与 3 步错题归因中心</strong><br /><sub>收录 408、数学、英语、政治真题与模拟卷，支持正计时专项演练、大面积手写草稿白板与纸质习题册错题秒录。</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_07_ai_chat.png" width="100%" alt="AI 伴学工作台与分科导师矩阵" />
      <p><strong>7. 🤖 9 位分科 AI 导师 × 上下文伴学</strong><br /><sub>随时通过 <code>Ctrl+J</code> 唤起，自动挂载个人 <code>.md</code> 笔记、薄弱考点档案与错题历史，支持划选解答内容一键沉淀为知识卡片。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_08_english_reading.png" width="100%" alt="考研英语外刊精读与 AI 伴读导师" />
      <p><strong>8. 📖 考研英语外刊深度精读与 AI 伴读</strong><br /><sub>支持句段对照、点击生词即查并同步进入艾宾浩斯生词库，长难句题眼探针联动伴读导师即时拆解。</sub></p>
    </td>
  </tr>
</table>

</details>

---

## 🛠️ 开发者与独立用户自定义中心

开源版专为开发者、折腾党与高度自律的独立用户打造了独立的「**🛠️ 开发者与自定义**」配置工作台（位于系统设置中，免重启实时生效），彻底解耦所有固定产品假定：

| 自定义维度 | 可配置项目 | 典型使用场景 |
| :--- | :--- | :--- |
| **🤖 默认推理引擎与参数** | 引擎通道、自定义模型标识、Hydrogen 思考强度、请求超时（15–600s） | 极客用户默认切到本机 `Ollama` / 自部署网关或延长深度思考超时 |
| **🧩 工作区 12 模块按需显隐** | 408 / 数学 / 英语 / 政治 / 知识图谱 / 闪卡 / 番茄专注 / 桌面伴学桌宠等 | 二战专攻 408+高数或纯科研笔记党隐藏无关科目，侧栏零噪音 |
| **🗂️ Obsidian 仓库路径与同步规则** | 闪卡目录、AI 沉淀目录、附件目录、`chokidar` 忽略规则、Frontmatter 写入与 `wiki/log.md` 开关 | 无缝接入既有的成熟 Obsidian Vault，绝不污染原有目录命名规范 |
| **📜 全局规则文件与 Prompt 注入** | 指定 Vault 内 `.md` / `.txt` 规则文件（如 `AGENTS.md`）+ 额外全局 System Prompt | 让所有 9 位 AI 导师统一遵守你的答题格式、笔记模板或推导风格 |
| **⏱️ SM-2 记忆曲线与错题排期** | 每日闪卡上限、初始难度系数 (EF)、错题重测间隔序列（默认 `1,3,7,15`） | 按自身备考冲刺节奏缩短或拉长遗忘回访间隔 |
| **🌐 网络监听、CORS 与界面样式** | `127.0.0.1` 本机 / `0.0.0.0` 局域网绑定、服务端口、CORS 白名单、实时注入自定义 CSS | 极客在局域网平板联调或深度魔改界面配色与字体排版 |
| **📦 配置迁移导出与本地快照** | 一键导出脱敏分享配置 / 完整迁移包、导入复原（保留本地敏感 Key）、学习数据快照备份 | 换电脑、重装系统或与同学分享整套备考工作流配置 |

---

## 🧠 核心架构设计

### 1. 四级零费用 AI 降级引擎

在 [`server/local-agent-bridge.ts`](server/local-agent-bridge.ts) 中实现，绝不强制依赖昂贵云端 API Key：

```mermaid
flowchart TB
    REQ["用户发起 AI 伴学 / 笔记沉淀 / 错题归因 (Ctrl+J)"] --> T1
    subgraph AI_TIERS["CoreForge 研核 四级优雅降级引擎"]
        direction LR
        T1["Tier 1 · 本地 CLI 代理桥接<br/>Claude Code / Codex / Antigravity<br/><b>0 额外 API 费用 · 原生读写 Vault</b>"]
        T2["Tier 2 · 本地离线大模型<br/>Ollama / LM Studio (DeepSeek-R1 / Qwen)<br/><b>100% 离线隐私不出域</b>"]
        T3["Tier 3 · 自备高性价比云端 API<br/>DeepSeek / OpenAI / Anthropic<br/><b>多端点自动容灾</b>"]
        T4["Tier 4 · 纯离线零 AI 核心<br/>SM-2 闪卡 + 29 个仿真实验室 + 真题库<br/><b>彻底断网依然 100% 可用</b>"]
        T1 -->|未检测到本地 CLI| T2
        T2 -->|本地服务未启动| T3
        T3 -->|未填 Key / 断网| T4
    end
```

### 2. Karpathy LLM-Wiki 双向知识管线

```mermaid
flowchart LR
    RAW["原始输入<br/>纸质错题拍照 · 真题卷 · 外部长文章"] --> WIKI["Obsidian Vault<br/>wiki/ 考点条目 + index.md + log.md"]
    WIKI <-->|chokidar 毫秒级双向同步| APP["CoreForge 本地工作台<br/>实时渲染 · 无损编辑 · KaTeX & WikiLink"]
    APP --> GRAPH["3D 掌握度热力图谱<br/>红/黄/绿实时追踪薄弱链条"]
    APP --> SM2["SM-2 间隔记忆 & 29 仿真实验室<br/>可编程错题回访 · 直观原理内化"]
```

---

## 🚀 快速开始

### 方式一：下载桌面端安装包（最省心）

前往 [**GitHub Releases**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) 直接下载打包好的 Windows 桌面端安装包，开箱即用，数据纯本地存储。

### 方式二：Docker 一键挂载本地 Obsidian Vault 部署

仓库已内置多阶段 [`Dockerfile`](Dockerfile) 与 [`docker-compose.yml`](docker-compose.yml)：

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan

# 可选：修改 docker-compose.yml 将宿主机 Obsidian Vault 目录挂载到容器 /app/vault
docker compose up -d --build
```

启动后访问 `http://localhost:3001`，内置 `/api/health` 健康检查与 `/data` SQLite 持久化挂载卷。

### 方式三：源码本地开发与启动（Node.js >= 24）

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```

浏览器打开 `http://localhost:5173` 即可使用（Windows 快捷启停与桌面打包辅助脚本统一收敛于 [`scripts/windows/`](scripts/windows/)）。

---

## 🤝 百校自命题与真题勘误共建

我们正在打造由考研人、CS 开发者共同维护的开放高质量题库与仿真实验平台：
- **发现真题答案 / 公式 / 解析瑕疵，或希望补充目标院校自命题专业课？**
  👉 [**点击提交真题勘误 / 自命题共建 Issue**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md)
- 提交有效勘误或 PR 合并后，若你在云端体验站（[claudexxb.online](https://claudexxb.online)）拥有账号，可在 Issue 中附上用户名获取 **研核 Pro 算力积分** 致谢。

---

## 📚 延伸文档与开源协议

- [功能全景与 29 个交互仿真实验室详解](docs/FEATURES.md) — 四科工具链、AI 导师体系与备考路线
- [本地部署与手机跨端访问指南](docs/DEPLOYMENT.md) — Ollama / 本地 CLI 桥接配置、局域网扫码与 PWA
- [Android PWA 与 APK 打包指南](docs/ANDROID_GUIDE.md) — 移动端适配与 Capacitor APK 编译
- [开源架构说明](docs/OPEN_SOURCE_ARCHITECTURE.md) · [更新日志](CHANGELOG.md) · [CI 质检流水线](.github/workflows/ci.yml)

<details>
<summary>📈 <strong>查看 Star History 增长曲线</strong></summary>
<br />
<a href="https://star-history.com/#qts2218346424-cyber/coreforge-kaoyan&Date">
  <img src="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date" width="100%" alt="Star History Chart" />
</a>
</details>

---

<div align="center">

如果这个项目对你的 CS 核心课自学、考研备考或 Local-First 知识库实践有帮助，欢迎点亮右上角 **⭐ Star**！  
基于 [**MIT License**](LICENSE) 开源 · 欢迎通过 [Issues](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) 与 PR 参与共建。

</div>
