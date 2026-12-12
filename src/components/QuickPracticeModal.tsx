import { createPortal } from 'react-dom'
import { useState, useEffect, useRef, useMemo } from 'react'
import {
  X,
  Sparkles,
  Loader2,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  BookOpen,
  Save,
  RefreshCw,
  Award,
  ChevronRight,
  ArrowLeft,
  Send,
  MessageCircleQuestion,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import MarkdownRenderer from './MarkdownRenderer'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { api, type ExamScopeId, type QuizFollowUpMessage } from '../services/api'

interface QuickPracticeModalProps {
  isOpen: boolean
  onClose: () => void
  noteTitle: string
  noteContent: string
  notePath?: string
  defaultDomain?: string
  defaultExamScope?: ExamScopeId
  selectedModel?: string
}

export interface PracticeQuestion {
  id: string
  domain: 'cs_408' | 'math' | 'politics' | 'english' | 'general'
  subject: string
  chapter?: string
  examScope?: string
  syllabusPoint?: string
  type: 'choice'
  difficulty: '简单' | '中等' | '困难'
  question: string
  options: { A: string; B: string; C: string; D: string }
  answer: string
  explanation: string
  steps?: string[]
  tags: string[]
}

const MATH_SCOPE_STORAGE_KEY = 'coreforge_preferred_math_scope'

const EXAM_SCOPE_OPTIONS: Array<{ value: ExamScopeId; label: string }> = [
  { value: 'auto', label: '智能匹配考纲' },
  { value: 'cs_408', label: '408 计算机统考' },
  { value: 'math_1', label: '考研数学一' },
  { value: 'math_2', label: '考研数学二' },
  { value: 'math_3', label: '考研数学三' },
  { value: 'politics', label: '考研政治' },
  { value: 'english_1', label: '考研英语一' },
  { value: 'english_2', label: '考研英语二' },
]

function getStoredPreferredMathScope(): 'math_1' | 'math_2' | 'math_3' {
  try {
    const val = localStorage.getItem(MATH_SCOPE_STORAGE_KEY)
    if (val === 'math_1' || val === 'math_2' || val === 'math_3') {
      return val
    }
  } catch {
    // ignore
  }
  return 'math_1'
}

function savePreferredMathScope(scope: ExamScopeId) {
  if (scope === 'math_1' || scope === 'math_2' || scope === 'math_3') {
    try {
      localStorage.setItem(MATH_SCOPE_STORAGE_KEY, scope)
    } catch {
      // ignore
    }
  }
}

export default function QuickPracticeModal({
  isOpen,
  onClose,
  noteTitle,
  noteContent,
  notePath,
  defaultDomain,
  defaultExamScope = 'auto',
  selectedModel,
}: QuickPracticeModalProps) {
  const [loading, setLoading] = useState(false)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [questions, setQuestions] = useState<PracticeQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({})
  const [selectedErrorReason, setSelectedErrorReason] = useState<Record<number, string>>({})
  const [savedError, setSavedError] = useState<Record<number, boolean>>({})
  const [savingError, setSavingError] = useState<Record<number, boolean>>({})
  const [generatingVariant, setGeneratingVariant] = useState(false)
  const [showSummary, setShowSummary] = useState(false)

  // 考纲范围与单题换题状态
  const [examScope, setExamScope] = useState<ExamScopeId>(defaultExamScope)
  const [resolvedExamScopeLabel, setResolvedExamScopeLabel] = useState<string>('')
  const [replacingIndex, setReplacingIndex] = useState<number | null>(null)
  const [inlineNotice, setInlineNotice] = useState<{
    type: 'info' | 'success' | 'error'
    text: string
  } | null>(null)

  // 解析 AI 多轮追问状态（按题号隔离）
  const [followupsByIndex, setFollowupsByIndex] = useState<Record<number, QuizFollowUpMessage[]>>({})
  const [followupInputByIndex, setFollowupInputByIndex] = useState<Record<number, string>>({})
  const [followupLoadingIndex, setFollowupLoadingIndex] = useState<number | null>(null)

  const lastLoadedSourceRef = useRef<string>('')
  const followupEndRef = useRef<HTMLDivElement | null>(null)
  const noticeTimerRef = useRef<number | null>(null)

  const sourceKey = useMemo(
    () => `${notePath || ''}|${noteTitle}|${(noteContent || '').slice(0, 120)}|${defaultDomain || ''}`,
    [notePath, noteTitle, noteContent, defaultDomain]
  )

  const showNotice = (type: 'info' | 'success' | 'error', text: string) => {
    setInlineNotice({ type, text })
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current)
    noticeTimerRef.current = window.setTimeout(() => {
      setInlineNotice(null)
    }, 4500)
  }

  const generateQuestions = async (overrideScope?: ExamScopeId) => {
    if (!noteTitle && !noteContent) return
    const targetScope = overrideScope ?? examScope
    setLoading(true)
    setElapsedSec(0)
    setQuestions([])
    setCurrentIndex(0)
    setUserAnswers({})
    setSubmitted({})
    setSelectedErrorReason({})
    setSavedError({})
    setFollowupsByIndex({})
    setFollowupInputByIndex({})
    setFollowupLoadingIndex(null)
    setReplacingIndex(null)
    setShowSummary(false)
    setInlineNotice(null)

    try {
      const data = await api.generateQuizFromNote({
        title: noteTitle,
        content: noteContent,
        path: notePath,
        domain: defaultDomain,
        examScope: targetScope,
        preferredMathScope: getStoredPreferredMathScope(),
        model: selectedModel,
      })
      if (data.questions && Array.isArray(data.questions) && data.questions.length > 0) {
        setQuestions(data.questions)
        if (data.examScopeLabel) {
          setResolvedExamScopeLabel(data.examScopeLabel)
        }
        lastLoadedSourceRef.current = sourceKey
      } else {
        showNotice('error', 'AI 未能生成有效题目，请确认网络与模型配置后重试')
      }
    } catch (err: any) {
      showNotice('error', `题目生成失败：${err.message || '请稍后重试'}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!isOpen) return
    if (lastLoadedSourceRef.current !== sourceKey || (questions.length === 0 && !loading)) {
      const initialScope = defaultExamScope || 'auto'
      setExamScope(initialScope)
      generateQuestions(initialScope)
    }
  }, [isOpen, sourceKey])

  // 生成等待计时器与阶段推进指示
  useEffect(() => {
    let timer: number | null = null
    if (loading) {
      timer = window.setInterval(() => {
        setElapsedSec(s => s + 1)
      }, 1000)
    } else {
      setElapsedSec(0)
    }
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [loading])

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current)
    }
  }, [])

  // 当新增追问消息时平滑滚动到底部
  const currentFollowups = followupsByIndex[currentIndex] || []
  useEffect(() => {
    if (currentFollowups.length > 0) {
      followupEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [currentFollowups.length, followupLoadingIndex])

  useBodyScrollLock(isOpen)

  if (!isOpen) return null

  const currentQ = questions[currentIndex]
  const isAnswered = submitted[currentIndex]
  const userAns = userAnswers[currentIndex]
  const isCorrect = userAns === currentQ?.answer
  const isReplacingCurrent = replacingIndex === currentIndex
  const isFollowupLoading = followupLoadingIndex === currentIndex
  const currentFollowupInput = followupInputByIndex[currentIndex] || ''

  const handleExamScopeChange = (nextScope: ExamScopeId) => {
    setExamScope(nextScope)
    savePreferredMathScope(nextScope)
    generateQuestions(nextScope)
  }

  const handleSelectOption = (opt: string) => {
    if (isAnswered || isReplacingCurrent) return
    setUserAnswers(prev => ({ ...prev, [currentIndex]: opt }))
  }

  const handleSubmitAnswer = () => {
    if (!userAns || isReplacingCurrent) return
    setSubmitted(prev => ({ ...prev, [currentIndex]: true }))
  }

  const handleReplaceSingleQuestion = async (
    reason: 'out_of_scope' | 'too_hard' | 'different_angle' = 'out_of_scope'
  ) => {
    if (!currentQ || replacingIndex !== null || loading) return
    const targetIdx = currentIndex
    setReplacingIndex(targetIdx)
    setInlineNotice(null)

    try {
      const existingQuestions = questions
        .filter((_, idx) => idx !== targetIdx)
        .map(q => q.question)

      const data = await api.replaceQuizQuestion({
        title: noteTitle,
        content: noteContent,
        path: notePath,
        domain: defaultDomain || currentQ.domain,
        examScope,
        subject: currentQ.subject,
        preferredMathScope: getStoredPreferredMathScope(),
        rejectedQuestion: currentQ,
        reason,
        existingQuestions,
        model: selectedModel,
      })

      if (data.question) {
        setQuestions(prev => prev.map((q, idx) => (idx === targetIdx ? data.question : q)))
        if (data.examScopeLabel) {
          setResolvedExamScopeLabel(data.examScopeLabel)
        }
        // 精准清理被替换题目的本地作答、错题和追问记录，保留其余题状态
        setUserAnswers(prev => {
          const next = { ...prev }
          delete next[targetIdx]
          return next
        })
        setSubmitted(prev => {
          const next = { ...prev }
          delete next[targetIdx]
          return next
        })
        setSelectedErrorReason(prev => {
          const next = { ...prev }
          delete next[targetIdx]
          return next
        })
        setSavedError(prev => {
          const next = { ...prev }
          delete next[targetIdx]
          return next
        })
        setFollowupsByIndex(prev => {
          const next = { ...prev }
          delete next[targetIdx]
          return next
        })
        setFollowupInputByIndex(prev => {
          const next = { ...prev }
          delete next[targetIdx]
          return next
        })
        showNotice('success', `已按「${data.examScopeLabel || resolvedExamScopeLabel || '当前考纲'}」为您更换第 ${targetIdx + 1} 题`)
      } else {
        showNotice('error', '换题未返回有效题目，请重试')
      }
    } catch (err: any) {
      showNotice('error', `换题失败：${err.message || '请稍后重试'}`)
    } finally {
      setReplacingIndex(null)
    }
  }

  const handleAskFollowUp = async (customText?: string) => {
    if (!currentQ || isFollowupLoading) return
    const targetIdx = currentIndex
    const questionText = (customText ?? currentFollowupInput).trim()
    if (!questionText) return

    const prevHistory = followupsByIndex[targetIdx] || []
    const userMsg: QuizFollowUpMessage = { role: 'user', content: questionText }

    setFollowupsByIndex(prev => ({
      ...prev,
      [targetIdx]: [...(prev[targetIdx] || []), userMsg],
    }))
    if (!customText) {
      setFollowupInputByIndex(prev => ({ ...prev, [targetIdx]: '' }))
    }
    setFollowupLoadingIndex(targetIdx)

    try {
      const data = await api.askQuizFollowUp({
        question: currentQ,
        userAnswer: userAnswers[targetIdx],
        examScope,
        noteTitle,
        followUpQuestion: questionText,
        history: prevHistory,
        model: selectedModel,
      })

      const assistantMsg: QuizFollowUpMessage = {
        role: 'assistant',
        content: data.answer || '暂未获取到解答，请重试。',
      }
      setFollowupsByIndex(prev => ({
        ...prev,
        [targetIdx]: [...(prev[targetIdx] || []), assistantMsg],
      }))
    } catch (err: any) {
      const errMsg: QuizFollowUpMessage = {
        role: 'assistant',
        content: `⚠️ 追问解答失败：${err.message || '网络或模型请求异常，请重试'}`,
      }
      setFollowupsByIndex(prev => ({
        ...prev,
        [targetIdx]: [...(prev[targetIdx] || []), errMsg],
      }))
    } finally {
      setFollowupLoadingIndex(null)
    }
  }

  const handleSaveToErrorNotes = async () => {
    if (!currentQ) return
    setSavingError(prev => ({ ...prev, [currentIndex]: true }))
    try {
      const errorType = selectedErrorReason[currentIndex] || '概念不清'
      const data = await api.saveErrorQuestion({
        question: currentQ,
        userAnswer: userAns || '未作答',
        errorType,
        notes: `在复习笔记《${noteTitle}》时即学即练触发该错题。诊断为：${errorType}。`,
      })
      if (data.success) {
        setSavedError(prev => ({ ...prev, [currentIndex]: true }))
      }
    } catch (err: any) {
      showNotice('error', `错题保存失败：${err.message}`)
    } finally {
      setSavingError(prev => ({ ...prev, [currentIndex]: false }))
    }
  }

  const handleGenerateVariant = async () => {
    if (!currentQ || generatingVariant) return
    setGeneratingVariant(true)
    try {
      const data = await api.generateQuizVariants(currentQ)
      if (data.variants && data.variants.length > 0) {
        setQuestions(prev => [...prev, ...data.variants])
        showNotice('success', `成功生成 ${data.variants.length} 道同考纲变式题，已追加至测验末尾！`)
      }
    } catch (err: any) {
      showNotice('error', `变式题生成失败：${err.message}`)
    } finally {
      setGeneratingVariant(false)
    }
  }

  const correctCount = Object.entries(submitted).filter(
    ([idx, isSub]) => isSub && userAnswers[Number(idx)] === questions[Number(idx)]?.answer
  ).length

  const quickFollowupChips = [
    !isCorrect && userAns ? `为什么不能选 ${userAns}？` : '其他干扰项分别错在哪里？',
    '把关键推导步骤再拆细一点',
    '本题对应的考纲定理和适用前提是什么？',
  ]

  const modalContent = (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/60 p-3 md:p-4 backdrop-blur-xs animate-in fade-in duration-200 modal-backdrop-contain overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 border border-cream-200 dark:border-slate-800 rounded-2xl md:rounded-3xl shadow-xl w-[92vw] md:w-full md:max-w-2xl max-h-[82dvh] flex flex-col overflow-hidden"
      >
        {/* Android M3 Top App Bar */}
        <div className="flex flex-col border-b border-cream-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-slate-900/95 pt-[env(safe-area-inset-top,0px)] shrink-0">
          <div className="flex items-center justify-between px-3 md:px-5 py-2.5 md:py-3.5 gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                onClick={onClose}
                aria-label="返回并退出测验"
                className="p-2 -ml-1 rounded-full text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 transition-all flex items-center justify-center shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm md:text-base truncate">
                    考点随堂真题测验
                  </h3>
                  <span className="text-2xs px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 font-semibold shrink-0">
                    考纲护栏
                  </span>
                </div>
                <p className="text-2xs text-slate-500 dark:text-slate-400 truncate max-w-[200px] sm:max-w-xs">
                  靶向笔记：{noteTitle || '当前笔记'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {questions.length > 0 && !showSummary && (
                <span className="text-xs font-bold font-mono text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 px-2.5 py-1 rounded-full border border-orange-200 dark:border-orange-900/40">
                  第 {currentIndex + 1} / {questions.length} 题
                </span>
              )}
              <button
                onClick={onClose}
                className="hidden md:inline-flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 考纲范围显式锚定与切换条 */}
          <div className="px-3 md:px-5 pb-2.5 flex flex-wrap items-center justify-between gap-2 text-2xs">
            <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="font-medium">考纲范围：</span>
              <select
                value={examScope}
                disabled={loading || replacingIndex !== null}
                onChange={e => handleExamScopeChange(e.target.value as ExamScopeId)}
                className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-2xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-hidden focus:border-orange-400 cursor-pointer disabled:opacity-50"
              >
                {EXAM_SCOPE_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.value === 'auto' && resolvedExamScopeLabel
                      ? `智能识别 (${resolvedExamScopeLabel})`
                      : opt.label}
                  </option>
                ))}
              </select>
            </div>

            {!loading && questions.length > 0 && !showSummary && (
              <button
                type="button"
                onClick={() => generateQuestions()}
                disabled={replacingIndex !== null}
                className="inline-flex items-center gap-1 text-2xs text-slate-500 hover:text-orange-600 dark:text-slate-400 dark:hover:text-orange-400 transition-colors cursor-pointer disabled:opacity-40"
              >
                <RefreshCw className="w-3 h-3" />
                <span>重出整组3题</span>
              </button>
            )}
          </div>

          {/* Android M3 线性进度条 */}
          {questions.length > 0 && !showSummary && (
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-full transition-all duration-300 ease-out"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 md:p-6 modal-scroll-contain">
          {inlineNotice && (
            <div
              className={`mb-4 px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 animate-in fade-in ${
                inlineNotice.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200'
                  : inlineNotice.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200'
                  : 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-200'
              }`}
            >
              <span>{inlineNotice.text}</span>
              <button
                type="button"
                onClick={() => setInlineNotice(null)}
                className="opacity-60 hover:opacity-100 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {loading ? (
            <div className="py-16 px-4 flex flex-col items-center justify-center text-center space-y-5 animate-in fade-in">
              <div className="relative">
                <div className="w-16 h-16 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center shadow-xl shadow-amber-500/10">
                  <Loader2 className="w-8 h-8 text-amber-600 dark:text-amber-400 animate-spin" />
                </div>
                <Sparkles className="w-5 h-5 text-amber-500 absolute -top-1.5 -right-1.5" />
              </div>

              <div className="space-y-2 max-w-sm">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-2xs font-mono text-slate-600 dark:text-slate-300">
                  <span>⏱ 已研析生成 {elapsedSec} 秒</span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {elapsedSec < 5
                    ? '🔍 步骤 1/3：正在对齐考试大纲与过滤超纲内容...'
                    : elapsedSec < 11
                    ? '🧠 步骤 2/3：结合统考真题模型构思题干与干扰项...'
                    : '📐 步骤 3/3：正在执行考纲自检与分步推导定稿...'}
                </h4>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  大模型正在为您严格按考纲命制 3 道高质量随堂题，若发现潜在超纲点将自动拦截重写，通常耗时约 8~15 秒。
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline cursor-pointer pt-2"
              >
                取消并返回笔记
              </button>
            </div>
          ) : showSummary ? (
            /* Summary Report Card */
            <div className="py-8 px-4 text-center space-y-6">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white shadow-xl shadow-orange-500/20">
                <Award className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-warm-900 dark:text-slate-100">随堂即练成绩报告</h4>
                <p className="text-sm text-warm-500 dark:text-slate-400 mt-1">
                  知识点：{noteTitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="p-4 rounded-xl bg-cream-50 dark:bg-slate-800/50 border border-cream-200 dark:border-slate-700">
                  <div className="text-xs text-warm-400 dark:text-slate-500">测试题目</div>
                  <div className="text-2xl font-bold text-warm-800 dark:text-slate-200 mt-1">{questions.length}</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <div className="text-xs text-emerald-600 dark:text-emerald-400">正确道数</div>
                  <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{correctCount}</div>
                </div>
                <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800">
                  <div className="text-xs text-orange-600 dark:text-orange-400">掌握度</div>
                  <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mt-1">
                    {questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0}%
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/40 text-left text-xs text-amber-800 dark:text-amber-300">
                💡 <b>复习建议</b>：
                {correctCount === questions.length
                  ? ' 恭喜！本篇考点掌握扎实，概念与计算无死角，可继续攻克下一个专题。'
                  : ' 存在部分混淆考点，错题已支持一键归档至知识库错题本，建议结合笔记深度推导重温。'}
              </div>

              <div className="flex items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => generateQuestions()}
                  className="px-4 py-2 rounded-xl text-xs font-medium border border-cream-300 dark:border-slate-700 hover:bg-cream-100 dark:hover:bg-slate-800 text-warm-700 dark:text-slate-200 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> 换一批新题
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2 rounded-xl text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white shadow-sm shadow-orange-500/20 transition-colors cursor-pointer"
                >
                  完成复盘
                </button>
              </div>
            </div>
          ) : currentQ ? (
            /* Active Question Card */
            <div className="space-y-4 md:space-y-5 pb-6">
              {/* Question Header Tags & Single Question Replace */}
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-orange-600 dark:text-orange-400">
                    考点单选题
                  </span>
                  <span className="text-2xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200/60 dark:border-slate-700">
                    {currentQ.subject}
                  </span>
                  <span className="text-2xs px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-medium border border-amber-200/60 dark:border-amber-900/40">
                    难度：{currentQ.difficulty}
                  </span>
                  {currentQ.syllabusPoint && (
                    <span className="text-2xs px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-medium border border-emerald-200/60 dark:border-emerald-900/40">
                      📌 考纲：{currentQ.syllabusPoint}
                    </span>
                  )}
                </div>

                {/* 右侧操作：换一道题 + 题号快速切换指示胶囊 */}
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    disabled={replacingIndex !== null || loading}
                    onClick={() => handleReplaceSingleQuestion('out_of_scope')}
                    title="觉得本题超纲或偏离考纲？点击保留其余题目，仅重出当前这一道题"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-2xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70 hover:bg-amber-100 dark:hover:bg-amber-900/50 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isReplacingCurrent ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <RefreshCw className="w-3 h-3" />
                    )}
                    <span>{isReplacingCurrent ? '换题中...' : '超纲？换一题'}</span>
                  </button>

                  <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 px-2 py-1 rounded-full">
                    {questions.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === currentIndex
                            ? 'w-5 bg-orange-500'
                            : submitted[idx]
                            ? userAnswers[idx] === questions[idx].answer
                              ? 'w-2 bg-emerald-500'
                              : 'w-2 bg-rose-500'
                            : 'w-2 bg-slate-300 dark:bg-slate-600'
                        }`}
                        aria-label={`跳转至第 ${idx + 1} 题`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* 单题替换加载提示 */}
              {isReplacingCurrent ? (
                <div className="py-12 px-4 rounded-2xl bg-amber-50/60 dark:bg-slate-800/60 border border-amber-200/80 dark:border-slate-700 flex flex-col items-center justify-center text-center gap-3 animate-in fade-in">
                  <Loader2 className="w-7 h-7 text-amber-600 dark:text-amber-400 animate-spin" />
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      正在避开超纲考点，按「{resolvedExamScopeLabel || '当前考纲'}」重新命制第 {currentIndex + 1} 题...
                    </div>
                    <div className="text-2xs text-slate-500 dark:text-slate-400">
                      其余题目的进度与作答记录将完整保留
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Question Stem - Android M3 Card */}
                  <div className="p-4 md:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 text-sm md:text-base leading-relaxed text-slate-900 dark:text-slate-100 shadow-xs">
                    <div className="font-semibold mb-1 text-slate-400 dark:text-slate-500 text-2xs uppercase tracking-wider">
                      题目背景与条件：
                    </div>
                    <MarkdownRenderer content={currentQ.question} />
                  </div>

                  {/* Options - Material 3 Large Touch Cards */}
                  <div className="space-y-2.5">
                    {currentQ.options &&
                      Object.entries(currentQ.options).map(([key, val]) => {
                        let optStyle = 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-orange-300 hover:bg-orange-50/20 active:scale-[0.99]'
                        let badgeStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'

                        if (userAns === key) {
                          optStyle = 'border-orange-500 bg-orange-50/80 dark:bg-orange-950/40 ring-2 ring-orange-500/20 text-orange-950 dark:text-orange-200'
                          badgeStyle = 'bg-orange-500 text-white border-orange-500 shadow-xs'
                        }
                        if (isAnswered) {
                          if (key === currentQ.answer) {
                            optStyle = 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-emerald-500/20 text-emerald-950 dark:text-emerald-200'
                            badgeStyle = 'bg-emerald-500 text-white border-emerald-500 shadow-xs'
                          } else if (userAns === key && key !== currentQ.answer) {
                            optStyle = 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40 ring-2 ring-rose-500/20 text-rose-950 dark:text-rose-200'
                            badgeStyle = 'bg-rose-500 text-white border-rose-500 shadow-xs'
                          }
                        }

                        return (
                          <button
                            key={key}
                            disabled={isAnswered}
                            onClick={() => handleSelectOption(key)}
                            className={`w-full flex items-center gap-3.5 p-3.5 md:p-4 rounded-2xl border text-left text-xs md:text-sm transition-all shadow-xs select-none cursor-pointer ${optStyle}`}
                          >
                            <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 border transition-all ${badgeStyle}`}>
                              {key}
                            </span>
                            <div className="flex-1 min-w-0 font-medium leading-relaxed">
                              <MarkdownRenderer content={val} />
                            </div>
                          </button>
                        )
                      })}
                  </div>
                </>
              )}

              {/* Action Buttons - 手机端宽幅大按钮 */}
              {!isReplacingCurrent && (!isAnswered ? (
                <div className="pt-2">
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!userAns}
                    className="w-full py-3.5 px-6 rounded-2xl text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-sm shadow-orange-500/25 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>确认作答</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                /* Feedback & Explanation */
                <div className="space-y-4 pt-2 border-t border-cream-200 dark:border-slate-800 animate-in fade-in">
                  <div
                    className={`flex items-center gap-3 p-3.5 md:p-4 rounded-2xl border ${
                      isCorrect
                        ? 'bg-emerald-50/90 border-emerald-200 text-emerald-900 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-200'
                        : 'bg-rose-50/90 border-rose-200 text-rose-900 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0" />
                    )}
                    <div className="text-xs md:text-sm">
                      <span className="font-bold mr-2">
                        {isCorrect ? '🎉 恭喜回答正确！' : '❌ 遗憾回答错误！'}
                      </span>
                      <span>标准答案：<b className="text-sm font-extrabold">{currentQ.answer}</b></span>
                      {userAns && <span className="ml-3 opacity-75">您的选择：{userAns}</span>}
                    </div>
                  </div>

                  {/* Explanation text */}
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs md:text-sm space-y-2">
                    <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-orange-500" />
                      <span>详尽分步解析与考点定理：</span>
                    </div>
                    <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <MarkdownRenderer content={currentQ.explanation} />
                    </div>
                  </div>

                  {/* AI 解析追问面板（无论答对或答错均可针对解析继续追问） */}
                  <div className="p-3.5 md:p-4 rounded-2xl bg-white dark:bg-slate-900/80 border border-amber-200/80 dark:border-slate-700 shadow-xs space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <MessageCircleQuestion className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                          AI 解析追问
                        </span>
                        <span className="text-2xs px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/50">
                          紧扣本题与考纲答疑
                        </span>
                      </div>

                      {currentFollowups.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setFollowupsByIndex(prev => {
                              const next = { ...prev }
                              delete next[currentIndex]
                              return next
                            })
                          }
                          className="inline-flex items-center gap-1 text-2xs text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>清空记录</span>
                        </button>
                      )}
                    </div>

                    {/* 快捷追问胶囊 */}
                    <div className="flex flex-wrap gap-1.5">
                      {quickFollowupChips.map(chip => (
                        <button
                          key={chip}
                          type="button"
                          disabled={isFollowupLoading}
                          onClick={() => handleAskFollowUp(chip)}
                          className="px-2.5 py-1 rounded-full text-2xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-50 hover:text-amber-800 dark:hover:bg-amber-950/50 dark:hover:text-amber-200 border border-slate-200/70 dark:border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>

                    {/* 多轮追问对话区 */}
                    {(currentFollowups.length > 0 || isFollowupLoading) && (
                      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1 pt-1">
                        {currentFollowups.map((msg, mIdx) => (
                          <div
                            key={mIdx}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                                msg.role === 'user'
                                  ? 'bg-orange-500 text-white rounded-br-sm shadow-xs'
                                  : 'bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 rounded-bl-sm'
                              }`}
                            >
                              {msg.role === 'user' ? (
                                <span>{msg.content}</span>
                              ) : (
                                <MarkdownRenderer content={msg.content} />
                              )}
                            </div>
                          </div>
                        ))}
                        {isFollowupLoading && (
                          <div className="flex justify-start">
                            <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-500" />
                              <span>导师正在针对解析卡点为您拆解...</span>
                            </div>
                          </div>
                        )}
                        <div ref={followupEndRef} />
                      </div>
                    )}

                    {/* 自由追问输入框 */}
                    <div className="flex items-center gap-2 pt-0.5">
                      <input
                        type="text"
                        value={currentFollowupInput}
                        disabled={isFollowupLoading}
                        onChange={e =>
                          setFollowupInputByIndex(prev => ({
                            ...prev,
                            [currentIndex]: e.target.value,
                          }))
                        }
                        onKeyDown={e => {
                          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                            e.preventDefault()
                            handleAskFollowUp()
                          }
                        }}
                        placeholder="对解析还有疑问？直接追问某一步推导或某个选项..."
                        className="flex-1 min-w-0 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-hidden focus:border-amber-400"
                      />
                      <button
                        type="button"
                        disabled={isFollowupLoading || !currentFollowupInput.trim()}
                        onClick={() => handleAskFollowUp()}
                        className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {isFollowupLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        <span>追问</span>
                      </button>
                    </div>
                  </div>

                  {/* If incorrect, provide save & variant actions */}
                  {!isCorrect && (
                    <div className="p-3.5 rounded-2xl bg-orange-50/60 dark:bg-slate-800/40 border border-orange-200/60 dark:border-slate-700 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          错因诊断标签（归档至 Obsidian 知识库）：
                        </span>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {['概念不清', '公式记错', '计算失误', '审题疏忽'].map(r => (
                            <button
                              key={r}
                              onClick={() =>
                                setSelectedErrorReason(prev => ({ ...prev, [currentIndex]: r }))
                              }
                              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                                (selectedErrorReason[currentIndex] || '概念不清') === r
                                  ? 'bg-orange-500 text-white shadow-xs'
                                  : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-600'
                              }`}
                            >
                              {r}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-2">
                        <button
                          onClick={handleSaveToErrorNotes}
                          disabled={savingError[currentIndex] || savedError[currentIndex]}
                          className={`w-full sm:flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            savedError[currentIndex]
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 hover:bg-orange-200'
                          }`}
                        >
                          {savingError[currentIndex] ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Save className="w-3.5 h-3.5" />
                          )}
                          {savedError[currentIndex] ? '✓ 已沉淀到 Obsidian 错题本' : '💾 一键归档至错题本'}
                        </button>

                        <button
                          onClick={handleGenerateVariant}
                          disabled={generatingVariant}
                          className="w-full sm:w-auto flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 hover:bg-amber-200 transition-all cursor-pointer shrink-0"
                          title="针对该题定理与陷阱，原地命制变式题追加到测验中"
                        >
                          {generatingVariant ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <RefreshCw className="w-3.5 h-3.5" />
                          )}
                          <span>🔄 举一反三变式题</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Navigation to next - Android 底部按钮条 */}
                  <div className="flex items-center justify-between gap-3 pt-3">
                    <button
                      onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                      disabled={currentIndex === 0}
                      className="flex-1 py-3 px-4 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.98] transition-all cursor-pointer"
                    >
                      上一题
                    </button>

                    {currentIndex < questions.length - 1 ? (
                      <button
                        onClick={() => setCurrentIndex(prev => prev + 1)}
                        className="flex-1 py-3 px-4 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center gap-1.5 shadow-sm shadow-orange-500/20 active:scale-[0.98] transition-all cursor-pointer"
                      >
                        <span>下一题</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowSummary(true)}
                        className="flex-1 py-3 px-4 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-500 to-teal-600 text-white flex items-center justify-center gap-1.5 shadow-sm shadow-emerald-500/20 active:scale-[0.98] transition-all cursor-pointer"
                      >
                        <span>查看成绩报告</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-warm-400">
              <HelpCircle className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-xs">未获取到题目</p>
              <button
                onClick={() => generateQuestions()}
                className="mt-3 px-3 py-1 text-xs rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100 cursor-pointer"
              >
                重新生成
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent
}
