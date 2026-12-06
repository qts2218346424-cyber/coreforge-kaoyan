import { Router } from 'express'
import fs from 'fs'
import path from 'path'
import { execFile } from 'child_process'
import { promisify } from 'util'
import {
  config,
  anthropic,
  getNotes,
  getAiClientForModel,
  resolveCustomization,
  resolveDefaultBuiltinAiConfig,
  invalidateCache,
  markSelfWrite,
  sseClients,
  startWatcher,
  upload,
  __dirname,
  runtimeDataDir,
} from '../context.js'
import { OpenAICompatibleClient } from '../ai-client.js'
import { database } from '../db/database.js'
import {
  createFile,
  createFolder,
  deleteFolder,
  updateFile,
  deleteFile,
  renameFile,
  getFile,
  getTree,
} from '../vault-parser.js'
import { buildGraph } from '../graph-builder.js'
import { checkHealth } from '../health-checker.js'
import { organizeDocumentIntoWiki } from '../services/wiki-organizer.js'
import {
  WIKI_INDEX_REL_PATH,
  WIKI_LOG_REL_PATH,
  appendWikiLog,
  archiveRawSource,
  ensureWikiIndex,
  getNoteNetworkContext,
  hasSubstantiveNoteContent,
  isWikiSystemFile,
  resolveNoteByLinkTarget,
  resolveValidWikilinkMap,
  sanitizeInvalidWikilinks,
} from '../services/llm-wiki-engine.js'
import { hybridSearchNotes } from '../services/memory-consolidation.js'
import { getInlineCardsForNote, syncInlineCardsFromNote } from '../services/inline-card-sync.js'
import { distillInsightToConceptPage, scaffoldSyllabusVault, type CustomSubjectTrack } from '../services/syllabus-wiki-scaffold.js'
import { safeJsonParseWithLatex } from '../utils/json-rescue.js'
import {
  getRequestVaultPath,
  getUserVaultDir,
  ensureUserSandboxSync,
  resolveSafeUserVaultPath,
  virtualizeVaultPath,
  createSandboxExportZip,
  isCloudMultiTenant,
  isEffectiveAdmin,
} from '../services/user-sandbox.js'
import { getUserNotes } from '../context.js'
import { resolvePathInsideRoot, sanitizeFilename } from '../utils/security.js'

const execFileAsync = promisify(execFile)

export const vaultRouter = Router()

// ===== Vault Stats & Health =====

