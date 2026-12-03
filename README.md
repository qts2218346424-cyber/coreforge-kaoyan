<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核

**开源考研刷题 + 本地知识库：408 / 数学 / 英语 / 政治历年真题、分科 AI 导师、SM-2 闪卡、知识图谱，本地免登运行，兼容 Obsidian。**

简体中文 · [English](README.en.md)

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![在线试用](https://img.shields.io/badge/在线试用-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![实机展厅](https://img.shields.io/badge/实机展厅-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge 研核核心流程演示：真题作答 → AI 分步讲解 → 生成闪卡 → 知识图谱" />
</a>

<sub>演示流程：真题刷题判分 → AI 导师分步讲解 → AI 提炼 SM-2 闪卡 → 考点掌握度热力图与双链知识图谱</sub>

</div>

---

## 快速开始

### 方式一：在线试用（免安装）
- 云端体验站：[**https://claudexxb.online**](https://claudexxb.online)（含 5 个免登录交互实验室，试玩记录注册后可同步）
- 在线宣传展厅：[**qts2218346424-cyber.github.io/coreforge-kaoyan**](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

### 方式二：3 行命令本地启动（Node.js >= 20）
```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```
启动后访问 `http://localhost:5173`。单机版无登录拦截与积分限制，数据保存在本地磁盘与你的 Obsidian Vault（`.md`）中。

---

## 核心亮点：分科 AI 导师系统

区别于普通“通用聊天框套壳”，CoreForge 围绕考研场景构建了深度上下文联动的 AI 导师工作台：

- **9 位分科与场景专精导师**：内置 408「研小核」、数学「数小通」、政治「政小原」、英语「英小研」、规划「规小航」、知识库管家「墨卷」、命题「真题官」、408 手写代码教练「码道」与情绪减压「奶龙」，分别匹配对应学科推导模板（如 408 软硬件机理+C/C++ 三段式、数学 KaTeX 公式推导、精确到分钟的周计划闭环）。
- **做题直连追问 & 笔记伴读（`Ctrl+J`）**：做题时一键携带当前题干、你的错选与官方解析原地打开伴学抽屉；支持边读讲义边提问、划词追问，并可将讲解一键存为 `.md` 笔记或点击**「考我 3 道题」**随堂检测。
- **考纲防超纲护栏 & 双师同台对比**：出题与随堂测验内置 `ExamSyllabusGuard` 考纲校验，自动拦截超纲内容（如数二过滤级数/线面积分、408 过滤竞赛级线段树/网络流）；支持透视推理模型思考链、切换「严谨 / 直观 / 启发 / 冲刺 / 追问」多模式与双导师同台会诊。
- **大题分步启发 & 英语四维作文精批**：数学证明与 408 大题按阅卷踩分点逐级启发；英语大小作文支持 20 分制四维打分与句型高阶替换。
- **四级弹性模型驱动**：支持网页 API（DeepSeek / OpenAI / Anthropic）、本机 **Ollama / LM Studio** 零费用离线推理，或通过沙箱桥接本机 **Claude Code CLI / Codex CLI / Google Antigravity** 直接读写与重构本地 Obsidian 知识库；无 AI 时题库与图谱仍可纯离线使用。

---

## 真题库、交互实验室与知识管理

- **真题与模考题库**：收录 **43 套整卷**（含 **1987–2024 历年统考真题 37 套** + **2026 李林冲刺 6 套模拟卷**）及 **1,300+ 分科专项题**，支持 180 分钟模考计时、屏幕演草白板与三维错题归因。
- **25 个单步交互仿真实验室**：涵盖 408 数据结构 / 计组 / OS / 计网（AVL 旋转、KMP `next`、Cache 映射、五段流水线、PV 信号量、TCP 拥塞控制等）及高数、线代、政治可视化仿真。
- **Obsidian 双向同步 & AI 按需制卡**：直接读写本地 `.md` 知识库并实时增量索引；支持由 AI 根据个人笔记、PDF 讲义与错题一键提炼生成 **SM-2 间隔重复闪卡**，配合闯关翻卡巩固记忆（无固定死板内置卡包，完全贴合个人薄弱点）。
- **政治史纲地图 & 英语背词**：提供 **1839–2026 史纲全景中国地图**（88 个历史节点、同城多史实切换）与英语真题点词即查、拼写默写巡航背词。
- **电脑即服务器（移动端跨屏）**：支持同 Wi-Fi 扫码、免费 Cloudflare Tunnel 远程访问与 PWA 全屏运行，详见 [部署与互联指南](docs/DEPLOYMENT.md)。

---

## 技术架构

| 层级 | 核心技术栈 | 核心职责 |
| :--- | :--- | :--- |
| **前端交互层** | React 19 · TypeScript 6 · Vite 8 · Tailwind CSS v4 · Zustand · TanStack Query | 刷题工作台、25 个交互实验室、AI 流式伴学抽屉、主题切换 |
| **图谱与排版** | D3.js · `@xyflow/react` · KaTeX · `pdfjs-dist` · `react-markdown` | 双链拓扑图谱、考点掌握度热力图、PDF 双栏精读与公式渲染 |
| **跨端壳层** | Electron 42 · Capacitor · PWA | 桌面端独立窗口与 Keep-Awake 防休眠、移动端 PWA / APK 适配 |
| **本地服务端** | Express 5 · Node.js 20+ (ESM) · SQLite (WAL) · `chokidar` | 本地知识库毫秒级监听、做题与 SM-2 持久化、多 CLI 安全桥接 |

```mermaid
flowchart LR
    Client["前端 / 跨端壳层<br/>React 19 + Vite 8 + Electron 42"] <-->|"REST / SSE 零缓冲流"| Server["本地微内核<br/>Express 5 + SQLite (WAL)"]
    Server <-->|"chokidar 增量同步"| Vault["本地 Obsidian Vault<br/>.md 笔记 / 错题 / 闪卡数据"]
    Server <-->|"ExamSyllabusGuard 考纲护栏"| AI["四级 AI 引擎<br/>Claude/Codex CLI · Ollama · 云端 API"]
```

---

## 和同类工具对比

| 维度 | Anki | 纯 Obsidian | 商业刷题 App | **CoreForge 研核（本地版）** |
| :--- | :---: | :---: | :---: | :--- |
| **408 / 数学真题与 KaTeX 判分** | 需手动导入 | 无原生刷题 | 有，但笔记割裂 | **1987–2024 真题 + 专项 + 演草** |
| **算法 / 高数交互动态仿真** | 无 | 无 | 极少 | **25 个单步仿真实验室** |
| **AI 导师联动** | 无 | 需第三方插件 | 通用问答为主 | **9 位分科导师 + 题干直连 + 考纲护栏** |
| **SM-2 闪卡与本地 `.md` 兼容** | 封闭数据库 | 原生 `.md` 但无题库 | 锁死在云端 | **直连 Obsidian `.md` + AI 按需提炼闪卡** |
| **隐私、广告与收费** | 开源免费 | 本地免费 | 会员订阅 / 弹窗 | **MIT 开源，本地免登无限制运行** |

---

## 实机预览

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/app_05_quiz_center.png" width="100%" alt="1987–2024 历年真题与 2026 模拟卷刷题中心" />
      <p align="center"><sub><strong>刷题中心</strong>：1987–2024 真题整卷 + 2026 模拟卷 + 题型专项</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/app_09_ai_chat_pet.png" width="100%" alt="分科 AI 导师工作台" />
      <p align="center"><sub><strong>分科 AI 导师</strong>：开源无限直连，支持本地 CLI 与流式推理</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="考点掌握度热力图与双链知识图谱" />
      <p align="center"><sub><strong>知识图谱与提分急救</strong>：红黄绿掌握热力定位薄弱考点</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/app_07_politics_map.png" width="100%" alt="1839–2026 考研政治史纲全景地图" />
      <p align="center"><sub><strong>1839–2026 史纲地图</strong>：同城多史实串联与命题排雷</sub></p>
    </td>
  </tr>
</table>

---

## 详细文档与架构

- [功能与 25 个仿真课件详解](docs/FEATURES.md) — 四科工具链、AI 导师详细用法、快捷键表与备考路线
- [本地部署与手机跨端指南](docs/DEPLOYMENT.md) — AI 模型配置、工程脚本、局域网/公网穿透与 PWA
- [Android PWA 与 APK 编译指南](docs/ANDROID_GUIDE.md) — 手机端适配方案与 Capacitor APK 打包
- [开源架构说明](docs/OPEN_SOURCE_ARCHITECTURE.md) · [开发者贡献指南](CONTRIBUTING.md) · [更新日志](CHANGELOG.md)

> 本仓库为开源单机版（无账号登录与商业积分体系）；云端多用户托管版源码位于 [qts2218346424-cyber/coreforge-web](https://github.com/qts2218346424-cyber/coreforge-web)。

---

## Star History

<a href="https://star-history.com/#qts2218346424-cyber/coreforge-kaoyan&Date">
  <img src="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date" width="100%" alt="Star History Chart" />
</a>

---

## 支持与协议

如果这个项目对你的备考或开发有帮助，**觉得有用请点个 Star**！欢迎通过 [Issues](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) 提交真题勘误与功能建议，或认领带有 `good first issue` 标签的任务参与贡献。

本项目基于 [MIT License](LICENSE) 开源。
