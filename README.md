<a id="readme-top"></a>

<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="84" height="84" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核

**开源免费的本地优先 AI 考研工作台 & Obsidian 双链认知大脑**

<sub>免登录 · 零收费 · 原生兼容 Obsidian <code>.md</code> · 无 API Key 也能离线运行</sub>

<br />
<br />

<p>
  <a href="https://claudexxb.online"><img src="https://img.shields.io/badge/⚡_1秒免注册在线试用-claudexxb.online-0071E3?style=for-the-badge" alt="1秒免注册在线试用" /></a>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest"><img src="https://img.shields.io/badge/⬇_下载桌面版-Releases-10B981?style=for-the-badge" alt="下载桌面版" /></a>
  <a href="#-30-秒快速上手"><img src="https://img.shields.io/badge/🚀_30秒本地启动-v2.1.0-1D1D1F?style=for-the-badge" alt="30秒本地启动 v2.1.0" /></a>
</p>

<p>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/stargazers"><img src="https://img.shields.io/github/stars/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=F59E0B&label=Stars" alt="GitHub Stars" /></a>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest"><img src="https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=1D1D1F&label=Release" alt="Latest Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-6366F1?style=flat-square" alt="MIT License" /></a>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml"><img src="https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg?style=flat-square" alt="CI Check" /></a>
  <a href="#-30-秒快速上手"><img src="https://img.shields.io/badge/Node.js-%3E%3D24-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js >= 24" /></a>
  <a href="#-30-秒快速上手"><img src="https://img.shields.io/badge/Docker-Self--Hosted-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker Self-Hosted" /></a>
</p>

<p>
  <strong>简体中文</strong> · <a href="README.en.md">English</a>
  &nbsp;|&nbsp;
  <a href="#-为什么考研人与开发者都在用-coreforge">核心优势</a> ·
  <a href="#-核心能力与实机展墙">界面展墙</a> ·
  <a href="#-开源开创性五大可审计架构范式">开创范式</a> ·
  <a href="#-30-秒快速上手">快速上手</a> ·
  <a href="#-路线图-roadmap">路线图</a> ·
  <a href="#-常见问题-faq">FAQ</a>
</p>

<br />

<a href="docs/media/coreforge_flagship_demo.mp4">
  <img src="docs/media/cover_flagship_16x9.png" width="100%" alt="CoreForge 研核完整旗舰发布会大片封面" />
</a>

<sub>📺 <a href="docs/media/coreforge_flagship_demo.mp4"><b>点击观看 / 下载完整演示大片（16:9 · 5 分 02 秒 · 720p H.264）</b></a> · 系统课堂、光学实验台、真题演练、双链笔记与 AI 伴学一站贯通</sub>

</div>

<br />

