<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核 · `coreforge-kaoyan`

### 开源免费的本地优先 AI 考研工作台 & Obsidian 双链大脑

**把「系统学透 → 交互仿真 → 真题演练 → 错因重测 → 双链复利」装进你自己的硬盘。**
免登录 · 零收费 · 原生兼容 Obsidian `.md` · 无 API Key 也能离线运行

<p>
  <a href="https://claudexxb.online"><img src="https://img.shields.io/badge/⚡_1秒免注册在线体验-claudexxb.online-0071E3?style=for-the-badge" alt="1秒免注册在线体验" /></a>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest"><img src="https://img.shields.io/badge/⬇_下载_Windows_桌面版-Releases-10B981?style=for-the-badge" alt="下载 Windows 桌面版" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-6366F1?style=for-the-badge" alt="MIT License" /></a>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest"><img src="https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=for-the-badge&color=1D1D1F" alt="Latest Release" /></a>
</p>

<p>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml"><img src="https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg" alt="CI Check" /></a>
  <a href="#-1-分钟快速上手"><img src="https://img.shields.io/badge/Node.js-%3E%3D24-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js >= 24" /></a>
  <a href="#方式二docker-一键挂载本地-obsidian-vault-部署"><img src="https://img.shields.io/badge/Docker-Self--Hosted-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker Self-Hosted" /></a>
</p>

<p>
  <strong>简体中文</strong> · <a href="README.en.md">English</a> ·
  <a href="#-你适合用哪个版本">版本选择</a> ·
  <a href="#-30-秒看懂能帮你解决什么痛点">核心痛点</a> ·
  <a href="#-1-分钟快速上手">快速上手</a> ·
  <a href="#-常见问题-faq">FAQ</a> ·
  <a href="#-路线图与反馈共建">路线图</a> ·
  <a href="#-核心技术架构与四级-ai-引擎">开发者文档</a>
</p>

<br />

<a href="docs/media/coreforge_flagship_demo.mp4">
  <img src="docs/media/cover_flagship_16x9.png" width="100%" alt="CoreForge 研核完整旗舰发布会大片封面（点击观看 16:9 完整演示）" />
</a>

<sub>
  📺 <b><a href="docs/media/coreforge_flagship_demo.mp4">点击播放 / 下载完整旗舰发布会大片（16:9 · 5 分 02 秒 · 720p H.264）</a></b><br />
  完整呈现四科系统课堂、光学实验台、真题演练、双链笔记串联知识库、AI 追问伴学与萌宠灵动岛等核心飞轮（部分云端在线托管能力可直接在官方托管在线体验版 <a href="https://claudexxb.online">claudexxb.online</a> 体验，在线平台代码为私有托管）。
</sub>

</div>

<br />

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

## 🎯 你适合用哪个版本？

