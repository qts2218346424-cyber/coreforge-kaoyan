import { useEffect, useMemo, useState } from 'react'
import {
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  MessageSquare,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react'
import {
  ENGLISH_INTRO_TEMPLATES,
  RETEST_QUESTIONS,
  type RetestInterviewQuestion,
} from '../data/retestData'
import { api } from '../services/api'

export default function Retest() {
  const [tab, setTab] = useState<'interview' | 'english'>('interview')

  // ===== Tab 1: 专业课高频面试题 + 3轮 AI/离线模拟导师追问 =====
  const subjects = ['全部', '数据结构', '操作系统', '计算机组成', '计算机网络', '数据库与工程', '英语口语'] as const
  const [subjectFilter, setSubjectFilter] = useState<string>('全部')
  const [activeQId, setActiveQId] = useState<string>(RETEST_QUESTIONS[0].id)
  const [showAnswerPoints, setShowAnswerPoints] = useState(false)
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('coreforge_retest_mastered_v1') || '[]')
    } catch {
      return []
    }
  })

  // 对话模拟状态
  const [round, setRound] = useState(1)
  const [history, setHistory] = useState<Array<{ role: 'interviewer' | 'candidate'; content: string }>>([])
  const [candidateAnswer, setCandidateAnswer] = useState('')
  const [asking, setAsking] = useState(false)
  const [lastFeedback, setLastFeedback] = useState<{ feedback: string; hint: string; finished: boolean } | null>(null)

  const filteredQuestions = useMemo(
    () =>
      subjectFilter === '全部'
        ? RETEST_QUESTIONS
        : RETEST_QUESTIONS.filter((q) => q.subject === subjectFilter),
    [subjectFilter]
  )

  const activeQuestion: RetestInterviewQuestion = useMemo(
    () => RETEST_QUESTIONS.find((q) => q.id === activeQId) || RETEST_QUESTIONS[0],
    [activeQId]
  )

  const handleSelectQuestion = (q: RetestInterviewQuestion) => {
    setActiveQId(q.id)
    setShowAnswerPoints(false)
    setRound(1)
    setHistory([{ role: 'interviewer', content: q.question }])
    setCandidateAnswer('')
    setLastFeedback(null)
  }

  useEffect(() => {
    setHistory([{ role: 'interviewer', content: activeQuestion.question }])
  }, []) // 仅初始化首题

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem('coreforge_retest_mastered_v1', JSON.stringify(next))
      } catch {}
      return next
    })
  }

  const handleSubmitAnswer = async () => {
    const ans = candidateAnswer.trim()
    if (!ans || asking) return
    setAsking(true)
    const nextHistory = [...history, { role: 'candidate' as const, content: ans }]
    setHistory(nextHistory)
    setCandidateAnswer('')

    try {
      const res = await api.askRetestInterviewer({
        questionTitle: activeQuestion.question,
        subject: activeQuestion.subject,
        standardPoints: activeQuestion.keyPoints,
        history: nextHistory,
        candidateAnswer: ans,
        round,
        followUpScripts: activeQuestion.followUpScripts,
      })
      setLastFeedback({ feedback: res.feedback, hint: res.hint, finished: res.finished })
      if (!res.finished && res.followUpQuestion) {
        setHistory((prev) => [...prev, { role: 'interviewer', content: res.followUpQuestion }])
        setRound((r) => r + 1)
      }
    } catch {
      setLastFeedback({
        feedback: '本地导师已记录你的回答，建议对照上方踩分要点检查是否遗漏底层机制。',
        hint: activeQuestion.pitfall,
        finished: round >= 3,
      })
    } finally {
      setAsking(false)
    }
  }

  // ===== Tab 2: 英语自我介绍练习舱 =====
  const [tplId, setTplId] = useState(ENGLISH_INTRO_TEMPLATES[0].id)
  const [nameVal, setNameVal] = useState('Li Hua')
  const [schoolVal, setSchoolVal] = useState('my undergraduate university')
  const [majorVal, setMajorVal] = useState('Computer Science')
  const [targetSchoolVal, setTargetSchoolVal] = useState('your university')
  const [projectVal, setProjectVal] = useState('an open-source study system')
  const [workVal, setWorkVal] = useState('system architecture and performance optimization')
  const [interestVal, setInterestVal] = useState('Artificial Intelligence and Distributed Systems')
  const [maskMode, setMaskMode] = useState(false)
  const [introSeconds, setIntroSeconds] = useState(120)
  const [introRunning, setIntroRunning] = useState(false)

  useEffect(() => {
    if (!introRunning) return
    const t = setInterval(() => {
      setIntroSeconds((s) => {
        if (s <= 1) {
          setIntroRunning(false)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [introRunning])

  const generatedIntro = useMemo(() => {
    const tpl = ENGLISH_INTRO_TEMPLATES.find((t) => t.id === tplId) || ENGLISH_INTRO_TEMPLATES[0]
    return tpl.script
      .replace(/\[你的姓名\]/g, nameVal || 'Li Hua')
      .replace(/\[本科院校\]/g, schoolVal || 'my university')
      .replace(/\[本科专业\]/g, majorVal || 'Computer Science')
      .replace(/\[目标院校\]/g, targetSchoolVal || 'your university')
      .replace(/\[项目或竞赛名称\]/g, projectVal || 'my capstone project')
      .replace(/\[你的核心工作\]/g, workVal || 'backend design')
      .replace(/\[感兴趣方向\]/g, interestVal || 'Software Engineering')
  }, [tplId, nameVal, schoolVal, majorVal, targetSchoolVal, projectVal, workVal, interestVal])

  const introWordCount = useMemo(
    () => generatedIntro.trim().split(/\s+/).filter(Boolean).length,
    [generatedIntro]
  )

  const speakIntro = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(generatedIntro)
    utter.lang = 'en-US'
    utter.rate = 0.92
    window.speechSynthesis.speak(utter)
  }

  return (
    <div className="mx-auto max-w-[1280px] w-full min-w-0 space-y-5 pb-24 lg:pb-8">
      {/* 顶栏 */}
      <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/12 text-indigo-700 dark:text-indigo-300">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>复试冲刺包 · 把备考延续到 4 月上岸</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-zinc-100">
            考研复试面试模拟舱
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            初试结束不用卸载：专业课高频问答 + AI/离线模拟导师 3 轮连环追问 + 英语 2 分钟自我介绍跟读。
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTab('interview')}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition-all ${
              tab === 'interview'
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-zinc-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>专业课追问 ({masteredIds.length}/{RETEST_QUESTIONS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('english')}
            className={`min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition-all ${
              tab === 'english'
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-zinc-200'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>英语自我介绍</span>
          </button>
        </div>
      </div>

      {tab === 'interview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* 左侧题单 */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubjectFilter(sub)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border ${
                    subjectFilter === sub
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-[#12141a] border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-300'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {filteredQuestions.map((q) => {
                const active = q.id === activeQuestion.id
                const done = masteredIds.includes(q.id)
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleSelectQuestion(q)}
                    className={`w-full text-left rounded-2xl border p-3.5 transition-all ${
                      active
                        ? 'bg-indigo-50/90 dark:bg-indigo-500/15 border-indigo-400 dark:border-indigo-500/50'
                        : 'bg-white dark:bg-[#12141a] border-slate-200/80 dark:border-white/10 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-zinc-200">
                        {q.subject}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          已掌握
                        </span>
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-zinc-100 leading-snug">
                      {q.question}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 右侧模拟面试室 */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2 border-b border-slate-200/70 dark:border-white/10 pb-3">
              <div>
                <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {activeQuestion.subject} · 第 {Math.min(round, 3)} / 3 轮压力面试
                </div>
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-zinc-100 mt-1">
                  {activeQuestion.question}
                </h2>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAnswerPoints((v) => !v)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 text-xs font-bold inline-flex items-center gap-1"
                >
                  {showAnswerPoints ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{showAnswerPoints ? '隐藏要点' : '看得分要点'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleMastered(activeQuestion.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${
                    masteredIds.includes(activeQuestion.id)
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-200 dark:border-white/15 text-slate-700 dark:text-zinc-200'
                  }`}
                >
                  {masteredIds.includes(activeQuestion.id) ? '已斩杀' : '标为已掌握'}
                </button>
              </div>
            </div>

            {showAnswerPoints && (
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 p-3 space-y-1.5">
                <div className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  面试官期待听到的核心得分点：
                </div>
                <ul className="list-disc pl-4 text-xs text-slate-700 dark:text-zinc-200 space-y-1">
                  {activeQuestion.keyPoints.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 pt-1">
                  避坑提示：{activeQuestion.pitfall}
                </div>
              </div>
            )}

            {/* 面试对话流 */}
            <div className="space-y-2.5 max-h-[280px] overflow-y-auto pr-1">
              {history.map((msg, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-3 text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'interviewer'
                      ? 'bg-slate-100 dark:bg-white/[0.06] text-slate-900 dark:text-zinc-100 mr-6'
                      : 'bg-indigo-600 text-white ml-6'
                  }`}
                >
                  <div className="text-[10px] font-bold opacity-75 mb-0.5">
                    {msg.role === 'interviewer' ? '主考导师' : '我的口头回答'}
                  </div>
                  <div>{msg.content}</div>
                </div>
              ))}
            </div>

            {lastFeedback && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 p-3 space-y-1 text-xs">
                <div className="font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>导师即时点评</span>
                </div>
                <div className="text-slate-700 dark:text-zinc-200">{lastFeedback.feedback}</div>
                <div className="text-slate-500 dark:text-zinc-400">建议：{lastFeedback.hint}</div>
              </div>
            )}

            {/* 输入作答区 */}
            <div className="space-y-2 mt-auto">
              <textarea
                value={candidateAnswer}
                onChange={(e) => setCandidateAnswer(e.target.value)}
                rows={3}
                placeholder="模拟考场口头作答：先给结论，再讲底层原理（支持断网离线点评与追问）..."
                className="w-full rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-[#161922] p-3 text-sm text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectQuestion(activeQuestion)}
                  className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>重新模拟本题</span>
                </button>
                <button
                  type="button"
                  disabled={asking || !candidateAnswer.trim()}
                  onClick={handleSubmitAnswer}
                  className="min-h-[40px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{asking ? '导师思考中...' : '提交回答并触发追问'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Tab 2: 英语自我介绍练习舱 */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-5 space-y-3">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-zinc-100">
              1. 选模板 &amp; 填个人背景
            </h2>
            <div className="space-y-2">
              {ENGLISH_INTRO_TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTplId(t.id)}
                  className={`w-full text-left rounded-xl border p-3 transition-all ${
                    tplId === t.id
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400'
                      : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10'
                  }`}
                >
                  <div className="text-xs font-extrabold text-slate-900 dark:text-zinc-100">{t.title}</div>
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">{t.durationTip}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              {[
                { label: '英文姓名', val: nameVal, set: setNameVal },
                { label: '本科院校', val: schoolVal, set: setSchoolVal },
                { label: '本科专业', val: majorVal, set: setMajorVal },
                { label: '目标院校', val: targetSchoolVal, set: setTargetSchoolVal },
                { label: '项目/竞赛', val: projectVal, set: setProjectVal },
                { label: '核心贡献', val: workVal, set: setWorkVal },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 mb-1">
                    {f.label}
                  </label>
                  <input
                    type="text"
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    className="w-full min-h-[36px] rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#161922] px-2.5 text-xs text-slate-900 dark:text-zinc-100"
                  />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 dark:text-zinc-400 mb-1">
                感兴趣研究方向
              </label>
              <input
                type="text"
                value={interestVal}
                onChange={(e) => setInterestVal(e.target.value)}
                className="w-full min-h-[36px] rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#161922] px-2.5 text-xs text-slate-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#12141a] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-zinc-100">
                  2. 2 分钟计时背诵 &amp; 跟读
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  当前共 {introWordCount} 词 · 建议 1.5~2 分钟脱稿说完
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-black font-mono tabular-nums">
                  {String(Math.floor(introSeconds / 60)).padStart(2, '0')}:
                  {String(introSeconds % 60).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setIntroRunning((r) => !r)}
                  className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center"
                >
                  {introRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIntroRunning(false)
                    setIntroSeconds(120)
                  }}
                  className="w-9 h-9 rounded-xl border border-slate-200 dark:border-white/15 flex items-center justify-center"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={speakIntro}
                className="min-h-[38px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Volume2 className="w-4 h-4" />
                <span>朗读示范发音</span>
              </button>
              <button
                type="button"
                onClick={() => setMaskMode((m) => !m)}
                className="min-h-[38px] px-3.5 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold inline-flex items-center gap-1.5"
              >
                {maskMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                <span>{maskMode ? '显示全文' : '脱稿遮罩背诵'}</span>
              </button>
            </div>

            <div
              className={`rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-[#161922] p-4 text-sm leading-7 whitespace-pre-line transition-all ${
                maskMode ? 'blur-xs select-none' : ''
              }`}
            >
              {generatedIntro}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
