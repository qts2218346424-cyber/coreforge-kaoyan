<div align="center">
  <img src="public/icon-192.png" alt="CoreForge" width="80" />
  <h1>CoreForge · Local Edition</h1>
  <p><strong>A local-first study workspace for China's graduate entrance exam</strong></p>

[简体中文](README.md) · [Windows releases](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) · [Run from source](#run-from-source) · [Demo](docs/demo.mp4) · [MIT](LICENSE)
</div>

Practice past papers, review mistakes, explore interactive labs and link ideas in an Obsidian-compatible Markdown vault. The app stores study records in SQLite and opens without a login by default. The [hosted demo](https://claudexxb.online) is a separate service.

> **On `main` (`v2.0.0`):** the Agent Runtime, Study Center, five-layer cognitive memory, 6-role multi-agent collaboration, and self-evolution loop are available from source. The existing v1.8.1 desktop installer predates them. Build from source or use Docker to try them now.

[![CoreForge dashboard](docs/screenshots/oss_01_dashboard.png)](docs/demo.mp4)

## Study Center

Open the **bell** in the desktop or mobile header. The interface uses Chinese labels.

- **学习提醒 · Reminders** shows your daily target, due mistakes, repeated errors, goal completion and a seven-day recap. For example, if you miss the same active question twice in the last 12 submissions, a reminder links to the error notebook. A subsequent correct graded attempt clears that repeat alert.
- Mark a reminder as read, snooze it for an hour, dismiss it for today or disable reminders. Rules run locally, use Beijing calendar days and never call a model or change your plan. They do not send background push notifications.
- **任务记录 · Tasks** shows active conversations and the last 24 outcomes for your identity. Inspect stages, elapsed time and tool calls. Select **停止** to request cancellation. Stopping does not undo prior writes or provider charges.

The runtime coordinates tutor chat, the vault assistant and note Q&A. It keeps existing model integrations, including Codex, Antigravity, Claude Code, Ollama, LM Studio and configured APIs. Practice and reminders work without a model. A CLI running on your computer may use a remote service; check where prompts and note excerpts go before sharing private material.

## Run from source

Install Git and Node.js 24, then run:

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan
npm ci
node -e "const fs=require('node:fs'); if(!fs.existsSync('server/config.json')) fs.copyFileSync('server/config.example.json','server/config.json')"
```

Set `vaultPath` in `server/config.json` to an existing folder, preferably an empty one for your first trial. Run `npm run dev:all`, open [localhost:5173](http://localhost:5173) and check the [API](http://localhost:3001/api/health).

- **Windows:** download a [release](https://github.com/qts2218346424-cyber/coreforge-kaoyan/releases/latest) or run `npm run pack` on Windows.
- **Docker:** review [docker-compose.yml](docker-compose.yml), then run `docker compose up -d --build` and open [localhost:3001](http://localhost:3001). The host directories `./data` and `./vault` mount at `/data` and `/data/vault`. Check that the configured vault path matches the mount. For local access only, bind the port to `127.0.0.1:3001:3001`.
- **Phone and tablet:** see [deployment](docs/DEPLOYMENT.md) and [Android](docs/ANDROID_GUIDE.md). Use trusted networks only: clients of the same login-free server share an identity, study data and task controls.

Before upgrading, stop the server and back up the vault, config and data directory. Source builds use `data/coreforge.sqlite` by default. The desktop app uses the Electron user data directory. Startup adds two tables for task metadata and reminder preferences.

## Development

```bash
npm run test:cognitive # five-layer memory, 6-role team, self-evolution loop and HTTP tests
npm run test:runtime   # lifecycle, admission, reminders, HTTP and SQLite worker
npm run test:server    # full server suite, including runtime and cognitive tests
npm run build:all      # frontend, server and study worker
```

The runtime is single-process. Cancellation does not span instances, and interrupted tasks are not replayed after restart. See [runtime and API notes](docs/agent-runtime.md), [five-layer memory, multi-agent and self-evolution](docs/cognitive-architecture.md), [architecture](docs/OPEN_SOURCE_ARCHITECTURE.md), [features](docs/FEATURES.md) and the [changelog](CHANGELOG.md).

[Report an issue](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues) · [Correct an exam question](https://github.com/qts2218346424-cyber/coreforge-kaoyan/issues/new?template=question_errata.md) · [Discussions](https://github.com/qts2218346424-cyber/coreforge-kaoyan/discussions)