vaultRouter.get('/vault/stats', (req, res) => {
  try {
    const vaultPath = getRequestVaultPath(req)
    const notes = getUserNotes(req.user?.id, vaultPath)
    const health = checkHealth(notes, vaultPath)
    const clientVaultPath = virtualizeVaultPath(vaultPath, req.user?.role)
    res.json({ vaultPath: clientVaultPath, connected: notes.length > 0, ...health.stats })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

// ===== 一键打包导出用户个人沙箱笔记为 ZIP 压缩包 (可直接导入本地 Obsidian) =====
vaultRouter.get('/vault/export-zip', async (req, res) => {
  try {
    const userOrId = req.user || 'guest'
    const zipPath = await createSandboxExportZip(userOrId)
    const safeUsername = (req.user?.username || 'Guest').replace(/[^a-zA-Z0-9_\u4e00-\u9fa5]/g, '_')
    const filename = `CoreForge_Notes_${safeUsername}_${new Date().toISOString().split('T')[0]}.zip`
    res.download(zipPath, filename, (err) => {
      try { fs.unlinkSync(zipPath) } catch {}
      if (err && !res.headersSent) {
        res.status(500).json({ error: '导出压缩包传输中断' })
      }
    })
  } catch (err: any) {
    console.error('Export sandbox zip error:', err)
    res.status(500).json({ error: err.message || '导出沙盒笔记失败' })
  }
})

vaultRouter.get('/vault/graph', (req, res) => {
  try {
    const vaultPath = getRequestVaultPath(req)
    const notes = getUserNotes(req.user?.id, vaultPath)
    res.json(buildGraph(notes))
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

vaultRouter.get('/vault/health', (req, res) => {
  try {
    const vaultPath = getRequestVaultPath(req)
    const notes = getUserNotes(req.user?.id, vaultPath)
    res.json(checkHealth(notes, vaultPath))
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

// ===== Vault Search & Files =====

vaultRouter.get('/vault/files', (req, res) => {
  try {
    const vaultPath = getRequestVaultPath(req)
    const notes = getUserNotes(req.user?.id, vaultPath)
    const query = String(req.query.q || '').trim()
    if (!query) {
      res.json(notes.map(n => ({ path: n.path, title: n.title, tags: n.tags, modified: n.modified, wordCount: n.wordCount })))
      return
    }

    const scored = hybridSearchNotes(notes, query, 20)

    res.json(scored.map(r => ({
      path: r.note.path,
      title: r.note.title,
      tags: r.note.tags,
      modified: r.note.modified,
      wordCount: r.note.wordCount,
      score: r.score,
      snippet: r.snippet || undefined,
    })))
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

vaultRouter.get('/vault/file', (req, res) => {
  try {
    const filePath = String(req.query.path || '')
    if (!filePath) {
      res.status(400).json({ error: 'Missing path parameter' })
      return
    }
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, filePath)
    }
    const notes = getUserNotes(req.user?.id, vaultPath)
    let note = getFile(vaultPath, filePath)
    if (!note) {
      note = resolveNoteByLinkTarget(notes, filePath)
    }
    if (!note) {
      res.status(404).json({ error: 'File not found' })
      return
    }
    ensureWikiIndex(vaultPath, { notes })
    const network = getNoteNetworkContext(vaultPath, note, notes)
    const noteCards = getInlineCardsForNote(vaultPath, note.path, note.frontmatter)
    res.json({
      ...note,
      isSubstantive: hasSubstantiveNoteContent(note),
      backlinks: network.backlinks,
      relatedNotes: network.relatedNotes,
      noteCards,
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

// 获取当前知识库中所有「真实存在且具备实质内容」的可引用双链白名单
vaultRouter.get('/vault/valid-wikilinks', (req, res) => {
  try {
    const vaultPath = getRequestVaultPath(req)
    const notes = getUserNotes(req.user?.id, vaultPath)
    const validNotes = notes
      .filter(n => hasSubstantiveNoteContent(n))
      .map(n => ({
        title: n.title,
        path: n.path.replace(/\\/g, '/'),
        subject: typeof n.frontmatter?.subject === 'string' ? n.frontmatter.subject : undefined,
        tags: Array.isArray(n.tags) ? n.tags.slice(0, 4) : [],
      }))
    res.json({ items: validNotes, count: validNotes.length })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

vaultRouter.get('/vault/tree', (req, res) => {
  try {
    const vaultPath = getRequestVaultPath(req)
    res.json(getTree(vaultPath))
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

// ===== Folder & File CRUD =====

vaultRouter.post('/vault/folder', (req, res) => {
  try {
    const { path: folderPath } = req.body as { path?: string }
    if (!folderPath || !String(folderPath).trim()) {
      res.status(400).json({ error: '请输入目录名称或路径' })
      return
    }
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, String(folderPath))
    }
    const result = createFolder(vaultPath, String(folderPath))
    invalidateCache(req.user?.id)
    res.json(result)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

vaultRouter.delete('/vault/folder', async (req, res) => {
  try {
    const folderPath = (req.body?.path || req.query?.path) as string | undefined
    if (!folderPath || !String(folderPath).trim()) {
      res.status(400).json({ error: '缺少目录路径' })
      return
    }
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, String(folderPath))
    }
    const result = await deleteFolder(vaultPath, String(folderPath))
    invalidateCache(req.user?.id)
    res.json(result)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

vaultRouter.post('/vault/file', (req, res) => {
  try {
    const { path: filePath, content, frontmatter } = req.body as {
      path: string
      content: string
      frontmatter?: Record<string, any>
    }
    if (!filePath || content === undefined) {
      res.status(400).json({ error: 'Missing path or content' })
      return
    }
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, filePath)
    }
    const note = createFile(vaultPath, filePath, content, frontmatter)
    if (path.resolve(vaultPath) === path.resolve(config.vaultPath)) {
      markSelfWrite(filePath)
    }
    let inlineCardSync = undefined
    if (!isWikiSystemFile(filePath)) {
      inlineCardSync = syncInlineCardsFromNote(vaultPath, note)
      ensureWikiIndex(vaultPath, { force: true })
      appendWikiLog(vaultPath, {
        op: 'note_save',
        title: note.title,
        detail: `新建笔记 ${filePath} (${note.wordCount} 字${inlineCardSync.syncedCount > 0 ? `，同步 ${inlineCardSync.syncedCount} 张行内卡片` : ''})`,
        relatedPaths: [filePath],
      })
      if (path.resolve(vaultPath) === path.resolve(config.vaultPath)) {
        markSelfWrite(WIKI_INDEX_REL_PATH)
        markSelfWrite(WIKI_LOG_REL_PATH)
      }
    }
    invalidateCache(req.user?.id)
    res.json({ ...note, inlineCardSync })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

vaultRouter.put('/vault/file', (req, res) => {
  try {
    const { path: filePath, content, frontmatter } = req.body as {
      path: string
      content: string
      frontmatter?: Record<string, any>
    }
    if (!filePath || content === undefined) {
      res.status(400).json({ error: 'Missing path or content' })
      return
    }
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, filePath)
    }
    const targetFullPath = path.resolve(vaultPath, filePath)
    let note
    if (fs.existsSync(targetFullPath)) {
      note = updateFile(vaultPath, filePath, content, frontmatter)
    } else {
      note = createFile(vaultPath, filePath, content, frontmatter)
    }
    if (path.resolve(vaultPath) === path.resolve(config.vaultPath)) {
      markSelfWrite(filePath)
    }
    let inlineCardSync = undefined
    if (!isWikiSystemFile(filePath)) {
      inlineCardSync = syncInlineCardsFromNote(vaultPath, note)
      ensureWikiIndex(vaultPath, { force: true })
      appendWikiLog(vaultPath, {
        op: 'note_save',
        title: note.title,
        detail: `保存笔记 ${filePath} (${note.wordCount} 字${inlineCardSync.syncedCount > 0 ? `，同步 ${inlineCardSync.syncedCount} 张行内卡片` : ''})`,
        relatedPaths: [filePath],
      })
      if (path.resolve(vaultPath) === path.resolve(config.vaultPath)) {
        markSelfWrite(WIKI_INDEX_REL_PATH)
        markSelfWrite(WIKI_LOG_REL_PATH)
      }
    }
    invalidateCache(req.user?.id)
    res.json({ ...note, inlineCardSync })
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

vaultRouter.delete('/vault/file', async (req, res) => {
  try {
    const { path: filePath } = req.body as { path: string }
    if (!filePath) {
      res.status(400).json({ error: 'Missing path' })
      return
    }
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, filePath)
    }
    const result = await deleteFile(vaultPath, filePath)
    if (!isWikiSystemFile(filePath)) {
      ensureWikiIndex(vaultPath, { force: true })
      appendWikiLog(vaultPath, {
        op: 'delete',
        title: path.basename(filePath, '.md'),
        detail: `删除笔记 ${filePath}`,
      })
      if (path.resolve(vaultPath) === path.resolve(config.vaultPath)) {
        markSelfWrite(WIKI_INDEX_REL_PATH)
        markSelfWrite(WIKI_LOG_REL_PATH)
      }
    }
    invalidateCache(req.user?.id)
    res.json(result)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

vaultRouter.patch('/vault/file/rename', (req, res) => {
  try {
    const { oldPath, newPath } = req.body as { oldPath: string; newPath: string }
    if (!oldPath || !newPath) {
      res.status(400).json({ error: 'Missing oldPath or newPath' })
      return
    }
    const vaultPath = getRequestVaultPath(req)
    if (req.user?.id) {
      resolveSafeUserVaultPath(req.user, oldPath)
      resolveSafeUserVaultPath(req.user, newPath)
    }
    const result = renameFile(vaultPath, oldPath, newPath)
    if (!isWikiSystemFile(newPath)) {
      ensureWikiIndex(vaultPath, { force: true })
      appendWikiLog(vaultPath, {
        op: 'rename',
        title: path.basename(newPath, '.md'),
        detail: `重命名/移动笔记：${oldPath} → ${newPath}`,
        relatedPaths: [newPath],
      })
      if (path.resolve(vaultPath) === path.resolve(config.vaultPath)) {
        markSelfWrite(WIKI_INDEX_REL_PATH)
        markSelfWrite(WIKI_LOG_REL_PATH)
      }
    }
    invalidateCache(req.user?.id)
    res.json(result)
  } catch (err: any) {
    res.status(400).json({ error: err.message })
  }
})

// ===== Vault Attachments (Images, Handwriting & Media) =====

const MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.bmp': 'image/bmp',
  '.pdf': 'application/pdf',
}

vaultRouter.get('/vault/attachment', (req, res) => {
  try {
    const rawPath = String(req.query.path || req.query.name || '').trim()
    if (!rawPath) {
      res.status(400).json({ error: 'Missing path or name' })
      return
    }

    const userVault = getRequestVaultPath(req)
    const primaryBase = userVault && fs.existsSync(userVault)
      ? userVault
      : path.join(runtimeDataDir, 'attachments')

    const configuredAttachRel = resolveCustomization(config).vault.attachmentsDir || 'attachments'
    const attachCandidates = Array.from(new Set([configuredAttachRel, 'attachments']))

    const tryResolveAttachment = (rootDir: string, rel: string): string | null => {
      try {
        const direct = resolvePathInsideRoot(rootDir, rel)
        if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct
      } catch {
        // 越界路径直接忽略
      }
      for (const attachSub of attachCandidates) {
        try {
          const attachDir = resolvePathInsideRoot(rootDir, attachSub)
          if (fs.existsSync(attachDir)) {
            const underAttach = resolvePathInsideRoot(attachDir, rel)
            if (fs.existsSync(underAttach) && fs.statSync(underAttach).isFile()) return underAttach
          }
        } catch {
          // 越界路径直接忽略
        }
      }
      return null
    }

    let fullPath = tryResolveAttachment(primaryBase, rawPath)
    // 仅允许只读回退主知识库的 attachments 子目录（禁止穿透主库其他目录）
    if (!fullPath && config.vaultPath && fs.existsSync(config.vaultPath)) {
      for (const attachSub of attachCandidates) {
        const mainAttachDir = resolvePathInsideRoot(config.vaultPath, attachSub)
        if (fs.existsSync(mainAttachDir)) {
          const escapedSub = attachSub.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          const relWithoutPrefix = rawPath.replace(new RegExp(`^${escapedSub}[/\\\\]+`, 'i'), '')
          try {
            const candidate = resolvePathInsideRoot(mainAttachDir, relWithoutPrefix)
            if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
              fullPath = candidate
              break
            }
          } catch {}
        }
      }
    }

    if (!fullPath) {
      res.status(404).json({ error: 'Attachment not found' })
      return
    }

    const ext = path.extname(fullPath).toLowerCase()
    const contentType = MIME_TYPES[ext] || 'application/octet-stream'
    res.setHeader('Content-Type', contentType)
    res.setHeader('X-Content-Type-Options', 'nosniff')
    if (ext === '.svg') {
      res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox")
    }
    res.setHeader('Cache-Control', 'public, max-age=86400')
    const stream = fs.createReadStream(fullPath)
    stream.pipe(res)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

vaultRouter.post('/vault/attachment', upload.single('file'), (req, res) => {
  try {
    if (isCloudMultiTenant() && !req.user?.id) {
      if (req.file?.path) {
        try { fs.unlinkSync(req.file.path) } catch {}
      }
      res.status(401).json({ error: '请先登录账号后再上传附件' })
      return
    }

    const requestVault = getRequestVaultPath(req)
    const vaultDir = requestVault && fs.existsSync(requestVault)
      ? requestVault
      : path.join(runtimeDataDir)
    const configuredAttachRel = resolveCustomization(config).vault.attachmentsDir || 'attachments'
    const attachmentsDir = resolvePathInsideRoot(vaultDir, configuredAttachRel)
    if (!fs.existsSync(attachmentsDir)) {
      fs.mkdirSync(attachmentsDir, { recursive: true })
    }

    const now = new Date()
    const timestamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`
    const randomSuffix = Math.random().toString(36).substring(2, 6)

    // A: JSON base64
    if (req.body && req.body.base64) {
      const { base64, prefix = 'drawing', filename: customName } = req.body
      const safePrefix = sanitizeFilename(String(prefix), 'drawing').replace(/\.+/g, '_')
      const matches = base64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/)
      let ext = '.png'
      let buffer: Buffer

      if (matches && matches.length === 3) {
        const mime = matches[1]
        if (mime === 'image/jpeg') ext = '.jpg'
        else if (mime === 'image/webp') ext = '.webp'
        else if (mime === 'image/svg+xml') ext = '.svg'
        buffer = Buffer.from(matches[2], 'base64')
      } else {
        buffer = Buffer.from(base64, 'base64')
      }

      const rawFilename = customName ? String(customName) : `${safePrefix}-${timestamp}-${randomSuffix}${ext}`
      const filename = sanitizeFilename(rawFilename, `${safePrefix}-${timestamp}-${randomSuffix}${ext}`)
      const targetPath = resolvePathInsideRoot(attachmentsDir, filename)
      fs.writeFileSync(targetPath, buffer)

      const relativePath = `${configuredAttachRel}/${filename}`
      const url = `/api/vault/attachment?path=${encodeURIComponent(relativePath)}`
      res.json({
        success: true,
        filename,
        relativePath,
        url,
        markdown: `![[${filename}]]`,
        standardMarkdown: `![${safePrefix}](/api/vault/attachment?path=${encodeURIComponent(relativePath)})`,
      })
      return
    }

    // B: File upload
    if (req.file) {
      const originalExt = path.extname(req.file.originalname).toLowerCase() || '.png'
      const safePrefix = sanitizeFilename(String(req.body?.prefix || 'paste'), 'paste').replace(/\.+/g, '_')
      const customName = req.body?.filename
      const rawFilename = customName ? String(customName) : `${safePrefix}-${timestamp}-${randomSuffix}${originalExt}`
      const filename = sanitizeFilename(rawFilename, `${safePrefix}-${timestamp}-${randomSuffix}${originalExt}`)
      const targetPath = resolvePathInsideRoot(attachmentsDir, filename)

      fs.copyFileSync(req.file.path, targetPath)
      try { fs.unlinkSync(req.file.path) } catch { /* ignore */ }

      const relativePath = `${configuredAttachRel}/${filename}`
      const url = `/api/vault/attachment?path=${encodeURIComponent(relativePath)}`
      res.json({
        success: true,
        filename,
        relativePath,
        url,
        markdown: `![[${filename}]]`,
        standardMarkdown: `![${safePrefix}](/api/vault/attachment?path=${encodeURIComponent(relativePath)})`,
      })
      return
    }

    res.status(400).json({ error: 'No file or base64 data provided' })
  } catch (err: any) {
    console.error('Attachment upload error:', err)
    res.status(500).json({ error: err.message || '上传附件失败' })
  }
})

// ===== Handwriting Strokes Persistence (随页手写矢量图层) =====

function getStrokesFilePath(notePath: string): string {
  const vaultDir = config.vaultPath && fs.existsSync(config.vaultPath)
    ? config.vaultPath
    : runtimeDataDir
  const strokesDir = path.join(vaultDir, '.strokes')
  if (!fs.existsSync(strokesDir)) {
    fs.mkdirSync(strokesDir, { recursive: true })
  }
  const safeName = Buffer.from(notePath).toString('base64url') + '.json'
  return path.join(strokesDir, safeName)
}

vaultRouter.get('/vault/strokes', (req, res) => {
  try {
    const notePath = String(req.query.path || '')
    if (!notePath) {
      res.json({ strokes: [] })
      return
    }
    const fp = getStrokesFilePath(notePath)
    if (fs.existsSync(fp)) {
      const data = fs.readFileSync(fp, 'utf-8')
      const parsed = JSON.parse(data)
      res.json({ strokes: Array.isArray(parsed) ? parsed : (parsed.strokes || []) })
      return
    }
    res.json({ strokes: [] })
  } catch (err: any) {
    res.json({ strokes: [], error: err.message })
  }
})

vaultRouter.post('/vault/strokes', (req, res) => {
  try {
    const { path: notePath, strokes } = req.body as { path: string; strokes: any[] }
    if (!notePath) {
      res.status(400).json({ error: 'Missing note path' })
      return
    }
    const fp = getStrokesFilePath(notePath)
    fs.writeFileSync(fp, JSON.stringify({ path: notePath, updatedAt: new Date().toISOString(), strokes: strokes || [] }, null, 2), 'utf-8')
    res.json({ success: true, count: (strokes || []).length })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

vaultRouter.post('/vault/refresh', (_req, res) => {
  invalidateCache()
  startWatcher()
  const notes = getNotes()
  res.json({ ok: true, noteCount: notes.length })
})

vaultRouter.post('/vault/open-folder', (req, res) => {
  try {
    if (isCloudMultiTenant() || !isEffectiveAdmin(req)) {
      res.status(403).json({ error: '权限不足：仅本地管理员可在宿主机打开文件夹' })
      return
    }

    if (!config.vaultPath || !fs.existsSync(config.vaultPath)) {
      res.status(404).json({ error: '本地 Obsidian 知识库路径不存在或尚未配置' })
      return
    }
    const target = config.vaultPath.replace(/\//g, '\\')
    if (process.platform === 'win32') {
      execFile('explorer.exe', [target], () => {})
    } else if (process.platform === 'darwin') {
      execFile('open', [config.vaultPath], () => {})
    } else {
      execFile('xdg-open', [config.vaultPath], () => {})
    }
    res.json({ ok: true, vaultPath: config.vaultPath })
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

// ===== Vault Watcher SSE =====

vaultRouter.get('/vault/events', (_req, res) => {
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache, no-transform')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('X-Accel-Buffering', 'no')
  res.flushHeaders()

  sseClients.add(res)
  res.write(': keepalive\n\n')

  const heartbeat = setInterval(() => {
    try {
      res.write(': keepalive\n\n')
    } catch {
      clearInterval(heartbeat)
    }
  }, 15000)

  _req.on('close', () => {
    sseClients.delete(res)
    clearInterval(heartbeat)
  })
})

// ===== Document Ingest =====

const SUPPORTED_FORMATS = [
  '.pdf', '.docx', '.xlsx', '.pptx', '.html', '.htm',
  '.txt', '.md', '.markdown',
  '.csv', '.epub', '.odt', '.rtf', '.json', '.xml',
  '.jpg', '.jpeg', '.png', '.gif', '.bmp', '.tiff',
  '.mp3', '.wav', '.m4a', '.flac',
]

vaultRouter.get('/ingest/status', async (_req, res) => {
  try {
    const { execSync } = await import('child_process')
    let installed = false
    let pythonVersion = ''
    try {
      pythonVersion = execSync('python --version 2>&1', { encoding: 'utf-8' }).trim()
      installed = true
    } catch {
      try {
        pythonVersion = execSync('python3 --version 2>&1', { encoding: 'utf-8' }).trim()
        installed = true
      } catch {
        installed = false
      }
    }
    res.json({
      installed,
      pythonVersion,
      engine: 'Microsoft MarkItDown + Claude-Obsidian Self-Organizing Brain',
      supportedFormats: SUPPORTED_FORMATS
    })
  } catch (err: any) {
    res.json({ installed: false, error: err.message, supportedFormats: SUPPORTED_FORMATS })
  }
})

vaultRouter.post('/ingest/upload', upload.single('file'), async (req, res) => {
  try {
    if (isCloudMultiTenant() && !req.user?.id) {
      if (req.file?.path) {
        try { fs.unlinkSync(req.file.path) } catch {}
      }
      res.status(401).json({ error: '云端多用户模式下请先登录后再上传摄取资料' })
      return
    }
    if (!req.file) {
      res.status(400).json({ error: '未接收到上传的文件内容' })
      return
    }

    let originalName = req.file.originalname
    try {
      const decoded = Buffer.from(originalName, 'latin1').toString('utf8')
      if (/[\u4e00-\u9fa5]/.test(decoded)) {
        originalName = decoded
      }
    } catch {}
    const ext = path.extname(originalName).toLowerCase()

    if (!SUPPORTED_FORMATS.includes(ext)) {
      try { fs.unlinkSync(req.file.path) } catch {}
      res.status(400).json({ error: `不支持的文件格式: ${ext}。支持列表: ${SUPPORTED_FORMATS.join(', ')}` })
      return
    }

    // 1. 调用基于 Microsoft MarkItDown 的多格式转换引擎（使用参数数组异步执行，杜绝 shell 注入与阻塞）
    const possibleScriptPaths = [
      path.resolve(__dirname, 'scripts', 'convert_markitdown.py'),
      path.resolve(__dirname, '..', 'server', 'scripts', 'convert_markitdown.py'),
      path.resolve(process.cwd(), 'server', 'scripts', 'convert_markitdown.py')
    ]
    const scriptPath = possibleScriptPaths.find(p => fs.existsSync(p)) || possibleScriptPaths[0]

    let markdown = ''
    let conversionMethod = 'microsoft_markitdown'
    const safeOriginalName = sanitizeFilename(originalName, `upload${ext}`)
    const requestedScope = String(req.query?.scope || req.body?.scope || '').trim().toLowerCase()
    const isAdmin = req.user?.role === 'admin'
    let targetVaultPath = getRequestVaultPath(req)
    if (isAdmin && requestedScope === 'personal' && req.user?.id) {
      ensureUserSandboxSync(req.user.id, req.user.username)
      targetVaultPath = getUserVaultDir(req.user.id)
    }
    let rawSourcePath: string | null = null

    try {
      // 0. 不可变留档原始上传文件至 raw-sources/
      rawSourcePath = archiveRawSource(targetVaultPath, req.file.path, originalName)

      const pythonCmd = process.platform === 'win32' ? 'python' : 'python3'
      const { stdout } = await execFileAsync(
        pythonCmd,
        [scriptPath, '--file', req.file.path, '--original-name', safeOriginalName, '--json'],
        { encoding: 'utf-8', timeout: 120000, maxBuffer: 50 * 1024 * 1024 }
      )
      const parsed = JSON.parse(stdout.trim())
      if (parsed.success && parsed.markdown) {
        markdown = parsed.markdown
        conversionMethod = parsed.method || 'microsoft_markitdown'
      }
    } catch (convErr: any) {
      console.warn('[MarkItDown script execution error]:', convErr.message)
      // 若执行异常，进行就地纯文本保底读取
      try {
        markdown = fs.readFileSync(req.file.path, 'utf-8')
        conversionMethod = 'raw_fallback'
      } catch {
        markdown = `# ${path.basename(originalName, ext)}\n\n> 资料已安全接收并导入系统，格式: ${ext}`
        conversionMethod = 'stub_fallback'
      }
    } finally {
      try { fs.unlinkSync(req.file.path) } catch { /* ok */ }
    }

    if (!markdown || !markdown.trim()) {
      markdown = `# ${path.basename(originalName, ext)}\n\n> 资料导入完成，原文件名: ${originalName}`
    }

    // 2. 调用参考 Karpathy LLM-Wiki 与 AgriciDaniel/claude-obsidian 的自组织第二大脑整理引擎（按用户隔离写入对应 Vault）
    const organized = await organizeDocumentIntoWiki(markdown, originalName, undefined, targetVaultPath, {
      rawSourcePath: rawSourcePath || undefined,
      userId: req.user?.id,
    })

    res.json({
      originalName,
      markdownPath: organized.savedPath,
      rawSourcePath: organized.rawSourcePath,
      updatedRelatedNotes: organized.updatedRelatedNotes,
      wikiIndexPath: organized.wikiIndexPath,
      wordCount: organized.wordCount,
      domain: organized.domain,
      subject: organized.subject,
      tags: organized.tags,
      entities: organized.entities,
      wikilinks: organized.wikilinksCount,
      mocPath: organized.mocPath,
      questionsCount: organized.questionsCount,
      questions: organized.questions,
      inlineCardsCount: organized.inlineCardsCount,
      preview: organized.preview,
      method: conversionMethod
    })
  } catch (err: any) {
    console.error('Ingest upload error:', err.message)
    res.status(500).json({ error: err.message || '文档摄取处理失败' })
  }
})

// ===== 一键按考纲生成考点页骨架 =====
vaultRouter.post('/vault/syllabus/scaffold', (req, res) => {
  try {
    if (isCloudMultiTenant() && !req.user?.id) {
      res.status(401).json({ error: '云端模式请先登录后初始化考纲骨架' })
      return
    }
    const { tracks, customSubjects } = req.body as {
      tracks?: string[]
      customSubjects?: CustomSubjectTrack[]
    }
    const selectedTracks = Array.isArray(tracks) && tracks.length > 0 ? tracks : ['408', 'math1', 'english1', 'politics']
    const vaultPath = getRequestVaultPath(req)
    const result = scaffoldSyllabusVault(vaultPath, selectedTracks, customSubjects)
    invalidateCache(req.user?.id)
    res.json({ success: true, ...result })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '生成考纲骨架失败' })
  }
})

// ===== AI 问答一键提炼精华 + 自动生成 2 张 SM-2 卡片并存到对应考点 =====
vaultRouter.post('/vault/distill-to-concept', async (req, res) => {
  try {
    if (isCloudMultiTenant() && !req.user?.id) {
      res.status(401).json({ error: '云端模式请先登录后操作' })
      return
    }
    const { content, question, targetPath, domain, subject } = req.body as {
      content?: string
      question?: string
      targetPath?: string
      domain?: string
      subject?: string
    }
    const rawContent = String(content || '').trim()
    if (!rawContent) {
      res.status(400).json({ error: '缺少需要提炼的对话内容' })
      return
    }

    const vaultPath = getRequestVaultPath(req)
    const allVaultNotes = getUserNotes(req.user?.id, vaultPath)
    const validLinkMap = resolveValidWikilinkMap(allVaultNotes)
    let titleHint = String(question || '').trim().slice(0, 32)
    let summaryPoint = rawContent
      .split(/\r?\n/)
      .map(l => l.trim())
      .find(l => l.length > 10 && !l.startsWith('#') && !l.startsWith('```'))
      ?.replace(/[*_`]/g, '')
      .slice(0, 120) || rawContent.slice(0, 120)
    summaryPoint = sanitizeInvalidWikilinks(summaryPoint, validLinkMap)

    let cards: Array<{ front: string; back: string }> = [
      {
        front: question ? `${question.replace(/\s+/g, ' ').trim().slice(0, 60)}` : `${subject || '核心考点'}的核心机制是什么？`,
        back: summaryPoint,
      },
      {
        front: `${subject || '本考点'}最容易混淆的边界或坑点是什么？`,
        back: sanitizeInvalidWikilinks(rawContent.replace(/\s+/g, ' ').trim().slice(0, 140), validLinkMap),
      },
    ]

    const aiTarget = getAiClientForModel()
    const client = aiTarget?.client || anthropic
    if (client) {
      try {
        const prompt = `请将以下考研 AI 伴学解答提炼为“考点精华 + 2张问答闪卡”，严格输出合法 JSON（不要 Markdown 代码块）：
{
  "titleHint": "最匹配的考纲考点名称（10字以内）",
  "summaryPoint": "用自己的话浓缩成1句核心结论（60-100字）",
  "cards": [
    {"front": "第1个自测问题", "back": "精准答案（40字以内）"},
    {"front": "第2个易错点或辨析问题", "back": "精准答案（40字以内）"}
  ]
}

【用户提问】：${question || '无'}
【AI解答原文】：${rawContent.slice(0, 2500)}`
        const aiRes: any = await client.messages.create({
          model: aiTarget?.model || config.ai?.model || 'deepseek-v4-pro',
          max_tokens: 700,
          system: '你是学习科学教研专家，只返回纯 JSON。',
          messages: [{ role: 'user', content: prompt }],
        })
        const rawText = Array.isArray(aiRes.content)
          ? (aiRes.content.find((b: any) => b.type === 'text')?.text || '')
          : String(aiRes.content || '')
        const parsed = safeJsonParseWithLatex(rawText)
        if (parsed && typeof parsed.summaryPoint === 'string') {
          if (parsed.titleHint) titleHint = String(parsed.titleHint).trim()
          summaryPoint = sanitizeInvalidWikilinks(String(parsed.summaryPoint).trim(), validLinkMap)
          if (Array.isArray(parsed.cards) && parsed.cards.length >= 1) {
            cards = parsed.cards
              .filter((c: any) => c?.front && c?.back)
              .slice(0, 2)
              .map((c: any) => ({
                front: sanitizeInvalidWikilinks(String(c.front), validLinkMap),
                back: sanitizeInvalidWikilinks(String(c.back), validLinkMap),
              }))
          }
        }
      } catch (aiErr: any) {
        console.warn('[Distill AI fallback]:', aiErr?.message)
      }
    }

    const distilled = distillInsightToConceptPage(vaultPath, {
      summaryPoint,
      cards,
      targetPath,
      domain,
      subject,
      titleHint,
    })

    const savedNote = getFile(vaultPath, distilled.notePath)
    const syncRes = savedNote ? syncInlineCardsFromNote(vaultPath, savedNote) : { addedCount: 0, cards: [] }
    invalidateCache(req.user?.id)

    res.json({
      success: true,
      savedPath: distilled.notePath,
      title: distilled.title,
      summaryPoint,
      cardsAdded: syncRes.addedCount || cards.length,
      cards: syncRes.cards,
    })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '沉淀到考点失败' })
  }
})

// 结合用户个人知识库与错题记录，按需深度生成高质结构化考点笔记（拒绝空白占位模板）
vaultRouter.post('/vault/generate-deep-note', async (req, res) => {
  try {
    const { topic, subjectHint, existingPath } = req.body as {
      topic?: string
      subjectHint?: string
      existingPath?: string
    }
    const cleanTopic = String(topic || '').trim()
    if (!cleanTopic) {
      res.status(400).json({ error: '请提供需要生成的考点或笔记主题' })
      return
    }

    const vaultPath = getRequestVaultPath(req)
    const notes = getUserNotes(req.user?.id, vaultPath)
    const validLinkMap = resolveValidWikilinkMap(notes)

    // 1. 检索知识库中确实存在且有实质内容的关联笔记
    const relatedHits = hybridSearchNotes(notes, `${cleanTopic} ${subjectHint || ''}`, 4)
    const relatedBlock = relatedHits.length > 0
      ? relatedHits.map((h, idx) => {
          const cleanBody = h.note.content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '').trim().slice(0, 380)
          return `${idx + 1}. 真实笔记《[[${h.note.title}]]》(${h.note.path})：\n${cleanBody}`
        }).join('\n\n')
      : '（当前知识库尚无直接匹配的高质关联笔记）'

    // 2. 检索当前用户错题本中与该主题相关的过往错题（增强深度联动）
    let mistakesBlock = ''
    if (req.user?.id) {
      try {
        const errors = database.getErrorQuestions({ userId: req.user.id })
        const kwTokens = cleanTopic.toLowerCase().split(/[\s、,，/()（）]+/).filter(w => w.length >= 2)
        const matchedErrors = errors
          .filter(e => {
            const hay = `${e.subject || ''} ${e.chapter || ''} ${e.question || ''} ${e.errorType || ''}`.toLowerCase()
            return kwTokens.some(k => hay.includes(k))
          })
          .slice(0, 3)
        if (matchedErrors.length > 0) {
          mistakesBlock = matchedErrors.map((e, i) =>
            `${i + 1}) [${e.subject || '错题本'} · ${e.errorType || '高频易错'}] ${String(e.question || '').replace(/\s+/g, ' ').slice(0, 120)}`
          ).join('\n')
        }
      } catch {}
    }

    // 3. 选择管理员配置的全站默认 AI 引擎（默认 Antigravity Hydrogen 中思考）
    const adminDefault = resolveDefaultBuiltinAiConfig(config)
    let bridgeToken = config.localAgents?.antigravityBridgeToken || process.env.ANTIGRAVITY_BRIDGE_TOKEN || ''
    if (!bridgeToken && process.platform === 'win32') {
      try {
        const localSecretPath = path.join('e:\\人设扮演网页游戏\\data\\bridge_tunnel.secret.json')
        if (fs.existsSync(localSecretPath)) {
          const parsed = JSON.parse(fs.readFileSync(localSecretPath, 'utf8').replace(/^\uFEFF/, ''))
          if (typeof parsed?.token === 'string') bridgeToken = parsed.token
        }
      } catch {}
    }
    const bridgeURL = config.localAgents?.antigravityBridgeURL || process.env.ANTIGRAVITY_BRIDGE_URL || 'http://127.0.0.1:18765'

    let client: any = null
    let model = ''
    if (adminDefault.provider === 'antigravity' && bridgeToken) {
      client = new OpenAICompatibleClient(bridgeToken, bridgeURL)
      model = adminDefault.thinkingEffort === 'high' ? 'gemini-4-hydrogen-high' : 'gemini-4-hydrogen-medium'
    } else {
      const target = getAiClientForModel(adminDefault.model) || getAiClientForModel()
      if (target) {
        client = target.client
        model = target.model
        const isHydrogenAlias = model === 'gemini-4-hydrogen' || model.startsWith('gemini-4-hydrogen-')
        if (target.endpoint && Array.isArray(target.endpoint.models) && target.endpoint.models.length > 0 && !target.endpoint.models.includes(model)) {
          model = target.endpoint.defaultModel || target.endpoint.models[0] || model
        } else if (isHydrogenAlias) {
          const fallback = getAiClientForModel()
          if (fallback) {
            client = fallback.client
            model = fallback.endpoint?.defaultModel || fallback.endpoint?.models?.[0] || fallback.model
          }
        }
      } else if (anthropic) {
        client = anthropic
        model = config.ai?.model || 'deepseek-v4-pro'
      }
    }

    if (!client) {
      res.status(503).json({ error: '当前服务端尚未配置可用的 AI 接口，请先在系统设置中配置模型或 API Key' })
      return
    }

    const validTitlesList = [...new Set([...validLinkMap.values()].map(v => v.title))].slice(0, 60)
    const prompt = `请你作为顶尖考研 408 / 考研数学教研名师，围绕专题「${cleanTopic}」${subjectHint ? `（所属学科/上下文：${subjectHint}）` : ''}，生成一篇**扎实有深度、可直接背诵刷题复习**的高质量 Obsidian Markdown 考研笔记。

【考生知识库中真实存在的相关高质笔记（仅允许对下列已存在的真实标题使用 [[真实笔记标题]] 双链联动）】：
${relatedBlock}

【知识库其余真实高质笔记参考列表】：
${validTitlesList.length > 0 ? validTitlesList.join('、') : '（暂无其它可引用的高质笔记，本次请不要写任何 [[双链]]）'}
${mistakesBlock ? `\n【🎯 考生真实错题本中的关联薄弱记录（请在避坑节重点针对性点透）】：\n${mistakesBlock}\n` : ''}
【撰写硬性要求】：
1. **严禁空洞占位符**：每个小节必须写出真实的定理定义、公式推导（规范使用 LaTeX \`$...$\` / \`$$...$$\`）、核心代码或解题模板（若涉及 408 算法附上 C/C++ 实现与复杂度表格）、典型例题与考场避坑点，绝不允许写空标题、空冒号或通用废话；
2. **双链真实性红线**：只能对上方明确给出的【真实已有笔记标题】使用 \`[[真实笔记标题]]\` 建立联动；严禁编造任何知识库里不存在的假双链；
3. **文末行内复习闪卡**：必须附带 2~3 条紧扣考点的 \`问题 :: 精准答案\` 行内卡片，保存后即可自动同步到艾宾浩斯记忆闪卡本；
4. **纯正简体中文**：全中文表述与中文全角标点，除代码与术语缩写外不夹杂整句英文；
5. 直接输出 Markdown 正文（以 \`# ${cleanTopic}\` 开头），不要输出 YAML frontmatter 或 \`\`\`markdown 包裹外壳。`

    const aiRes: any = await client.messages.create({
      model,
      max_tokens: 3200,
      system: '你是 CoreForge 研核首席考研学科导师，专注于生成高浓度、零水分、结构严谨且深度关联真实知识库的复习笔记。只输出 Markdown 正文。',
      messages: [{ role: 'user', content: prompt }],
    })

    let generated = Array.isArray(aiRes.content)
      ? aiRes.content.filter((b: any) => b.type === 'text').map((b: any) => b.text).join('\n').trim()
      : String(aiRes.content || '').trim()
    generated = generated
      .replace(/^```(?:markdown|md)?\s*/i, '')
      .replace(/```$/i, '')
      .replace(/<think>[\s\S]*?<\/think>/gi, '')
      .trim()

    // 自动剥离任何潜在虚构/空壳双链
    generated = sanitizeInvalidWikilinks(generated, validLinkMap)

    if (!generated || generated.length < 60) {
      res.status(500).json({ error: 'AI 生成的笔记内容过短，请重试' })
      return
    }

    const suggestedRelPath = existingPath && existingPath.endsWith('.md')
      ? existingPath
      : `wiki/AI伴学笔记/${sanitizeFilename(cleanTopic, '深度笔记')}.md`

    res.json({
      success: true,
      topic: cleanTopic,
      suggestedPath: suggestedRelPath,
      content: generated,
      relatedCount: relatedHits.length,
      linkedMistakesCount: mistakesBlock ? mistakesBlock.split('\n').length : 0,
    })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'AI 深度生成笔记失败' })
  }
})
