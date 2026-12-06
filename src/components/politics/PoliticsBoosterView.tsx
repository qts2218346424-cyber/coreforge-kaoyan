import { useCallback, useEffect, useMemo, useRef, useState, Suspense } from 'react'
import {
  Bot,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  PenTool,
  Search,
  Square,
  Target,
} from 'lucide-react'
import { lazyWithRetry } from '../../utils/lazyWithRetry'
import ChunkErrorBoundary from '../ChunkErrorBoundary'
import { authService } from '../../services/auth'
import {
  HAT_CATEGORY_TAGS,
  HAT_SUBJECT_LIST,
  POLITICS_HAT_ITEMS,
  POLITICS_SUBJECTIVE_QUESTIONS,
  type HatCategoryTag,
  type HatSubject,
} from '../../data/politicsBoosterData'

const MarkdownRenderer = lazyWithRetry(
  () => import('../MarkdownRenderer'),
  'markdownRenderer'
)
const SubjectiveClozePractice = lazyWithRetry(
  () => import('./SubjectiveClozePractice'),
  'subjectiveCloze'
)

export type BoosterSubTab = 'hats' | 'subjective'

interface PoliticsBoosterViewProps {
  userSuffix: string
  subTab: BoosterSubTab
  onSubTabChange: (tab: BoosterSubTab) => void
  targetSubjectiveYear?: number | null
  onClearTargetYear?: () => void
}

function parseSubjYear(id: string): number | null {
  const m = id.match(/^real-subj-(\d{4})-\d+/)
  return m ? Number(m[1]) : null
}

