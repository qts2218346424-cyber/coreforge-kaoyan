<div align="center">

<a href="https://claudexxb.online">
  <img src="public/icon-192.png" width="88" height="88" alt="CoreForge Logo" />
</a>

# CoreForge (coreforge-kaoyan)

**Local-First AI Study OS & Obsidian-Native Knowledge Brain for CS408, Calculus, English & Politics.**

[简体中文](README.md) · English

[![MIT License](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)
[![CI Check](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml/badge.svg)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/qts2218346424-cyber/coreforge-kaoyan?style=flat-square&color=248A3D)](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest)
[![Docker Ready](https://img.shields.io/badge/Docker-Self--Hosted-2496ED?style=flat-square&logo=docker&logoColor=white)](#option-2-docker-self-hosted-mount-your-obsidian-vault)
[![Live Demo](https://img.shields.io/badge/Live_Demo-claudexxb.online-0071E3?style=flat-square)](https://claudexxb.online/login)
[![Showcase](https://img.shields.io/badge/Showcase-GitHub_Pages-1D1D1F?style=flat-square)](https://qts2218346424-cyber.github.io/coreforge-kaoyan/)

<br />

<a href="https://claudexxb.online/login">
  <img src="docs/screenshots/hero_bento_banner.png" width="100%" alt="CoreForge Bento Overview: 29 Interactive Labs, Obsidian Knowledge Graph, LaTeX Exams & Spaced Repetition" />
</a>

> **⚡ 1-Second Zero-Signup Live Demo**: Visit [**claudexxb.online/login**](https://claudexxb.online/login) and click **"⚡ 1 秒免注册体验"**, or sign in with read-only sandbox account `demo` / `CoreForgeDemo2026!` to explore **84 full exam papers, 29 interactive CS/Math visual labs, and 145 SM-2 flashcards**.

</div>

---

## Visual Overview (2×2 Interactive Highlights)

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/02_lab_408_avl.png" width="100%" alt="29 Interactive CS408 & Calculus Visual Labs" /></a>
      <p><strong>1. 29 Interactive CS408 & Math Visual Labs</strong><br /><sub>Step-by-step visualization for <b>AVL tree LL/RR/LR/RL rotations with imbalance highlighting & step replay</b>, KMP state machine, Cache mapping, two-level paging, PV semaphores, and Taylor series approximation.</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/app_06_knowledge_graph.png" width="100%" alt="Obsidian Bi-Directional Knowledge Graph" /></a>
      <p><strong>2. Lossless Obsidian Notes × Instant SM-2 Cards</strong><br /><sub>Direct two-way sync with your local <code>.md</code> Obsidian Vault, CommonMark-compliant intraword-underscore preservation, native <code>[[WikiLink]]</code> + KaTeX support, and 3D mastery heatmap.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/app_05_quiz_center.png" width="100%" alt="LaTeX Exam Engine & Mistake Breakdown" /></a>
      <p><strong>3. LaTeX Exam Engine & Mistake Attribution</strong><br /><sub>Includes 1,200+ CS408 & Math questions plus 3-step paper workbook logging with Day <b>1 / 3 / 7 / 15</b> spaced-repetition re-testing.</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://claudexxb.online"><img src="docs/screenshots/app_09_ai_chat_pet.png" width="100%" alt="4-Tier AI Tutors & Historical Map" /></a>
      <p><strong>4. 9 Subject Tutors × Bi-Temporal LLM-Wiki Memory</strong><br /><sub>Press <code>Ctrl+J</code> anywhere to ask AI tutors grounded in your own Markdown notes and mistake history, then distill answers straight back into <code>.md</code> files and flashcards.</sub></p>
    </td>
  </tr>
</table>

---

## Core Tech Hook: 4-Tier Zero-Cost AI Fallback Architecture

Implemented in [`server/local-agent-bridge.ts`](server/local-agent-bridge.ts), CoreForge never locks you into expensive cloud API keys:

```mermaid
flowchart TB
    REQ["User triggers AI Tutoring / Note Synthesis / Error Diagnosis (Ctrl+J)"] --> T1
    subgraph AI_TIERS["CoreForge 4-Tier Graceful Degradation LLM Engine"]
        direction LR
        T1["Tier 1 · Local CLI Agent Bridge<br/>Claude Code CLI / Codex CLI / Antigravity<br/><b>$0 Extra API Cost · Native Vault Tools</b>"]
        T2["Tier 2 · Local LLM Runtime<br/>Ollama / LM Studio (DeepSeek-R1 / Qwen)<br/><b>100% Offline & Private</b>"]
        T3["Tier 3 · Low-Cost Cloud API<br/>DeepSeek / OpenAI / Anthropic<br/><b>Multi-Endpoint Failover</b>"]
        T4["Tier 4 · Pure Offline Zero-AI Core<br/>SM-2 Flashcards + 29 Labs + Past Exams<br/><b>100% Functional Without AI</b>"]
        T1 -->|No Local CLI| T2
        T2 -->|Local Runtime Down| T3
        T3 -->|No Key / Offline| T4
    end
```

---

## Quick Start

### Option 1: Try Online in 1 Second
- Visit [**https://claudexxb.online/login**](https://claudexxb.online/login) and use the one-click sandbox login (`demo` / `CoreForgeDemo2026!`).

### Option 2: Docker Self-Hosted (Mount Your Obsidian Vault)

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
# Optional: point ./vault in docker-compose.yml to your local Obsidian Vault folder
docker compose up -d --build
```

Open `http://localhost:3001`. Includes built-in `/api/health` check and persistent SQLite storage under `/data`.

### Option 3: Run Locally from Source (Node.js >= 24)

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git && cd coreforge-kaoyan
npm install && npm run autoconfig
npm run dev:all
```

Visit `http://localhost:5173`. Local edition runs with zero login gates or paywalls (Windows helpers live under [`scripts/windows/`](scripts/windows/)). Pre-built Windows installers are available on [GitHub Releases](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest).

---

## Contributing & Question Errata

Found a mistake in a solution or want to contribute new CS/Math problem sets?
👉 [**Submit an Issue / Question Errata**](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md)

## Documentation

- [Features & 29 Interactive Labs](docs/FEATURES.md) *(Chinese)*
- [Local Deployment & Mobile Remote Access](docs/DEPLOYMENT.md) *(Chinese)*
- [Android PWA & APK Guide](docs/ANDROID_GUIDE.md) *(Chinese)*
- [Open-Source Architecture](docs/OPEN_SOURCE_ARCHITECTURE.md) · [Releases](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases) · [Changelog](CHANGELOG.md)

Licensed under the [MIT License](LICENSE).
