import fs from 'fs'
import path from 'path'
import os from 'os'
import type { Request } from 'express'
import { config, runtimeDataDir } from '../context.js'
import { resolvePathInsideRoot } from '../utils/security.js'
import { appendWikiLog, ensureWikiIndex } from './llm-wiki-engine.js'

/**
 * CoreForge 多租户用户沙箱隔离引擎
 * 确保每个用户独享独立的笔记空间 (Vault) 与独享的 AI 长期记忆空间 (Memory)
 */

export const USERS_ROOT_DIR = process.env.KNOWLEDGE_VIZ_USERS_DIR || path.join(runtimeDataDir, 'data', 'users')

// 确保用户沙箱根存储目录存在
if (!fs.existsSync(USERS_ROOT_DIR)) {
  fs.mkdirSync(USERS_ROOT_DIR, { recursive: true })
}

/**
 * 判断当前是否处于多租户云端生产服务模式
 * 线上云服务器部署在 /opt/coreforge 或配置了 COREFORGE_CLOUD_MODE=1
 */
export function isCloudMultiTenant(): boolean {
  return process.env.COREFORGE_CLOUD_MODE === '1' ||
    process.env.COREFORGE_DEPLOYMENT_MODE === 'cloud' ||
    process.env.COREFORGE_AUTH_REQUIRED === 'true' ||
    Boolean(process.platform === 'linux' && fs.existsSync('/opt/coreforge'))
}

/**
 * 判断当前请求是否拥有本地全权管理员权限
 * 1. 显式拥有 admin 角色
 * 2. 在开源桌面版 / 本地单机环境下，用户作为宿主电脑主人，默认全权管辖（除非显式切换为 student 模拟账号）
 */
export function isEffectiveAdmin(req?: Request): boolean {
  if (req?.user?.role === 'admin') return true
  if (!isCloudMultiTenant()) {
    // 开源本地/桌面端单机运行：未登录默认享有管理员特权（已登录普通角色按各自角色判断）
    if (!req?.user) {
      return true
    }
  }
  return false
}

/**
 * 过滤文件名安全字符，具备强大的类型防御
 */
export function sanitizeId(rawId: any): string {
  let id = ''
  if (typeof rawId === 'string') {
    id = rawId
  } else if (rawId && typeof rawId === 'object') {
    id = String(rawId.id || rawId.username || '')
  } else {
    id = String(rawId || 'default')
  }
  return id.replace(/[^a-zA-Z0-9_-]/g, '_')
}

/**
 * 获取指定用户的专属根沙箱目录
 */
export function getUserSpaceDir(userOrId: any): string {
  const safeId = sanitizeId(userOrId)
  return path.join(USERS_ROOT_DIR, safeId)
}

/**
 * 获取指定用户的独享笔记空间 (Vault) 目录
 */
export function getUserVaultDir(userOrId: any): string {
  return path.join(getUserSpaceDir(userOrId), 'vault')
}

/**
 * 获取指定用户的独享 AI 记忆空间 (Memory) 目录
 */
export function getUserMemoryDir(userOrId: any): string {
  return path.join(getUserSpaceDir(userOrId), 'memory')
}

/**
 * 获取指定用户的独享 agent.md 记忆文件绝对路径
 */
export function getUserAgentMemoryPath(userOrId: any): string {
  return path.join(getUserMemoryDir(userOrId), 'agent.md')
}

/**
 * 获取指定用户的独享 AI 对话历史文件绝对路径
 */
export function getUserChatConversationsPath(userOrId: any): string {
  return path.join(getUserMemoryDir(userOrId), 'conversations.json')
}

/**
 * 从当前 Express 请求中解析适用的 Vault 目录
 * 1. 超级管理员 (admin) 统领系统核心主知识库 (即电脑本地同步的全部 446 篇核心考研笔记与资料)
 * 2. 只有超级管理员通过 scope=public / shared / global 显式请求时，才返回系统核心主知识库
 * 3. 普通注册学生或编辑者，一律进入其独享的个人沙箱，杜绝越权访问服务器物理宿主机目录
 * 4. 若未登录访客，分配隔离的访客只读沙箱或回退至安全受限目录
 */
