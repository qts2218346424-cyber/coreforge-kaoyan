<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge Kaoyan Logo" />
</a>

# CoreForge Kaoyan

**Open-source local-first exam prep & knowledge workspace for Chinese Postgraduate Entrance Exam (408 CS, Math, English, Politics) — with past papers, AI step-by-step tutoring, SM-2 flashcards, knowledge graph, and native Obsidian Markdown sync.**

[简体中文](README.md) · English

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Live Demo](https://img.shields.io/badge/Live_Demo-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![Showcase](https://img.shields.io/badge/Showcase-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge Kaoyan workflow demo: Exam Practice → AI Explanation → Flashcard Generation → Knowledge Graph" />
</a>

<sub>Workflow: Past-paper practice & grading → AI step-by-step explanation → SM-2 flashcard generation → Mastery heatmap & knowledge graph</sub>

</div>

---

## Quick Start

### Option 1: Try Online (No Setup)
- Live Web App: [**https://claudexxb.online**](https://claudexxb.online) (5 interactive labs available without login)
- Project Showcase: [**qts2218346424-cyber.github.io/coreforge-kaoyan**](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

### Option 2: Run Locally in 3 Commands (Node.js >= 20)
```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```
Open `http://localhost:5173`. The open-source desktop/local edition requires no login or credits, and stores all notes directly in your local Obsidian Vault (`.md`) and local SQLite database.

---

## Key Numbers & Features

- **Past Papers & Question Bank**: **43 full exam papers** (**37 official 1987–2024 exams** + **6 mock papers for 2026**) and **1,300+ topic-specific questions**, complete with a 180-minute exam timer, scratchpad, and error attribution.
- **25 Interactive Step-by-Step Labs**: Visual simulations for Data Structures, Computer Organization, OS, Computer Networks (AVL rotations, KMP `next`, Cache mapping, CPU 5-stage pipeline, Banker's algorithm, TCP congestion control), Calculus/Linear Algebra, and History timelines.
- **Flexible Local & Cloud AI**: Built-in subject tutors with streaming reasoning and 20-point essay grading. Connects to local **Ollama / LM Studio / Claude Code CLI / Codex CLI** or any OpenAI/Anthropic-compatible API (e.g., DeepSeek). Works 100% offline for quizzes, flashcards, and graphs without an AI key.
- **SM-2 Flashcards & Obsidian Sync**: **111 preloaded flashcards** (408: 38, Math: 42, Politics: 31), AI card extraction from mistakes/notes, and bi-directional real-time sync with your local Obsidian Markdown vault (`chokidar` + KaTeX rendering).
- **Self-Hosted Mobile Access**: Turn your PC into a private study server via LAN QR code, free Cloudflare Tunnel (`npm run remote`), or mobile PWA.

---

## Comparison

| Feature | Anki | Plain Obsidian | Commercial Quiz Apps | **CoreForge Kaoyan (Local)** |
| :--- | :---: | :---: | :---: | :--- |
| **1987–2024 Papers & KaTeX Grading** | Manual import | No built-in quiz | Yes, isolated from notes | **43 full papers + 1,300+ items + scratchpad** |
| **Interactive Algorithm / Math Labs** | None | None | Rare | **25 step-by-step interactive labs** |
| **Plain `.md` & Obsidian Vault Sync** | Proprietary DB | Native | Cloud lock-in | **Direct read/write on local Obsidian `.md`** |
| **SM-2 Spaced Repetition** | Core strength | Community plugins | Basic | **111 built-in cards + AI card generation** |
| **Privacy & Pricing** | Open source | Local & free | Subscriptions / ads | **MIT licensed, local-first, no paywalls** |

---

## Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/app_05_quiz_center.png" width="100%" alt="Exam paper & practice center" />
      <p align="center"><sub><strong>Exam Center</strong>: 1987–2024 past papers & 2026 mock sets</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="Mastery heatmap & knowledge graph" />
      <p align="center"><sub><strong>Knowledge Graph</strong>: Mastery heatmap & targeted drills</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/app_03_flashcards.png" width="100%" alt="SM-2 Flashcard deck" />
      <p align="center"><sub><strong>SM-2 Flashcards</strong>: 111 seeded cards + AI extraction</sub></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/app_07_politics_map.png" width="100%" alt="1839-2026 Historical Vector Map" />
      <p align="center"><sub><strong>1839–2026 Interactive Map</strong>: Geo-linked timeline review</sub></p>
    </td>
  </tr>
</table>

---

## Documentation

- [Features & 25 Interactive Labs](docs/FEATURES.md) *(Chinese)*
- [Local Deployment & Mobile Remote Access](docs/DEPLOYMENT.md) *(Chinese)*
- [Android PWA & Capacitor APK Guide](docs/ANDROID_GUIDE.md) *(Chinese)*
- [Open-Source Architecture](docs/OPEN_SOURCE_ARCHITECTURE.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

> This repository hosts the local-first open-source edition. The multi-tenant cloud deployment lives at [qts2218346424-cyber/coreforge-web](https://github.com/qts2218346424-cyber/coreforge-web).

---

## Star History

<a href="https://star-history.com/#qts2218346424-cyber/coreforge-kaoyan&Date">
  <img src="https://api.star-history.com/svg?repos=qts2218346424-cyber/coreforge-kaoyan&type=Date" width="100%" alt="Star History Chart" />
</a>

---

## Contributing & License

If you find this project helpful, please consider giving it a **Star**! Issues, exam errata, and PRs are welcome — check out our `good first issue` tickets in [Issues](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues).

Licensed under the [MIT License](LICENSE).
