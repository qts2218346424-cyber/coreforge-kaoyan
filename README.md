<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核

**开源考研刷题 + 本地知识库：408 / 数学 / 英语 / 政治历年真题、AI 分步讲解、SM-2 闪卡、知识图谱，本地免登运行，兼容 Obsidian。**

简体中文 · [English](README.en.md)

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![在线试用](https://img.shields.io/badge/在线试用-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![实机展厅](https://img.shields.io/badge/实机展厅-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge 研核核心流程演示：真题作答 → AI 分步讲解 → 生成闪卡 → 知识图谱" />
</a>

<sub>演示流程：真题刷题判分 → AI 导师分步讲解 → 生成 SM-2 记忆闪卡 → 考点掌握度热力图与双链知识图谱</sub>

</div>

---

## 快速开始

### 方式一：在线试用（免安装）
- 云端体验站：[**https://claudexxb.online**](https://claudexxb.online)（包含 5 个免登录交互实验室，试玩记录注册后可同步）
- 在线宣传展厅：[**qts2218346424-cyber.github.io/coreforge-kaoyan**](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

### 方式二：3 行命令本地启动（Node.js >= 20）
```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```
启动后访问 `http://localhost:5173`。单机版无登录拦截与积分限制，数据保存在本地磁盘与你的 Obsidian Vault（`.md`）中。

---

## 核心数据与能力

- **真题与模考题库**：内置 **43 套整卷**（含 **1987–2024 历年统考真题 37 套** + **2026 李林冲刺 6 套模拟卷**）及 **1,300+ 分科专项题**，支持 180 分钟模考计时、屏幕演草白板与三维错题归因。
- **25 个单步交互仿真实验室**：涵盖 408 数据结构 / 计组 / 操作系统 / 计网（AVL 旋转、KMP `next`、Cache 映射、五段流水线、PV 信号量、TCP 拥塞控制等）与高数、线代、政治专题可视化。
- **AI 讲解与本地模型支持**：内置 408 / 数学 / 英语 / 政治分科导师，支持英语 20 分制四维作文批改、大题分步启发；可直连本机 **Ollama / LM Studio / Claude Code / Codex CLI** 或自填 DeepSeek / OpenAI API Key，无 AI 时亦可纯离线刷题。
- **SM-2 闪卡与双向 Obsidian 同步**：预置 **111 张高频闪卡**（408 38 张 · 数学 42 张 · 政治 31 张），支持从笔记/错题 AI 提炼制卡、速认闯关，并与本地 `.md` 知识库双向同步。
- **考研政治与英语专项**：内置 **1839–2026 史纲全景中国地图**（88 个历史节点、同城多史实切换）及英语真题点词即查、默写巡航背词。
- **电脑即服务器（移动端跨屏）**：支持同 Wi-Fi 扫码、免费 Cloudflare Tunnel 远程访问与 PWA 添加到主屏幕，详见 [部署与互联指南](docs/DEPLOYMENT.md)。

---

## 和同类工具对比

| 维度 | Anki | 纯 Obsidian | 商业刷题 App | **CoreForge 研核（本地版）** |
| :--- | :---: | :---: | :---: | :--- |
| **408 / 数学真题与 KaTeX 判分** | 需手动导入 | 无原生刷题 | 有，但笔记割裂 | **内置 1987–2024 真题 + 专项 + 演草** |
| **算法 / 高数交互动态仿真** | 无 | 无 | 极少 | **内置 25 个单步仿真实验室** |
| **双链笔记与本地 `.md` 兼容** | 封闭数据库 | 原生支持 | 锁死在云端 | **直接读写本地 Obsidian Vault** |
| **SM-2 间隔重复闪卡** | 原生强项 | 需装第三方插件 | 较弱 | **内置 111 张卡 + AI 从错题/笔记制卡** |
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
      <img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="考点掌握度热力图与双链知识图谱" />
      <p align="center"><sub><strong>知识图谱与提分急救</strong>：红黄绿掌握热力定位薄弱考点</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/app_03_flashcards.png" width="100%" alt="SM-2 记忆闪卡库" />
      <p align="center"><sub><strong>SM-2 闪卡库</strong>：111 张预置闪卡 + AI 智能提炼制卡</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/app_07_politics_map.png" width="100%" alt="1839–2026 考研政治史纲全景地图" />
      <p align="center"><sub><strong>1839–2026 史纲地图</strong>：同城多史实串联与命题排雷</sub></p>
    </td>
  </tr>
</table>

---

## 详细文档与架构

- [功能与 25 个仿真课件详解](docs/FEATURES.md) — 四科工具链、快捷键表、三阶段备考建议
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
