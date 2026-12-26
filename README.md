<div align="center">
  <img src="public/icon-192.png" alt="研核" width="80" />
  <h1>CoreForge 研核</h1>
  <p><strong>本地优先的考研工作台 · 真题、错题复习、Obsidian 笔记与 AI 陪学</strong></p>

[Windows 下载](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) · [从源码运行](#从源码运行) · [陪学中心](#陪学中心) · [演示视频](docs/demo.mp4) · [English](README.en.md)

[![CI](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg)](.github/workflows/ci.yml)
[![MIT](https://img.shields.io/badge/license-MIT-4855b5)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-24-267a49)](package.json)

</div>

**打开工作台，先看今天该复习什么。** 例如，最近两次练习都答错了同一道矩阵题，顶栏铃铛会提示「数学 · 同题反复出错」。从提醒进入错题本，重新推导并交卷。最近一次有效作答正确后，这条反复出错提醒就会消失。整个过程不需要配置模型。

本仓库是 **MIT 开源的本地单机版**，默认免登录。学习记录保存在本机 SQLite，笔记使用 Markdown，可以直接挂接已有的 Obsidian Vault。[在线体验版](https://claudexxb.online) 是独立维护的托管服务。

> **版本提示**：`v2.1.0` 已在 `main` 源码中整合 **五大开创性开源内核**（双时序 L1–L5 认知记忆、贝叶斯 HITL 进化闭环、零云端锁定混合 Agent Runtime、真题排雷单文件实验台规范、开放文件无损 Markdown/LaTeX 往返）、行动化可视化看板升级与公式截断自愈修复。已有的 v1.8.1 安装包不含这些更新；现在体验请从源码启动，或用当前源码构建 Docker 镜像。

[![研核本地工作台，点击查看演示](docs/screenshots/oss_01_dashboard.png)](docs/demo.mp4)

## 为什么 CoreForge 不只是刷题工具：五大开创性开源范式

市面上的备考软件往往停留在「堆题库 + 贴 PDF + 套壳聊天」。**CoreForge 研核**探索的是一套可被社区直接复用、可验证、无供应商锁定的**本地优先智能学习架构**：

| 开创性范式 | 解决的核心痛点 | 可审计实现源码 |
| --- | --- | --- |
| **1. 双时序学习认知记忆协议（L1–L5）** | 普通 AI 聊完就忘，也分不清“以前不会”和“现在已经攻克”。我们把学习记忆拆成工作 / 会话 / 情景 / 双时序语义 / 长期画像五层，并在复测答对时自动完成 `weak_point → mastered` 状态继任关闭旧弱点。 | [memory.ts](server/agent-core/memory.ts) · [memory-consolidation.ts](server/memory-consolidation.ts) |
| **2. 结果归因、可无损回滚的贝叶斯进化闭环** | 大多数“AI 教练”只靠提示词人设玄学调参。这里每次教学策略介入都会在后续真实交卷 / SM-2 复习中结算为 Beta 平滑评分，自动生成**四科总时长守恒**的待确认计划提案，支持原子快照一键采纳与随时无损回滚（HITL）。 | [evolution.ts](server/agent-core/evolution.ts) · [cognitive.ts](server/routes/cognitive.ts) |
| **3. 零云端锁定的四级混合 Agent 运行时** | 学习隐私不能绑死在单一云 API 上。内置 `本机 CLI 桥接（Claude Code / Codex / Antigravity）→ 本地模型（Ollama / LM Studio）→ 远程 API → 纯规则离线基线` 四级降级，配合独立异步 SQLite Worker、AbortSignal 真取消与工具预算护栏。 | [runtime.ts](server/agent-core/runtime.ts) · [center-worker.ts](server/db/center-worker.ts) |
| **4. 真题排雷导向的零依赖单文件实验台规范** | 告别“只能看不能练”的装饰动画。我们将高数 / 线代 / 408 抽象考点封装为零 CDN 单文件交互实验台，内置首项抵消红灯预警、漏乘因子 $r$ 误差量化对比、向量拖拽磁吸命中与即场自测。 | [coursewares/](src/data/coursewares/) · [coursewareThemePatch.ts](src/utils/coursewareThemePatch.ts) |
| **5. 开放文件主权与学术级无损往返** | 拒绝私有云库锁死学习资产。全部笔记直读直写本地 `.md`（兼容 Obsidian），内置词内下划线无损编解码、LaTeX 乱码自愈与**公式边界安全截断**（绝不在 `$...$` 内部暴力腰斩）。 | [markdownRichCodec.ts](src/utils/markdownRichCodec.ts) · [mathSanitizer.ts](src/utils/mathSanitizer.ts) |

### 可独立借鉴与未来拆包方向

如果你正在开发教育类 Agent、知识库工具或本地优先应用，以下 4 个子内核可以直接抽离参考：
- **`learning-memory-core`**：面向学习场景的 L1–L5 双时序记忆建模与历史状态跃迁协议；
- **`hitl-bayesian-coach`**：带人类在环审批、时长守恒约束与一键快照回滚的策略评估器；
- **`local-agent-runtime`**：单进程可观测、带工具白名单/调用预算/真取消与独立 SQLite Worker 的执行内核；
- **`exam-trap-lab-spec`**：零外部 CDN 依赖、亮/暗/护眼三主题自动注入的交互式学科仿真规范。

## 陪学中心

点击桌面或手机顶栏的 **铃铛**。两个页签分别回答「接下来练什么」和「AI 正在做什么」。

### 学习提醒

| 提醒 | 触发条件 | 下一步 |
| --- | --- | --- |
| 今日练习 | 已判分题数低于每日目标，默认目标 20 题 | 去练习，按剩余题量选下一组 |
| 错题到期 | 活跃错题已到复习日，或还没有安排复习日 | 到错题本独立重做 |
| 同题反复出错 | 最近 12 份答卷中，同题至少错两次，最近有效作答仍错且尚未掌握 | 对比错因，重做验证 |
| 目标达成 | 今日已判分题数达到目标 | 查看研学进度 |
| 近七天回顾 | 包含今天在内，至少 3 天有判分记录 | 查看题量、正确率和趋势 |

提醒按北京时间、身份和类型去重，可标为已读、推迟一小时、今天忽略，或整体关闭。关闭后仍可查看任务。提醒由本地规则计算，**不调用模型、不修改计划、不在应用关闭后推送**。

### 任务记录

发起伴学对话、知识库助手或笔记问答，再打开 **任务记录**，可以看到当前阶段、耗时、工具调用次数和最近 24 条结果。点击 **停止** 会通知执行器取消任务，已完成的文件写入或模型计费不会回滚。

运行时沿用原有模型接入方式，包括 Codex、Antigravity、Claude Code、Ollama、LM Studio 和已配置的 API。没有模型时仍可使用题库、错题复习、笔记和提醒。**本地运行客户端不等于模型离线运行**：第三方 CLI、远程 API 可能发送问题和相关笔记，并按提供方规则计费。仅需离线练习时可不配置它们。

## 从源码运行

准备 **Git 和 Node.js 24**。首次启动：

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan
npm ci
node -e "const fs=require('node:fs'); if(!fs.existsSync('server/config.json')) fs.copyFileSync('server/config.example.json','server/config.json')"
```

把 `server/config.json` 中的 `vaultPath` 设为已有文件夹的绝对路径，例如 `D:/Study/Kaoyan`。第一次体验建议选空目录；接入现有笔记库前先备份。随后运行：

```bash
npm run dev:all
```

浏览器打开 [localhost:5173](http://localhost:5173)，后端默认端口为 3001。可通过 [健康检查](http://localhost:3001/api/health) 确认服务已启动。若已有本地配置，请保留它，不要将密钥、数据库或个人笔记提交到 Git。

### 桌面版和 Docker

- **Windows**：在 [Releases](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) 选择安装包，或在 Windows 源码目录执行 `npm run pack` 自行打包。辅助脚本见 [scripts/windows](scripts/windows/)。
- **Docker**：检查 [docker-compose.yml](docker-compose.yml) 的挂载与端口后执行 `docker compose up -d --build`，访问 [localhost:3001](http://localhost:3001)。默认将 `./data` 映射到 `/data`，将 `./vault` 映射到 `/data/vault`。请在设置中确认知识库路径为 `/data/vault`，避免已有配置覆盖挂载路径。仅本机使用时建议将端口映射设为 `127.0.0.1:3001:3001`。
- **手机 / 平板**：见 [局域网与 PWA 指南](docs/DEPLOYMENT.md) 和 [Android 打包指南](docs/ANDROID_GUIDE.md)。默认免登录模式下，连接到同一服务的设备共享本地身份、学习数据和停止任务的权限。请只在可信网络中使用。

**升级与备份**：退出服务后，备份整个数据目录、Vault 和配置文件。源码运行默认数据库为 `data/coreforge.sqlite`，桌面版位于 Electron 用户数据目录下的 `data/`。启动时自动新增任务历史和提醒状态表，不需要重新导入题库。

## 学习工作流

| 真题与错题 | 知识库与图谱 |
| --- | --- |
| ![真题中心](docs/screenshots/oss_04_quiz_center.png) | ![知识图谱](docs/screenshots/oss_06_knowledge_graph.png) |
| 用 408、数学、英语、政治题目练习，记录错因并安排重练。 | 用 Markdown 和双链把题目、易错点和课程笔记串起来。 |
| ![交互实验](docs/screenshots/oss_05_study_lab.png) | ![AI 伴学](docs/screenshots/oss_07_ai_chat.png) |
| **交互实验**：先观察算法过程，再回到题目验证推导。 | **AI 伴学**：结合笔记追问具体步骤，在陪学中心观察执行进度。 |

[功能全景](docs/FEATURES.md) · [本地演示动图](docs/demo.gif) · [完整介绍视频](docs/media/coreforge_flagship_demo.mp4)

## 开发与验证

```bash
npm run test:cognitive # 五层记忆、六角色协作、进化闭环与 HTTP 联调
npm run test:runtime  # 运行时、并发、提醒、HTTP 与 SQLite Worker
npm run test:server   # 含上面的专项测试和既有服务端回归测试
npm run build:all     # 前端、服务端和陪学 Worker
```

新功能从 [顶栏组件](src/components/layout/AgentCenter.tsx) 进入，经 [陪学 API](server/routes/agent-center.ts) 访问 [任务运行时](server/agent-core/runtime.ts) 和 [SQLite Worker](server/db/center-worker.ts)。运行时是单进程的；当前不提供跨进程取消或崩溃后自动续跑。

- [Agent Runtime 架构、接口与配置](docs/agent-runtime.md) · [五层记忆、六师协同与自我进化](docs/cognitive-architecture.md) · [整体架构](docs/OPEN_SOURCE_ARCHITECTURE.md) · [更新日志](CHANGELOG.md)
- [问题反馈](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) · [题目勘误](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md) · [讨论区](https://github.com/qts2218346424-cyber/coreforge-kaoyan/discussions)

欢迎贡献题目勘误、复习规则与测试。反馈时请附上版本、运行方式、复现步骤和预期结果，并移除个人笔记、密钥和会话信息。代码许可见 [MIT License](LICENSE)。
