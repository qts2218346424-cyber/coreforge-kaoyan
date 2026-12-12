import { createPortal } from 'react-dom'
import { useState, useEffect, useCallback, useRef } from 'react'
import {
  X, Lightbulb, ShieldAlert, BookOpen, Sparkles, Loader2,
  Copy, Check, RefreshCw, ArrowRight, Compass, MessageSquare
} from 'lucide-react'
import MarkdownRenderer from '../MarkdownRenderer'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { api } from '../../services/api'

interface StepTutorModalProps {
  isOpen: boolean
  onClose: () => void
  initialQuestion?: string
  initialSubject?: string
  initialOptions?: string
  syllabusId?: string
  entryMode?: 'concept_learn' | 'question_debug'
  conceptTitle?: string
  conceptContext?: string
  onOpenFullChat?: (prompt: string) => void
}

type TutorMode = 'hint' | 'audit' | 'formula' | 'followup'

const CONCEPT_STEPS: Array<{
  step: 0 | 1 | 2
  shortLabel: string
  title: string
  apiMode: TutorMode
  promptPrefix: string
}> = [
  {
    step: 0,
    shortLabel: '1. 核心直觉',
    title: '第 1 步 · 核心直觉与知识框架',
    apiMode: 'hint',
    promptPrefix:
      '【第1步·建立概念直觉与框架】请用通俗直观的语言讲清以下考点的核心定义、几何/物理/底层本质，以及它在整章知识树中的位置和前置依赖（先搭骨架，不要直接给长题解答）：',
  },
  {
    step: 1,
    shortLabel: '2. 公式考法',
    title: '第 2 步 · 公式定理与高频考法拆解',
    apiMode: 'formula',
    promptPrefix:
      '【第2步·公式定理与高频考法】请系统梳理以下考点在考研中必背的核心公式/性质/算法模板、严格适用前提边界，以及近几年最常出现的命题角度：',
  },
  {
    step: 2,
    shortLabel: '3. 演练避坑',
    title: '第 3 步 · 微检验思考与高频避坑指南',
    apiMode: 'hint',
    promptPrefix:
      '【第3步·微检验思考与考场避坑】请结合以下考点给出 1 道中等难度的微检验引导思考题（只拆第 1 步切入抓手和思考提示，绝不直接剧透最终答案），并列举 2~3 条考场最易失分的避坑点：',
  },
]

