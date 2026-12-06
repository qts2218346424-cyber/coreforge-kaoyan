<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核

**Local-First AI 研学操作系统 & Obsidian 双链知识大脑（408 计算机 / 高等数学 / 考研英语 / 政治）。**

简体中文 · [English](README.en.md)

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![CI Check](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Docker Ready](https://img.shields.io/badge/Docker-Self--Hosted-2496ED?style=flat-square&logo=docker&logoColor=white)](#方式二docker-一键自托管挂载本地-obsidian-vault)
[![在线体验](https://img.shields.io/badge/在线体验-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online/login)
[![实机展厅](https://img.shields.io/badge/实机展厅-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online/login">
  <img src="docs/screenshots/hero_bento_banner.png" width="100%" alt="CoreForge 研核 Bento 全景：29 个交互仿真实验室 × Obsidian 双链图谱 × LaTeX 真题模考 × 史纲时空地图" />
</a>

> **⚡ 1 秒免注册在线体验**：访问 [**claudexxb.online/login**](https://claudexxb.online/login) 点击 **「1 秒免注册体验」**，或直接输入公共演示账号 `demo` / 密码 `CoreForgeDemo2026!`（只读沙箱隔离，立即畅玩 **84 套真题整卷 · 29 个算法/高数仿真实验室 · 145 张 SM-2 闪卡**）。

</div>

---

## 核心场景速览（2×2 实机演示矩阵）

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/02_lab_408_avl.png" width="100%" alt="29 个 408 与高数交互式仿真实验室" /></a>
      <p><strong>1. 29 个 408 / 高数交互式仿真实验室</strong><br /><sub>支持 <b>AVL 树 LL/RR/LR/RL 失衡高亮与单步回放</b>、KMP 状态机、Cache 映射、两级页表、PV 信号量同步与泰勒多项式逼近，支持脱离考研作为 CS 自学可视化工具独立使用。</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="Obsidian 双链知识图谱与掌握度热力图" /></a>
      <p><strong>2. Obsidian 原生双链 × 行内 <code>::</code> 闪卡秒转</strong><br /><sub>直接挂载本地 Vault 实时读写 <code>.md</code>，严格遵循 CommonMark 词内下划线无损往返，原生支持 <code>[[WikiLink]]</code>、KaTeX 公式与 3D 掌握度红黄绿热力图谱。</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/app_05_quiz_center.png" width="100%" alt="LaTeX 真题模考与错因归因重测" /></a>
      <p><strong>3. LaTeX 真题演草纸 + 错因归因重测闭环</strong><br /><sub>内置 1987–2026 历年真题与纸质习题册 3 步秒录，按「概念不清 / 公式记错 / 计算失误」生成病灶雷达并按 <b>1 / 3 / 7 / 15 天</b> 排期组装重测卷。</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/app_09_ai_chat_pet.png" width="100%" alt="四级 AI 引擎与分科导师工作台" /></a>
      <p><strong>4. 9 位分科 AI 导师 × 1839–2026 史纲时空地图</strong><br /><sub><code>Ctrl+J</code> 携带当前题干与个人笔记上下文原地追问，支持一键沉淀回 <code>.md</code> 与 SM-2 卡片；配套暗夜、护眼草木绿与极简三套沉浸主题。</sub></p>
    </td>
  </tr>
</table>

---

## 核心技术钩子：四级 AI 引擎无缝降级架构（0 API 费用跑通全站）

不同于只能绑定云端昂贵 Key 的套壳应用，CoreForge 在 [`server/local-agent-bridge.ts`](server/local-agent-bridge.ts) 中实现了**四级无缝降级 AI 引擎**：无论你是极客开发者（白嫖本地 CLI / 显卡跑 Ollama），还是完全断网的自习室考生，系统都能稳定运行：

```mermaid
flowchart TB
    REQ["用户发起 AI 伴学 / 笔记重构 / 错题诊断 (Ctrl+J)"] --> T1
    subgraph AI_TIERS["CoreForge 四级无缝降级 AI 引擎"]
        direction LR
        T1["Tier 1 · 本机 CLI Agent 桥接<br/>Claude Code CLI / Codex CLI / Antigravity<br/><b>0 额外 API 费用 · 原生读写 Vault</b>"]
        T2["Tier 2 · 本地私有大模型<br/>Ollama / LM Studio (DeepSeek-R1 / Qwen)<br/><b>100% 离线隐私 · 零网络依赖</b>"]
        T3["Tier 3 · 云端低成本 API<br/>DeepSeek / OpenAI / Anthropic 兼容端点<br/><b>多端点热切换与故障自动转移</b>"]
        T4["Tier 4 · 纯离线零 AI 基线<br/>SM-2 闪卡 + 29 个仿真实验室 + 真题/图谱<br/><b>无任何 AI 配置仍 100% 可用</b>"]
        T1 -->|未检测到本机 CLI| T2
        T2 -->|本地服务未启动| T3
        T3 -->|未配置密钥或断网| T4
    end
```

---

## 内置零门槛 LLM-Wiki × 双时序 AI 记忆链路

本项目将 Karpathy `llm-wiki` 知识库范式与前沿 AI 记忆机制（Mem0 抽取、Letta 自编辑记忆、Zep/Graphiti 双时序事实继任）**全自动内置**于本地引擎中。无需记忆任何维护指令，正常读写笔记或提问即可自动维护整座知识大脑：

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

- **上传即留档与多页融合**：上传的 PDF/文本资料先不可变留档至 `raw-sources/`，再编译生成结构化笔记、自动维护双向关联与 `wiki/index.md` / `wiki/log.md`。
- **混合检索与双时序记忆**：集成中文 2-gram + BM25-lite + 图谱热度的混合检索；攻克错题或更新认知时自动在 `wiki/memory.md` 建立事实继任链。

---

## 快速开始

### 方式一：在线 1 秒免注册体验（云端版）
- 直接访问 [**https://claudexxb.online/login**](https://claudexxb.online/login)，点击 **「⚡ 1 秒免注册体验」**，或使用只读公共账号 `demo` / `CoreForgeDemo2026!` 登入。

### 方式二：Docker 一键自托管（推荐 · 挂载本地 Obsidian Vault）
支持 Linux / macOS / Windows / NAS 一键部署，将你的本机 Obsidian 目录挂载进容器实现实时双向同步：

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
# 可选：在 docker-compose.yml 中将 ./vault 改为你本机 Obsidian Vault 路径
docker compose up -d --build
```

启动后浏览器访问 `http://localhost:3001`，内置 `/api/health` 健康探活与本地持久化 SQLite（`/data`）。

### 方式三：源码本地极速运行（Node.js >= 24）

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```

启动后访问 `http://localhost:5173`（Windows 桌面快捷启动与打包脚本位于 [`scripts/windows/`](scripts/windows/)）。单机版**免登录、无积分限制**，所有数据 100% 存储在你的本地磁盘中。

> 安装包党可直接前往 [GitHub Releases](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) 下载编译好的 Windows 桌面端安装包。

---

## 百校自命题与真题勘误共建计划

我们正在打造由考研人、CS 开发者共同维护的开放高质量题库与仿真实验平台：
- **发现真题答案/公式/解析瑕疵，或希望补充目标院校自命题专业课？**
  👉 [**点击提交真题勘误 / 自命题共建 Issue**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md)
- 提交有效勘误或 PR 合并后，若你在云端体验站（[claudexxb.online](https://claudexxb.online)）拥有账号，可在 Issue 中附上用户名获取 **研核 Pro 算力积分** 致谢。

---

## 和同类工具对比

| 维度 | Anki | 纯 Obsidian | 商业刷题 App | **CoreForge 研核（Local-First）** |
| :--- | :---: | :---: | :---: | :--- |
| **结合个人笔记的 AI 伴学** | 无 | 需复杂第三方插件 | 通用对话为主 | **9 位分科导师直连 `.md` 与错题画像（支持四级本地引擎）** |
| **本地 Obsidian `.md` 与图谱** | 封闭数据库 | 原生支持 | 锁死在云端 | **双向实时同步 `.md` + 掌握度红黄绿热力图谱** |
| **纸质习题册错题秒录** | 需手动制卡 | 手动建文档 | 仅限 App 内题库 | **3 步秒录章节+错因，1/3/7/15 天智能推题** |
| **CS 408 / 高数交互仿真** | 无 | 无 | 极少 | **29 个单步交互仿真实验室（AVL/Cache/页表/泰勒/特征值）** |
| **隐私、广告与部署方式** | 开源免费 | 本地免费 | 会员订阅 / 弹窗 | **MIT 开源 · 支持 Docker / Electron / Web，永久免费** |

---

## 近期重磅更新（2026-12-06）

- **编辑器往返无损守护**：引入 CommonMark 词内下划线边界规则与占位符保护（`tester_cf_2026`、`max_size_t` 不再误转为斜体），仅发生正文实质变更才触发未保存状态并完整保留 YAML Frontmatter。
- **408 AVL 树失衡高亮与单步回放**：触发 LL / RR / LR / RL 旋转瞬间以琥珀光环标记最小不平衡子树根节点，附带推导提示与单步回放控制。
- **顶栏防挤压与真实断网探活**：移除遮挡编辑器工具栏的居中浮条，改用 `/api/health` 异步探活与顶栏内嵌状态点；窄桌面屏幕自动将倒计时收敛为紧凑徽章。
- **工程化与自托管升级**：新增多阶段 `Dockerfile`、`docker-compose.yml`、GitHub Actions CI 质量门禁（`ci.yml`）及真题勘误共建模板，并将 Windows 脚本收敛至 `scripts/windows/`。

---

## 详细文档与架构

- [功能与 29 个仿真实验室详解](docs/FEATURES.md) — 四科工具链、AI 导师用法与备考路线
- [本地部署与手机跨端指南](docs/DEPLOYMENT.md) — Ollama / CLI 引擎配置、局域网扫码 / 隧道穿透与 PWA
- [Android PWA 与 APK 编译指南](docs/ANDROID_GUIDE.md) — 手机端适配与 Capacitor APK 打包
- [开源架构说明](docs/OPEN_SOURCE_ARCHITECTURE.md) · [版本发布 (Releases)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases) · [更新日志](CHANGELOG.md)

> 本仓库为开源单机版（免账号、无商业算力计费）；云端多租户托管版源码位于 [qts2218346424-cyber/coreforge-web](https://github.com/qts2218346424-cyber/coreforge-web)。

---

## Star History

<a href="https://star-history.com/#qts2218346424-cyber/coreforge-kaoyan&Date">
  <img src="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date" width="100%" alt="Star History Chart" />
</a>

---

## 支持与协议

如果这个项目对你的 CS 自学、考研备考或 Local-First 知识管理有帮助，欢迎点个 **Star**！欢迎通过 [Issues](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) 与 PR 参与共建。本项目基于 [MIT License](LICENSE) 开源。
