<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge Kaoyan Logo" />
</a>

# CoreForge Kaoyan

**An open-source, free, local-first mistake notebook & spaced-repetition study system for the Chinese Postgraduate Entrance Exam (408 CS, Math, English, Politics).**

[简体中文](README.md) · English

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Live Demo](https://img.shields.io/badge/Live_Demo-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online)
[![Showcase](https://img.shields.io/badge/Showcase-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online">
  <img src="docs/demo.gif" width="100%" alt="CoreForge Kaoyan workflow demo" />
</a>

<sub>Question banks already exist. What actually matters is **your own mistake data + local privacy + 100% free**.</sub>

</div>

---

## 6 Features Built Directly for Exam Candidates

1. **3-Step Quick Mistake Logging for Paper Workbooks (Zero Copyright Risk)**
   - Built-in chapter catalogs for popular workbooks (**660, 880, 1800, Wangdao CS 408 series, Xiao 1000**).
   - Log only **Book + Chapter + Question # + Error Reason** (Conceptual / Calculation / No Idea) plus an optional photo — no need to type full questions.
   - Automatically schedules spaced retries at **Day 1, 3, 7, and 15** and graduates mastered items out of the queue.
2. **Score Gap vs. Target University**
   - Enter your target university and last year's cutoff score. Every mock exam shows: *"Estimated 352, 18 points short of 370 — highest-leverage gain: Linear Algebra (54% accuracy)"*, with one-click shareable PNG report generation.
3. **Actionable "Today's Checklist" Home**
   - Open directly to today's concrete queue: flashcards due, mistakes to retry, stage-specific drills, politics MCQs/cloze, and high-frequency vocabulary.
   - Automatically adapts by days remaining (**Foundation Mar–Jun / Reinforcement Jul–Sep / Sprint Oct–Dec**) with an integrated Pomodoro timer.
4. **Subject-Specific Power Tools**
   - **408 CS**: Mistakes link to syllabus nodes and open **29 interactive single-step visual labs** (PV semaphores, multi-level paging, Cache mapping, CPU pipeline, sorting algorithms).
   - **Math**: Group mistakes by **problem pattern** (e.g., Mean Value Theorem auxiliary functions) instead of just chapter, with formula OCR.
   - **English**: Sort vocabulary by **real exam frequency**, 20-point essay grading, and **Long Sentence Clause Breakdown**.
   - **Politics**: Interactive **1839–2026 Historical Map** and **Keyword Cloze Drills** for subjective questions.
5. **Mobile-First (390px) & Offline PWA**
   - Smooth single-hand layout on 390px screens with Service Worker caching and offline mistake queuing.
6. **Second-Round Interview Prep (Retest Module)**
   - Stay prepared through April: English self-introduction templates with a 2-minute timer + 408/CS interview questions with 3-round AI/offline follow-up questioning.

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
- [Open-Source Architecture](docs/OPEN_SOURCE_ARCHITECTURE.md) · [Changelog](CHANGELOG.md)

### Recent Highlights
- **6 High-Impact Exam Prep Upgrades**: 3-step workbook mistake logging (`1/3/7/15d` spaced review), target university score-gap diagnosis, stage-aware Today Checklist, 29 interactive 408 labs, 390px mobile-first PWA offline queue, and retest interview simulator.
- **UI & Theme Polish**: Unified single header countdown pill, 3-segment stage selector, full eyecare green theme compatibility, global back navigation (`Alt + ←`), and default-collapsed AI tutor header with quick agent switcher (synced with `coreforge-web`).

Licensed under the [MIT License](LICENSE).
