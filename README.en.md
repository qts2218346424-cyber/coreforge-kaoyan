<div align="center">

<a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge Logo" />
</a>

# CoreForge (`coreforge-kaoyan` · Local-First Edition)

**Local-First AI Study OS & Obsidian-Native Knowledge Brain — Zero Login, Deep Developer Customization & 29 Interactive CS/Math Labs**

<p>
  <a href="README.md">简体中文</a> · <strong>English</strong>
</p>

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![CI Check](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Docker Ready](https://img.shields.io/badge/Docker-Self--Hosted-2496ED?style=flat-square&logo=docker&logoColor=white)](#option-2-docker-self-hosted-mount-your-obsidian-vault)
[![Local-First](https://img.shields.io/badge/Local--First-Zero_Login-6366F1?style=flat-square)](#-developer--power-user-customization)
[![Cloud Live](https://img.shields.io/badge/Cloud_SaaS-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)

<p>
  <a href="#-live-walkthrough--demo">🎬 Live Demo</a> ·
  <a href="#-visual-highlights-matrix">🖼️ Screenshots</a> ·
  <a href="#-developer--power-user-customization">🛠️ Customization</a> ·
  <a href="#-architecture">🧠 Architecture</a> ·
  <a href="#-quick-start">🚀 Quick Start</a> ·
  <a href="#-local-oss-vs-cloud-hosted">⚖️ Editions</a> ·
  <a href="#-contributing--question-errata">🤝 Contributing</a>
</p>

<br />

<a href="#-live-walkthrough--demo">
  <img src="docs/screenshots/hero_bento_banner.png" width="100%" alt="CoreForge Local-First Bento Overview: Cockpit, Developer Customization, Interactive Labs, Obsidian 3D Mastery Graph" />
</a>

</div>

> **💡 Core Philosophy**: Keep your learning notes, problem-solving traces, and review memory under your own control. CoreForge unifies your **local Obsidian `.md` Vault**, **29 step-by-step interactive CS408 & Calculus visual labs**, **past exam papers with SM-2 spaced repetition**, and a **4-tier zero-extra-cost AI fallback engine** — all running locally with **no login wall** and a dedicated **Developer & Power-User Customization Hub**.
>
> Want an instant cloud preview without local installation? Visit [**claudexxb.online**](https://claudexxb.online) and click **"⚡ 1 秒免注册体验"** (hosted cloud repo: [qts2218346424-cyber/coreforge-web](https://github.com/qts2218346424-cyber/coreforge-web)).

---

## 🎬 Live Walkthrough & Demo

Recorded directly from a live `1440×900` local instance (`http://127.0.0.1:3001`) showcasing the Command Cockpit, Developer Customization, Lossless Editor, Quiz Engine, AVL Rotation Lab, 3D Mastery Graph, AI Tutors, and Intensive English Reading:

<div align="center">
  <img src="docs/demo.gif" width="94%" alt="CoreForge Local-First Real-Device Walkthrough" />
  <p>
    <sub>📺 <b><a href="docs/demo.mp4">Download / Watch 1280×720 HD MP4 Walkthrough (docs/demo.mp4)</a></b> · Zero accounts, 100% local execution</sub>
  </p>
</div>

---

## ✨ Why CoreForge Local-First

| Dimension | Commercial Study Apps | Anki / Standalone Flashcards | Vanilla Obsidian + Plugins | **CoreForge (Local-First OSS)** |
| :--- | :---: | :---: | :---: | :--- |
| **Data Ownership** | Locked in cloud silos | Closed SQLite DB | Local `.md` files | **100% local `.md` + SQLite, zero login gates** |
| **AI Cost & Privacy** | Monthly quota paywalls | No native AI loop | Fragmented plugin setup | **4-tier AI fallback (Local CLI / Ollama / BYO Key / Zero-AI core)** |
| **CS / Math Intuition** | Static text / video | Text cards only | External tools needed | **29 built-in dark-mode interactive labs (AVL, Cache, Paging, Taylor)** |
| **Exam + Review Loop** | Disconnected notes | High card-authoring friction | No native exam scheduler | **3-step paper mistake capture + programmable SM-2 + 3D heatmap** |
| **Power-User Control** | Fixed UI | Card templates only | Fragile plugin conflicts | **Built-in Developer Customization Hub (engines, modules, CSS, CORS, SM-2)** |

---

## 🖼️ Visual Highlights Matrix

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_02_dev_settings.png" width="100%" alt="Developer & Power-User Customization Hub" />
      <p><strong>1. 🛠️ Developer & Power-User Customization</strong><br /><sub>Configure default AI engines/timeouts, toggle 12 workspace modules on demand, customize Vault subpaths & ignore globs, inject global rule files, tune SM-2 intervals, and apply live CSS overrides.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_05_study_lab.png" width="100%" alt="AVL Tree Four-Rotation Dark Interactive Lab" />
      <p><strong>2. 🔬 29 Dark-Mode CS408 & Calculus Labs</strong><br /><sub>Interactive visualizations with <b>amber imbalance-root highlighting & step replay</b> for AVL LL/RR/LR/RL rotations, KMP automata, Cache mapping, two-level paging, PV semaphores, and Taylor approximations.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_03_editor.png" width="100%" alt="Lossless Obsidian Markdown Editor with KaTeX" />
      <p><strong>3. 📝 Lossless Obsidian Bi-Directional Editor</strong><br /><sub>Direct two-way sync with local <code>.md</code> files, CommonMark intraword-underscore protection (<code>max_size_t</code> never turns italic), native <code>[[WikiLink]]</code> resolution, and full KaTeX rendering.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_06_knowledge_graph.png" width="100%" alt="3D Mastery Heatmap Knowledge Graph" />
      <p><strong>4. 🕸️ 3D Mastery Heatmap Graph</strong><br /><sub>Aggregates WikiLinks and quiz accuracy into Red / Yellow / Green mastery nodes so you can jump straight from weak concepts to targeted drills and visual labs.</sub></p>
    </td>
  </tr>
</table>

<details>
<summary>📸 <strong>Expand the remaining 4 live screens (Cockpit, Exam Engine, AI Tutors, Intensive Reading)</strong></summary>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_01_dashboard.png" width="100%" alt="Command Hub Cockpit and 5-Step Daily Loop" />
      <p><strong>5. 🧭 Command Cockpit × 5-Step Daily Loop</strong><br /><sub>Slim <code>RailSidebar</code> navigation paired with the top 5-step progression bar (Goal Quota → Obsidian Notes → Past Exams → Weak-Spot Drills → SM-2 Recall).</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_04_quiz_center.png" width="100%" alt="Past Exam Engine & Error Attribution" />
      <p><strong>6. 🎯 Past Exam Center & Mistake Attribution</strong><br /><sub>Full exam papers, topic drills, scratchpad canvas, and 3-step paper-workbook error logging tied into spaced-repetition schedules.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_07_ai_chat.png" width="100%" alt="AI Tutors Workbench" />
      <p><strong>7. 🤖 9 Subject AI Tutors (<code>Ctrl+J</code>)</strong><br /><sub>Grounded directly in your local <code>.md</code> notes and error profiles; select any explanation to distill it back into notes or flashcards.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_08_english_reading.png" width="100%" alt="Intensive English Reading with AI Companion" />
      <p><strong>8. 📖 Intensive Reading & Vocabulary Companion</strong><br /><sub>Bilingual alignment, click-to-lookup vocabulary syncing into Ebbinghaus review queues, and sentence-structure analysis.</sub></p>
    </td>
  </tr>
</table>

</details>

---

## 🛠️ Developer & Power-User Customization

Available inside System Settings (**Developer & Customization** tab) and applied live without restarting:

- **AI Engine & Reasoning Defaults**: Choose default engine, custom model ID, reasoning intensity, and timeout (`15s`–`600s`).
- **Modular Workspace Toggles**: Show or hide 12 domain modules individually so focused learners keep a clutter-free sidebar.
- **Obsidian Vault Conventions**: Customize flashcard, AI synthesis, and attachment directories, `chokidar` ignore patterns, YAML Frontmatter injection, and `wiki/log.md` logging.
- **Global Rules & Prompt Injection**: Attach a Vault rule file (e.g., `AGENTS.md`) plus global System Prompt extensions across all 9 tutors.
- **Programmable SM-2 Scheduling**: Tune daily card caps, initial Ease Factor (EF), and mistake re-test intervals (default `1,3,7,15`).
- **Host Binding, CORS & Live CSS**: Switch between `127.0.0.1` and `0.0.0.0`, configure port/CORS origins, and inject live custom CSS.
- **Config Export & Snapshots**: Export sanitized sharable profiles or full migration bundles, import safely without wiping local secrets, and back up study data snapshots.

---

## 🧠 Architecture

```mermaid
flowchart TB
    REQ["User triggers AI Tutoring / Synthesis / Diagnosis (Ctrl+J)"] --> T1
    subgraph AI_TIERS["CoreForge 4-Tier Graceful Degradation Engine (server/local-agent-bridge.ts)"]
        direction LR
        T1["Tier 1 · Local CLI Bridge<br/>Claude Code / Codex / Antigravity<br/><b>$0 Extra API Cost · Native Vault Tools</b>"]
        T2["Tier 2 · Local LLM Runtime<br/>Ollama / LM Studio (DeepSeek-R1 / Qwen)<br/><b>100% Offline & Private</b>"]
        T3["Tier 3 · BYO Cloud API<br/>DeepSeek / OpenAI / Anthropic<br/><b>Multi-Endpoint Failover</b>"]
        T4["Tier 4 · Pure Offline Zero-AI Core<br/>SM-2 Flashcards + 29 Labs + Past Exams<br/><b>100% Functional Offline</b>"]
        T1 -->|No Local CLI| T2
        T2 -->|Local Runtime Down| T3
        T3 -->|No Key / Offline| T4
    end
```

---

## 🚀 Quick Start

### Option 1: Windows Desktop Installer
Download the ready-to-run installer from [**GitHub Releases**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest).

### Option 2: Docker Self-Hosted (Mount Your Obsidian Vault)

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan
# Optional: mount your local Obsidian Vault to /app/vault in docker-compose.yml
docker compose up -d --build
```

Open `http://localhost:3001` (includes `/api/health` probing and persistent `/data` SQLite storage).

### Option 3: Run from Source (`Node.js >= 24`)

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```

Open `http://localhost:5173`. Windows helper scripts are grouped under [`scripts/windows/`](scripts/windows/).

---

## ⚖️ Local OSS vs. Cloud Hosted

| Dimension | **Local OSS (`coreforge-kaoyan`)** | **Cloud SaaS ([`coreforge-web`](https://github.com/qts2218346424-cyber/coreforge-web))** |
| :--- | :--- | :--- |
| **Access** | Localhost / Docker / Desktop Installer | [**https://claudexxb.online**](https://claudexxb.online) (1-sec guest sandbox) |
| **Auth & Billing** | **Zero login, zero credits, zero paywalls** | `HttpOnly` multi-device sessions, daily check-in credits & **Pro membership** |
| **Customization** | **Full Developer Customization Hub** | Admin-governed engine policies & isolated user sandboxes |
| **Storage & Sync** | 100% local disk & native Obsidian `.md` | Cloud multi-tenant sandboxes + Huawei OBS signed papers |

---

## 🤝 Contributing & Question Errata

Found a typo or want to contribute new CS/Math problem sets?  
👉 [**Submit an Issue / Question Errata**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md)

## 📚 Documentation & License

- [Features & 29 Interactive Labs](docs/FEATURES.md) *(Chinese)*
- [Local Deployment & Mobile Remote Access](docs/DEPLOYMENT.md) *(Chinese)*
- [Android PWA & APK Guide](docs/ANDROID_GUIDE.md) *(Chinese)*
- [Open-Source Architecture](docs/OPEN_SOURCE_ARCHITECTURE.md) · [Changelog](CHANGELOG.md) · [CI Pipeline](.github/workflows/ci.yml)

Licensed under the [MIT License](LICENSE).
