<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核

**开源免费的考研 AI 定制伴学 + 本地双链知识库与错题本（408 / 数学 / 英语 / 政治）。**

简体中文 · [English](README.en.md)

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![在线试用](https://img.shields.io/badge/在线试用-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![实机展厅](https://img.shields.io/badge/实机展厅-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge 研核流程演示：AI 定制伴学 × Obsidian 知识库 × 错题闭环" />
</a>

<sub>题库 App 市面上已经有很多；真正属于你且无法被替代的，是**结合个人知识库的定制化 AI 伴学、本地私有的 `.md` 笔记体系与错题数据**。</sub>

</div>

---

## 一、重头戏：结合个人知识库的定制化 AI 伴学

区别于通用的“聊天框套壳”，CoreForge 让 AI 真正读懂你的**本地笔记、历史错题与考点掌握度画像**，为每位考生提供因人而异的备考辅导：

- **基于个人知识库的精准辅导**：AI 伴学直接挂载你的 Obsidian Vault 笔记与错题记录。面对你的薄弱章节，它不是泛泛背书，而是结合你写过的笔记批注、错因记录（概念不清 / 计算失误 / 没思路）进行靶向拆解。
- **9 位分科与场景专精导师**：内置 408「研小核」、数学「数小通」、政治「政小原」、英语「英小研」、规划「规小航」、知识库管家「墨卷」、命题「真题官」、408 手写代码教练「码道」与情绪减压「奶龙」，分别匹配对应学科的思维链与公式/代码推导规范。
- **做题原地追问 & 讲义伴读（`Ctrl+J`）**：刷题或精读讲义时，一键携带当前题干、你的错选与上下文打开伴学抽屉；讲解内容支持一键沉淀回本地 `.md` 笔记、提炼为 **SM-2 间隔重复闪卡**，或直接**「考我 3 道题」**随堂验收。
- **考纲防超纲护栏 & 双师会诊**：内置 `ExamSyllabusGuard` 考纲校验，自动拦截超纲内容（如数二自动过滤级数与线面积分）；支持双导师同台对比思路与「严谨 / 直观 / 启发 / 冲刺 / 追问」多模式切换。
- **复试模拟导师连环追问**：初试结束后无缝进入复试冲刺，支持英语自我介绍计时跟读与专业课高频面试题多轮追问。
- **多引擎自由驱动（零云端绑定）**：支持云端 API（DeepSeek / OpenAI / Anthropic）、本地 **Ollama / LM Studio** 离线零费用运行，或桥接本机 **Claude Code CLI / Codex CLI / Google Antigravity** 直接读写重构你的本地知识库。

---

## 二、重头戏：Obsidian 双链笔记与本地私有知识库系统

所有的讲义精读、AI 讲解沉淀与错题复盘，全部以纯正 Markdown 留在你自己的硬盘里：

- **100% 本地私有 & 原生兼容 Obsidian**：直接挂载你的本地 Obsidian Vault，双向实时同步 `.md` 文件；原生解析 `[[WikiLink]]` 双链、标签与 KaTeX 数学公式，不锁死在任何云端封闭数据库。
- **双链知识图谱 & 掌握度热力图**：自动构建考点与笔记的关联网络，并根据做题与复习表现动态着色红/黄/绿掌握度，一眼锁定提分盲区并直达对应笔记与专项练习。
- **笔记 · 闪卡 · 错题三位一体**：从笔记或 PDF 讲义划词即可生成 SM-2 记忆卡与习题册错题索引，形成「阅读笔记 → AI 拆解 → 制卡记忆 → 错题回炉 → 沉淀回 `.md`」的完整知识飞轮。

---

## 内置零门槛 LLM-Wiki × 双时序 AI 记忆链路

本项目将 Karpathy `llm-wiki` 知识库范式与前沿 AI 记忆机制（Mem0 抽取、Letta 自编辑记忆、Zep/Graphiti 双时序事实继任）**全自动内置**于本地引擎中。你无需学习任何维护命令，正常上传文件、读写笔记或向 AI 提问即可自动驱动整套系统：

```mermaid
flowchart LR
    U["上传资料 / 读写笔记 / AI 对话"] --> RAW["raw-sources/ (原件不可变留档)"]
    RAW --> ORG["wiki-organizer (编译笔记 + 多页融合)"]
    U --> WIKI["wiki/ (.md 知识库与错题本)"]
    ORG --> WIKI
    WIKI --> IDX["wiki/index.md (全局总目录)"]
    IDX --> AI["AI 伴学 Agent (混合检索 + 问答沉淀)"]
    MEM["wiki/memory.md (双时序记忆档案)"] --> AI
    AI --> MEM
    AI --> LOG["wiki/log.md (演进日志)"]
    WIKI --> LOG
    SCH["定时巡检 (自愈修复 + 记忆巩固)"] --> IDX
    SCH --> MEM
```

- **上传即留档与多页融合**：通过资料摄取上传的文件会先留档到 `raw-sources/已摄取资料/`，随后生成结构化笔记、自动创建目录 `_index.md`、匹配旧笔记幂等追加双向关联，并实时同步 `wiki/index.md` 与 `wiki/log.md`。
- **阅读即呈现关联网络**：打开任意笔记时，后台自动计算反向链接（`backlinks`）与关联推荐（`relatedNotes`）。
- **对话自带双时序记忆与混合检索**：对话自动注入全局索引摘要与 Top-8 活跃记忆；集成中文 2-gram + BM25-lite + 图谱热度的混合检索 (`hybridSearchNotes`)；错题归档或攻克考点时，自动在 `wiki/memory.md` 中关闭旧事实有效期并建立继任链，AI 也可主动将高价值问答沉淀到 `wiki/05-AI问答沉淀/`。
- **后台自愈与衰减巩固**：定时巡检自动补全缺失 Frontmatter、合并近似标签、刷新索引，并对长期低活跃记忆执行指数衰减巩固。

---

## 三、高效备考核心工具闭环

- **习题册错题 3 步秒录**：内置 **1,200+ 考研真题与经典专项题库**（含 228 道 408 经典题、974 道数学经典好题及 145 张核心闪卡），支持纸质习题册按章节/题号 + 错因（概念不清 / 计算失误 / 没思路）3 步秒录（可选拍照），**1、3、7、15 天自动提醒重做**，做对即移出。
- **目标院校分差诊断**：填写目标院校与去年复试线，模考后直出「预估总分、距目标差几分、最易提分科目」并生成高清战报图。
- **三阶段「今日清单」**：按考前天数自动切换基础 / 强化 / 冲刺重心，聚合每日到期闪卡、错题重做、阶段刷题与番茄专注。
- **分科硬核工具**：**408** 错题直达 **29 个单步交互仿真实验室**（AVL、KMP、Cache、页表、流水线、PV 信号量、排序对比等）；**数学**按题型归类错题；**英语**按真题考频背词、长难句拆解与 20 分制作文精批；**政治** 1839–2026 史纲全景地图与主观题关键词挖空默写。
- **手机优先（390px）+ PWA 离线**：支持局域网扫码 / 免费隧道穿透与 PWA 离线缓存，碎片时间流畅刷卡、背词、录错题。

---

## 四、实机画面与核心场景演示

<a href="https://claudexxb.online">
  <img src="docs/screenshots/app_09_ai_chat_pet.png" width="100%" alt="结合个人知识库的定制化 AI 导师伴学工作台" />
</a>
<p align="center"><sub><strong>定制化 AI 伴学工作台</strong>：9 位分科导师直连本地知识库笔记与错题上下文，支持多引擎流式推理与知识沉淀</sub></p>

<a href="https://claudexxb.online">
  <img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="Obsidian 双链知识图谱与考点掌握度热力图" />
</a>
<p align="center"><sub><strong>Obsidian 双链知识图谱与热力定位</strong>：原生兼容本地 <code>.md</code> 双链，红黄绿掌握度实时着色并直达薄弱点急救</sub></p>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_01_dashboard.png" width="100%" alt="今日清单与三阶段备考驾驶舱" />
      <p align="center"><sub><strong>今日清单驾驶舱</strong>：自动切换基础/强化/冲刺重心，聚合闪卡、错题与目标分差</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_05_quiz_center.png" width="100%" alt="历年真题模考、习题册错题秒录与题型专项" />
      <p align="center"><sub><strong>真题模考与错题中心</strong>：1987–2024 统考真题、纸质习题册 3 步秒录与 1/3/7/15 天重做</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/02_lab_408_avl.png" width="100%" alt="408 单步交互仿真实验室" />
      <p align="center"><sub><strong>29 个单步交互仿真实验室</strong>：AVL 旋转、Cache、页表、流水线与 PV 信号量一步步推演</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_04_flashcard_game.png" width="100%" alt="SM-2 间隔重复闪卡与闯关复习" />
      <p align="center"><sub><strong>SM-2 闪卡与闯关模式</strong>：由 AI 从个人笔记与错题提炼生成，碎片时间高频巩固</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_07_politics_map.png" width="100%" alt="1839–2026 考研政治史纲全景地图" />
      <p align="center"><sub><strong>1839–2026 史纲全景地图</strong>：百年重大事件地理坐标串联 + 主观题关键词挖空默写</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_10_dark_dashboard.png" width="100%" alt="暗夜沉浸研学主题与多主题适配" />
      <p align="center"><sub><strong>多主题沉浸护眼</strong>：支持暗夜、护眼草木绿与极简主题，长时间刷题读笔记不刺眼</sub></p>
    </td>
  </tr>
</table>

---

## 快速开始

### 方式一：在线试用（免安装）
- 云端体验站：[**https://claudexxb.online**](https://claudexxb.online)
- 在线实机展厅：[**qts2218346424-cyber.github.io/coreforge-kaoyan**](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

### 方式二：3 行命令本地运行（Node.js >= 20）
```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```
启动后访问 `http://localhost:5173`。单机版**免登录、无积分限制**，所有笔记与错题数据完全保存在你自己的磁盘与 Obsidian Vault 中。

---

## 和同类工具对比

| 维度 | Anki | 纯 Obsidian | 商业刷题 App | **CoreForge 研核（本地版）** |
| :--- | :---: | :---: | :---: | :--- |
| **结合个人知识库的 AI 伴学** | 无 | 需第三方插件 | 通用问答为主 | **9 位分科导师直连 `.md` 笔记与错题画像** |
| **本地 Obsidian `.md` 与图谱** | 封闭数据库 | 原生支持 | 锁死在云端 | **双向同步 `.md` + 掌握度热力图谱** |
| **纸质习题册错题秒录** | 需手动制卡 | 手动建文档 | 仅限 App 内题库 | **3 步秒录题号+错因，1/3/7/15 天提醒** |
| **408 算法 / 机理交互仿真** | 无 | 无 | 极少 | **错题直达 29 个单步仿真实验室** |
| **隐私、广告与收费** | 开源免费 | 本地免费 | 会员订阅 / 弹窗 | **MIT 开源，本地私有，永久免费** |

---

## 详细文档与架构

- [功能与 29 个仿真实验室详解](docs/FEATURES.md) — 四科工具链、AI 导师用法与备考路线
- [本地部署与手机跨端指南](docs/DEPLOYMENT.md) — AI 引擎配置、局域网扫码 / 公网穿透与 PWA
- [Android PWA 与 APK 编译指南](docs/ANDROID_GUIDE.md) — 手机端适配与 Capacitor APK 打包
- [开源架构说明](docs/OPEN_SOURCE_ARCHITECTURE.md) · [版本发布 (Releases)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases) · [更新日志](CHANGELOG.md)

> 本仓库为开源单机版（无账号登录与商业积分限制）；云端多用户托管版源码位于 [qts2218346424-cyber/coreforge-web](https://github.com/qts2218346424-cyber/coreforge-web)。

---

## 近期体验与视觉精修（2026-12-03）

- **暗黑模式高对比度加固**：补全 `--color-warm-*` / `--color-cream-*`、透明背景变体、浅色渐变与彩色徽章文字的深色高对比反转规则，彻底解决笔记目录树与整卷库在暗黑模式下的文字发暗问题。
- **多端触屏导览与手册升级**：扩展 `useIsMobile`（新增 `isTouchPrimary` 平板/手机识别），为新注册账号自动触发实景导览，将实景向导、编辑器向导与手册第 3 视图全面优化为触屏操作优先。
- **平板顶栏倒计时与目录体验**：平板宽度下保持考研初试倒计时常驻可见，并完善了多端顶栏导航响应一致性。

---

## Star History

<a href="https://star-history.com/#qts2218346424-cyber/coreforge-kaoyan&Date">
  <img src="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date" width="100%" alt="Star History Chart" />
</a>

---

## 支持与协议

如果这个项目对你的备考有帮助，欢迎点个 **Star**！欢迎通过 [Issues](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) 提交勘误与建议。本项目基于 [MIT License](LICENSE) 开源。
