<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge Kaoyan Logo" />
</a>

# CoreForge Kaoyan

**Open-source, free, local-first AI study companion & Obsidian-native knowledge base + mistake notebook for the Chinese Postgraduate Entrance Exam (408 CS, Math, English, Politics).**

[简体中文](README.md) · English

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Live Demo](https://img.shields.io/badge/Live_Demo-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![Showcase](https://img.shields.io/badge/Showcase-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge Kaoyan workflow demo" />
</a>

<sub>Question banks already exist. What actually matters is **personalized AI tutoring grounded in your own notes, local-first `.md` privacy, and your mistake history**.</sub>

</div>

---

## 1. Highlight: Personalized AI Tutoring Grounded in Your Knowledge Base

Instead of a generic chatbot wrapper, CoreForge connects AI tutors directly to your **Obsidian notes, mistake history, and mastery heatmap**:

- **Context-Aware Guidance**: Tutors read your local `.md` notes, past mistakes, and weak syllabus nodes to deliver targeted explanations rather than generic textbook summaries.
- **9 Subject-Specialized Tutors**: Dedicated tutors for 408 CS, Math, Politics, English, Study Planning, Knowledge Management, Exam Question Design, C/C++ Coding, and Stress Relief.
- **In-Place Follow-Ups & Knowledge Distillation (`Ctrl+J`)**: Ask follow-up questions directly from any problem or PDF handout, save explanations back to `.md` notes, extract **SM-2 flashcards**, or run instant 3-question checks.
- **Syllabus Guardrails & Multi-Engine Freedom**: Built-in `ExamSyllabusGuard` prevents out-of-scope content; supports Cloud APIs, zero-cost local **Ollama / LM Studio**, or local **Claude Code / Codex CLI** bridges.
- **Retest Interview Simulator**: Multi-round AI/offline advisor follow-up questioning for second-round graduate interviews.

---

## 2. Highlight: Obsidian-Native Bi-Directional Notes & Knowledge Graph

- **100% Local-First Markdown**: Directly mounts your Obsidian Vault with real-time `.md` sync, `[[WikiLink]]` parsing, tags, and KaTeX math rendering — zero vendor lock-in.
- **Interactive Knowledge Graph & Mastery Heatmap**: Visualizes note and syllabus links with dynamic Red/Yellow/Green mastery coloring so you can jump straight from weak nodes to notes and targeted drills.
- **Notes + Flashcards + Mistakes Flywheel**: Read notes or PDFs → ask AI → generate SM-2 flashcards → log workbook mistakes → distill insights back into Markdown.

---

## 3. Core Exam-Prep Toolkit

- **3-Step Workbook Mistake Logging**: Built-in **1,200+ past-paper & curated practice questions** (including 228 CS 408 classics, 974 Math problems & 145 core flashcards), plus 3-step paper workbook logging (chapter, question #, error reason) with **Day 1, 3, 7, 15** spaced retries.
- **Target University Score-Gap Diagnosis**: Tracks estimated total score, points needed to reach your target cutoff, and highest-leverage subjects with shareable PNG reports.
- **Stage-Aware "Today's Checklist"**: Automatically adapts between Foundation, Reinforcement, and Sprint phases.
- **Subject Power Tools**: **29 single-step interactive 408 visual labs**, Math problem-pattern grouping, English real-exam frequency vocab & long sentence breakdown, and Politics 1839–2026 Historical Map + keyword cloze drills.
- **Mobile-First (390px) & Offline PWA**: Smooth single-hand usage with Service Worker caching and offline mistake queuing.

---

## 4. Real-World Screenshots

<a href="https://claudexxb.online">
  <img src="docs/screenshots/app_09_ai_chat_pet.png" width="100%" alt="Personalized AI Tutor Workspace grounded in Personal Knowledge Base" />
</a>
<p align="center"><sub><strong>Personalized AI Tutor Workspace</strong>: 9 subject tutors grounded in your local Markdown notes and mistake profile</sub></p>

<a href="https://claudexxb.online">
  <img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="Obsidian Bi-Directional Knowledge Graph & Mastery Heatmap" />
</a>
<p align="center"><sub><strong>Obsidian Knowledge Graph & Mastery Heatmap</strong>: Bi-directional <code>.md</code> links with dynamic Red/Yellow/Green mastery coloring</sub></p>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_01_dashboard.png" width="100%" alt="Today Checklist Dashboard" />
      <p align="center"><sub><strong>Today's Checklist</strong>: Stage-aware daily queue & score-gap tracking</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_05_quiz_center.png" width="100%" alt="Real Exams & Mistake Center" />
      <p align="center"><sub><strong>Quiz & Mistake Center</strong>: 1987–2024 past papers & 3-step workbook mistake logging</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/02_lab_408_avl.png" width="100%" alt="408 Interactive Visual Labs" />
      <p align="center"><sub><strong>29 Interactive Visual Labs</strong>: Step-by-step AVL, Cache, Paging, Pipeline & PV simulation</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/app_04_flashcard_game.png" width="100%" alt="SM-2 Flashcards & Challenge Mode" />
      <p align="center"><sub><strong>SM-2 Flashcards</strong>: AI-distilled from your own notes and mistakes</sub></p>
    </td>
  </tr>
</table>

---

## Quick Start

### Option 1: Try Online
- Live Web App: [**https://claudexxb.online**](https://claudexxb.online)
- Project Showcase: [**qts2218346424-cyber.github.io/coreforge-kaoyan**](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

### Option 2: Run Locally in 3 Commands (Node.js >= 20)
```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```
Visit `http://localhost:5173`. Local edition runs without login or paywalls, storing all data in local SQLite and your Obsidian Vault (`.md`).

---

## Documentation

- [Features & 29 Interactive Labs](docs/FEATURES.md) *(Chinese)*
- [Local Deployment & Mobile Remote Access](docs/DEPLOYMENT.md) *(Chinese)*
- [Android PWA & APK Guide](docs/ANDROID_GUIDE.md) *(Chinese)*
- [Open-Source Architecture](docs/OPEN_SOURCE_ARCHITECTURE.md) · [Releases](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases) · [Changelog](CHANGELOG.md)

Licensed under the [MIT License](LICENSE).
