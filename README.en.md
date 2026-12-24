<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="84" height="84" alt="CoreForge Logo" />
</a>

# CoreForge (`coreforge-kaoyan` · Local-First Edition)

### Open-Source Local-First AI Study OS & Obsidian-Native Knowledge Brain

**Turn systematic lessons, 29 interactive Optical Bench labs, past exam papers, SM-2 recall, and Obsidian WikiLinks into one private workflow on your own disk.**
Zero login · Free forever (MIT) · Native Obsidian `.md` · Works offline without API keys

<p>
  <a href="https://claudexxb.online"><img src="https://img.shields.io/badge/⚡_Try_Online-claudexxb.online-0071E3?style=for-the-badge" alt="Try Online" /></a>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest"><img src="https://img.shields.io/badge/⬇_Download_Windows-Releases-10B981?style=for-the-badge" alt="Download Windows Desktop" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-6366F1?style=for-the-badge" alt="MIT License" /></a>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest"><img src="https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=for-the-badge&color=1D1D1F" alt="Latest Release" /></a>
</p>

<p>
  <a href="https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml"><img src="https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg" alt="CI Check" /></a>
  <a href="#option-3-run-from-source-nodejs--24"><img src="https://img.shields.io/badge/Node.js-%3E%3D24-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js >= 24" /></a>
  <a href="#option-2-docker-self-hosted-mount-your-obsidian-vault"><img src="https://img.shields.io/badge/Docker-Self--Hosted-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker Self-Hosted" /></a>
</p>

<p>
  <a href="README.md">简体中文</a> · <strong>English</strong> ·
  <a href="#-which-edition-fits-you">Edition Picker</a> ·
  <a href="#-verified-content-baseline">Content Baseline</a> ·
  <a href="#-visual-highlights-matrix">Screenshots</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-faq">FAQ</a>
</p>

<br />

<a href="docs/media/coreforge_flagship_demo.mp4">
  <img src="docs/media/cover_flagship_16x9.png" width="100%" alt="CoreForge Flagship Demo Cover (16:9 Product Walkthrough)" />
</a>

<sub>
  📺 <b><a href="docs/media/coreforge_flagship_demo.mp4">Watch / Download Full Flagship Walkthrough MP4 (16:9 · 5:02 · 720p H.264)</a></b><br />
  Want to try CoreForge immediately with zero local setup? Open the official hosted online edition at <a href="https://claudexxb.online">claudexxb.online</a> (hosted service source code is privately maintained; this repository is the MIT-licensed local-first edition).
</sub>

</div>

<br />

<details>
<summary>🎞️ <strong>Expand local open-source walkthrough GIF & MP4 (<code>127.0.0.1:3001</code> · 8 live scenes)</strong></summary>

<br />

<div align="center">
  <img src="docs/demo.gif" width="92%" alt="CoreForge Local-First Real-Device Walkthrough" />
  <p>
    <sub>📺 <b><a href="docs/demo.mp4">Download / Watch 1280×720 Local Walkthrough MP4 (docs/demo.mp4)</a></b> · Cockpit → Developer Customization → Lossless Editor → Exam Center → AVL Lab → 3D Graph → AI Tutors → Intensive Reading</sub>
  </p>
</div>

</details>

---

## 🎯 Which Edition Fits You?