export function getRequestVaultPath(req: Request): string {
  if (isEffectiveAdmin(req)) {
    return config.vaultPath
  }

  // 严格安全限制：普通用户不得通过 query/header scope 越权穿透至服务器物理根知识库
  if (req.user?.id) {
    const userVault = getUserVaultDir(req.user.id)
    if (!fs.existsSync(userVault)) {
      ensureUserSandboxSync(req.user.id, req.user.username)
    }
    return userVault
  }

  // 未登录访客分配专用临时沙箱，避免直接将宿主机核心物理目录暴露
  const guestVault = path.join(USERS_ROOT_DIR, 'guest', 'vault')
  if (!fs.existsSync(guestVault)) {
    ensureUserSandboxSync('guest', '访客同学')
  }
  return guestVault
}

/**
 * 虚拟化脱敏路径：向客户端响应时屏蔽云服务器的底层物理磁盘绝对路径
 * 普通用户只能看到属于自己的沙盒文件夹，仅超级管理员可查看真实底层物理路径
 */
export function virtualizeVaultPath(realPath: string, role?: string): string {
  if (role === 'admin' || !isCloudMultiTenant()) {
    return realPath
  }
  return '我的专属研学沙盒'
}

/**
 * 从当前 Express 请求中解析适用的独立 AI 记忆文件路径 (agent.md)
 * 1. 超级管理员直接管理系统核心根目录的 agent.md (即电脑本地的 AI 导师总设)
 * 2. 普通学生访问其独立沙箱内的 agent.md (个性化目标院校、薄弱点与指令)
 */
export function getRequestAgentMemoryPath(req: Request): string {
  if (isEffectiveAdmin(req)) {
    return path.join(config.vaultPath, 'agent.md')
  }

  if (req.user?.id) {
    const memPath = getUserAgentMemoryPath(req.user.id)
    if (!fs.existsSync(memPath)) {
      ensureUserSandboxSync(req.user.id, req.user.username)
    }
    return memPath
  }
  const guestMemPath = getUserAgentMemoryPath('guest')
  if (!fs.existsSync(guestMemPath)) {
    ensureUserSandboxSync('guest', '访客同学')
  }
  return guestMemPath
}

/**
 * 从当前 Express 请求中解析适用的 AI 聊天会话存储文件路径
 */
export function getRequestChatConversationsPath(req: Request): string {
  if (req.user?.role === 'admin') {
    return path.join(USERS_ROOT_DIR, 'admin_conversations.json')
  }

  if (req.user?.id) {
    const memDir = getUserMemoryDir(req.user.id)
    if (!fs.existsSync(memDir)) {
      ensureUserSandboxSync(req.user.id, req.user.username)
    }
    return path.join(memDir, 'conversations.json')
  }
  return path.join(USERS_ROOT_DIR, 'guest_conversations.json')
}

/**
 * 高安全级别沙箱路径解析与防穿透防御 (Path Traversal Protection)
 * 严格确保目标路径必须落在当前请求用户的合法根目录内：
 * - 超级管理员：合法根目录为系统核心主知识库 (config.vaultPath)
 * - 普通学生/编辑者：合法根目录为其个人专属沙箱 (getUserVaultDir(userId))
 * 任何尝试以 `../` 越权的非法操作直接拦截并抛出异常
 */
export function resolveSafeUserVaultPath(
  userOrId: any,
  relativePath: string
): { safeVaultDir: string; safeFullPath: string; safeRelative: string } {
  let userId = ''
  let isAdmin = false

  if (typeof userOrId === 'string') {
    userId = userOrId
  } else if (userOrId && typeof userOrId === 'object') {
    userId = String(userOrId.id || userOrId.username || '')
    isAdmin = userOrId.role === 'admin'
  }

  // 超级管理员操作的是主知识库，普通学生操作的是个人沙箱
  const safeVaultDir = path.resolve(isAdmin ? config.vaultPath : getUserVaultDir(userId))
  
  // 规范化相对路径并使用统一安全路径守卫（防御 ../、兄弟目录前缀碰撞、软链接逃逸）
  const normalizedRelative = relativePath.replace(/^[/\\]+/, '')
  let safeFullPath: string
  try {
    safeFullPath = resolvePathInsideRoot(safeVaultDir, normalizedRelative)
  } catch {
    throw new Error(`安全违规拦截：检测到非法路径穿越攻击 [${relativePath}]`)
  }

  const finalRelative = path.relative(safeVaultDir, safeFullPath).replace(/\\/g, '/')
  return {
    safeVaultDir,
    safeFullPath,
    safeRelative: finalRelative,
  }
}

