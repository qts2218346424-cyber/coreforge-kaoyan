import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  ChevronDown,
  ChevronRight,
  Code2,
  Database,
  Download,
  FolderGit2,
  HardDriveDownload,
  Layers,
  Network,
  RotateCcw,
  Save,
  Shield,
  Sliders,
  Sparkles,
  Upload,
} from 'lucide-react'
import { api, type AppSettings } from '../../services/api'
import {
  DEFAULT_ENABLED_MODULES,
  WORKSPACE_MODULE_DEFS,
  loadWorkspaceCustomization,
  saveWorkspaceCustomization,
  type WorkspaceModuleKey,
} from '../../utils/workspaceCustomization'

interface DeveloperCustomizationTabProps {
  settings: AppSettings | null
  onSaved?: () => void
}

export default function DeveloperCustomizationTab({ settings, onSaved }: DeveloperCustomizationTabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // 1. 默认 AI 精读引擎与超时
  const [defaultProvider, setDefaultProvider] = useState<'antigravity' | 'claude-code' | 'codex' | 'lm-studio' | 'web'>('antigravity')
  const [defaultModel, setDefaultModel] = useState('gemini-4-hydrogen-medium')
  const [defaultThinkingEffort, setDefaultThinkingEffort] = useState<'medium' | 'high'>('medium')
  const [requestTimeoutSec, setRequestTimeoutSec] = useState(120)

  // 2. 工作区模块显隐 + 自定义 CSS
  const [enabledModules, setEnabledModules] = useState<Record<WorkspaceModuleKey, boolean>>(
    () => loadWorkspaceCustomization().enabledModules
  )
  const [customCss, setCustomCss] = useState(() => loadWorkspaceCustomization().customCss)

  // 3. Obsidian 目录与监听忽略规则
  const [flashcardsDir, setFlashcardsDir] = useState('wiki/03-记忆闪卡')
  const [aiNotesDir, setAiNotesDir] = useState('wiki/05-AI问答沉淀')
  const [attachmentsDir, setAttachmentsDir] = useState('attachments')
  const [ignoredPatternsText, setIgnoredPatternsText] = useState('')
  const [autoWriteFrontmatter, setAutoWriteFrontmatter] = useState(true)
  const [autoUpdateWikiLog, setAutoUpdateWikiLog] = useState(true)

  // 4. System Prompt 与 Vault 规则文件
  const [globalSystemPrompt, setGlobalSystemPrompt] = useState('')
  const [rulesFilePath, setRulesFilePath] = useState('')

  // 5. SM-2 与错题间隔
  const [dailyNewCardLimit, setDailyNewCardLimit] = useState(30)
  const [dailyReviewLimit, setDailyReviewLimit] = useState(120)
  const [initialEasinessFactor, setInitialEasinessFactor] = useState(2.5)
  const [mistakeIntervalsText, setMistakeIntervalsText] = useState('1, 3, 7, 15')

  // 6. 本地网络与 CORS
  const [host, setHost] = useState<'127.0.0.1' | '0.0.0.0'>('0.0.0.0')
  const [port, setPort] = useState(3001)
  const [allowedOriginsText, setAllowedOriginsText] = useState('')

  // 高级折叠面板控制（默认折叠保持清爽）
  const [openPromptPanel, setOpenPromptPanel] = useState(false)
  const [openStudyPanel, setOpenStudyPanel] = useState(false)
  const [openNetworkCssPanel, setOpenNetworkCssPanel] = useState(false)

  const [saving, setSaving] = useState(false)
  const [actionBusy, setActionBusy] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (!settings) return
    const la = settings.localAgents
    const builtin = settings.defaultBuiltinAi
    const validProviders = new Set(['antigravity', 'claude-code', 'codex', 'lm-studio', 'web'])
    const rawProvider = la?.defaultProvider || builtin?.provider || 'antigravity'
    setDefaultProvider((validProviders.has(rawProvider) ? rawProvider : 'antigravity') as 'antigravity' | 'claude-code' | 'codex' | 'lm-studio' | 'web')
    setDefaultModel(la?.defaultModel || builtin?.model || 'gemini-4-hydrogen-medium')
    setDefaultThinkingEffort(la?.defaultThinkingEffort || builtin?.thinkingEffort || 'medium')

    const cust = settings.customization
    if (cust?.vault) {
      setFlashcardsDir(cust.vault.flashcardsDir || 'wiki/03-记忆闪卡')
      setAiNotesDir(cust.vault.aiNotesDir || 'wiki/05-AI问答沉淀')
      setAttachmentsDir(cust.vault.attachmentsDir || 'attachments')
      setIgnoredPatternsText((cust.vault.ignoredPatterns || []).join('\n'))
      setAutoWriteFrontmatter(cust.vault.autoWriteFrontmatter !== false)
      setAutoUpdateWikiLog(cust.vault.autoUpdateWikiLog !== false)
    }
    if (cust?.ai) {
      setRequestTimeoutSec(cust.ai.requestTimeoutSec || 120)
      setGlobalSystemPrompt(cust.ai.globalSystemPrompt || '')
      setRulesFilePath(cust.ai.rulesFilePath || '')
    }
    if (cust?.study) {
      setDailyNewCardLimit(cust.study.dailyNewCardLimit || 30)
      setDailyReviewLimit(cust.study.dailyReviewLimit || 120)
      setInitialEasinessFactor(cust.study.initialEasinessFactor || 2.5)
      setMistakeIntervalsText((cust.study.mistakeReviewIntervals || [1, 3, 7, 15]).join(', '))
    }
    if (cust?.workspace) {
      const nextModules = { ...DEFAULT_ENABLED_MODULES, ...(cust.workspace.enabledModules || {}) } as Record<WorkspaceModuleKey, boolean>
      const nextCss = cust.workspace.customCss || ''
      setEnabledModules(nextModules)
      setCustomCss(nextCss)
      saveWorkspaceCustomization({ enabledModules: nextModules, customCss: nextCss })
    }

    setHost(settings.host === '127.0.0.1' ? '127.0.0.1' : '0.0.0.0')
    setPort(settings.port || 3001)
    setAllowedOriginsText((settings.allowedOrigins || []).join('\n'))
  }, [settings])

  const handleToggleModule = (key: WorkspaceModuleKey) => {
    setEnabledModules((prev) => {
      const next = { ...prev, [key]: !(prev[key] !== false) }
      saveWorkspaceCustomization({ enabledModules: next })
      return next
    })
  }

  const handleResetAllModules = () => {
    const next = { ...DEFAULT_ENABLED_MODULES }
    setEnabledModules(next)
    saveWorkspaceCustomization({ enabledModules: next })
  }

  const handleCustomCssChange = (val: string) => {
    setCustomCss(val)
    saveWorkspaceCustomization({ customCss: val })
  }

  const parseLines = (raw: string) =>
    raw
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean)

  const parseIntervals = (raw: string): number[] => {
    const nums = raw
      .split(/[,，\s]+/)
      .map((s) => Math.round(Number(s.trim())))
      .filter((n) => Number.isFinite(n) && n >= 1 && n <= 365)
    return nums.length > 0 ? Array.from(new Set(nums)).sort((a, b) => a - b) : [1, 3, 7, 15]
  }

  const handleSave = async () => {
    setSaving(true)
    setFeedback(null)
    try {
      const ignoredPatterns = parseLines(ignoredPatternsText)
      const allowedOrigins = parseLines(allowedOriginsText)
      const mistakeReviewIntervals = parseIntervals(mistakeIntervalsText)
      setMistakeIntervalsText(mistakeReviewIntervals.join(', '))

      await api.updateSettings({
        host,
        port: Math.max(1, Math.min(65535, Math.round(Number(port) || 3001))),
        allowedOrigins,
        localAgents: {
          ...(settings?.localAgents || {}),
          defaultProvider,
          defaultModel: defaultModel.trim(),
          defaultThinkingEffort,
        },
        customization: {
          vault: {
            flashcardsDir: flashcardsDir.trim() || 'wiki/03-记忆闪卡',
            aiNotesDir: aiNotesDir.trim() || 'wiki/05-AI问答沉淀',
            attachmentsDir: attachmentsDir.trim() || 'attachments',
            ignoredPatterns,
            autoWriteFrontmatter,
            autoUpdateWikiLog,
          },
          ai: {
            requestTimeoutSec: Math.max(15, Math.min(600, Math.round(Number(requestTimeoutSec) || 120))),
            globalSystemPrompt,
            rulesFilePath: rulesFilePath.trim(),
          },
          study: {
            dailyNewCardLimit: Math.max(1, Math.min(500, Math.round(Number(dailyNewCardLimit) || 30))),
            dailyReviewLimit: Math.max(10, Math.min(2000, Math.round(Number(dailyReviewLimit) || 120))),
            initialEasinessFactor: Number(Math.max(1.3, Math.min(3.5, Number(initialEasinessFactor) || 2.5)).toFixed(2)),
            mistakeReviewIntervals,
          },
          workspace: {
            enabledModules,
            customCss,
          },
        },
      })

      saveWorkspaceCustomization({ enabledModules, customCss })
      setFeedback({ type: 'success', text: '开发者与自定义配置已保存并立即生效（若变更监听端口/地址，重启后生效）。' })
      onSaved?.()
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || '保存失败，请检查输入格式。' })
    } finally {
      setSaving(false)
    }
  }

  const downloadJson = (data: any, filename: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const handleExportConfig = async (redactSecrets: boolean) => {
    setActionBusy(true)
    setFeedback(null)
    try {
      const payload = await api.exportSettingsConfig(redactSecrets)
      const dateStr = new Date().toISOString().split('T')[0]
      downloadJson(payload, `coreforge-config-${redactSecrets ? 'redacted' : 'full'}-${dateStr}.json`)
      setFeedback({
        type: 'success',
        text: redactSecrets ? '已导出脱敏配置文件（API Key 已隐藏）。' : '已导出完整迁移配置（含本地密钥，请妥善保管）。',
      })
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || '导出配置失败' })
    } finally {
      setActionBusy(false)
    }
  }

  const handleImportConfigFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setActionBusy(true)
    setFeedback(null)
    try {
      const rawText = await file.text()
      const parsed = JSON.parse(rawText)
      const res = await api.importSettingsConfig(parsed)
      if (res?.customization?.workspace) {
        saveWorkspaceCustomization({
          enabledModules: res.customization.workspace.enabledModules as Record<WorkspaceModuleKey, boolean>,
          customCss: res.customization.workspace.customCss || '',
        })
      }
      setFeedback({ type: 'success', text: res?.message || '配置已导入并应用' })
      onSaved?.()
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || '导入失败：请确认文件为有效 JSON 配置' })
    } finally {
      setActionBusy(false)
    }
  }

  const handleExportBackup = async () => {
    setActionBusy(true)
    setFeedback(null)
    try {
      const snapshot = await api.exportLocalBackup()
      const dateStr = new Date().toISOString().split('T')[0]
      downloadJson(snapshot, `coreforge-learning-backup-${dateStr}.json`)
      setFeedback({ type: 'success', text: '已生成本地学习数据与 SM-2 闪卡快照备份！' })
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || '数据备份失败' })
    } finally {
      setActionBusy(false)
    }
  }

  return (
    <div className="space-y-5 animate-in fade-in">
      {feedback && (
        <div
          className={`px-4 py-3 rounded-xl border text-xs font-medium flex items-center justify-between gap-2 ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-[11px] opacity-70 hover:opacity-100 cursor-pointer"
          >
            关闭
          </button>
        </div>
      )}

      {/* 1. 默认 AI 精读与伴学引擎 */}
      <section className="bento-card bg-white border border-slate-200/80 rounded-xl shadow-xs p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Bot className="w-4 h-4 text-indigo-600" />
            <span>默认 AI 精读引擎与推理参数</span>
          </div>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/70 font-medium">
            单机自主可控
          </span>
        </div>
        <p className="text-xs text-slate-500">
          控制外刊精读、作文/政治批改、即点即查与未显式选定引擎的伴学请求所使用的默认推理通道与请求超时时间。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="space-y-1.5 text-xs">
            <span className="font-semibold text-slate-700">默认推理引擎</span>
            <select
              value={defaultProvider}
              onChange={(e) => setDefaultProvider(e.target.value as any)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
            >
              <option value="antigravity">Antigravity (内置 / 桥接)</option>
              <option value="web">已配置云端 / DeepSeek API</option>
              <option value="lm-studio">LM Studio 本地服务</option>
              <option value="claude-code">Claude Code CLI</option>
              <option value="codex">OpenAI Codex CLI</option>
            </select>
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-semibold text-slate-700">默认模型标识</span>
            <input
              type="text"
              value={defaultModel}
              onChange={(e) => setDefaultModel(e.target.value)}
              placeholder="如 gemini-4-hydrogen-medium"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
            />
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-semibold text-slate-700">思考强度（Hydrogen）</span>
            <select
              value={defaultThinkingEffort}
              onChange={(e) => setDefaultThinkingEffort(e.target.value as 'medium' | 'high')}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
            >
              <option value="medium">中思考 · 速度与深度均衡</option>
              <option value="high">高思考 · 复杂难题深度推演</option>
            </select>
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="font-semibold text-slate-700">AI 请求超时 (15~600 秒)</span>
            <input
              type="number"
              min={15}
              max={600}
              value={requestTimeoutSec}
              onChange={(e) => setRequestTimeoutSec(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] text-slate-500">
          <span>模型快捷填充：</span>
          {[
            { label: 'Hydrogen 中思考', model: 'gemini-4-hydrogen-medium', prov: 'antigravity', effort: 'medium' },
            { label: 'Hydrogen 高思考', model: 'gemini-4-hydrogen-high', prov: 'antigravity', effort: 'high' },
            { label: 'DeepSeek Chat', model: 'deepseek-chat', prov: 'web', effort: 'medium' },
            { label: 'DeepSeek Reasoner', model: 'deepseek-reasoner', prov: 'web', effort: 'high' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setDefaultProvider(preset.prov as any)
                setDefaultModel(preset.model)
                setDefaultThinkingEffort(preset.effort as any)
              }}
              className="px-2 py-0.5 rounded-md border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* 2. 工作区模块按需显隐 */}
      <section className="bento-card bg-white border border-slate-200/80 rounded-xl shadow-xs p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <Layers className="w-4 h-4 text-teal-600" />
              <span>工作区模块按需显隐</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              只复习特定科目或专注作为 Obsidian AI Wiki 工具时，可关闭不需要的入口，顶栏与侧栏会即时精简（核心总览/笔记/伴学/设置始终保留）。
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAllModules}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-600 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>恢复全部显示</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {WORKSPACE_MODULE_DEFS.map((mod) => {
            const active = enabledModules[mod.key] !== false
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => handleToggleModule(mod.key)}
                className={`text-left rounded-xl border p-3 transition-all cursor-pointer flex items-start justify-between gap-2 ${
                  active
                    ? 'border-indigo-200/90 bg-indigo-50/35 hover:bg-indigo-50/60'
                    : 'border-slate-200 bg-slate-50/60 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <span>{mod.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        mod.category === 'subject'
                          ? 'bg-sky-50 text-sky-700 border border-sky-200/70'
                          : 'bg-slate-100 text-slate-600 border border-slate-200/70'
                      }`}
                    >
                      {mod.category === 'subject' ? '学科' : '工具'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{mod.desc}</p>
                </div>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    active
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-200/80 text-slate-600 border-slate-300'
                  }`}
                >
                  {active ? '显示' : '隐藏'}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* 3. Obsidian 目录约定与监听忽略规则 */}
      <section className="bento-card bg-white border border-slate-200/80 rounded-xl shadow-xs p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <FolderGit2 className="w-4 h-4 text-amber-600" />
          <span>Obsidian 目录约定与文件同步规则</span>
        </div>
        <p className="text-xs text-slate-500">
          适配您自己的 PARA / Johnny.Decimal 目录结构，所有目录均为相对于当前 Vault 根目录的安全相对路径。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <label className="space-y-1.5 text-xs">
            <span className="font-semibold text-slate-700">闪卡导出目录</span>
            <input
              type="text"
              value={flashcardsDir}
              onChange={(e) => setFlashcardsDir(e.target.value)}
              placeholder="wiki/03-记忆闪卡"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
            />
          </label>
          <label className="space-y-1.5 text-xs">
            <span className="font-semibold text-slate-700">AI 问答沉淀目录</span>
            <input
              type="text"
              value={aiNotesDir}
              onChange={(e) => setAiNotesDir(e.target.value)}
              placeholder="wiki/05-AI问答沉淀"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
            />
          </label>
          <label className="space-y-1.5 text-xs">
            <span className="font-semibold text-slate-700">图片与附件上传目录</span>
            <input
              type="text"
              value={attachmentsDir}
              onChange={(e) => setAttachmentsDir(e.target.value)}
              placeholder="attachments"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
            />
          </label>
        </div>

        <label className="block space-y-1.5 text-xs">
          <span className="font-semibold text-slate-700">文件监听额外忽略路径（每行一条相对目录或片段）</span>
          <textarea
            rows={3}
            value={ignoredPatternsText}
            onChange={(e) => setIgnoredPatternsText(e.target.value)}
            placeholder={"templates/\narchive/raw-pdfs\n_scratch"}
            className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-2.5 cursor-pointer">
            <div>
              <div className="text-xs font-bold text-slate-800">导出闪卡自动写入 YAML Frontmatter</div>
              <div className="text-[11px] text-slate-500 mt-0.5">关闭后导出纯 Markdown 正文，不附加属性头</div>
            </div>
            <input
              type="checkbox"
              checked={autoWriteFrontmatter}
              onChange={(e) => setAutoWriteFrontmatter(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-2.5 cursor-pointer">
            <div>
              <div className="text-xs font-bold text-slate-800">自动更新 wiki/log.md 演进日志</div>
              <div className="text-[11px] text-slate-500 mt-0.5">关闭后沉淀笔记或巡检时不再改动 log.md</div>
            </div>
            <input
              type="checkbox"
              checked={autoUpdateWikiLog}
              onChange={(e) => setAutoUpdateWikiLog(e.target.checked)}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
          </label>
        </div>
      </section>

      {/* 4. 可折叠高级面板 A：System Prompt 覆盖与 Vault 全局规则文件 */}
      <section className="bento-card bg-white border border-slate-200/80 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setOpenPromptPanel((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>高级 · 全局 System Prompt 覆盖与 Vault 规则文件</span>
          </div>
          {openPromptPanel ? (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronRight className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {openPromptPanel && (
          <div className="px-5 pb-5 pt-1 space-y-3 border-t border-slate-100">
            <label className="block space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700">Vault 内全局规则文件路径（类似 AGENTS.md，相对于知识库根目录）</span>
              <input
                type="text"
                value={rulesFilePath}
                onChange={(e) => setRulesFilePath(e.target.value)}
                placeholder="例如：AGENTS.md 或 wiki/ai-rules.md"
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
              />
            </label>
            <label className="block space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700">附加全局 System Prompt（每次伴学提问时自动追加）</span>
              <textarea
                rows={4}
                value={globalSystemPrompt}
                onChange={(e) => setGlobalSystemPrompt(e.target.value)}
                placeholder="例如：优先采用考研 408 教材伪代码约定；解释公式时附上几何直觉..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-indigo-400 focus:bg-white"
              />
            </label>
          </div>
        )}
      </section>

      {/* 5. 可折叠高级面板 B：SM-2 复习算法与错题节奏 */}
      <section className="bento-card bg-white border border-slate-200/80 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setOpenStudyPanel((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Sliders className="w-4 h-4 text-emerald-600" />
            <span>高级 · SM-2 记忆参数与错题间隔周期</span>
          </div>
          {openStudyPanel ? (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronRight className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {openStudyPanel && (
          <div className="px-5 pb-5 pt-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 border-t border-slate-100">
            <label className="space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700">每日新卡上限 (张)</span>
              <input
                type="number"
                min={1}
                max={500}
                value={dailyNewCardLimit}
                onChange={(e) => setDailyNewCardLimit(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800"
              />
            </label>
            <label className="space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700">每日复习上限 (张)</span>
              <input
                type="number"
                min={10}
                max={2000}
                value={dailyReviewLimit}
                onChange={(e) => setDailyReviewLimit(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800"
              />
            </label>
            <label className="space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700">新卡初始简易度 (EF)</span>
              <input
                type="number"
                min={1.3}
                max={3.5}
                step={0.1}
                value={initialEasinessFactor}
                onChange={(e) => setInitialEasinessFactor(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800"
              />
            </label>
            <label className="space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700">错题间隔序列 (天)</span>
              <input
                type="text"
                value={mistakeIntervalsText}
                onChange={(e) => setMistakeIntervalsText(e.target.value)}
                placeholder="1, 3, 7, 15"
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800"
              />
            </label>
          </div>
        )}
      </section>

      {/* 6. 可折叠高级面板 C：本地网络监听、CORS 白名单与自定义 CSS 片段 */}
      <section className="bento-card bg-white border border-slate-200/80 rounded-xl shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setOpenNetworkCssPanel((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <Network className="w-4 h-4 text-sky-600" />
            <span>高级 · 本地服务监听、CORS 白名单与自定义 CSS</span>
          </div>
          {openNetworkCssPanel ? (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronRight className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {openNetworkCssPanel && (
          <div className="px-5 pb-5 pt-2 space-y-4 border-t border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700">服务监听地址（变更需重启服务生效）</span>
                <select
                  value={host}
                  onChange={(e) => setHost(e.target.value === '127.0.0.1' ? '127.0.0.1' : '0.0.0.0')}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="0.0.0.0">0.0.0.0（允许局域网手机/平板访问）</option>
                  <option value="127.0.0.1">127.0.0.1（严格仅限本机访问）</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700">服务监听端口（变更需重启服务生效）</span>
                <input
                  type="number"
                  min={1}
                  max={65535}
                  value={port}
                  onChange={(e) => setPort(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-xs">
              <span className="font-semibold text-slate-700">额外允许的 CORS Origin 白名单（每行一条完整来源，保存后即时生效）</span>
              <textarea
                rows={2}
                value={allowedOriginsText}
                onChange={(e) => setAllowedOriginsText(e.target.value)}
                placeholder={"https://study.example.com\nhttp://192.168.1.50:5173"}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-mono text-slate-800"
              />
            </label>

            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                  <span>自定义 CSS 片段（输入即刻预览生效，保存后同步持久化）</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleCustomCssChange('')}
                  className="text-[11px] text-slate-500 hover:text-rose-600 cursor-pointer"
                >
                  清空 CSS
                </button>
              </div>
              <textarea
                rows={4}
                value={customCss}
                onChange={(e) => handleCustomCssChange(e.target.value)}
                placeholder={"/* 例如调整卡片圆角或隐藏某些装饰 */\n/* .bento-card { border-radius: 1rem; } */"}
                className="w-full rounded-lg border border-slate-200 bg-slate-950 text-emerald-300 px-3 py-2 text-xs font-mono focus:outline-none focus:border-indigo-400"
              />
            </div>
          </div>
        )}
      </section>

      {/* 7. 配置导入/导出与本地数据快照备份 */}
      <section className="bento-card bg-white border border-slate-200/80 rounded-xl shadow-xs p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <Database className="w-4 h-4 text-indigo-600" />
          <span>配置导入/导出与学习数据快照备份</span>
        </div>
        <p className="text-xs text-slate-500">
          导出脱敏配置文件用于开源交流或团队分享，或备份本地 SQLite 刷题记录、错题本与 SM-2 闪卡进度。
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={actionBusy}
            onClick={() => handleExportConfig(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer disabled:opacity-50"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>导出脱敏配置 (.json)</span>
          </button>

          <button
            type="button"
            disabled={actionBusy}
            onClick={() => handleExportConfig(false)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span>导出完整迁移配置</span>
          </button>

          <button
            type="button"
            disabled={actionBusy}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100/70 text-xs font-semibold text-indigo-700 cursor-pointer disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>导入配置 (.json)</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportConfigFile}
            className="hidden"
          />

          <button
            type="button"
            disabled={actionBusy}
            onClick={handleExportBackup}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-amber-200 bg-amber-50/70 hover:bg-amber-100/80 text-xs font-semibold text-amber-800 cursor-pointer disabled:opacity-50"
          >
            <HardDriveDownload className="w-3.5 h-3.5 text-amber-600" />
            <span>备份本地学习数据快照</span>
          </button>
        </div>
      </section>

      {/* 底部统一保存条 */}
      <div className="flex items-center justify-end gap-3 pt-1">
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer active:scale-95 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? '正在保存并应用配置...' : '保存全部开发者与自定义配置'}</span>
        </button>
      </div>
    </div>
  )
}