| Your Goal | Recommended Entry | Notes |
| :--- | :--- | :--- |
| **Instant preview / mobile & tablet study** | [**Hosted Edition `claudexxb.online`**](https://claudexxb.online) | Opens right in the browser with no local setup (**official hosted service; code is privately maintained**) |
| **100% local data / zero login / Obsidian Vault** | [**Windows Desktop Installer (Releases)**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) | MIT open-source, reads/writes local `.md` and SQLite directly |
| **NAS / Linux / macOS / self-hosted server** | [Docker Self-Hosted](#option-2-docker-self-hosted-mount-your-obsidian-vault) or [Run from Source](#option-3-run-from-source-nodejs--24) | Mount your own Vault with LAN / PWA access |

---

## ✨ Why CoreForge Local-First (`v1.8.1`)

| Dimension | Commercial Study Apps | Anki / Standalone Flashcards | Vanilla Obsidian + Plugins | **CoreForge (Local-First OSS)** |
| :--- | :---: | :---: | :---: | :--- |
| **Data Ownership** | Locked in cloud silos | Closed SQLite DB | Local `.md` files | **100% local `.md` + SQLite, zero login gates** |
| **AI Cost & Privacy** | Monthly quota paywalls | No native AI loop | Fragmented plugin setup | **4-tier AI fallback (Local CLI / Ollama / BYO Key / Zero-AI core)** |
| **CS408 / Math Intuition** | Static text / video | Text cards only | External tools needed | **29 Optical Bench interactive labs (4 themes & 3 viewport sizes)** |
| **Exam + Review Loop** | Disconnected notes | High card-authoring friction | No native exam scheduler | **Unbounded vector scratchpad + 3-step error logging + SM-2 + 3D heatmap** |
| **Power-User Control** | Fixed UI | Card templates only | Fragile plugin conflicts | **Built-in Developer Customization Hub (engines, modules, CSS, CORS, SM-2)** |

---

## 📊 Verified Content Baseline

> Counted directly from the repository source and frontend build baseline:

| Pillar | Verified Scale | Coverage & Capabilities |
| :--- | :---: | :--- |
| **🎓 Systematic Visual Lessons** | **7 Subjects · 192 Lessons** | Data Structures (`33`), Computer Organization (`26`), OS (`20`), Computer Networks (`22`), Calculus/Linear Algebra/Probability (`84`), plus English & Politics topics mapped to **`242` syllabus checkpoints** with SVG diagrams |
| **🔬 Optical Bench Interactive Labs** | **29 Labs · 4 Themes** | AVL four-rotation, KMP automata, Dijkstra, PV semaphores, two-level paging, Cache mapping, TCP congestion control, IEEE 754, Taylor approximation, Gram-Schmidt, etc. Supports `studio-light / landing / eyecare / dark` variants and Compact / Standard / Fullscreen viewports |
| **🎯 Past Exam Papers & Drills** | **84 Full Papers · 2,328 Questions** | Covers 1987–2026 Math I/II & CS408 papers plus **`37` English I/II past papers**, `288` tiered CS408 chapter drills, `18` C/C++ coding sandbox tasks, `1,022` Math problems, and `570` MCQ + `50` essay Politics analyses; includes source filtering and permanent favorites |
| **📚 Study Notes & Readings** | **66 Guides · 10 Articles** | Deep-dive handouts linked via WikiLinks; intensive reading articles with sentence parsing probes and click-to-lookup vocabulary queues |
| **🧭 History Map & AI Tutors** | **237 Events · 81 Coordinates** | Interactive 1839–2026 Modern Chinese History map plus **9 subject-specific AI tutors** grounded in your local Obsidian Vault and error profiles |

---

## 🖼️ Visual Highlights Matrix

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_02_dev_settings.png" width="100%" alt="Developer & Power-User Customization Hub" />
      <p><strong>1. 🛠️ Developer & Power-User Customization</strong><br /><sub>Configure default AI engines/timeouts, toggle 12 workspace modules on demand, customize Vault subpaths & ignore globs, inject global rule files, tune SM-2 intervals, and apply live CSS overrides.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/02_lab_408_avl.png" width="100%" alt="Optical Bench AVL Tree Four-Rotation Interactive Lab" />
      <p><strong>2. 🔬 29 Optical Bench Interactive Labs</strong><br /><sub>Four optical themes (<code>studio-light / landing / eyecare / dark</code>) and three viewport presets with <b>amber imbalance-root highlighting, BF tracking & step replay</b> for AVL rotations, KMP, Cache, paging, PV semaphores, and Taylor series.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_03_editor.png" width="100%" alt="Lossless Obsidian Markdown Editor with KaTeX" />
      <p><strong>3. 📝 Lossless Obsidian Bi-Directional Editor</strong><br /><sub>Direct two-way sync with local <code>.md</code> files, <code>mathSanitizer</code> formula auto-healing, CommonMark intraword-underscore protection (<code>max_size_t</code>), native <code>[[WikiLink]]</code> resolution, and KaTeX rendering.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_06_knowledge_graph.png" width="100%" alt="3D Mastery Heatmap Knowledge Graph" />
      <p><strong>4. 🕸️ 3D Mastery Heatmap Graph & First-Aid Cabin</strong><br /><sub>Aggregates WikiLinks and quiz accuracy into Red / Yellow / Green mastery nodes so you can jump straight from weak concepts to targeted drills and interactive labs.</sub></p>
    </td>
  </tr>
</table>

<details>
<summary>📸 <strong>Expand the remaining 6 live screens (Cockpit, Scratchpad Quiz, AI Tutors, OCR Essay Grading, History Map, Dark Theme)</strong></summary>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_01_dashboard.png" width="100%" alt="Command Hub Cockpit and 5-Step Daily Loop" />
      <p><strong>5. 🧭 Command Cockpit × Widescreen Layout</strong><br /><sub>Slim <code>RailSidebar</code> navigation paired with the 5-step daily loop and floating Pomodoro focus pill with 6 locally synthesized ambient noises.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_04_quiz_center.png" width="100%" alt="Past Exam Engine & Unbounded Vector Scratchpad" />
      <p><strong>6. 🎯 Exam Center, Vector Scratchpad & Favorites</strong><br /><sub>Source-tiered filtering (All / Past Papers / Targeted Drills), isolated error domains, unbounded vector handwriting overlay with touch-bleed lock, and permanent favorites deck.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_07_ai_chat.png" width="100%" alt="AI Tutors Workbench with Streaming Vision" />
      <p><strong>7. 🤖 9 Subject AI Tutors × Streaming Vision</strong><br /><sub>Press <code>Ctrl+J</code> anywhere; mounts local <code>.md</code> notes and error history with native streaming multimodal image Q&A and per-user isolated tutor prompt evolution.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/oss_08_english_reading.png" width="100%" alt="Intensive English Reading & Handwritten Essay OCR Grading" />
      <p><strong>8. 📖 Intensive Reading & Essay OCR Grading</strong><br /><sub>Bilingual alignment, click-to-lookup vocabulary syncing into Ebbinghaus review queues, persistent mock submissions, and calibrated handwritten essay OCR grading.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_07_politics_map.png" width="100%" alt="Modern Chinese History Interactive Map" />
      <p><strong>9. 🧭 Interactive History Geo-Timeline Map</strong><br /><sub>Connects 237 historical events (1839–2026) and 81 geographic coordinates along an interactive timeline.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_10_dark_dashboard.png" width="100%" alt="Four Visual Themes including Dark Ember" />
      <p><strong>10. 🎨 Four Visual Themes (Default / Eyecare / Dark Ember / Minimal)</strong><br /><sub>Switch effortlessly between high-contrast dark mode, eye-care green, minimal light, and classic bento styles.</sub></p>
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
    REQ["User triggers AI Tutoring / Streaming Vision / Synthesis (Ctrl+J)"] --> T1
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

> **Windows SmartScreen Note**: Because open-source builds are currently unsigned, click **"More info" → "Run anyway"** on first launch if Windows SmartScreen prompts you.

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

## ❓ FAQ

<details>
<summary><strong>Is CoreForge really free forever with no login wall?</strong></summary>
Yes. This MIT-licensed repository (<code>coreforge-kaoyan</code>) provides all local features — systematic lessons, 29 interactive labs, exam bank, SM-2 flashcards, and Obsidian sync — free with zero accounts or paywalls.
</details>

<details>
<summary><strong>Can I use it without any cloud API keys?</strong></summary>
Yes. The core app works 100% offline with zero AI keys. For AI tutoring, you can bridge local CLIs (Claude Code / Codex / Antigravity) or local runtimes (Ollama / LM Studio).
</details>

<details>
<summary><strong>What about data privacy and copyright boundaries?</strong></summary>
In the local-first edition, your notes, mistakes, and study history stay strictly on your local disk and SQLite database; data is only sent to an external AI endpoint when you explicitly invoke one. Third-party workbook tracking stores only book/chapter/question index metadata (no copyrighted workbook text). Built-in study content is intended for personal learning and open-source discussion; please report any errata or rights concerns via Issues.
</details>

---

## 🗺️ Roadmap & Contributing

- **Roadmap**: Rebrand desktop installer & shortcut to `CoreForge`, eliminate duplicate draft releases, expand macOS/Linux build docs, shrink repository media size, and keep community errata & exam sets growing.
- **Get Involved**: [💬 Discussions](https://github.com/qts2218346424-cyber/coreforge-kaoyan/discussions) · [🐛 Report Issues / Ideas](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) · [✍️ Question Errata Template](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md) · [🌐 Try Hosted Edition](https://claudexxb.online)

## 📚 Documentation & License

- [Features & 29 Interactive Labs](docs/FEATURES.md) *(Chinese)*
- [Local Deployment & Mobile Remote Access](docs/DEPLOYMENT.md) *(Chinese)*
- [Android PWA & APK Guide](docs/ANDROID_GUIDE.md) *(Chinese)*
- [Open-Source Architecture](docs/OPEN_SOURCE_ARCHITECTURE.md) · [Changelog](CHANGELOG.md) · [CI Pipeline](.github/workflows/ci.yml)

Licensed under the [MIT License](LICENSE).