/**
 * 初始化用户专属沙箱（创建私有 Vault 目录、私有 Memory 目录与全科可用的一体化研学目录骨架）
 * 顶层清晰划分为四大功能区，杜绝残缺空文件夹与编号冲突：
 * - 00-新手指南/（操作手册、一考点一页写卡示例、落地页试玩继承精华）
 * - wiki/（LLM-Wiki 核心考点库：index.md、log.md 与按需生成的考纲/错题/AI沉淀子库）
 * - 随手记/（轻量碎片灵感、截图速记与每日复盘草稿收件箱）
 * - raw-sources/（PDF/讲义/真题原件的不可变原始资料档案馆）
 */
export function ensureUserSandboxSync(userId: string, username: string): void {
  const userVault = getUserVaultDir(userId)
  const userMemory = getUserMemoryDir(userId)
  const isBrandNewVault = !fs.existsSync(userVault) || fs.readdirSync(userVault).length === 0
  const scaffoldMarkerPath = path.join(userMemory, '.dir-scaffold-v2.done')

  if (!fs.existsSync(userVault)) {
    fs.mkdirSync(userVault, { recursive: true })
  }
  if (!fs.existsSync(userMemory)) {
    fs.mkdirSync(userMemory, { recursive: true })
  }

  const today = new Date().toISOString().split('T')[0]

  // 1. 仅在新用户首次建库时注入全套分层子目录（并写入哨兵标记，之后完全尊重用户自由增删目录）
  if (!fs.existsSync(scaffoldMarkerPath)) {
    if (isBrandNewVault) {
      const subDirs = [
        // 00. 新手指引与试玩沉淀
        '00-新手指南',

        // 01. 考研数学（按统考三科划分）
        'wiki/01-考研数学/高等数学',
        'wiki/01-考研数学/线性代数',
        'wiki/01-考研数学/概率论与数理统计',

        // 02. 408 计算机学科综合（按统考四科划分）
        'wiki/02-408计算机/数据结构',
        'wiki/02-408计算机/计算机组成原理',
        'wiki/02-408计算机/操作系统',
        'wiki/02-408计算机/计算机网络',

        // 03. 考研英语（按核心题型与词汇专项划分）
        'wiki/03-考研英语/核心词汇与长难句',
        'wiki/03-考研英语/英语知识运用（完形）',
        'wiki/03-考研英语/阅读理解 Part A（传统阅读）',
        'wiki/03-考研英语/阅读理解 Part B（新题型）',
        'wiki/03-考研英语/写作 Part A（小作文）',

        // 04. 考研政治（按新大纲学科模块划分）
        'wiki/04-考研政治/马克思主义基本原理',
        'wiki/04-考研政治/中国近现代史纲要',
        'wiki/04-考研政治/毛泽东思想和中国特色社会主义理论体系概论',
        'wiki/04-考研政治/习近平新时代中国特色社会主义思想概论',
        'wiki/04-考研政治/思想道德与法治',
        'wiki/04-考研政治/形势与政策以及当代世界经济与政治',

        // 05. AI 问答精华沉淀（按核心科目分流）
        'wiki/05-AI问答沉淀/数据结构',
        'wiki/05-AI问答沉淀/计算机组成原理',
        'wiki/05-AI问答沉淀/操作系统',
        'wiki/05-AI问答沉淀/计算机网络',
        'wiki/05-AI问答沉淀/高等数学',
        'wiki/05-AI问答沉淀/线性代数',
        'wiki/05-AI问答沉淀/概率论与数理统计',
        'wiki/05-AI问答沉淀/考研英语',
        'wiki/05-AI问答沉淀/考研政治',

        // 06. 自命题专业课
        'wiki/06-自命题专业课/核心专题梳理',

        // 07. 真题与错题归因（全科分科错题本 + 每日错题集）
        'wiki/07-真题与错题/408错题本',
        'wiki/07-真题与错题/数学错题本',
        'wiki/07-真题与错题/英语错题本',
        'wiki/07-真题与错题/政治错题本',
        'wiki/07-真题与错题/专业课错题本',
        'wiki/07-真题与错题/每日错题集',

        // 随手记（按常见速记场景分层）
        '随手记/公式与定理草稿',
        '随手记/英语词句灵感',
        '随手记/考前待办清单',

        // raw-sources（按学科归档原始 PDF / 讲义 / 真题原件）
        'raw-sources/408计算机/经典教材',
        'raw-sources/408计算机/真题',
        'raw-sources/考研数学/经典教材',
        'raw-sources/考研数学/考研题集',
        'raw-sources/考研英语/背诵手册',
        'raw-sources/考研政治/背诵手册',
        'raw-sources/已摄取资料',
      ]
      for (const sub of subDirs) {
        const dir = path.join(userVault, sub)
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
      }
    }
    try {
      fs.writeFileSync(scaffoldMarkerPath, `${today}\n`, 'utf-8')
    } catch {}
  }

  // 2. 注入专属官方指引手册（存放在 00-新手指南/ 下，避免根目录散落；同时兼容旧库根目录副本）
  const legacyRootGuide = path.join(userVault, '💡 新手指引 · CoreForge 研核完全使用手册.md')
  const guideFileName = '01-CoreForge 研核完全使用手册.md'
  const guideFilePath = path.join(userVault, '00-新手指南', guideFileName)
  if (!fs.existsSync(guideFilePath) && !fs.existsSync(legacyRootGuide)) {
    const publicGuidePath = path.join(config.vaultPath, '💡 新手指引 · CoreForge 研核完全使用手册.md')
    let initialGuideContent = ''
    if (fs.existsSync(publicGuidePath)) {
      try {
        initialGuideContent = fs.readFileSync(publicGuidePath, 'utf-8')
      } catch {}
    }
    if (!initialGuideContent) {
      initialGuideContent = `---
title: CoreForge 研核完全使用手册
date: ${today}
author: ${username}
tags:
  - 新手指南
  - 使用手册
---

# 💡 ${username} 的专属研学工作台

欢迎来到属于您个人的 **CoreForge 研核** 独享空间！
本目录内的所有笔记、闪卡与错题均受物理级沙箱隔离保护，且 100% 保持标准 Markdown 格式，可随时一键导出并在本地 Obsidian 中打开。

## 🗂️ 四大知识分区说明
1. **\`00-新手指南/\`**：存放使用手册、行内写卡快速示例与落地页试玩继承精华。
2. **\`wiki/\`**：核心知识库主阵地（内置 \`LLM-Wiki\` 总索引 \`index.md\` 与演进日志 \`log.md\`）。在编辑器左侧点 **「考纲骨架」** 选好你的科目，即可自动按章按节生成「一考点一页」标准骨架。
3. **\`随手记/\`**：顶栏/移动端随时呼出「随手记」后的灵感与碎片草稿收件箱。
4. **\`raw-sources/\`**：上传的 PDF 讲义、历年真题原卷等不可变原始资料归档区。
`
    }
    fs.writeFileSync(guideFilePath, initialGuideContent, 'utf-8')
  }

  // 2.1 注入即开即用的「一考点一页 × 行内写卡」快速上手示例，让新用户首次打开即可体验卡片同步
  const quickStartPath = path.join(userVault, '00-新手指南', '02-快速上手 · 一考点一页与行内写卡示例.md')
  if (!fs.existsSync(quickStartPath)) {
    const quickStartContent = `---
title: 快速上手 · 一考点一页与行内写卡示例
type: concept_page
domain: general
subject: 学习科学入门
chapter: 系统上手
status: learning
tags:
  - 新手指南
  - 行内写卡
  - SM-2
created: ${today}
updated: ${today}
---

# 快速上手 · 一考点一页与行内写卡示例

> 🎯 **30 秒玩转 CoreForge 研核**：在笔记里顺手写卡片，保存即进入 SM-2 艾宾浩斯复习队列；点上方「**考纲骨架**」按你的报考科目（408 / 数学一二三 / 英语一二 / 政治 / 自命题）一键生成全套空页骨架！

## 一句话定义
主动回忆与分散复习 :: 学习科学（Dunlosky 2013）实证效率最高的两大方法，比单纯划重点和重复阅读更抗遗忘。

## 我的理解
- 在 CoreForge 中，你**不需要单独维护另一套闪卡库**，也**不需要纠结该建什么文件夹**：
  1. 在左侧栏上方点「**考纲骨架**」选择你的真实报考科目，系统会在 \`wiki/\` 下自动铺好按考纲章节排列的考点页；
  2. 笔记中直接用 \`/\` 菜单插入「问答卡」或「挖空卡」，保存瞬间自动同步进「每日复习」；
  3. **刷错的题**会自动挂载到对应考点的「易错点」并留档至 \`wiki/07-真题与错题/\`；**问 AI** 可一键「存到考点」只留精华；**导讲义**会拆入骨架并立刻弹出 5 道检测题。

## 易错点
- 避免「收藏即学会」陷阱：导入讲义或问完 AI 后，用自己的话在「我的理解」复述一遍，并点击「费曼追问」自测漏洞。

## 我的卡片
- 笔记中快速创建问答卡的语法 :: 使用 \`问题 :: 答案\` 格式，保存后自动加入 SM-2 复习队列
- 笔记中把关键术语挖空写成 \`{{关键词}}\` 时，预览复习会先遮盖空白，回忆后再点击翻看。

## 相关真题
- 打开左侧「**考纲骨架**」选择科目生成首套考点，或进入「**刷题中心**」开始首轮真题评测。
`
    fs.writeFileSync(quickStartPath, quickStartContent, 'utf-8')
  }

  // 2.2 为 随手记/ 与 raw-sources/ 注入轻量说明页（仅在对应目录仍存在时补充，不强行复活已删目录）
  const quickInboxDir = path.join(userVault, '随手记')
  const quickInboxReadmePath = path.join(quickInboxDir, '00-随手记收件箱说明.md')
  if (fs.existsSync(quickInboxDir) && !fs.existsSync(quickInboxReadmePath)) {
    fs.writeFileSync(
      quickInboxReadmePath,
      `---
title: 随手记收件箱说明
tags:
  - 随手记
created: ${today}
updated: ${today}
---

# ⚡ 极速随手记收件箱

无论你在桌面端做题、还是在手机端通勤背单词，点击顶栏或首页的「**随手记**」按钮记下的公式草稿、错题灵感与词汇升格句，都会自动保存进本目录，不影响 \`wiki/\` 主干考点结构。

- 已为你预设 \`公式与定理草稿/\`、\`英语词句灵感/\`、\`考前待办清单/\` 三个分类子目录，也可自由新建或删减。
- 日后复盘时，可将高价值随手记中的核心结论直接复制到对应 \`wiki/\` 考点页的「我的理解」或「我的卡片」中完成沉淀。
`,
      'utf-8',
    )
  }

  const rawSourceDir = path.join(userVault, 'raw-sources')
  const rawSourceReadmePath = path.join(rawSourceDir, '00-原始资料归档说明.md')
  if (fs.existsSync(rawSourceDir) && !fs.existsSync(rawSourceReadmePath)) {
    fs.writeFileSync(
      rawSourceReadmePath,
      `---
title: 原始资料归档说明
tags:
  - raw-sources
  - LLM-Wiki
created: ${today}
updated: ${today}
---

# 🗄️ 原始资料不可变档案馆 (raw-sources)

当你在「知识库导入」或「文献/讲义上传」页面上传 PDF 讲义、Word 笔记或历年真题压缩文本时：
1. 系统会自动把**原件不可变备份**留档在 \`raw-sources/已摄取资料/YYYY-MM/\` 或对应学科资料库；
2. 已预建 \`408计算机/\`、\`考研数学/\`、\`考研英语/\`、\`考研政治/\` 等分科资料子目录，方便你上传归档参考书与真题；
3. 同时把提炼后的五段式考点笔记拆解归类至 \`wiki/\` 对应科目目录下，并自动弹出 5 道即时检测题检验吸收效果。
`,
      'utf-8',
    )
  }

  // 3. 注入全科通用、无预置虚假薄弱点的专属初始 agent.md 记忆文件
  const agentMemoryPath = getUserAgentMemoryPath(userId)
  if (!fs.existsSync(agentMemoryPath)) {
    const defaultAgentMarkdown = `---
name: "研小核 (CoreForge AI)"
role: "考研全科智能伴学导师兼知识库管家"
tone: "严谨犀利、亲和鼓舞、启发式推演"
avatarEmoji: "🤖"
version: "2.0.0"
lastUpdated: "${today}"
---

# 🤖 伴学导师系统画像
- **定位**：覆盖考研数学、408计算机、考研英语、考研政治及自命题专业课的高阶私教导师。
- **对话准则**：公式严谨采用标准 LaTeX，分步启发式推导，引导考生用自己的话完成费曼复述。

# 🎯 考生专属个性化档案 (UserProfile)
- **考生用户名**：${username}
- **目标考试**：待考生在「考纲骨架」或对话中确认真实报考科目（支持 408 / 数学一二三 / 英语一二 / 政治 / 自命题）
- **当前备考阶段**：刚开启 CoreForge 研核专属空间
- **动态薄弱考点清单**：
  - （暂未记录，将在日常刷题错因诊断与费曼追问后自动沉淀更新）

# 📋 考生专属指导指令集 (Directives)
- [dir-01] 回答完重点推导后，鼓励考生提炼 1-2 张 \`问题 :: 答案\` 记忆卡存回 \`wiki/\` 考点页。
- [dir-02] 发现做错题时，主动触发四维归因并归档至 \`wiki/07-真题与错题/\` 与对应考点「易错点」。
`
    fs.writeFileSync(agentMemoryPath, defaultAgentMarkdown, 'utf-8')
  }

  // 4. 初始化用户专属 wiki/index.md 与 wiki/log.md（零串库且开箱即见完整 LLM-Wiki 骨架）
  ensureWikiIndex(userVault, { force: true })
  const wikiLogFullPath = path.join(userVault, 'wiki', 'log.md')
  if (!fs.existsSync(wikiLogFullPath)) {
    appendWikiLog(userVault, {
      op: 'ingest',
      title: '专属研学知识库初始化',
      detail: `已为 ${username} 构建四大规范分区（00-新手指南 / wiki / 随手记 / raw-sources），等待在「考纲骨架」选择报考科目。`,
      relatedPaths: ['00-新手指南/02-快速上手 · 一考点一页与行内写卡示例.md'],
    })
  }
}