> [!TIP]
> **想立刻试用？无需安装任何环境！** 直接打开官方托管在线体验版 [**https://claudexxb.online**](https://claudexxb.online)，点击 **「⚡ 1 秒免注册体验」**，电脑 / 平板 / 手机打开即用（在线托管服务代码私有维护，与本 MIT 开源单机版独立运行）。

> [!NOTE]
> **版本指引**：本仓库 `main` 分支已进化至 **`v2.1.0`**（含 L1–L5 双时序认知记忆、六师星轨会诊、可回滚贝叶斯进化闭环、主动陪学中心与四大高数真题排雷台）；Releases 中已有的 `v1.8.1` Windows 安装包早于上述更新，体验最新开源版请使用下方 **源码 / Docker 一键启动**，或先点上方在线试用。

---

## 🎯 为什么考研人与开发者都在用 CoreForge？

**刷题软件只卖题目，笔记软件只存文本，大模型聊完就忘。** CoreForge 把「系统学透 → 交互排雷 → 真题演练 → 认知记忆自进化 → 双链复利」拧成同一条**本地优先**的学习飞轮。

<table>
  <tr>
    <td align="center" width="25%">
      <h3>192 节</h3>
      <sub>7 科图文交互课 · 242 条官方考纲</sub>
    </td>
    <td align="center" width="25%">
      <h3>29 个</h3>
      <sub>光学实验台 · 含 4 大高数排雷实战台</sub>
    </td>
    <td align="center" width="25%">
      <h3>84 套 / 2,328 题</h3>
      <sub>1987–2026 真题 + 37 套英语 + 237 史纲</sub>
    </td>
    <td align="center" width="25%">
      <h3>L1–L5 + 6 师</h3>
      <sub>双时序认知记忆 · 可回滚贝叶斯进化</sub>
    </td>
  </tr>
</table>

| 对比维度 | 传统商业刷题 App | Anki / 卡片工具 | 纯 Obsidian + 插件 | **CoreForge 研核（开源版）** |
| :--- | :---: | :---: | :---: | :--- |
| **数据主权与登录门槛** | ❌ 锁在云端、需登录 | ⚠️ 封闭数据库 | ✅ 本地 `.md` | ✅ **100% 本地 `.md` + SQLite，免登录零收费** |
| **AI 记忆与成本** | ❌ 按月限额、聊完即忘 | ❌ 无原生 AI 闭环 | ⚠️ 需多插件拼 API | ✅ **L1–L5 记忆 + 本机 CLI / LM Studio / 自备 API / 零 AI 核心** |
| **408 / 高数原理可视化** | ❌ 静态文字或录播 | ❌ 仅文本卡片 | ❌ 需外跳网页 | ✅ **29 个光学实验台 + 4 大高数真题排雷台** |
| **刷题与抗遗忘闭环** | ⚠️ 笔记题库割裂 | ⚠️ 制卡成本极高 | ❌ 无标准化排期 | ✅ **无界演草纸 + 5 类陪学提醒 + SM-2 + 光流图谱** |
| **可定制深度** | ❌ 固定 UI | ⚠️ 仅改卡片模板 | ⚠️ 插件易冲突 | ✅ **12 模块显隐 · 规则文件注入 · SM-2 参数热生效** |

---

## 📸 核心能力与实机展墙

### 1. 🔬 29 个光学实验台 × 四大高数真题排雷台

- **告别死记硬背**：覆盖 AVL 四旋、KMP 状态机、Cache 映射、两级页表、PV 信号量、TCP 拥塞控制与 IEEE 754，支持四套光学主题与「小窗 / 标准 / 全屏」三档视窗单步回放。
- **4 大考研数学真题排雷实战台**：泰勒首项抵消红灯预警、极坐标穿线定限与漏乘 `r` 量化对比、特征值拖拽磁吸、旋转体圆盘/柱壳选法台，均内置即场自测。
- **零外部 CDN 单文件规范**：彻底断网也能流畅运行，拖动与缩放不穿透外层页面。

<p align="center">
  <img src="docs/screenshots/oss_05_study_lab.png" width="100%" alt="CoreForge 光学实验台 AVL 平衡二叉树自平衡旋转仿真实验室" />
</p>

### 2. 🧠 五层双时序记忆 × 六师星轨会诊 × 主动陪学中心

- **越用越懂你的学习记忆**：将工作 / 会话 / 情景 / 双时序语义 / 长期画像打通，复测答对自动完成 `weak_point → mastered` 状态跃迁，旧弱点不再污染冲刺建议。
- **六角色协作与可回滚进化**：总教练统筹数学、408、英语、政治导师与复盘分析师会诊；基于真实交卷与 SM-2 结果结算 Beta 评分，生成**四科总时长守恒**的计划提案，支持一键采纳与随时无损回滚。
- **顶栏铃铛主动陪学**：5 类北京时间本地规则提醒（今日练习 / 错题到期 / 同题反复出错 / 目标达成 / 近七天回顾）+ 最近 24 条任务追踪与 `AbortSignal` 真取消。

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/oss_01_dashboard.png" width="100%" alt="CoreForge 极简导轨驾驶舱与五步提分闭环" />
      <p align="center"><sub><b>极简导轨驾驶舱</b> · 五步提分闭环与主动陪学顶栏</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/oss_07_ai_chat.png" width="100%" alt="CoreForge 多引擎 AI 导师与伴学工作台" />
      <p align="center"><sub><b>多引擎 AI 导师</b> · CLI 桥接 / 云端接口 · 流式识图与真取消</sub></p>
    </td>
  </tr>
</table>

### 3. 🎯 84 套真题演草纸 × 光流知识星图与急救舱

- **84 套真题整卷 + 分层专项**：涵盖 1987–2026 数一 / 数二 / 408 整卷、408 章节分层精练 `288` 题 & 第 42 题 C/C++ 沙盒 `18` 题、数学 `1,022` 题、政治 `570` 选择 + `50` 主观真题精解。
- **无界矢量演草纸与好题收藏**：原题区直接手写批注、防掌压/防滚轮穿透，联动 `1/3/7/15` 天重测与好题永久收藏夹。
- **光流知识星图与考纲热力阵**：240° 综合就绪仪表盘 + 贝塞尔弧线与外圈掌握度进度环，按红 / 黄 / 绿定位薄弱点，一键直达 3 步急救舱或对应实验台。

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/oss_06_knowledge_graph.png" width="100%" alt="CoreForge 掌握度红黄绿热力知识图谱" />
      <p align="center"><sub><b>掌握度热力图谱</b> · 红黄绿定位薄弱点 · 一键急救舱</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/oss_04_quiz_center.png" width="100%" alt="CoreForge 84 套真题整卷与模考大厅" />
      <p align="center"><sub><b>真题整卷大厅</b> · 84 套真题模拟 · 年份卷种多维筛选</sub></p>
    </td>
  </tr>
</table>

### 4. 📖 英语外刊 AI 伴读 × 史纲时空地理大屏

- **37 套英语真题 + 10 篇精读外刊**：句段对照、长难句「题眼探针」、生词即点即查入库 SM-2 队列，以及考纲级手写作文 OCR 校准阅卷。
- **近现代史纲要互动地图**：串联 1839–2026 共 **237 条核心史纲事件与 81 枚地理坐标**，配 66 篇深度核心讲义与双链联动。

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/oss_08_english_reading.png" width="100%" alt="CoreForge 考研英语外刊双栏精读与 AI 伴读" />
      <p align="center"><sub><b>英语外刊 AI 伴读</b> · 长难句题眼探针与生词库联动</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/app_07_politics_map.png" width="100%" alt="CoreForge 近现代史纲要互动地理拓扑地图" />
      <p align="center"><sub><b>史纲时空地图</b> · 237 条事件与 81 枚地理坐标联动</sub></p>
    </td>
  </tr>
</table>

<details>
<summary>🎬 <strong>展开更多实机画面（8 场景实录动图 · 暗夜余烬主题 · Obsidian 无损同步 · 高清 MP4）</strong></summary>

<br />

<div align="center">
  <img src="docs/demo.gif" width="92%" alt="CoreForge 研核本地开源版八大核心实机场景演示动图" />
  <p><sub>📺 <a href="docs/demo.mp4"><b>点击播放 / 下载 1280×720 本地开源版实机演示视频 (docs/demo.mp4)</b></a></sub></p>
</div>

<br />

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/oss_03_editor.png" width="100%" alt="Obsidian 双向无损 Markdown 编辑器" />
      <p align="center"><sub><b>Obsidian 无损双向编辑</b> · 词内下划线保护与 KaTeX 渲染</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/app_10_dark_dashboard.png" width="100%" alt="CoreForge 暗夜余烬主题驾驶舱" />
      <p align="center"><sub><b>四套质感主题</b> · 默认 / 护眼草木绿 / 暗夜余烬 / 极简</sub></p>
    </td>
  </tr>
</table>

</details>

---

## 🧬 开源开创性：五大可审计架构范式

不止是刷题工具，**CoreForge 研核**探索的是一套可被社区直接复用、可验证、无供应商锁定的**本地优先智能学习内核**：

| 开创性范式 | 解决的核心痛点 | 可审计源码 |
| :--- | :--- | :--- |
| **1. 双时序认知记忆协议（L1–L5）** | 普通 AI 分不清「以前不会」与「现已攻克」；复测答对自动完成 `weak_point → mastered` 状态继任关闭旧弱点。 | [memory.ts](server/agent-core/memory.ts) · [memory-consolidation.ts](server/services/memory-consolidation.ts) |
| **2. 可回滚贝叶斯进化闭环（HITL）** | 每次教学策略介入按真实交卷 / SM-2 结算 Beta 评分，生成**四科总时长守恒**的待确认提案，支持一键采纳与无损回滚。 | [evolution.ts](server/agent-core/evolution.ts) · [cognitive.ts](server/routes/cognitive.ts) |
| **3. 零锁定四级混合 Agent 运行时** | 内置 `本机 CLI 桥接 → LM Studio → 远程 API → 纯规则离线基线` 降级，配独立 SQLite Worker、`AbortSignal` 真取消与工具预算。 | [runtime.ts](server/agent-core/runtime.ts) · [center-worker.ts](server/db/center-worker.ts) |
| **4. 真题排雷单文件实验台规范** | 零 CDN 封装高数 / 线代 / 408 抽象考点，内置首项抵消红灯、漏乘 `r` 误差量化、特征值拖拽磁吸与即场自测。 | [coursewares/](src/data/coursewares/) · [coursewareThemePatch.ts](src/utils/coursewareThemePatch.ts) |
| **5. 开放文件主权与学术无损往返** | 直读直写本地 `.md`（兼容 Obsidian），内置词内下划线无损编解码、LaTeX 修复与**公式边界安全截断**。 | [markdownRichCodec.ts](src/utils/markdownRichCodec.ts) · [mathSanitizer.ts](src/utils/mathSanitizer.ts) |

<sub><b>可拆包复用的 4 个子内核：</b> <code>learning-memory-core</code> · <code>hitl-bayesian-coach</code> · <code>local-agent-runtime</code> · <code>exam-trap-lab-spec</code></sub>

```mermaid
flowchart TB
    subgraph CORE["CoreForge 本地优先内核（Obsidian Vault + 独立 SQLite Worker）"]
        direction LR
        V["Obsidian .md<br/>chokidar 双向同步"] <--> W["无损工作台<br/>KaTeX / 29 实验台 / 84 真题"]
        W --> M["L1–L5 认知记忆<br/>& 六师星轨会诊"]
        M --> E["贝叶斯进化提案<br/>时长守恒 · 无损回滚"]
    end
    subgraph AI["四级零费混合 Agent 降级引擎"]
        direction LR
        T1["Tier 1 · 本机 CLI<br/>Claude Code / Codex / Antigravity"] --> T2["Tier 2 · 本地模型<br/>LM Studio"]
        T2 --> T3["Tier 3 · 自备 API<br/>DeepSeek / OpenAI / Anthropic"]
        T3 --> T4["Tier 4 · 纯离线核心<br/>题库 / 实验台 / 5 类提醒"]
    end
    CORE <--> AI
```

> [!IMPORTANT]
> **隐私透明说明**：无模型时题库、错题复习、实验台、笔记与 5 类北京时间陪学提醒 **100% 离线可用**。**本地运行客户端不等于模型离线运行**——接入第三方 CLI 或远程 API 时，问题与相关笔记片段可能发送至对应服务并按其规则计费，仅需离线练习时可不配置它们。

---

## 🚀 30 秒快速上手

#### 方案 1 · ⚡ 1 秒免安装在线试用

直接打开 [**https://claudexxb.online**](https://claudexxb.online) 点击 **「⚡ 1 秒免注册体验」**，零配置抢先感受全站交互与最新可视化（云端在线平台代码私有托管）。

#### 方案 2 · 💻 本地源码运行（Node.js >= 24 · 体验最新 `v2.1.0`）

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm ci
node -e "const fs=require('node:fs'); if(!fs.existsSync('server/config.json')) fs.copyFileSync('server/config.example.json','server/config.json')"
npm run dev:all
```

打开 [http://localhost:5173](http://localhost:5173) 即可使用（后端端口 `3001`，健康检查 `/api/health`）。将 `server/config.json` 中的 `vaultPath` 改为你的本地知识库绝对路径即可双向同步 Obsidian（首次建议选空目录）。

#### 方案 3 · 🐳 Docker 一键自托管

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
docker compose up -d --build
```

访问 [http://localhost:3001](http://localhost:3001)。默认挂载 `./data:/data` 与 `./vault:/data/vault`（请在设置中确认知识库路径为 `/data/vault`）；仅本机使用时建议将端口映射改为 `127.0.0.1:3001:3001`。

#### 方案 4 · 🪟 Windows 桌面安装包

前往 [**GitHub Releases**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) 下载安装（辅助脚本见 [`scripts/windows/`](scripts/windows/)）。首次运行若遇 SmartScreen 提示「已保护你的电脑」，确认来源为官方 Releases 后点击 **「更多信息」→「仍要运行」**。升级前请退出服务并备份 `data/coreforge.sqlite`、Vault 与配置文件。

<details>
<summary>🔧 <strong>展开开发者命令与「开发者自定义中心」7 项热生效能力</strong></summary>

<br />

```bash
npm run test:cognitive  # 五层记忆、六角色协作、自我进化闭环与 HTTP 测试
npm run test:runtime    # Agent Runtime 生命周期、准入、提醒与 SQLite Worker
npm run test:server     # 全量服务端测试（安全、无损往返、runtime 与 cognitive）
npm run build:all       # 构建前端、server.mjs 与 center-worker.mjs
npm run pack            # 打包 Windows 桌面安装包 (release/*.exe)
```

在设置页的 **「开发者与自定义」** 中，以下 7 类参数均**免重启热生效**：

| 自定义维度 | 可配置项 |
| :--- | :--- |
| **默认推理引擎与超时** | 引擎通道、模型标识、思考强度、请求超时（15–600s），可切至本机 `LM Studio` 或自部署网关 |
| **工作区 12 模块按需显隐** | 408 / 数学 / 英语 / 政治 / 图谱 / 闪卡 / 番茄专注 / 桌宠等，专注备考零噪音 |
| **Obsidian 路径与同步规则** | 闪卡目录、AI 沉淀目录、附件目录、`chokidar` 忽略规则、Frontmatter 与 `wiki/log.md` 开关 |
| **全局规则文件注入** | 指定 Vault 内 `AGENTS.md` 等规则文件与额外全局 System Prompt |
| **SM-2 与错题排期** | 每日闪卡上限、初始难度系数 (EF)、错题重测间隔序列（默认 `1,3,7,15`） |
| **网络、CORS 与自定义 CSS** | `127.0.0.1` / `0.0.0.0` 绑定、端口、CORS 白名单与实时 CSS 注入 |
| **配置迁移与数据快照** | 导出脱敏分享配置 / 完整迁移包、导入复原（保留本地 Key）与学习快照备份 |

</details>

---

## 🧭 路线图 (Roadmap)

- [x] **v1.8.x** — 29 套光学实验台、无界矢量演草纸、英语作文 OCR 阅卷、开发者自定义中心与无损 Markdown 往返
- [x] **v2.0.0** — 五层认知记忆（L1–L5）、六角色协作会诊、可回滚贝叶斯进化闭环、Agent Runtime 与主动陪学中心
- [x] **v2.1.0** — 五大开创性开源范式、行动化可视化重构、四大高数真题排雷台、公式边界安全截断与冗余引擎瘦身
- [ ] **v2.1.x 桌面版** — 发布同步 `v2.1.0+` 新内核的 Windows 桌面安装包，完善 macOS / Linux 构建指南
- [ ] **社区题库共建** — 持续推进百校自命题与历年真题勘误闭环，扩充更多高数与 408 交互排雷实验台
- [ ] **内核独立拆包** — 逐步将 `learning-memory-core` 与 `hitl-bayesian-coach` 拆分为可独立复用的开源包

---

## ❓ 常见问题 (FAQ)

<details>
<summary><strong>1. 真的一直免费吗？有没有付费墙或次数限制？</strong></summary>
本仓库采用 MIT 协议开源，全部本地功能（系统课堂、29 个实验台、真题库、L1–L5 记忆、5 类陪学提醒、SM-2 闪卡与 Obsidian 同步）永久免费、免登录、无功能阉割。
</details>

<details>
<summary><strong>2. 没有 OpenAI / DeepSeek API Key 能用吗？</strong></summary>
完全可以。纯离线零 AI 模式下课堂、实验台、刷题、错题排期、陪学提醒与笔记读写 100% 可用；如需 AI 伴学，也可桥接本机 CLI（Claude Code / Codex / Antigravity）或本地 LM Studio 推理服务。
</details>

<details>
<summary><strong>3. 接入已有的 Obsidian 仓库会不会弄乱文件？</strong></summary>
不会。内置 CommonMark 词内下划线（如 <code>max_size_t</code>）与 Frontmatter 无损保护，并支持自定义子目录与忽略规则；首次挂接前仍建议常规备份重要 Vault。
</details>

<details>
<summary><strong>4. 支持 macOS、Linux 或手机平板使用吗？</strong></summary>
macOS 与 Linux 用户可通过 Docker 或 Node.js 24 源码直接运行；手机与平板既可访问 <a href="https://claudexxb.online">claudexxb.online</a>，也可通过局域网 / Cloudflare Tunnel（<code>npm run remote</code>）直连电脑并添加到主屏幕（PWA）。免登录模式请仅在可信网络中使用。
</details>

<details>
<summary><strong>5. 数据隐私与版权边界是什么？</strong></summary>
所有笔记、错题、闪卡与认知记忆默认仅保存在本机磁盘与 SQLite 中，仅在你主动调用外部 CLI / API 时发送相关上下文。第三方出版习题册仅记录「书名 + 章节 + 题号 + 错因」索引；内置课程与历史题库资料仅供个人学习与开源交流，如有瑕疵或版权疑义请通过 Issue 反馈。
</details>

---

## 📚 延伸文档

| 文档 | 内容摘要 |
| :--- | :--- |
| [cognitive-architecture.md](docs/cognitive-architecture.md) | 五层认知记忆、六角色协作会诊与可回滚贝叶斯进化闭环 |
| [agent-runtime.md](docs/agent-runtime.md) | Agent Runtime 生命周期、工具预算、提醒规则与 SQLite Worker |
| [FEATURES.md](docs/FEATURES.md) | 功能全景与 29 个交互仿真实验室详解 |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | LM Studio / 本地 CLI 桥接配置、局域网扫码与 PWA |
| [ANDROID_GUIDE.md](docs/ANDROID_GUIDE.md) | 移动端适配与 Capacitor APK 编译指南 |
| [OPEN_SOURCE_ARCHITECTURE.md](docs/OPEN_SOURCE_ARCHITECTURE.md) | 开源通用架构 · 配合 [CHANGELOG.md](CHANGELOG.md) 与 [CONTRIBUTING.md](CONTRIBUTING.md) |

---

## 🤝 参与共建与开源社区

- ✍️ **真题勘误 / 自命题共建**：[提交勘误 Issue 模板](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md)
- 💬 **学习流分享 / 功能讨论**：[GitHub Discussions](https://github.com/qts2218346424-cyber/coreforge-kaoyan/discussions) · [提交 Bug / 建议](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues)
- 🛠️ **代码与实验台 PR**：阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 了解规范与本地自检流程

<div align="center">

<br />

<a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=qts2218346424-cyber/coreforge-kaoyan" alt="Contributors" />
</a>

<br />
<br />

<a href="https://star-history.com/#qts2218346424-cyber/coreforge-kaoyan&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date" width="100%" />
  </picture>
</a>

<br />
<br />

### 如果 CoreForge 研核帮到了你的备考、CS 自学或 Local-First 认知智能体实践，欢迎点亮右上角 ⭐ Star！

<p>
  <a href="https://claudexxb.online">在线体验 claudexxb.online</a> ·
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest">下载 Releases</a> ·
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues">问题反馈</a> ·
  <a href="#readme-top">⬆ 回到顶部</a>
</p>

<sub>Licensed under the <a href="LICENSE">MIT License</a> · Built for local-first ownership, visual intuition, and cognitive evolution.</sub>

</div>
