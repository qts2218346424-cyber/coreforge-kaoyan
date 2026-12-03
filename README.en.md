<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge Kaoyan Logo" />
</a>

# CoreForge Kaoyan

**Open-source local-first exam prep & knowledge workspace for Chinese Postgraduate Entrance Exam (408 CS, Math, English, Politics) — with past papers, subject-specialized AI tutors, on-demand SM-2 flashcards, knowledge graph, and native Obsidian sync.**

[简体中文](README.md) · English

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Live Demo](https://img.shields.io/badge/Live_Demo-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![Showcase](https://img.shields.io/badge/Showcase-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge Kaoyan workflow demo: Exam Practice → AI Explanation → Flashcard Generation → Knowledge Graph" />
</a>

<sub>Workflow: Past-paper practice & grading → AI tutor step-by-step explanation → AI-generated SM-2 flashcard → Mastery heatmap & knowledge graph</sub>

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
Open `http://localhost:5173`. The local-first open-source edition requires no login or credits, and stores all notes directly in your local Obsidian Vault (`.md`) and local SQLite database.

---

## Highlight: Subject-Specialized AI Tutors

Instead of a generic chat wrapper, CoreForge builds a context-aware tutoring workspace tailored for exam workflows:

- **9 Specialized Tutor Personas**: Dedicated roles for 408 CS, Math, Politics, English, Study Planning (minute-accurate weekly schedules), Obsidian Vault Management (`[[wikilinks]]` & MOC), Exam Question Authoring, 408 C/C++ Coding Coaching, and Exam Stress Support.
- **One-Click Question Follow-up & Note Companion (`Ctrl+J`)**: Launch the AI drawer directly from any question with the stem, your wrong answer, and official rubric pre-injected; ask questions alongside your notes, highlight text to probe details, save explanations to `.md`, or trigger an instant **"Quiz me on 3 questions"** check.
- **Syllabus Guard (`ExamSyllabusGuard`) & Dual-Tutor Mode**: Streams reasoning chains (`<think>`) in real time, supports multiple tutoring tones (Rigorous, Intuitive, Socratic, Sprint), and automatically filters out-of-scope competition topics against official exam syllabi.
- **Step-by-Step Hints & 20-Point Essay Grading**: Guided rubric breakdown for proofs/algorithms plus 4-dimension scoring and academic phrasing upgrades for English essays.
- **4-Tier Flexible AI Routing**: Works with cloud APIs (DeepSeek / OpenAI / Anthropic), local **Ollama / LM Studio** at zero token cost, or sandboxed host CLI agents (**Claude Code CLI / Codex CLI / Google Antigravity**) for direct Obsidian vault editing. Quizzes, labs, and graphs remain 100% functional offline without any AI key.

---

## Question Bank, Interactive Labs & Knowledge Base

- **Past Papers & Drills**: **43 full exam papers** (**37 official 1987–2024 exams** + **6 mock papers for 2026**) and **1,300+ topic-specific questions**, with a 180-minute timer, scratchpad, and 3D error attribution.
- **25 Interactive Step-by-Step Labs**: Visual simulations for 408 CS (AVL rotations, KMP `next`, Cache mapping, CPU 5-stage pipeline, Banker's algorithm, TCP congestion control), Calculus/Linear Algebra, and History timelines.
- **Obsidian Sync & On-Demand SM-2 Flashcards**: Bi-directional real-time sync with local `.md` vaults (`chokidar` + KaTeX). Instead of relying on static prebuilt decks, AI extracts tailored **SM-2 flashcards** directly from your own notes, PDFs, and mistakes.
- **Self-Hosted Mobile Access**: Turn your PC into a private study server via LAN QR code, free Cloudflare Tunnel (`npm run remote`), or mobile PWA.

---

## Tech Stack & Architecture

| Layer | Technologies | Responsibilities |
| :--- | :--- | :--- |
| **Frontend UI** | React 19 · TypeScript 6 · Vite 8 · Tailwind CSS v4 · Zustand · TanStack Query | Exam workspace, 25 interactive labs, streaming AI companion drawer, themes |
| **Viz & Rendering** | D3.js · `@xyflow/react` · KaTeX · `pdfjs-dist` · `react-markdown` | Bi-directional knowledge graph, mastery heatmap, dual-pane PDF reader & math |
| **Desktop & Mobile** | Electron 42 · Capacitor · PWA | Standalone desktop window, Keep-Awake guard, mobile PWA / Android APK |
| **Local Backend** | Express 5 · Node.js 20+ (ESM) · SQLite (WAL) · `chokidar` | Real-time vault indexing, quiz/SM-2 persistence, sandboxed CLI agent bridge |

```mermaid
flowchart LR
    Client["Frontend / App Shell<br/>React 19 + Vite 8 + Electron 42"] <-->|"REST / Zero-Buffer SSE"| Server["Local Microkernel<br/>Express 5 + SQLite (WAL)"]
    Server <-->|"chokidar Live Sync"| Vault["Local Obsidian Vault<br/>.md Notes / Mistakes / Flashcards"]
    Server <-->|"ExamSyllabusGuard"| AI["4-Tier AI Engine<br/>Claude/Codex CLI · Ollama · Cloud API"]
```

---

## Comparison

| Feature | Anki | Plain Obsidian | Commercial Quiz Apps | **CoreForge Kaoyan (Local)** |
| :--- | :---: | :---: | :---: | :--- |
| **1987–2024 Papers & KaTeX Grading** | Manual import | No built-in quiz | Yes, isolated from notes | **43 full papers + 1,300+ items + scratchpad** |
| **Interactive Algorithm / Math Labs** | None | None | Rare | **25 step-by-step interactive labs** |
| **AI Tutor Integration** | None | Community plugins | Generic Q&A | **9 specialized personas + question context + syllabus guard** |
| **SM-2 Flashcards & `.md` Sync** | Proprietary DB | Native `.md`, no quiz | Cloud lock-in | **Direct Obsidian `.md` + AI cards from your own notes/errors** |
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
      <img src="docs/screenshots/app_09_ai_chat_pet.png" width="100%" alt="Subject-specialized AI tutors" />
      <p align="center"><sub><strong>AI Tutors</strong>: Unlimited local/API tutoring with streaming reasoning</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="Mastery heatmap & knowledge graph" />
      <p align="center"><sub><strong>Knowledge Graph</strong>: Mastery heatmap & targeted drills</sub></p>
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