/**
 * 将用户专属沙箱笔记打包导出为 ZIP 压缩包
 * 用户可下载后直接用电脑本地 Obsidian 打开（作为独立知识库）
 */
export async function createSandboxExportZip(userOrId: any): Promise<string> {
  const userVault = getUserVaultDir(userOrId)
  if (!fs.existsSync(userVault)) {
    ensureUserSandboxSync(typeof userOrId === 'string' ? userOrId : userOrId?.id, '考生同学')
  }

  const tmpZipPath = path.join(os.tmpdir(), `coreforge_vault_${sanitizeId(userOrId)}_${Date.now()}.zip`)
  const pythonCmd = process.platform === 'win32' ? 'python' : 'python3'
  
  const pyScript = `
import zipfile, os, sys

vault_dir = sys.argv[1]
zip_dest = sys.argv[2]

with zipfile.ZipFile(zip_dest, 'w', zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk(vault_dir):
        # 排除隐藏目录
        dirs[:] = [d for d in dirs if not d.startswith('.')]
        for file in files:
            if file.startswith('.'):
                continue
            full_path = os.path.join(root, file)
            rel_path = os.path.relpath(full_path, vault_dir)
            zf.write(full_path, rel_path)
print("SUCCESS")
`
  const { execFile } = await import('child_process')
  return new Promise((resolve, reject) => {
    execFile(pythonCmd, ['-c', pyScript, userVault, tmpZipPath], { timeout: 30000 }, (error, stdout) => {
      if (error || !stdout.includes('SUCCESS')) {
        reject(error || new Error('打包沙盒知识库失败'))
        return
      }
      resolve(tmpZipPath)
    })
  })
}

