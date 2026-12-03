<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge 研核 Logo" />
</a>

# CoreForge 研核

**开源免费的考研错题本 + 复习系统（408 / 数学 / 英语 / 政治）：你自己的错题数据 + 本地私有 + 免费。**

简体中文 · [English](README.en.md)

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![在线试用](https://img.shields.io/badge/在线试用-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![实机展厅](https://img.shields.io/badge/实机展厅-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge 研核流程演示：3 步秒录错题 → 今日清单 → 分差诊断 → 408 实验室" />
</a>

<sub>为什么不用商业刷题 App？题库粉笔、王道已经有了——真正值钱的是你自己的错题数据、本地私有、永久免费、不夹广告。</sub>

</div>

---

## 为什么做这个项目？（对考生最实用的 6 件事）

1. **习题册错题 3 步秒录（不抄题、不碰版权）**
   - 内置 **660 题、880 题、1800 题、王道四本、肖 1000** 章节目录：选书 → 选章 → 点题号和错因（概念不清 / 计算失误 / 没思路），可选拍一张照。
   - **1、3、7、15 天后自动提醒重做**（「重做 660 第 3 章第 17 题」），重做对了自动移出，做错了重置周期；支持一键导出 Markdown 放进 Obsidian。
2. **「离目标院校还差几分」**
   - 填好目标院校和去年复试线，每次全真模考交卷或打开首页直接告诉你：**「预估总分 352，距目标 370 差 18 分，最容易提分的是数学线代（正确率 54%）」**，并可一键生成高清战报图。
3. **首页就是「今日清单」**
   - 打开就是今天要做的事：复习 N 张闪卡 · 重做 M 道错题 · 新做 408/数学 10 题 · 政治选择/默写 · 英语高频词，每项一键开始。
   - 按考前天数自动切换阶段：**基础（3–6 月）重新题 · 强化（7–9 月）重错题 · 冲刺（10–12 月）重模考与政治背诵**，整合番茄钟与薄弱点急救，不再东翻西找。
4. **分科目的硬核工具**
   - **408**：每道错题自动挂到考纲知识点，从错题卡片直接打开可视化实验室（PV 信号量、页表、Cache 映射、CPU 流水线、排序对比等 **29 个单步仿真**）。
   - **数学**：错题按「题型」归类而非章节（如「中值定理构造辅助函数」），支持拍照公式识别。
   - **英语**：高频词按**历年真题出现次数**排序背诵，保留 20 分制四维作文批改，新增**真题长难句拆解**。
   - **政治**：1839–2026 史纲全景地图 + 冲刺期主观题**「关键词挖空默写」**，直接填阅卷踩分关键词。
5. **手机优先（390px 流畅 + 离线可用）**
   - 食堂、排队、睡前单手刷卡、刷政治选择题、记习题册错题在 390px 宽度下流畅不溢出；内置 PWA Service Worker 与离线操作队列，断网也能记，联网自动同步。
6. **复试冲刺包（留到 4 月上岸）**
   - 初试结束不用卸载：内置英语自我介绍模板（2 分钟计时脱稿跟读）+ 40+ 专业课高频面试题（AI / 本地模拟导师 3 轮连环追问）。

---

## 快速开始

### 方式一：在线试用（免安装）
- 云端体验站：[**https://claudexxb.online**](https://claudexxb.online)
- 在线宣传展厅：[**qts2218346424-cyber.github.io/coreforge-kaoyan**](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

### 方式二：3 行命令本地运行（Node.js >= 20）
```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```
启动后访问 `http://localhost:5173`。本地单机版**免登录、无积分限制**，所有错题、笔记与复习进度完全保存在你自己的电脑磁盘与 Obsidian Vault（`.md`）中。

---

## 和同类工具对比

| 维度 | Anki | 纯 Obsidian | 商业刷题 App | **CoreForge 研核（本地版）** |
| :--- | :---: | :---: | :---: | :--- |
| **660/880/1800/王道 错题秒录** | 需手动截图制卡 | 手动建文档 | 只能记 App 内题库 | **3 步秒录题号+错因，1/3/7/15 天提醒** |
| **目标院校分差与提分定位** | 无 | 无 | 仅看单次正确率 | **模考后直出院校分差与最易提分科目** |
| **408 算法 / 机理交互仿真** | 无 | 无 | 极少 | **错题直达 29 个单步仿真实验室** |
| **双链笔记与本地 `.md` 兼容** | 封闭数据库 | 原生支持 | 锁死在云端 | **直接读写本地 Obsidian `.md`** |
| **隐私、广告与收费** | 开源免费 | 本地免费 | 会员订阅 / 弹窗 | **MIT 开源，本地私有，永久免费** |

---

## 详细文档与架构

- [功能与 29 个仿真实验室详解](docs/FEATURES.md) — 四科工具链、快捷键表、三阶段备考建议
- [本地部署与手机跨端指南](docs/DEPLOYMENT.md) — AI 模型配置、局域网扫码 / Cloudflare Tunnel 与 PWA
- [Android PWA 与 APK 编译指南](docs/ANDROID_GUIDE.md) — 手机端适配方案与 Capacitor APK 打包
- [开源架构说明](docs/OPEN_SOURCE_ARCHITECTURE.md) · [产品路线图](docs/PRODUCT-VISION.md) · [更新日志](CHANGELOG.md)

> 本仓库为开源单机版（无账号登录与商业积分限制）；云端多用户托管版源码位于 [qts2218346424-cyber/coreforge-web](https://github.com/qts2218346424-cyber/coreforge-web)。

---

## 支持与协议

如果这个错题本和复习系统对你的上岸有帮助，欢迎点个 **Star**！
欢迎通过 [Issues](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) 提交真题勘误与功能建议。本项目基于 [MIT License](LICENSE) 开源。

---

### 内容更新日志
- **题库与闪卡扩充（408 + 数学）**：修正 4 张已有闪卡勘误并加入内容修订自动刷新机制（不覆盖 SM-2 进度）；新增 408 闪卡 18 张（v3）与数学闪卡 16 张（v5）；新增 408 经典选择题 72 道（总计 228 道）及数学经典好题 30 道（总计 974 道）。
- **互动实验室扩充（26 → 29 个）**：新增哈夫曼树构造与 WPL 编码实验室、磁盘调度算法仿真器（FCFS/SSTF/SCAN/LOOK/C-SCAN/C-LOOK）、Cache 地址划分与虚拟页表计算实验室。
- **UI 与交互体验精修**：合并首页「今日清单」冗余引导、阶段切换改用三段式居中胶囊、全站顶栏保留唯一主题自适应倒计时、全面适配护眼草木绿等 4 套主题、全局新增「← 返回」上一页导航与 `Alt + ←` 快捷键、AI 伴学顶栏默认收起并支持悬浮条下拉快切 9 位导师（已同步云端版）。