| 你的需求 | 推荐入口 | 说明与特点 |
| :--- | :--- | :--- |
| **只想立刻试用 / 手机平板随时刷题** | [**在线体验版 `claudexxb.online`**](https://claudexxb.online) | 浏览器打开即用，免安装免配环境（**官方托管在线体验版，代码私有托管**） |
| **数据 100% 留本地 / 免登录 / 接 Obsidian** | [**Windows 桌面安装包（Releases）**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) | MIT 开源免费，直连本地 `.md` 与 SQLite，无任何账号门禁 |
| **NAS / 服务器 / Linux / macOS 玩家** | [Docker 一键部署](#方式二docker-一键挂载本地-obsidian-vault-部署) 或 [源码运行](#方式三源码本地启动与验证nodejs--24) | 自主挂载 Vault，支持局域网与 PWA 跨端访问 |

---

## ✨ 30 秒看懂能帮你解决什么痛点

- **抽象原理死记硬背？** → 内置 **29 个「光学实验台」交互仿真**（AVL 四旋 / KMP / Cache / 两级页表 / PV 信号量 / 泰勒逼近等），支持 4 套光学主题与「小窗 / 标准 / 全屏」三档舒适视窗单步回放。
- **错题本抄完就吃灰？** → 打通 **84 套真题整卷（2,328 题）**、无界矢量演草纸与错因归因，按 **1 / 3 / 7 / 15 天与 SM-2 间隔重复**自动提醒重做。
- **笔记、刷题、AI 聊天各自割裂？** → 直连本地 **Obsidian Vault**，`chokidar` 毫秒级双向同步；9 位分科 AI 导师直接挂载你的笔记与薄弱考点。
- **不想花钱买月费 AI？** → 内置 **四级零费降级引擎**：优先桥接本机 Claude Code / Codex / Antigravity 或 Ollama 离线模型；断网无 Key 也能正常刷题、看课、玩仿真。

---

## 🚀 1 分钟快速上手

### 方式一：Windows 桌面版（最省心）

前往 [**GitHub Releases**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) 下载打包好的 Windows 安装包即可开箱使用（无账号门禁，数据 100% 本地存储）。

> **Windows SmartScreen 提示说明**：开源版本暂未购买商业代码签名证书，首次运行若弹出「Windows 已保护你的电脑」，请点击 **「更多信息」→「仍要运行」**。

### 方式二：Docker 一键挂载本地 Obsidian Vault 部署

仓库已内置多阶段 [`Dockerfile`](Dockerfile) 与 [`docker-compose.yml`](docker-compose.yml)：

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan

# 可选：修改 docker-compose.yml 将宿主机 Obsidian Vault 目录挂载到容器 /app/vault
docker compose up -d --build
```

启动后访问 `http://localhost:3001`，内置 `/api/health` 健康检查与 `/data` SQLite 持久化挂载卷。

### 方式三：源码本地启动与验证（Node.js >= 24）

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan

# 1. 安装依赖并自动探测本机环境
npm install && npm run autoconfig

# 2. 启动全栈开发服务（Vite 5173 + Express API 3001）
npm run dev:all

# 3. 常用质检与打包命令
npm run typecheck:server  # 服务端 TypeScript 严格检查
npm run test:server       # 核心安全与 Markdown 无损往返单元测试
npm run build:all         # 全量构建前端与服务端产物
npm run pack              # 打包 Windows 桌面安装包 (release/*.exe)
```

> Windows 快捷启停与桌面打包辅助脚本统一收敛于 [`scripts/windows/`](scripts/windows/)。

---

## ❓ 常见问题 (FAQ)

<details>
<summary><strong>1. 真的一直免费吗？有没有付费墙或次数限制？</strong></summary>
本仓库（<code>coreforge-kaoyan</code>）采用 MIT 协议开源，全部本地功能（系统课堂、29 个仿真实验室、真题与专项题库、错题本、SM-2 闪卡、Obsidian 双向同步）永久免费、免登录、无功能阉割。
</details>

<details>
<summary><strong>2. 我没有 OpenAI / DeepSeek API Key 能用吗？</strong></summary>
完全可以。默认支持纯离线零 AI 模式，课堂、仿真实验、刷题、错题排期与笔记读写 100% 可用；如需 AI 伴学，也可直接桥接本机已安装的 CLI（Claude Code / Codex / Antigravity）或本地 Ollama / LM Studio 离线大模型。
</details>

<details>
<summary><strong>3. 接入我已有的 Obsidian 仓库会不会弄乱文件？</strong></summary>
不会。内置 CommonMark 词内下划线（如 <code>max_size_t</code>）与 YAML Frontmatter 无损往返保护，并在「开发者与自定义中心」支持自定义子目录与 <code>chokidar</code> 忽略规则。建议首次挂接前仍对重要 Vault 做常规备份。
</details>

<details>
<summary><strong>4. 支持 macOS、Linux 或手机平板使用吗？</strong></summary>
桌面预编译安装包目前优先提供 Windows x64；macOS 与 Linux 用户可通过 Docker 或 Node.js 24 源码直接运行；手机与平板既可访问官方托管在线体验版 <a href="https://claudexxb.online">claudexxb.online</a>，也可通过局域网 / Cloudflare Tunnel（<code>npm run remote</code>）直连你的电脑并添加到主屏幕（PWA）。
</details>

<details>
<summary><strong>5. Windows 安装包提示「未知发布者 / 已保护你的电脑」怎么办？</strong></summary>
个人开源项目未配置商业 EV 代码签名证书，会触发 Windows SmartScreen 默认提醒。请确认下载来源为本仓库官方 Releases 页面后，点击「更多信息 → 仍要运行」即可。
</details>

<details>
<summary><strong>6. 数据隐私与版权边界是什么？</strong></summary>
<strong>数据隐私</strong>：开源单机版所有笔记、错题、闪卡与学习记录默认仅保存在你的本机磁盘与 SQLite 中；仅当你主动发起外部云端 AI 调用时，相关上下文才会发送至你自选的模型接口。<br />
<strong>版权与合规边界</strong>：对于第三方出版习题册（如 660 / 880 / 1800 / 王道 / 肖 1000），错题本默认采用「只记书名 + 章节 + 题号 + 错因」的索引模式，不录教材原文；仓库内内置的课程笔记、解析与历史题库资料仅供个人学习与开源交流使用，如发现题干、解析瑕疵或涉版权疑义，请通过 Issue / 勘误模板反馈，维护者会及时核查处理。
</details>

---

## 🗺️ 路线图与反馈共建

- **近期规划**：
  - 统一桌面安装包与快捷方式品牌为 `CoreForge`（`CoreForge-Setup-*.exe`），修复 Release 重复草稿问题；
  - 完善双语文档与 `v1.8.x` 稳定性优化，持续评估并同步通用跨学科能力；
  - 推进百校自命题与历年真题勘误共建，补充 macOS / Linux 构建指南与轻量化演示素材。
- **反馈与交流入口**：
  - 💬 [GitHub Discussions 交流区](https://github.com/qts2218346424-cyber/coreforge-kaoyan/discussions) — 使用问答、学习流分享、功能许愿
  - 🐛 [提交 Bug / 功能建议](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) — 问题复现与改进建议
  - ✍️ [提交真题勘误 / 自命题共建](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md) — 共同打磨高质量题库
  - 🌐 无 GitHub 账号也可直接体验官方托管站 [**claudexxb.online**](https://claudexxb.online)（代码私有托管）并按站内入口反馈。

---

## 🏆 本地开源版四大核心王牌

专为 **CS 开发者、极客备考者与数据主权党** 打造的 Local-First AI 研学操作系统：

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔐 100% 数据资产主权 · 彻底免登录零收费</h3>
      <ul>
        <li><b>零账号门禁 · 零商业付费墙</b>：下载即用，全部题库、课堂、实验室、笔记与复习队列永久开放。</li>
        <li><b>原生兼容本地 Obsidian Vault</b>：直接读写磁盘 <code>.md</code> 文件与 SQLite 数据库，<code>chokidar</code> 毫秒级双向同步。</li>
        <li><b>无损 Markdown 往返护栏</b>：严格保护 CommonMark 词内下划线（如 <code>max_size_t</code>）、YAML Frontmatter 与 <code>[[WikiLink]]</code>。</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🤖 四级零费用 AI 降级 · 原生流式识图</h3>
      <ul>
        <li><b>Tier 1 直连本机 CLI 零 API 费</b>：自动桥接 Claude Code / Codex / Antigravity，原生读写本地知识库。</li>
        <li><b>Tier 2 完全离线隐私推理</b>：直连本机 Ollama / LM Studio，数据不出域，支持主动宿主机 Agent 探测。</li>
        <li><b>流式识图与导师自进化</b>：支持原生流式多模态图片答疑、英语手写作文 OCR 精准阅卷校准，以及按用户隔离的导师提示词自进化引擎。</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🔬 光学实验台 × 无界矢量演草纸 × 提分闭环</h3>
      <ul>
        <li><b>29 个交互仿真四变体焕新</b>：支持 <code>studio-light / landing / eyecare / dark</code> 四套光学主题与「小窗 / 标准 / 全屏」三档舒适视窗，阻断跨层拖动穿透。</li>
        <li><b>无界矢量手写演草纸</b>：支持原题区直接手写批注、相对/绝对画面缩放与掌压/双指/滚轮防穿透锁死。</li>
        <li><b>学练复盘全闭环</b>：打通好题永久收藏夹、3D 热力图谱联动 3 步概念急救舱、公式乱码自动自愈（<code>mathSanitizer</code>）与 <code>1/3/7/15</code> 天 SM-2 重测。</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🛠️ 开发者深度自定义 · 全端自由部署</h3>
      <ul>
        <li><b>全参数免重启热生效</b>：独立「开发者与自定义中心」支持自定义推理引擎、12 个模块按需显隐、Vault 目录规则、<code>AGENTS.md</code> 注入、SM-2 参数与自定义 CSS。</li>
        <li><b>四套质感主题 + 桌面伴学体验</b>：内置默认 / 护眼草木绿 / 暗夜余烬 / 极简四套视觉风格，配灵动岛正计时番茄钟与 6 种 0ms 本地合成白噪音。</li>
        <li><b>全形态自由运行</b>：支持 Windows Electron 42 桌面端、Docker 一键挂载 Vault、源码热联调及手机/平板沉浸式全屏跨端访问。</li>
      </ul>
    </td>
  </tr>
</table>

---

## ✨ 为什么选择 CoreForge 开源版

| 能力维度 | 传统商业刷题 App | Anki / 孤立卡片工具 | 纯 Obsidian + 手动插件 | **CoreForge 研核（本地开源版）** |
| :--- | :---: | :---: | :---: | :--- |
| **数据与资产主权** | 锁定云端私有库 | 封闭 SQLite 数据库 | 本地 `.md` 文件夹 | **100% 本地 `.md` + SQLite，彻底免登录零收费** |
| **AI 引擎与调用成本** | 按月会员限额提问 | 无原生上下文引擎 | 需折腾插件配 API Key | **四级零费降级（本机 CLI / Ollama / 自备 API / 零 AI 核心）** |
| **CS 408 / 高数抽象原理** | 静态文字或录播视频 | 仅记忆静态卡片 | 需外跳第三方网站 | **内置 29 个光学实验台交互仿真（四套主题 / 三档视窗）** |
| **笔记、刷题与抗遗忘联动** | 笔记与题库割裂 | 制卡成本极高 | 缺乏标准化刷题与排期 | **无界演草纸 + 3 步秒录错题 + SM-2 调度 + 3D 热力图谱** |
| **可编程自定义深度** | 固定 UI 不可定制 | 仅可改卡片模板 | 需多插件拼接易冲突 | **内置「开发者与自定义中心」，全参数热生效与配置迁移** |

> 💡 **暂不想在本地安装环境？** 可直接访问官方托管在线体验版 [**https://claudexxb.online**](https://claudexxb.online) 点击 **「⚡ 1 秒免注册体验」**（云端在线平台代码私有托管，与本 MIT 开源本地单机版独立维护）。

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
      <td>AVL 树四旋 / KMP 状态机 / Dijkstra / PV 信号量 / 两级页表 / Cache 映射 / TCP 拥塞控制 / IEEE 754 / 泰勒逐阶逼近 / 施密特正交化 / 旋转体体积等；支持 <code>studio-light / landing / eyecare / dark</code> 变体与 <strong>小窗 / 标准 / 全屏</strong> 三档舒适视窗</td>
    </tr>
    <tr>
      <td><strong>🎯 全科真题整卷与专项</strong></td>
      <td align="center"><strong>84 套真题整卷<br />2,328 道整卷真题</strong></td>
      <td>涵盖 1987–2026 数一 / 数二 / 408 历年整卷与全真模拟冲刺卷，另含 <strong><code>37</code> 套英语一/二真题</strong>、408 章节分层精练题池 <code>288</code> 题 &amp; 第 42 题 C/C++ 算法沙盒 <code>18</code> 题、考研数学 <code>1,022</code> 题、政治 <code>570</code> 选择 + <code>50</code> 主观真题精解；支持 <strong>题源分层筛选与好题永久收藏夹</strong></td>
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

## 🧠 核心技术架构与四级 AI 引擎

### 1. 四级零费用 AI 降级引擎

在 [`server/local-agent-bridge.ts`](server/local-agent-bridge.ts) 中实现，绝不强制依赖昂贵云端 API Key：

```mermaid
flowchart TB
    REQ["用户发起 AI 伴学 / 流式识图 / 笔记沉淀 / 错题归因 (Ctrl+J)"] --> T1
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
    RAW["原始输入<br/>手写演草拍照 · 真题卷 · 外部长文章"] --> WIKI["Obsidian Vault<br/>wiki/ 考点条目 + index.md + log.md"]
    WIKI <-->|chokidar 毫秒级双向同步| APP["CoreForge 本地工作台<br/>实时渲染 · 无损编辑 · KaTeX & WikiLink"]
    APP --> GRAPH["3D 掌握度热力图谱<br/>红/黄/绿定位 · 3 步急救舱"]
    APP --> SM2["SM-2 间隔记忆 & 29 光学实验台<br/>可编程错题回访 · 直观原理内化"]
```

<div align="center">
  <img src="docs/screenshots/02_lab_408_avl.png" width="90%" alt="CoreForge 最新光学实验台版 AVL 平衡二叉树自平衡旋转仿真界面" />
  <p><sub>🔬 「光学实验台」主题下的 408 AVL 平衡二叉树自平衡实验室（最小不平衡子树琥珀高亮、BF 平衡因子动态追踪与 C/C++ 代码同步定位）</sub></p>
</div>

---

## 🖼️ 本地实机界面矩阵

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_02_dev_settings.png" width="100%" alt="开发者与独立用户深度自定义中心实机截图" />
      <p><strong>1. 🛠️ 开发者与独立用户自定义中心</strong><br /><sub>支持自由指定默认推理引擎、12 个工作区模块按需显隐、Obsidian 路径约定、Vault 规则文件注入、SM-2 参数与实时生效自定义 CSS。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/02_lab_408_avl.png" width="100%" alt="最新光学实验台 408 AVL 平衡二叉树仿真实验室" />
      <p><strong>2. 🔬 29 个「光学实验台」交互仿真实验室</strong><br /><sub>支持 4 套光学质感主题与「小窗 / 标准 / 全屏」三档舒适视窗，覆盖 AVL <b>LL / RR / LR / RL 失衡高亮与单步回放</b>、KMP、Cache、两级页表与高数泰勒可视化。</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_03_editor.png" width="100%" alt="Obsidian 双向无损编辑器与 KaTeX 渲染" />
      <p><strong>3. 📝 无损双向 Obsidian 笔记工作台</strong><br /><sub>直连本机 Vault <code>.md</code> 文件，内置 <code>mathSanitizer</code> 公式乱码自愈与词内下划线无损往返保护，原生支持 <code>[[WikiLink]]</code> 与 KaTeX。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_06_knowledge_graph.png" width="100%" alt="3D 掌握度红黄绿热力图谱实机截图" />
      <p><strong>4. 🕸️ 3D 掌握度红黄绿热力图谱 × 3 步急救舱</strong><br /><sub>实时聚合知识库双链与做题正确率，按红（高危）/ 黄（进阶）/ 绿（稳固）着色，一键唤起 3 步概念急救舱或直达仿真实验室。</sub></p>
    </td>
  </tr>
</table>

<details>
<summary>📸 <strong>展开查看其余 6 大实机画面（极简驾驶舱 · 真题演草纸 · AI 伴学 · 外刊 OCR · 史纲地图 · 暗夜主题）</strong></summary>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_01_dashboard.png" width="100%" alt="极简左侧导轨与今日五步提分闭环" />
      <p><strong>5. 🧭 极简导轨驾驶舱 × 大宽屏双栏重构</strong><br /><sub>纯净单色 <code>RailSidebar</code> 导轨 + 顶部「今日五步提分闭环」+ 置顶伴学灵动岛正计时番茄钟，大宽屏双栏等高齐平。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_04_quiz_center.png" width="100%" alt="历年真题整卷与专项刷题中心" />
      <p><strong>6. 🎯 真题整卷 · 无界矢量演草纸 · 好题收藏夹</strong><br /><sub>支持「全部 / 历年真题 / 非真题专项」分层筛选、按域隔离错题本、原题区手写批注（防触摸穿透）与好题永久收藏专刷。</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_07_ai_chat.png" width="100%" alt="AI 伴学工作台与分科导师矩阵" />
      <p><strong>7. 🤖 9 位分科 AI 导师 × 流式识图与自进化</strong><br /><sub><code>Ctrl+J</code> 随叫随到，自动挂载本地 <code>.md</code> 笔记与错题历史，支持原生流式识图、自适应底栏与按用户隔离的导师提示词自进化。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_08_english_reading.png" width="100%" alt="考研英语外刊精读与手写作文 OCR 阅卷" />
      <p><strong>8. 📖 考研英语外刊精读 × 手写作文 OCR 阅卷</strong><br /><sub>支持句段对照、长难句题眼探针、生词同步入库，满模考持久化交卷以及重构校准后的手写作文 OCR 考纲级批改。</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_07_politics_map.png" width="100%" alt="近现代史纲要时空地理拓扑地图" />
      <p><strong>9. 🧭 史纲时空地理拓扑地图</strong><br /><sub>串联 1839–2026 共 237 条近现代史纲要核心事件与 81 枚地理坐标，按时间轴直观梳理考点脉络。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_10_dark_dashboard.png" width="100%" alt="四套视觉主题与暗夜余烬玻璃风格" />
      <p><strong>10. 🎨 四套质感视觉主题 · 暗夜余烬玻璃</strong><br /><sub>支持默认 / 护眼草木绿 / 暗夜余烬 / 极简四套主题一键切换，全面适配暗黑模式高对比度排印与沉浸阅读。</sub></p>
    </td>
  </tr>
</table>

</details>

---

## 🛠️ 开发者与独立用户自定义中心

开源版在系统设置中内置独立的「**🛠️ 开发者与自定义**」配置工作台（**免重启热生效**），彻底解耦所有固定产品假定：

| 自定义维度 | 可配置项目 | 典型使用场景 |
| :--- | :--- | :--- |
| **🤖 默认推理引擎与参数** | 引擎通道、自定义模型标识、思考强度、请求超时（15–600s） | 极客用户默认切到本机 `Ollama` / 自部署网关或延长深度思考超时 |
| **🧩 工作区 12 模块按需显隐** | 408 / 数学 / 英语 / 政治 / 知识图谱 / 闪卡 / 番茄专注 / 伴学桌宠等 | 二战专攻 408 + 高数或纯科研笔记党隐藏无关科目，侧栏零噪音 |
| **🗂️ Obsidian 仓库路径与同步规则** | 闪卡目录、AI 沉淀目录、附件目录、`chokidar` 忽略规则、Frontmatter 与 `wiki/log.md` 开关 | 无缝接入既有成熟 Obsidian Vault，绝不污染原有目录命名规范 |
| **📜 全局规则文件与 Prompt 注入** | 指定 Vault 内 `.md` / `.txt` 规则文件（如 `AGENTS.md`）+ 额外全局 System Prompt | 让 9 位 AI 导师统一遵守你的答题格式、笔记模板或推导风格 |
| **⏱️ SM-2 记忆曲线与错题排期** | 每日闪卡上限、初始难度系数 (EF)、错题重测间隔序列（默认 `1,3,7,15`） | 按自身备考冲刺节奏缩短或拉长遗忘回访间隔 |
| **🌐 网络监听、CORS 与界面样式** | `127.0.0.1` 本机 / `0.0.0.0` 局域网绑定、端口、CORS 白名单、实时注入自定义 CSS | 局域网平板联调或深度定制界面配色与字体排版 |
| **📦 配置迁移导出与本地快照** | 一键导出脱敏分享配置 / 完整迁移包、导入复原（保留本地 Key）、学习数据快照备份 | 换电脑、重装系统或与同学分享整套备考工作流配置 |

---

## 📜 版本演进日志

### `v1.8.1`（最新正式版 · 2026-12-24）
- **稳定性与核心体验修复**：修复笔记重命名丢稿、切换笔记竞态、主观题与多选判分偏差、错因标签覆盖、数学重测域隔离以及 AI 流式响应超时问题。
- **旗舰开源文档与官方宣传片升级**：全面重构 Local-First 旗舰版 `README.md` 排版与四大核心王牌矩阵，接入 `16:9` 完整发布会大片及高清封面，替换为最新「光学实验台」实机截图并清理全部第三方教辅与非开源表述。

<details>
<summary>🕰️ <strong>展开查看历史里程碑（<code>v1.8.0</code> · <code>v1.7.x</code> · <code>v1.6.0</code>）</strong></summary>

<br />

- **`v1.8.0`**：全端沉浸与大宽屏黄金重构（手机/平板全屏极简微胶囊、双栏等高齐平）、光学实验台四变体与三档舒适视窗、无界矢量演草纸与英语手写作文 OCR 阅卷、`mathSanitizer` 公式乱码自愈与分层精练题池、好题永久收藏夹、原生流式识图及按用户隔离的导师自进化。
- **`v1.7.1`**：全站响应速度与 60fps 渲染优化（15s SWR 内存缓存 + 错峰路由预热）、置顶伴学灵动岛与 6 种 0ms 本地合成白噪音、报考学情画像 (`ExamProfile`) 全站联动。
- **`v1.7.0`**：上线独立「开发者与自定义」中心、Docker 与 GitHub Actions CI 流水线、CommonMark 词内下划线无损往返保护与双语文档升级。
- **`v1.6.0`**：围绕「考研错题本 + 定制化 AI 伴学 + Obsidian 知识库」全面升级，支持 3 步秒录错题、`1/3/7/15` 天重测、分差诊断、PWA 离线与复试冲刺模块。
- 完整变更历史请参阅 [**CHANGELOG.md**](CHANGELOG.md)。

</details>

---

## 🤝 百校自命题与真题勘误共建

我们正在打造由考研人、CS 开发者共同维护的开放高质量题库与仿真实验平台：
- **发现真题答案 / 公式 / 解析瑕疵，或希望补充目标院校自命题专业课？**
  👉 [**点击提交真题勘误 / 自命题共建 Issue**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md)
- 提交有效勘误或 PR 合并后，将列入项目贡献者致谢名单，共同沉淀高质量开源备考题库。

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

### 🌟 如果 CoreForge 研核帮到了你的 CS 核心课自学、考研备考或 Local-First 知识库实践，欢迎点亮右上角 Star！

💻 [**GitHub 开源主仓**](https://github.com/qts2218346424-cyber/coreforge-kaoyan) · 🌐 [**云端免安装体验 claudexxb.online**](https://claudexxb.online) · 🐛 [**提交真题勘误与功能建议**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues)

<sub>Licensed under the <a href="LICENSE">MIT License</a> · Built for local-first ownership, visual intuition, and lifelong knowledge compounding.</sub>

</div>