export default function PoliticsBoosterView({
  userSuffix,
  subTab,
  onSubTabChange,
  targetSubjectiveYear,
  onClearTargetYear,
}: PoliticsBoosterViewProps) {
  const hatMasteredKey = `coreforge_politics_hat_mastered_v1${userSuffix}`
  const subjDraftsKey = `coreforge_politics_subj_drafts_v1${userSuffix}`
  const subjGradingKey = `coreforge_politics_subj_grading_v1${userSuffix}`

  // ── 1. 帽子题状态与掌握度持久化 ──
  const [hatSubjectFilter, setHatSubjectFilter] = useState<HatSubject | 'all'>('all')
  const [hatTagFilter, setHatTagFilter] = useState<HatCategoryTag | 'all'>('all')
  const [hatMasteryFilter, setHatMasteryFilter] = useState<'all' | 'unmastered' | 'mastered'>('all')
  const [hatSearchQuery, setHatSearchQuery] = useState('')
  const [hatGlobalMask, setHatGlobalMask] = useState<boolean>(true)
  const [hatRevealedMap, setHatRevealedMap] = useState<Record<string, boolean>>({})
  const [hatPageSize, setHatPageSize] = useState<number>(24)
  const [hatMasteredMap, setHatMasteredMap] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(hatMasteredKey)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      const raw = localStorage.getItem(hatMasteredKey)
      setHatMasteredMap(raw ? JSON.parse(raw) : {})
    } catch {
      setHatMasteredMap({})
    }
  }, [hatMasteredKey])

  useEffect(() => {
    try {
      localStorage.setItem(hatMasteredKey, JSON.stringify(hatMasteredMap))
    } catch {}
  }, [hatMasteredMap, hatMasteredKey])

  const hatMasteredCount = useMemo(
    () => POLITICS_HAT_ITEMS.filter((h) => hatMasteredMap[h.id]).length,
    [hatMasteredMap]
  )

  const filteredHatItems = useMemo(() => {
    const q = hatSearchQuery.trim().toLowerCase()
    return POLITICS_HAT_ITEMS.filter((item) => {
      if (hatSubjectFilter !== 'all' && item.subject !== hatSubjectFilter) return false
      if (hatTagFilter !== 'all' && item.category !== hatTagFilter) return false
      const mastered = Boolean(hatMasteredMap[item.id])
      if (hatMasteryFilter === 'unmastered' && mastered) return false
      if (hatMasteryFilter === 'mastered' && !mastered) return false
      if (q) {
        return (
          item.prompt.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q) ||
          item.contrastTip.toLowerCase().includes(q)
        )
      }
      return true
    })
  }, [hatSubjectFilter, hatTagFilter, hatMasteryFilter, hatSearchQuery, hatMasteredMap])

  const visibleHatItems = useMemo(
    () => (hatPageSize === 0 ? filteredHatItems : filteredHatItems.slice(0, hatPageSize)),
    [filteredHatItems, hatPageSize]
  )

  const handleToggleAllHatsMask = (maskAll: boolean) => {
    setHatGlobalMask(maskAll)
    setHatRevealedMap({})
  }

  const toggleSingleHatCloze = (id: string) => {
    setHatRevealedMap((prev) => {
      const currentlyVisible = hatGlobalMask ? Boolean(prev[id]) : prev[id] !== false
      return { ...prev, [id]: !currentlyVisible }
    })
  }

  const toggleHatMastered = (id: string) => {
    setHatMasteredMap((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  // ── 2. 主观大题分层筛选与草稿/AI阅卷持久化 ──
  const realSubjYears = useMemo(() => {
    const set = new Set<number>()
    POLITICS_SUBJECTIVE_QUESTIONS.forEach((q) => {
      const y = parseSubjYear(q.id)
      if (y) set.add(y)
    })
    return Array.from(set).sort((a, b) => b - a)
  }, [])

  const [subjScope, setSubjScope] = useState<'templates' | 'real'>('real')
  const [selectedSubjYear, setSelectedSubjYear] = useState<number>(() => realSubjYears[0] || 2026)
  const [activeSubjectiveId, setActiveSubjectiveId] = useState<string>(
    () =>
      POLITICS_SUBJECTIVE_QUESTIONS.find((q) => parseSubjYear(q.id) === (realSubjYears[0] || 2026))
        ?.id || POLITICS_SUBJECTIVE_QUESTIONS[0].id
  )
  const [showClozePanel, setShowClozePanel] = useState(false)

  useEffect(() => {
    if (!targetSubjectiveYear) return
    onSubTabChange('subjective')
    setSubjScope('real')
    setSelectedSubjYear(targetSubjectiveYear)
    const first = POLITICS_SUBJECTIVE_QUESTIONS.find(
      (q) => parseSubjYear(q.id) === targetSubjectiveYear
    )
    if (first) setActiveSubjectiveId(first.id)
    onClearTargetYear?.()
  }, [targetSubjectiveYear, onSubTabChange, onClearTargetYear])

  const scopedSubjectiveList = useMemo(() => {
    if (subjScope === 'templates') {
      return POLITICS_SUBJECTIVE_QUESTIONS.filter((q) => !parseSubjYear(q.id))
    }
    return POLITICS_SUBJECTIVE_QUESTIONS.filter(
      (q) => parseSubjYear(q.id) === selectedSubjYear
    )
  }, [subjScope, selectedSubjYear])

  const activeSubjective = useMemo(() => {
    return (
      scopedSubjectiveList.find((item) => item.id === activeSubjectiveId) ||
      scopedSubjectiveList[0] ||
      POLITICS_SUBJECTIVE_QUESTIONS[0]
    )
  }, [scopedSubjectiveList, activeSubjectiveId])

  const [maskPrincipleSegments, setMaskPrincipleSegments] = useState(false)
  const [revealedSegmentKeys, setRevealedSegmentKeys] = useState<Record<string, boolean>>({})
  const [hideFullReferenceInRecite, setHideFullReferenceInRecite] = useState(false)
  const [showMissedPointsHint, setShowMissedPointsHint] = useState<Record<string, boolean>>({})
  const isImeComposingRef = useRef(false)

  const [userEssayDrafts, setUserEssayDrafts] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(subjDraftsKey)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  const [aiGradingMap, setAiGradingMap] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(subjGradingKey)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      const d = localStorage.getItem(subjDraftsKey)
      setUserEssayDrafts(d ? JSON.parse(d) : {})
      const g = localStorage.getItem(subjGradingKey)
      setAiGradingMap(g ? JSON.parse(g) : {})
    } catch {}
  }, [subjDraftsKey, subjGradingKey])

  useEffect(() => {
    try {
      localStorage.setItem(subjDraftsKey, JSON.stringify(userEssayDrafts))
    } catch {}
  }, [userEssayDrafts, subjDraftsKey])

  useEffect(() => {
    try {
      localStorage.setItem(subjGradingKey, JSON.stringify(aiGradingMap))
    } catch {}
  }, [aiGradingMap, subjGradingKey])

  const [isAiGrading, setIsAiGrading] = useState(false)
  const [aiGradingError, setAiGradingError] = useState<string | null>(null)
  const aiAbortRef = useRef<AbortController | null>(null)

  const currentDraft = userEssayDrafts[activeSubjective.id] || ''

  const localScoringEval = useMemo(() => {
    const normalizedDraft = currentDraft.replace(/\s+/g, '').toLowerCase()
    const hitPoints: typeof activeSubjective.scoringPoints = []
    const missedPoints: typeof activeSubjective.scoringPoints = []
    let earnedWeight = 0
    let totalWeight = 0

    for (const pt of activeSubjective.scoringPoints) {
      totalWeight += pt.weight
      const candidates = [pt.keyword, ...(pt.aliases || [])]
      const isHit =
        normalizedDraft.length > 0 &&
        candidates.some((kw) => normalizedDraft.includes(kw.replace(/\s+/g, '').toLowerCase()))
      if (isHit) {
        hitPoints.push(pt)
        earnedWeight += pt.weight
      } else {
        missedPoints.push(pt)
      }
    }

    const hitPercent =
      activeSubjective.scoringPoints.length > 0
        ? Math.round((hitPoints.length / activeSubjective.scoringPoints.length) * 100)
        : 0
    const normalizedScore = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) / 10 : 0

    return {
      hitPoints,
      missedPoints,
      hitPercent,
      normalizedScore,
      totalCount: activeSubjective.scoringPoints.length,
    }
  }, [activeSubjective, currentDraft])

  const handleRequestAiGrading = useCallback(async () => {
    const draft = (userEssayDrafts[activeSubjective.id] || '').trim()
    if (!draft) {
      setAiGradingError('请先在默写框中输入你的作答要点，再呼叫 AI 政治阅卷组长踩点批改。')
      return
    }

    if (aiAbortRef.current) aiAbortRef.current.abort()
    const controller = new AbortController()
    aiAbortRef.current = controller

    setIsAiGrading(true)
    setAiGradingError(null)
    setAiGradingMap((prev) => ({ ...prev, [activeSubjective.id]: '' }))

    let preferredProvider: string | undefined
    try {
      const savedProv = localStorage.getItem('coreforge_agent_provider')
      if (
        savedProv &&
        ['antigravity', 'web', 'claude-code', 'codex', 'ollama', 'lm-studio'].includes(savedProv)
      ) {
        preferredProvider = savedProv
      }
    } catch {}

    const officialRubricText = activeSubjective.scoringPoints
      .map((pt, idx) => `${idx + 1}. 【${pt.keyword}】（${pt.weight}分）：${pt.hint}`)
      .join('\n')

    const standardAnswerText = activeSubjective.segments
      .map((seg) => `[${seg.label}] ${seg.text}`)
      .join('\n')

    const gradingPrompt = [
      `请你作为全国硕士研究生招生考试《思想政治理论》主观分析题阅卷组长，对考生针对【${activeSubjective.questionNo} · ${activeSubjective.subject}】的背诵默写答案进行严格的“按点给分（满分 10 分）”批改！`,
      '',
      `【题目名称】：${activeSubjective.title}`,
      `${activeSubjective.materialBackground}`,
      `【设问】：\n${activeSubjective.subQuestions.join('\n')}`,
      '',
      `【官方采分关键词及分值权重（总计 10 分）】：\n${officialRubricText}`,
      '',
      `【标准参考答案范本】：\n${standardAnswerText}`,
      '',
      `【考生实际默写作答】：\n${draft}`,
      '',
      '请严格按以下 Markdown 结构输出纯中文阅卷报告（精炼犀利、一目了然）：',
      '1. **🏆 阅卷组长总评得分**：给出 `X.X / 10 分` 及档次定性（如一类卷/二类卷/三类卷）；',
      '2. **✅ 已踩中得分点明细**：逐条列出考生命中的原理词与材料结合亮点，并标注各项得分；',
      '3. **⚠️ 漏踩采分点与术语偏差**：一针见血指出遗漏的核心政治术语或表述不严谨之处；',
      '4. **✨ 考场满分升华润色示范**：针对考生的薄弱段落，给出一段 120 字左右可直接背诵套用的高分规范答案改写。',
    ].join('\n')

    try {
      const res = await fetch('/api/local-agents/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authService.getAuthHeaders(),
        },
        body: JSON.stringify({
          ...(preferredProvider ? { provider: preferredProvider } : {}),
          prompt: gradingPrompt,
          agentPrompt:
            '你是权威、严谨又善于鼓励考生的考研政治主观题阅卷组长。请全程使用纯正简体中文按采分点精准评阅，突出官方标准政治术语。',
          pageContext: `考研政治主观题阅卷舱 · ${activeSubjective.questionNo}`,
        }),
        signal: controller.signal,
      })

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}))
        throw new Error(errBody.error || errBody.message || `阅卷请求响应异常 (HTTP ${res.status})`)
      }

      const reader = res.body?.getReader()
      if (!reader) throw new Error('浏览器当前不支持流式读取响应')

      const decoder = new TextDecoder()
      let buffer = ''
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const events = buffer.split('\n\n')
        buffer = events.pop() || ''

        for (const evtBlock of events) {
          const lines = evtBlock.split('\n')
          for (const line of lines) {
            const trimmed = line.trim()
            if (!trimmed.startsWith('data:')) continue
            const jsonStr = trimmed.slice(5).trim()
            if (!jsonStr || jsonStr === '[DONE]') continue
            try {
              const parsed = JSON.parse(jsonStr)
              if (parsed.type === 'text' && typeof parsed.content === 'string') {
                accumulated += parsed.content
                setAiGradingMap((prev) => ({
                  ...prev,
                  [activeSubjective.id]: accumulated,
                }))
              } else if (parsed.type === 'error' && parsed.content) {
                setAiGradingError(String(parsed.content))
              }
            } catch {}
          }
        }
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return
      setAiGradingError(err?.message || 'AI 阅卷连接中断，请检查模型配置或稍后重试。')
    } finally {
      setIsAiGrading(false)
    }
  }, [activeSubjective, userEssayDrafts])

  const handleStopAiGrading = useCallback(() => {
    if (aiAbortRef.current) {
      aiAbortRef.current.abort()
      aiAbortRef.current = null
    }
    setIsAiGrading(false)
  }, [])

  return (
    <div className="space-y-4">
      {/* 顶部模式切换 */}
      <div className="bento-card rounded-3xl p-4 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 self-start">
          <button
            type="button"
            onClick={() => onSubTabChange('subjective')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              subTab === 'subjective'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>34–38 主观大题 & AI 阅卷 ({POLITICS_SUBJECTIVE_QUESTIONS.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onSubTabChange('hats')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
              subTab === 'hats'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>高频帽子题定性挖空 ({POLITICS_HAT_ITEMS.length})</span>
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400">
          {subTab === 'hats'
            ? `已掌握 ${hatMasteredCount} / ${POLITICS_HAT_ITEMS.length} 条 · 点击行内挖空自测并勾选掌握`
            : '真题与冲刺模板分层切换 · 作答草稿与 AI 批改报告自动本地保存'}
        </div>
      </div>

      {/* ── 子舱 A：高频帽子题 ── */}
      {subTab === 'hats' && (
        <div className="space-y-4">
          <div className="bento-card rounded-3xl p-4 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  学科：
                </span>
                <button
                  type="button"
                  onClick={() => setHatSubjectFilter('all')}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold cursor-pointer ${
                    hatSubjectFilter === 'all'
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  全部五科
                </button>
                {HAT_SUBJECT_LIST.map((subj) => (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => setHatSubjectFilter(subj)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold cursor-pointer ${
                      hatSubjectFilter === subj
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {subj}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-xs font-bold">
                  {(
                    [
                      { k: 'all', label: '全部' },
                      { k: 'unmastered', label: '待记忆' },
                      { k: 'mastered', label: '已掌握' },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.k}
                      type="button"
                      onClick={() => setHatMasteryFilter(st.k)}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                        hatMasteryFilter === st.k
                          ? 'bg-white dark:bg-slate-700 text-rose-600 dark:text-rose-400 shadow-2xs'
                          : 'text-slate-500'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={hatSearchQuery}
                    onChange={(e) => setHatSearchQuery(e.target.value)}
                    placeholder="搜索：唯一特性、枢纽..."
                    className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 w-44 focus:outline-none focus:border-rose-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleAllHatsMask(!hatGlobalMask)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                    hatGlobalMask
                      ? 'bg-indigo-600 text-white border-indigo-500'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {hatGlobalMask ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{hatGlobalMask ? '全部显影' : '全部遮罩'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                定性标签：
              </span>
              <button
                type="button"
                onClick={() => setHatTagFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                  hatTagFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 font-black'
                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/70'
                }`}
              >
                全部 ({POLITICS_HAT_ITEMS.length})
              </button>
              {HAT_CATEGORY_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setHatTagFilter(tag)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    hatTagFilter === tag
                      ? 'bg-amber-500 text-slate-950 font-black'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {visibleHatItems.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {visibleHatItems.map((item) => {
                  const isVisible = hatGlobalMask
                    ? Boolean(hatRevealedMap[item.id])
                    : hatRevealedMap[item.id] !== false
                  const mastered = Boolean(hatMasteredMap[item.id])

                  return (
                    <div
                      key={item.id}
                      className={`bento-card rounded-2xl p-4 bg-white dark:bg-slate-900/90 border flex flex-col justify-between gap-2.5 ${
                        mastered
                          ? 'border-emerald-200/80 dark:border-emerald-500/30 opacity-85'
                          : 'border-slate-200/80 dark:border-slate-700/70'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200/80 text-[11px] font-extrabold">
                              {item.subject}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 text-[11px] font-bold">
                              {item.category}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono font-bold text-rose-600 dark:text-rose-400">
                              {item.frequency}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleHatMastered(item.id)}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border cursor-pointer ${
                                mastered
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              <Check className="w-3 h-3" />
                              <span>{mastered ? '已掌握' : '打卡'}</span>
                            </button>
                          </div>
                        </div>

                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-relaxed pt-0.5">
                          <span>{item.prompt}是：</span>
                          {isVisible ? (
                            <button
                              type="button"
                              onClick={() => toggleSingleHatCloze(item.id)}
                              className="inline-flex items-center px-2.5 py-0.5 mx-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-300 font-extrabold text-sm cursor-pointer text-left"
                            >
                              {item.answer}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => toggleSingleHatCloze(item.id)}
                              className="inline-flex items-center px-3 py-0.5 mx-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 border border-dashed border-indigo-400 font-mono text-xs font-extrabold cursor-pointer"
                            >
                              [ 点击显影 ]
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                        {isVisible ? (
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                            <strong className="text-amber-700 dark:text-amber-400">
                              ⚡ 易混对比：
                            </strong>
                            {item.contrastTip}
                          </p>
                        ) : (
                          <p className="text-[11px] text-slate-400 italic">
                            点击「[ 点击显影 ]」查看标准定性词与易混对比排雷
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {filteredHatItems.length > visibleHatItems.length && (
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setHatPageSize((s) => s + 24)}
                    className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    再加载 24 条 ({visibleHatItems.length}/{filteredHatItems.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setHatPageSize(0)}
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer"
                  >
                    展开全部 ({filteredHatItems.length} 条)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bento-card rounded-2xl p-8 text-center text-xs text-slate-500">
              未检索到匹配的帽子题词条，请尝试更换筛选条件。
            </div>
          )}
        </div>
      )}

      {/* ── 子舱 B：34–38 主观大题（真题年份 / 冲刺模板分层导航 + 默写 AI 阅卷） ── */}
      {subTab === 'subjective' && (
        <div className="space-y-4">
          {/* 分层筛选头部（不再把 65 题平铺炸屏） */}
          <div className="bento-card rounded-3xl p-4 sm:p-5 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSubjScope('real')
                      const first = POLITICS_SUBJECTIVE_QUESTIONS.find(
                        (q) => parseSubjYear(q.id) === selectedSubjYear
                      )
                      if (first) setActiveSubjectiveId(first.id)
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                      subjScope === 'real'
                        ? 'bg-rose-600 text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    2017–2026 真题大题 (50)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubjScope('templates')
                      const firstTpl = POLITICS_SUBJECTIVE_QUESTIONS.find((q) => !parseSubjYear(q.id))
                      if (firstTpl) setActiveSubjectiveId(firstTpl.id)
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
                      subjScope === 'templates'
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    冲刺预测模板 (15)
                  </button>
                </div>

                {subjScope === 'real' && (
                  <div className="flex flex-wrap items-center gap-1">
                    {realSubjYears.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => {
                          setSelectedSubjYear(yr)
                          const first = POLITICS_SUBJECTIVE_QUESTIONS.find(
                            (q) => parseSubjYear(q.id) === yr
                          )
                          if (first) setActiveSubjectiveId(first.id)
                        }}
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer tabular-nums ${
                          selectedSubjYear === yr
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {yr}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowClozePanel((v) => !v)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                  showClozePanel
                    ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 text-rose-700 dark:text-rose-300'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {showClozePanel ? '收起采分词挖空练习 ↑' : '打开采分词关键词挖空练习 ↓'}
              </button>
            </div>

            {/* 5 个标准题位导航卡片 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {scopedSubjectiveList.map((item) => {
                const isSelected = item.id === activeSubjective.id
                const hasDraft = Boolean((userEssayDrafts[item.id] || '').trim())
                const hasAiReport = Boolean((aiGradingMap[item.id] || '').trim())
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSubjectiveId(item.id)
                      setAiGradingError(null)
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                        : 'bg-slate-50/70 dark:bg-slate-800/60 text-slate-800 dark:text-slate-100 border-slate-200/80 dark:border-slate-700/70 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-xs font-black">{item.questionNo}</span>
                      <div className="flex items-center gap-1">
                        {hasAiReport && (
                          <span
                            className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                              isSelected
                                ? 'bg-white/25 text-white'
                                : 'bg-indigo-100 text-indigo-700'
                            }`}
                          >
                            已AI批改
                          </span>
                        )}
                        {hasDraft && !hasAiReport && (
                          <span
                            className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            已练
                          </span>
                        )}
                      </div>
                    </div>
                    <div
                      className={`text-xs font-bold mt-1 truncate ${
                        isSelected ? 'text-indigo-100' : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {item.topicBadge}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 折叠/按需展开关键词挖空练 */}
          {showClozePanel && (
            <Suspense fallback={null}>
              <SubjectiveClozePractice externalQuestionId={activeSubjective.id} />
            </Suspense>
          )}

          {/* 主观大题精研 + AI 阅卷工作台 */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            <div className="xl:col-span-6 bento-card rounded-3xl p-4 sm:p-6 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-4">
              <div className="space-y-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-500/30 text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                    {activeSubjective.questionNo} · {activeSubjective.subject}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">满分 10 分</span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                  {activeSubjective.title}
                </h2>
              </div>

              <div className="rounded-2xl p-3.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2.5 text-xs">
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeSubjective.materialBackground}
                </p>
                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700 space-y-1">
                  <div className="font-extrabold text-slate-900 dark:text-slate-100">
                    【真题设问】
                  </div>
                  {activeSubjective.subQuestions.map((sq, i) => (
                    <div
                      key={i}
                      className="font-semibold text-indigo-800 dark:text-indigo-300 leading-relaxed"
                    >
                      {sq}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200">
                    原理阐释
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200">
                    结合材料
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200">
                    意义升华
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMaskPrincipleSegments((v) => !v)
                      setRevealedSegmentKeys({})
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-extrabold border cursor-pointer ${
                      maskPrincipleSegments
                        ? 'bg-indigo-600 text-white border-indigo-500'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {maskPrincipleSegments ? (
                      <EyeOff className="w-3 h-3" />
                    ) : (
                      <Eye className="w-3 h-3" />
                    )}
                    <span>{maskPrincipleSegments ? '已遮罩核心原理句' : '遮罩核心原理句'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setHideFullReferenceInRecite((v) => !v)}
                    className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 cursor-pointer"
                  >
                    {hideFullReferenceInRecite ? '展开范本' : '闭卷隐藏答案'}
                  </button>
                </div>
              </div>

              {hideFullReferenceInRecite ? (
                <div className="rounded-2xl p-6 border border-dashed border-indigo-300 dark:border-indigo-500/40 bg-indigo-50/40 dark:bg-indigo-950/20 text-center space-y-2">
                  <div className="text-xs font-extrabold text-indigo-800 dark:text-indigo-300">
                    当前处于闭卷默写模式，参考答案已折叠
                  </div>
                  <button
                    type="button"
                    onClick={() => setHideFullReferenceInRecite(false)}
                    className="px-3 py-1 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                  >
                    展开参考范本核对
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {activeSubjective.segments.map((seg, idx) => {
                    const segKey = `${activeSubjective.id}-${idx}`
                    const isMasked =
                      seg.type === 'principle' &&
                      maskPrincipleSegments &&
                      !revealedSegmentKeys[segKey]

                    const boxClass =
                      seg.type === 'principle'
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/35 border-indigo-200 dark:border-indigo-500/35 text-indigo-950 dark:text-indigo-100'
                        : seg.type === 'material'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-500/35 text-emerald-950 dark:text-emerald-100'
                        : 'bg-amber-50/70 dark:bg-amber-950/35 border-amber-200 dark:border-amber-500/35 text-amber-950 dark:text-amber-100'

                    return (
                      <div
                        key={segKey}
                        className={`rounded-2xl p-3.5 border ${boxClass} space-y-1.5`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold">{seg.label}</span>
                          {seg.type === 'principle' &&
                            maskPrincipleSegments &&
                            revealedSegmentKeys[segKey] && (
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedSegmentKeys((prev) => ({
                                    ...prev,
                                    [segKey]: false,
                                  }))
                                }
                                className="text-[11px] underline opacity-75 cursor-pointer"
                              >
                                重新遮罩
                              </button>
                            )}
                        </div>

                        {isMasked ? (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedSegmentKeys((prev) => ({ ...prev, [segKey]: true }))
                            }
                            className="w-full py-2.5 px-3 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-dashed border-indigo-400 text-xs font-bold text-indigo-700 dark:text-indigo-300 cursor-pointer text-left"
                          >
                            🔒 核心原理必背句已遮罩 —— 点击显影核对
                          </button>
                        ) : (
                          <p className="text-xs leading-relaxed font-medium">{seg.text}</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}

              <div className="rounded-2xl p-3.5 bg-rose-50/80 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-500/30 text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
                <strong className="text-rose-700 dark:text-rose-300">
                  💡 阅卷组长排版心法：
                </strong>
                {activeSubjective.examinerTip}
              </div>
            </div>

            {/* 右栏：默写区 & AI 阅卷 */}
            <div className="xl:col-span-6 bento-card rounded-3xl p-4 sm:p-6 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/70 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <PenTool className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    <span>考场默写 & 采分词雷达（自动保存）</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    实时高亮官方采分词，支持 Ctrl + Enter 呼叫 AI 阅卷组长 10 分制批改
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                    {currentDraft.length} 字
                  </span>
                  {currentDraft.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setUserEssayDrafts((prev) => ({
                          ...prev,
                          [activeSubjective.id]: '',
                        }))
                      }
                      className="text-[11px] text-slate-400 hover:text-rose-600 underline cursor-pointer"
                    >
                      清空重写
                    </button>
                  )}
                </div>
              </div>

              <textarea
                rows={7}
                value={currentDraft}
                onCompositionStart={() => {
                  isImeComposingRef.current = true
                }}
                onCompositionEnd={() => {
                  isImeComposingRef.current = false
                }}
                onChange={(e) => {
                  const val = e.target.value
                  setUserEssayDrafts((prev) => ({
                    ...prev,
                    [activeSubjective.id]: val,
                  }))
                }}
                onKeyDown={(e) => {
                  if (
                    (e.ctrlKey || e.metaKey) &&
                    e.key === 'Enter' &&
                    !e.nativeEvent.isComposing &&
                    !isImeComposingRef.current &&
                    e.keyCode !== 229
                  ) {
                    e.preventDefault()
                    if (!isAiGrading) handleRequestAiGrading()
                  }
                }}
                placeholder={`在此分点默写【${activeSubjective.questionNo}】答案要点...`}
                className="w-full rounded-2xl p-3.5 border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/80 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 leading-relaxed resize-y"
              />

              <div className="rounded-2xl p-3.5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
                  <span className="font-extrabold text-slate-800 dark:text-slate-100">
                    🎯 采分词命中率：{localScoringEval.hitPercent}%（{localScoringEval.hitPoints.length}/
                    {localScoringEval.totalCount} 点）
                  </span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    词频基准：{localScoringEval.normalizedScore} / 10 分
                  </span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-emerald-500 to-teal-500 transition-all duration-300"
                    style={{ width: `${localScoringEval.hitPercent}%` }}
                  />
                </div>

                {localScoringEval.hitPoints.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      ✅ 已踩中：
                    </span>
                    {localScoringEval.hitPoints.map((pt) => (
                      <span
                        key={pt.keyword}
                        className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 text-[11px] font-bold"
                      >
                        ✓ {pt.keyword} (+{pt.weight}分)
                      </span>
                    ))}
                  </div>
                )}

                {localScoringEval.missedPoints.length > 0 && (
                  <div className="pt-1 space-y-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setShowMissedPointsHint((prev) => ({
                          ...prev,
                          [activeSubjective.id]: !prev[activeSubjective.id],
                        }))
                      }
                      className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                    >
                      {showMissedPointsHint[activeSubjective.id]
                        ? '▾ 隐藏未命中采分词提示'
                        : `💡 还有 ${localScoringEval.missedPoints.length} 个采分词未命中，点击查看提示`}
                    </button>

                    {showMissedPointsHint[activeSubjective.id] && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {localScoringEval.missedPoints.map((pt) => (
                          <span
                            key={pt.keyword}
                            className="px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200 text-[11px] font-semibold"
                          >
                            ○ {pt.keyword}（{pt.hint}）
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isAiGrading}
                  onClick={handleRequestAiGrading}
                  className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-rose-600 hover:from-indigo-500 hover:to-rose-500 disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  {isAiGrading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>AI 阅卷组长正在逐点批改...</span>
                    </>
                  ) : (
                    <>
                      <Bot className="w-4 h-4" />
                      <span>呼叫 AI 政治阅卷组长给分（10分制）</span>
                    </>
                  )}
                </button>

                {isAiGrading && (
                  <button
                    type="button"
                    onClick={handleStopAiGrading}
                    className="px-3.5 py-2.5 rounded-2xl bg-rose-100 text-rose-700 border border-rose-300 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>停止</span>
                  </button>
                )}
              </div>

              {aiGradingError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 text-xs text-rose-800 dark:text-rose-200">
                  ⚠️ {aiGradingError}
                </div>
              )}

              {aiGradingMap[activeSubjective.id] && (
                <div className="rounded-2xl p-4 bg-indigo-50/45 dark:bg-slate-800/80 border border-indigo-200/80 dark:border-indigo-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-extrabold text-indigo-800 dark:text-indigo-300 pb-2 border-b border-indigo-200/60 dark:border-slate-700">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>AI 政治阅卷组长分点批改报告</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">已本地保存</span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                    <ChunkErrorBoundary title="阅卷报告渲染异常">
                      <Suspense
                        fallback={
                          <div className="whitespace-pre-wrap">
                            {aiGradingMap[activeSubjective.id]}
                          </div>
                        }
                      >
                        <MarkdownRenderer
                          content={aiGradingMap[activeSubjective.id]}
                          isStreaming={isAiGrading}
                        />
                      </Suspense>
                    </ChunkErrorBoundary>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