export default function StepTutorModal({
  isOpen,
  onClose,
  initialQuestion = '',
  initialSubject = '',
  initialOptions = '',
  entryMode = 'question_debug',
  conceptTitle = '',
  conceptContext = '',
  onOpenFullChat,
}: StepTutorModalProps) {
  const isConceptMode = entryMode === 'concept_learn'

  const [mode, setMode] = useState<TutorMode>('hint')
  const [conceptStep, setConceptStep] = useState<0 | 1 | 2>(0)
  const [questionText, setQuestionText] = useState(initialQuestion)
  const [studentSteps, setStudentSteps] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{
    content: string
    engineUsed?: string
    syllabusMatch?: { id: string; subject: string; level1: string; level2: string; level3: string }
  } | null>(null)
  const [copied, setCopied] = useState(false)
  const [provider, setProvider] = useState<'codex' | 'claude-code' | 'web'>('web')
  const requestSeqRef = useRef(0)

  useEffect(() => {
    if (initialQuestion) {
      setQuestionText(initialQuestion)
    }
  }, [initialQuestion])

  const executeTutorRequest = useCallback(
    async (targetMode: TutorMode, textToAsk: string, extraSteps?: string) => {
      if (!textToAsk.trim()) return
      const seq = ++requestSeqRef.current
      setLoading(true)
      setMode(targetMode)
      try {
        const res = await api.askStepTutor({
          mode: targetMode,
          questionText: textToAsk.trim(),
          subject: initialSubject || undefined,
          studentSteps: extraSteps?.trim() ? extraSteps.trim() : undefined,
          optionsText: initialOptions || undefined,
          provider,
        })
        if (seq !== requestSeqRef.current) return
        setResult({
          content: res.content,
          engineUsed: res.engineUsed,
          syllabusMatch: res.syllabusMatch,
        })
      } catch (err: any) {
        if (seq !== requestSeqRef.current) return
        setResult({
          content: `❌ **请求辅导失败**: ${err.message || '网络连接或服务异常'}`,
          engineUsed: '异常',
        })
      } finally {
        if (seq === requestSeqRef.current) {
          setLoading(false)
        }
      }
    },
    [initialSubject, initialOptions, provider]
  )

  useEffect(() => {
    if (!isOpen) {
      requestSeqRef.current += 1
      return
    }
    setResult(null)
    setStudentSteps('')
    setConceptStep(0)
    setMode('hint')

    if (isConceptMode) {
      const cfg = CONCEPT_STEPS[0]
      const topicBody = conceptContext || initialQuestion || conceptTitle || initialSubject
      if (topicBody.trim()) {
        executeTutorRequest(cfg.apiMode, `${cfg.promptPrefix}\n${topicBody}`)
      }
    } else if (initialQuestion.trim()) {
      executeTutorRequest('hint', initialQuestion.trim())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, entryMode, conceptTitle, initialQuestion])

  useBodyScrollLock(isOpen)

  if (!isOpen) return null

  const handleRunConceptStep = (stepIdx: 0 | 1 | 2) => {
    setConceptStep(stepIdx)
    const cfg = CONCEPT_STEPS[stepIdx]
    const topicBody = conceptContext || initialQuestion || conceptTitle || initialSubject
    executeTutorRequest(cfg.apiMode, `${cfg.promptPrefix}\n${topicBody}`, studentSteps)
  }

  const handleRunTutor = (targetMode: TutorMode = mode) => {
    setMode(targetMode)
    executeTutorRequest(
      targetMode,
      questionText,
      targetMode === 'audit' || targetMode === 'followup' ? studentSteps : undefined
    )
  }

  const handleCopy = () => {
    if (!result?.content) return
    navigator.clipboard.writeText(result.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleContinueInSocraticChat = () => {
    const titleLabel = conceptTitle || initialSubject || '当前考点'
    const summaryExcerpt = result?.content ? `\n\n【刚刚梳理的带学阶段摘要】：\n${result.content.slice(0, 700)}` : ''
    const prompt = `我正在学习「${initialSubject ? `${initialSubject} · ` : ''}${titleLabel}」，请用苏格拉底分步引导方式，先出一道核心概念小提问或切入点，一步步带我彻底学会它（不要直接抛全部答案）。${
      conceptContext ? `\n\n考点上下文：${conceptContext}` : ''
    }${summaryExcerpt}`

    onClose()
    if (onOpenFullChat) {
      onOpenFullChat(prompt)
      return
    }
    try {
      sessionStorage.setItem('pending_chat_prompt', prompt)
    } catch {}
    window.location.href = '/chat?mode=socratic'
  }

  const modalContent = (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in modal-backdrop-contain overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-[92vw] sm:w-full max-w-2xl bg-surface border border-cream-200 rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[84dvh]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-cream-200 bg-cream-50/70 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-accent-orange/10 flex items-center justify-center text-accent-orange shrink-0">
              {isConceptMode ? <Compass className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm sm:text-base font-bold text-warm-900 truncate">
                  {isConceptMode
                    ? `AI 考点分步带学 · ${conceptTitle || initialSubject || '考纲精讲'}`
                    : '启发式分步解题带练'}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-2xs font-semibold bg-accent-amber/10 text-accent-amber border border-accent-amber/20 shrink-0">
                  {isConceptMode ? '三步渐进 · 先导学后演练' : '绝不直接剧透答案'}
                </span>
              </div>
              <p className="text-xs text-warm-500 mt-0.5 truncate">
                {isConceptMode
                  ? '第 1 步直觉建框 → 第 2 步公式与考法 → 第 3 步微检验与避坑'
                  : '思路引导 · 草稿步骤挑刺 · 核心公式反查 · 难点追问'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-warm-400 hover:text-warm-700 hover:bg-cream-200 transition-colors shrink-0 cursor-pointer"
            aria-label="关闭分步带学弹窗"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode / Step Selector & Engine Switcher */}
        <div className="px-5 sm:px-6 py-3 border-b border-cream-200 bg-surface/50 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          {isConceptMode ? (
            <div className="flex items-center gap-1.5 p-1 bg-cream-200/50 rounded-xl flex-wrap">
              {CONCEPT_STEPS.map((st) => {
                const active = conceptStep === st.step
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => handleRunConceptStep(st.step)}
                    disabled={loading}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 ${
                      active
                        ? 'bg-surface text-accent-orange shadow-xs font-bold'
                        : 'text-warm-600 hover:text-warm-900'
                    }`}
                  >
                    <span>{st.shortLabel}</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 p-1 bg-cream-200/50 rounded-xl flex-wrap">
              <button
                type="button"
                onClick={() => { setMode('hint'); handleRunTutor('hint') }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'hint'
                    ? 'bg-surface text-accent-orange shadow-xs font-bold'
                    : 'text-warm-600 hover:text-warm-900'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5" />
                第一步思路提示
              </button>
              <button
                type="button"
                onClick={() => setMode('audit')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'audit'
                    ? 'bg-surface text-rose-600 shadow-xs font-bold'
                    : 'text-warm-600 hover:text-warm-900'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                解题步骤挑刺
              </button>
              <button
                type="button"
                onClick={() => { setMode('formula'); handleRunTutor('formula') }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'formula'
                    ? 'bg-surface text-accent-sage shadow-xs font-bold'
                    : 'text-warm-600 hover:text-warm-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                公式定理反查
              </button>
              <button
                type="button"
                onClick={() => setMode('followup')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  mode === 'followup'
                    ? 'bg-surface text-amber-600 shadow-xs font-bold'
                    : 'text-warm-600 hover:text-warm-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                针对追问
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            <span className="text-2xs text-warm-400">调度引擎:</span>
            <div className="flex items-center gap-1 p-0.5 bg-cream-200/60 rounded-lg">
              <button
                type="button"
                onClick={() => setProvider('web')}
                className={`px-2 py-1 rounded text-2xs font-medium transition-colors cursor-pointer ${
                  provider === 'web' ? 'bg-surface text-warm-900 shadow-xs' : 'text-warm-500'
                }`}
                title="内置云端/默认推荐引擎"
              >
                🌐 在线智算
              </button>
              <button
                type="button"
                onClick={() => setProvider('claude-code')}
                className={`px-2 py-1 rounded text-2xs font-medium transition-colors cursor-pointer ${
                  provider === 'claude-code' ? 'bg-surface text-warm-900 shadow-xs' : 'text-warm-500'
                }`}
                title="本地 Claude Code CLI"
              >
                ⚡ Claude
              </button>
              <button
                type="button"
                onClick={() => setProvider('codex')}
                className={`px-2 py-1 rounded text-2xs font-medium transition-colors cursor-pointer ${
                  provider === 'codex' ? 'bg-surface text-warm-900 shadow-xs' : 'text-warm-500'
                }`}
                title="本地 OpenAI Codex CLI"
              >
                🤖 Codex
              </button>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 min-h-0 overflow-y-auto modal-scroll-contain overscroll-contain space-y-4 flex-1">
          {isConceptMode ? (
            <div className="rounded-xl border border-accent-orange/25 bg-accent-orange/5 p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0 space-y-0.5">
                <div className="text-[11px] font-bold text-accent-orange">
                  {CONCEPT_STEPS[conceptStep].title}
                </div>
                <div className="text-xs text-warm-700 leading-relaxed">
                  {conceptContext || conceptTitle || initialQuestion}
                </div>
              </div>
              {initialSubject && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-surface border border-cream-200 text-warm-600 shrink-0">
                  {initialSubject}
                </span>
              )}
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-warm-700 flex items-center justify-between">
                  <span>当前精练题面内容:</span>
                  {initialSubject && (
                    <span className="text-2xs text-accent-orange font-normal">科目：{initialSubject}</span>
                  )}
                </label>
                <textarea
                  value={questionText}
                  onChange={e => setQuestionText(e.target.value)}
                  placeholder="请输入您正在推导的 408 或考研数学题目内容..."
                  rows={3}
                  className="w-full text-xs p-3 rounded-xl bg-cream-100/50 border border-cream-300 focus:outline-hidden focus:border-accent-orange/60 resize-none leading-relaxed text-warm-800"
                />
              </div>

              {mode === 'audit' && (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="text-xs font-semibold text-rose-700 flex items-center justify-between">
                    <span>你的草稿演算步骤（供导师逐行挑刺）:</span>
                    <span className="text-2xs text-warm-400">可贴上已写出的推导过程或逻辑断点</span>
                  </label>
                  <textarea
                    value={studentSteps}
                    onChange={e => setStudentSteps(e.target.value)}
                    placeholder="例如：第一步我令 f(x)=x-sin x，求导得到 f'(x)=1-cos x >= 0，但后面二阶导数符号判定时卡住了..."
                    rows={4}
                    className="w-full text-xs p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 focus:outline-hidden focus:border-rose-500 resize-none leading-relaxed text-warm-800"
                  />
                  <button
                    type="button"
                    onClick={() => handleRunTutor('audit')}
                    disabled={loading || !questionText.trim()}
                    className="w-full py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                    开始步骤逻辑挑刺与排查
                  </button>
                </div>
              )}

              {mode === 'followup' && (
                <div className="space-y-1.5 animate-fade-in">
                  <label className="text-xs font-semibold text-amber-700 flex items-center justify-between">
                    <span>你的具体疑问与卡壳细节（针对性解答，拒绝笼统）:</span>
                    <span className="text-[10px] text-warm-400">提出针对该题的微观疑惑点或推导分歧</span>
                  </label>
                  <textarea
                    value={studentSteps}
                    onChange={e => setStudentSteps(e.target.value)}
                    placeholder="例如：为什么第二步可以直接用等价无穷小代换，而不需要先验证极限非零？我的疑问是..."
                    rows={4}
                    className="w-full text-xs p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 focus:outline-hidden focus:border-amber-500 resize-none leading-relaxed text-warm-800"
                  />
                  <button
                    type="button"
                    onClick={() => handleRunTutor('followup')}
                    disabled={loading || !questionText.trim()}
                    className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                    开启针对性靶向解惑
                  </button>
                </div>
              )}
            </>
          )}

          {/* Result view */}
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-warm-500">
              <Loader2 className="w-6 h-6 animate-spin text-accent-orange" />
              <div className="text-xs font-medium">
                {isConceptMode
                  ? `正在为你推演「${CONCEPT_STEPS[conceptStep].shortLabel}」精讲…`
                  : '导师正在分析题目逻辑…'}
              </div>
            </div>
          ) : result ? (
            <div className="space-y-3 animate-fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-cream-200 flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-warm-800">
                    {isConceptMode ? CONCEPT_STEPS[conceptStep].title : '导师启发指导：'}
                  </span>
                  {result.engineUsed && (
                    <span className="px-2 py-0.5 rounded-full text-2xs bg-cream-200 text-warm-600">
                      引擎：{result.engineUsed}
                    </span>
                  )}
                  {result.syllabusMatch && (
                    <span className="px-2 py-0.5 rounded-full text-2xs bg-accent-sage/10 text-accent-sage border border-accent-sage/20">
                      考点：{result.syllabusMatch.level3}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-2xs text-warm-500 hover:text-warm-800 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-accent-sage" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? '已复制' : '复制思路'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      isConceptMode
                        ? handleRunConceptStep(conceptStep)
                        : handleRunTutor(mode)
                    }
                    className="p-1 text-warm-400 hover:text-warm-700 transition-colors cursor-pointer"
                    title="重新生成"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-cream-50 border border-cream-200/80 text-xs leading-relaxed text-warm-900 prose prose-sm max-w-none">
                <MarkdownRenderer content={result.content} />
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-warm-400 text-xs">
              {isConceptMode
                ? '点击上方「1. 核心直觉 / 2. 公式考法 / 3. 演练避坑」开始分步学习'
                : '点击上方按钮开始获取思路提示、步骤挑刺或公式反查'}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3 border-t border-cream-200 bg-cream-50/50 flex flex-wrap items-center justify-between gap-2 text-xs text-warm-500 shrink-0">
          {isConceptMode ? (
            <>
              <button
                type="button"
                onClick={handleContinueInSocraticChat}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-300/80 bg-emerald-50/70 hover:bg-emerald-100/70 text-emerald-800 font-semibold transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>转入 AI 伴学深入对话（苏格拉底导学）</span>
              </button>
              <div className="flex items-center gap-2 ml-auto">
                {conceptStep < 2 && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => handleRunConceptStep((conceptStep + 1) as 0 | 1 | 2)}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-accent-orange hover:bg-accent-orange/90 text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <span>下一步 · {CONCEPT_STEPS[conceptStep + 1].shortLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-1.5 rounded-xl bg-cream-200 hover:bg-cream-300 text-warm-700 font-semibold transition-colors cursor-pointer"
                >
                  完成关闭
                </button>
              </div>
            </>
          ) : (
            <>
              <span>💡 提示：先自己动笔写第一步，若卡壳可切至“解题步骤挑刺”或“针对追问”</span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-xl bg-cream-200 hover:bg-cream-300 text-warm-700 font-semibold transition-colors cursor-pointer"
              >
                完成关闭
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent
}
