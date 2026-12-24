# CoreForge 研核 · 本地部署与跨端互联指南

本文档涵盖本地开发环境搭建、四级弹性 AI 模型配置、常用工程脚本以及手机/平板局域网与异地穿透使用方式。如需原生 Android APK 编译说明，请参阅 [docs/ANDROID_GUIDE.md](ANDROID_GUIDE.md)。

---

## 一、环境要求与本地安装

- **Node.js**：`v24.0.0` 及以上版本（与 CI `ci.yml` 及 `Dockerfile` 运行基线保持一致）
- **操作系统**：Windows 10/11、macOS 或 Linux

```bash
git clone https://github.com/qts2218346424-cyber/coreforge-kaoyan.git
cd coreforge-kaoyan
npm install
npm run autoconfig
npm run dev:all
```

启动后访问 `http://localhost:5173` 即可进入本地单机工作台（无需登录、无积分限制，数据全部存储在本地磁盘与你指定的 Obsidian Vault 目录）。

---

## 二、四级弹性 AI 驱动配置

系统会按以下优先级/方式适配你的本地或云端算力，可随时在界面右上角 **【设置 → 系统底座】** 中切换或一键探测：

1. **本地 CLI 智能体（适合已安装开发者工具的用户）**：自动探测本机 `Claude Code CLI`、`Google Antigravity` 或 `Codex CLI`，在沙箱中桥接联动本地 Obsidian Vault。
2. **本地离线大模型（零 API 费用）**：自动扫描运行中的 **Ollama**（默认 `:11434`）或 **LM Studio**（默认 `:1234`），纯离线答疑与制卡。
3. **云端 OpenAI / Anthropic 兼容 API**：在 `.env`（参考 `.env.example`）或软件设置页填写 DeepSeek、硅基流动、OpenAI、Anthropic 等 API Key。
4. **纯离线无 AI 模式**：不配置任何模型或 Key 时，84 套真题整卷（2,328 题）与全科专项题库、29 个交互仿真实验室、SM-2 闪卡复习、知识图谱与 Obsidian 笔记读写仍可 100% 本地使用。

### `server/config.json` 配置示例

该文件已加入 `.gitignore`，不会提交到远程仓库：

```json
{
  "vaultPath": "./sample-vault",
  "port": 3001,
  "host": "127.0.0.1",
  "localAgents": {
    "antigravityCommand": "antigravity",
    "claudeCommand": "claude",
    "codexCommand": "codex",
    "ollamaBaseURL": "http://127.0.0.1:11434",
    "lmStudioBaseURL": "http://127.0.0.1:1234"
  },
  "ai": {
    "provider": "openai",
    "apiFormat": "openai",
    "baseURL": "https://api.deepseek.com/v1",
    "apiKey": "",
    "model": "deepseek-chat"
  }
}
```

---

## 三、常用工程与运维脚本

| 命令 | 用途 |
| :--- | :--- |
| `npm run autoconfig` | 自动扫描本机 Obsidian 知识库、本地智能体与插件 API 密钥并生成配置 |
| `npm run setup` | 生成初始配置模板（不覆盖现有配置）并运行环境体检 |
| `npm run doctor` | 检查 Node.js、Vault 路径、本地 CLI、Ollama 与云端 API 连通状态 |
| `npm run dev:all` | 并行启动前端 Vite (`:5173`) 与后端 Express (`:3001`) |
| `npm run electron:dev` | 在 Electron 桌面窗口中启动本地调试 |
| `npm run typecheck:server` | 运行服务端 TypeScript 严格类型检查 |
| `npm run test:server` | 运行服务端安全与核心模块单元测试 |
| `npm run build:all` | 构建前端静态资源与服务端 bundle |
| `npm run pack` | 使用 electron-builder 打包 Windows 安装程序至 `release/` |
| `npm run lan:allow` | 一键放行 Windows 防火墙 TCP 3001 端口，供手机局域网扫码访问 |
| `npm run remote` | 启动免费 Cloudflare Tunnel 生成加密 HTTPS 访问链接与终端二维码 |

---

## 四、手机 / 平板跨端刷题（以本机作为私有服务端）

无需购买云服务器即可让手机和平板随时连接电脑本地题库与笔记：

### 1. 同 Wi-Fi 局域网直连
1. 启动软件后，点击顶栏右上角 **【📱 手机互联】** 弹出局域网二维码；
2. 手机连入同一 Wi-Fi 后用相机或浏览器扫码打开；
3. 若无法连接，多为 Windows 防火墙拦截，在电脑端运行 `npm run lan:allow` 或双击 `scripts/allow-lan-port.bat` 放行端口即可。

### 2. 自习室 / 图书馆异地访问（4G/5G）
1. 在电脑端执行 `npm run remote`，脚本会自动拉起 Cloudflare 免费临时安全隧道；
2. 终端及软件【手机互联】弹窗内会显示 HTTPS 临时访问地址与二维码，手机直接扫码访问。

### 3. 添加到主屏幕（PWA 全屏体验）
- **iOS (Safari)**：点击底部分享图标 → 「添加到主屏幕」。
- **Android (Chrome / 系统浏览器)**：点击右上角菜单 → 「添加到主屏幕」或「安装应用」。

### 4. 防休眠设置（防止合盖断连）
- Electron 桌面端内置 **Keep-Awake** 心跳防休眠机制；
- Windows 笔记本用户可在「控制面板 → 电源选项 → 选择关闭笔记本计算机盖的功能」中将“关闭盖子时”设为“不采取任何操作”，即可合盖维持后端运行。
