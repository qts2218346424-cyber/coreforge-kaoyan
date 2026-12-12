import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpenCheck, Check, ChevronRight, Clock, FileText, Loader2, PlayCircle, Sparkles } from 'lucide-react'
import { COURSES, findLesson, flattenLessons, getSyllabusPoint, syllabusCoverage, type LessonRef } from '../data/courses'
import { lessonKey, useLearnProgress, useLessonProgress, type LearnProgressState } from '../features/learn/progress'
import StepContent, { stepKindLabel, stepToPlainText } from '../features/learn/components/StepContent'
import type { RelatedExamItem } from '../features/learn/relatedExam'
import type { ActiveQuizQuestion } from '../features/quiz/utils/questionTopics'

const RelatedChainQuizModal = lazy(() => import('../features/quiz/components/RelatedChainQuizModal'))

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])
  return reduced
}

function openAiWith(contextPrompt: string, defaultInput: string) {
  window.dispatchEvent(new CustomEvent('open-ai-assistant', { detail: { contextPrompt, defaultInput, mode: 'followup' } }))
}

function askAiAboutExam(q: ActiveQuizQuestion) {
  const opts = q.options
    ? Object.entries(q.options).filter(([, t]) => Boolean(t)).map(([k, t]) => `   ${k}. ${t}`).join('\n')
    : ''
  openAiWith(
    [
      `【当前考研科目与考点】：${q.subject} · ${q.chapter || ''}`,
      `【来源】：${q.paperTitle || ''} 第 ${q.paperQuestionNumber ?? ''} 题`,
      `【完整题干】：\n${q.question}`,
      opts ? `【题目选项】：\n${opts}` : null,
      q.answer ? `【标准答案】：${q.answer}` : null,
      q.explanation ? `【参考解析】：\n${q.explanation}` : null,
      '【语言要求】：请全程使用简体中文讲解。',
    ].filter(Boolean).join('\n\n'),
    '请结合刚学的知识点，帮我拆解这道真题的思路：'
  )
}

// ───────────────────────────────────────────────────────────── 课程目录

function lessonStatus(progress: LearnProgressState, ref: LessonRef) {
  const p = progress.lessons[lessonKey(ref.course.id, ref.lesson.id)]
  if (!p) return { label: '未开始', pct: 0, done: false, started: false }
  if (p.completed) return { label: '已学完', pct: 100, done: true, started: true }
  const total = ref.lesson.steps.length
  return { label: `学到 ${p.step + 1}/${total}`, pct: Math.round(((p.maxStep + 1) / total) * 100), done: false, started: true }
}

function CourseCatalog() {
  const progress = useLearnProgress()
  const navigate = useNavigate()

  const resume = useMemo(() => {
    if (!progress.last) return undefined
    return findLesson(progress.last.courseId, progress.last.lessonId)
  }, [progress.last])

  return (
    <div className="mx-auto w-full max-w-4xl pb-16">
      <header className="pt-2 sm:pt-4 pb-6">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">课堂学习</p>
        <h1 className="mt-1 text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight">一节课，讲透一个知识点</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-xl">讲解、例题、小测、小结依次进行，随时可问老师，学完直接做相关真题。</p>
      </header>

      {resume && (
        <button
          type="button"
          onClick={() => navigate(`/learn/${resume.course.id}/${resume.lesson.id}`)}
          className="w-full mb-8 flex items-center gap-4 rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-500/10 px-4 sm:px-5 py-4 text-left hover:border-indigo-300 transition-colors cursor-pointer"
        >
          <PlayCircle className="h-9 w-9 shrink-0 text-indigo-600 dark:text-indigo-300" strokeWidth={1.5} />
          <div className="min-w-0 flex-1">
            <div className="text-xs text-indigo-700/80 dark:text-indigo-200/80">继续上次的课</div>
            <div className="mt-0.5 font-semibold text-slate-900 dark:text-slate-50 truncate">
              {resume.course.title} · {resume.lesson.title}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{lessonStatus(progress, resume).label}</div>
          </div>
          <ChevronRight className="h-5 w-5 text-indigo-400 shrink-0" />
        </button>
      )}

      <div className="space-y-10">
        {COURSES.map(course => {
          const lessons = flattenLessons(course)
          const done = lessons.filter(l => lessonStatus(progress, l).done).length
          return (
            <section key={course.id} aria-labelledby={`course-${course.id}`}>
              <div className="flex items-baseline justify-between gap-3 mb-3">
                <div>
                  <h2 id={`course-${course.id}`} className="text-lg font-semibold text-slate-900 dark:text-slate-50">{course.title}</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{course.description}</p>
                </div>
                <div className="flex flex-col items-end gap-0.5 shrink-0 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {lessons.length > 0 && <span>{done}/{lessons.length} 课</span>}
                  {(() => {
                    const cov = syllabusCoverage(course)
                    return cov.total > 0 ? <span title="已上线课时覆盖的考试大纲考点">大纲考点 {cov.covered}/{cov.total}</span> : null
                  })()}
                </div>
              </div>

              <div className="space-y-3">
                {course.chapters.map((chapter, ci) => (
                  <div
                    key={chapter.id}
                    className="rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900/60 overflow-hidden"
                  >
                    <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-xs font-mono text-slate-400 tabular-nums">{String(ci + 1).padStart(2, '0')}</span>
                        <h3 className={`font-medium truncate ${chapter.status === 'ready' ? 'text-slate-900 dark:text-slate-50' : 'text-slate-400 dark:text-slate-500'}`}>
                          {chapter.title}
                        </h3>
                      </div>
                      {chapter.status === 'soon' && (
                        <span className="text-2xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">即将上线</span>
                      )}
                    </div>
                    {chapter.status === 'ready' && (
                      <ol className="border-t border-slate-100 dark:border-slate-800">
                        {chapter.lessons.map((lesson, li) => {
                          const ref = lessons.find(l => l.lesson.id === lesson.id)!
                          const st = lessonStatus(progress, ref)
                          return (
                            <li key={lesson.id} className="border-b last:border-b-0 border-slate-100 dark:border-slate-800">
                              <Link
                                to={`/learn/${course.id}/${lesson.id}`}
                                className="group flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                              >
                                <span
                                  className={`h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-xs font-semibold ${
                                    st.done
                                      ? 'bg-indigo-600 text-white'
                                      : st.started
                                        ? 'border-2 border-indigo-500 text-indigo-600 dark:text-indigo-300'
                                        : 'border border-slate-300 dark:border-slate-600 text-slate-500'
                                  }`}
                                >
                                  {st.done ? <Check className="h-3.5 w-3.5" /> : li + 1}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[15px] font-medium text-slate-900 dark:text-slate-100 truncate">{lesson.title}</div>
                                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{lesson.goal}</div>
                                </div>
                                <div className="hidden sm:flex flex-col items-end gap-1 shrink-0 w-32">
                                  <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1 whitespace-nowrap">
                                    <Clock className="h-3 w-3" />
                                    {lesson.minutes} 分钟 · {lesson.steps.length} 步
                                  </span>
                                  {st.started && !st.done && (
                                    <span className="h-1 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                      <span className="block h-full bg-indigo-500" style={{ width: `${st.pct}%` }} />
                                    </span>
                                  )}
                                </div>
                                <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500 shrink-0" />
                              </Link>
                            </li>
                          )
                        })}
                      </ol>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

// ───────────────────────────────────────────────────────────── 课时播放器

function LessonPlayer({ lessonRef }: { lessonRef: LessonRef }) {
  const { course, chapter, lesson } = lessonRef
  const navigate = useNavigate()
  const reducedMotion = usePrefersReducedMotion()
  const { progress, update } = useLessonProgress(course.id, lesson.id)
  const total = lesson.steps.length

  const [index, setIndex] = useState(() => {
    const saved = progress?.completed ? 0 : progress?.step ?? 0
    return Math.min(Math.max(0, saved), total - 1)
  })
  const [related, setRelated] = useState<{ loading: boolean; items: RelatedExamItem[] | null; open: boolean; error?: string }>({
    loading: false,
    items: null,
    open: false,
  })
  const cardRef = useRef<HTMLDivElement>(null)

  const all = useMemo(() => flattenLessons(course), [course])
  const nextLesson = all[lessonRef.order + 1]
  const step = lesson.steps[index]
  const isLast = index === total - 1

  // 记录停留位置（打开即视为本课为「上次学习」）
  useEffect(() => {
    update(prev => ({ ...prev, step: index, maxStep: Math.max(prev.maxStep, index) }))
  }, [index, update])

  const go = useCallback(
    (delta: number) => {
      setIndex(i => {
        const n = Math.min(Math.max(0, i + delta), total - 1)
        return n
      })
    },
    [total]
  )

  // 切换步骤后把焦点和视口带回卡片顶部
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const el = cardRef.current
    if (!el) return
    el.focus({ preventScroll: true })
    const top = el.getBoundingClientRect().top
    if (top < 0 || top > window.innerHeight * 0.4) {
      el.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }, [index, reducedMotion])

  const finish = useCallback(() => {
    update(prev => ({ ...prev, completed: true, step: total - 1, maxStep: total - 1 }))
    if (nextLesson) navigate(`/learn/${course.id}/${nextLesson.lesson.id}`)
    else navigate('/learn')
  }, [update, total, nextLesson, navigate, course.id])

  // 键盘 ←/→ 翻页（输入框、弹窗内不拦截）
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const t = e.target as HTMLElement | null
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return
      if (related.open || document.querySelector('[role="dialog"][aria-modal="true"]')) return
      e.preventDefault()
      go(e.key === 'ArrowRight' ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, related.open])

  const onQuizResult = useCallback(
    (stepId: string, correct: boolean) => {
      update(prev => (stepId in prev.quiz ? prev : { ...prev, quiz: { ...prev.quiz, [stepId]: correct } }))
    },
    [update]
  )

  const askTeacher = () => {
    openAiWith(
      [
        `【课堂学习】：${course.title} · ${chapter.title} · ${lesson.title}`,
        `【当前步骤】：第 ${index + 1}/${total} 步（${stepKindLabel(step)}）「${step.title}」`,
        `【本步内容】：\n${stepToPlainText(step)}`,
        '【语言要求】：请用简体中文、面向考研学生讲解；可以换个角度或举新的例子，但不要偏离本步的知识点。',
      ].join('\n\n'),
      '这一步我还没完全懂，请换一种讲法再讲一遍：'
    )
  }

  const openRelated = async () => {
    if (!lesson.examLink) return
    if (related.items) {
      setRelated(r => ({ ...r, open: true }))
      return
    }
    setRelated({ loading: true, items: null, open: false })
    try {
      const { loadRelatedExamQuestions } = await import('../features/learn/relatedExam')
      const items = await loadRelatedExamQuestions(lesson.examLink)
      setRelated({ loading: false, items, open: items.length > 0, error: items.length === 0 ? '真题库里暂时没有标注到这个知识点的题' : undefined })
    } catch {
      setRelated({ loading: false, items: null, open: false, error: '真题加载失败，请稍后再试' })
    }
  }

  const relatedQuestions = useMemo(() => (related.items || []).map(r => r.question), [related.items])
  const pct = ((index + 1) / total) * 100

  return (
    <div className="mx-auto w-full max-w-3xl pb-10 md:pb-16">
      {/* 顶部：返回 + 标题 + 进度 */}
      <div className="pt-1 sm:pt-3">
        <Link to="/learn" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-slate-100">
          <ArrowLeft className="h-4 w-4" />
          {course.title} · {chapter.title}
        </Link>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h1 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight">{lesson.title}</h1>
          <span className="mt-1 text-xs text-slate-500 tabular-nums shrink-0">
            {index + 1} / {total}
          </span>
        </div>
        {lesson.syllabus.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5" aria-label="本课对应的考试大纲考点">
            {lesson.syllabus.map(id => {
              const hit = getSyllabusPoint(id)
              if (!hit) return null
              return (
                <span
                  key={id}
                  title={`考试大纲 · ${hit.section.title}`}
                  className="text-2xs px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                >
                  大纲 · {hit.point.title}
                  {hit.point.exams ? `（${hit.point.exams.join('/')}）` : ''}
                </span>
              )
            })}
          </div>
        )}
        <div className="mt-3 flex gap-1" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label="本课进度">
          {lesson.steps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              title={`${i + 1}. ${stepKindLabel(s)} · ${s.title}`}
              aria-label={`跳到第 ${i + 1} 步：${s.title}`}
              className="group flex-1 py-1.5 cursor-pointer"
            >
              <span
                className={`block h-1 rounded-full ${reducedMotion ? '' : 'transition-colors duration-300'} ${
                  i <= index ? 'bg-indigo-600 dark:bg-indigo-400' : 'bg-slate-200 dark:bg-slate-700 group-hover:bg-slate-300'
                }`}
              />
            </button>
          ))}
        </div>
        <span className="sr-only">已完成 {Math.round(pct)}%</span>
      </div>

      {/* 步骤卡片 */}
      <div
        ref={cardRef}
        tabIndex={-1}
        className="mt-4 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900/60 px-4 py-5 sm:px-8 sm:py-7 outline-none scroll-mt-20"
        aria-live="polite"
      >
        <div key={step.id} className={reducedMotion ? '' : 'animate-fade-in'}>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-300">
            <span>{stepKindLabel(step)}</span>
          </div>
          <h2 className="mt-1 mb-4 text-lg font-semibold text-slate-900 dark:text-slate-50">{step.title}</h2>
          <StepContent step={step} onQuizResult={onQuizResult} />
        </div>
      </div>

      {/* 翻页 */}
      <nav
        aria-label="翻页"
        className="mt-4"
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            className="inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            上一步
          </button>
          {isLast ? (
            <button
              type="button"
              onClick={finish}
              className="flex-1 md:flex-none md:ml-auto inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors cursor-pointer"
            >
              <BookOpenCheck className="h-4 w-4" />
              {nextLesson ? '完成，下一课' : '完成本章'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => go(1)}
              className="flex-1 md:flex-none md:ml-auto inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-colors cursor-pointer"
            >
              下一步
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </nav>

      {/* 辅助操作 */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={askTeacher}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 hover:border-indigo-300 hover:text-indigo-700 transition-colors cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-300" />
          问老师
        </button>
        {lesson.examLink && (
          <button
            type="button"
            onClick={openRelated}
            disabled={related.loading}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-200 hover:border-indigo-300 hover:text-indigo-700 transition-colors cursor-pointer disabled:opacity-60"
          >
            {related.loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4 text-slate-500" />}
            相关真题
            {related.items && related.items.length > 0 && <span className="text-xs text-slate-400 tabular-nums">{related.items.length}</span>}
          </button>
        )}
        {lesson.examLink?.quizKeyword && (
          <Link
            to={`/quiz?subject=${encodeURIComponent(lesson.examLink.subject)}&keyword=${encodeURIComponent(lesson.examLink.quizKeyword)}`}
            className="inline-flex items-center h-9 px-2 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          >
            去刷题中心练
          </Link>
        )}
        <span className="hidden md:inline ml-auto text-xs text-slate-400">
          <kbd className="font-mono">←</kbd> <kbd className="font-mono">→</kbd> 翻页
        </span>
      </div>
      {related.error && <p className="mt-2 text-sm text-slate-500">{related.error}</p>}


      {related.open && related.items && (
        <Suspense fallback={null}>
          <RelatedChainQuizModal
            isOpen={related.open}
            title={`相关真题 · ${lesson.title}`}
            questions={relatedQuestions}
            onClose={() => setRelated(r => ({ ...r, open: false }))}
            onAskAI={askAiAboutExam}
          />
        </Suspense>
      )}
    </div>
  )
}

export default function Learn() {
  const { courseId, lessonId } = useParams()
  if (!courseId) return <CourseCatalog />
  const ref = findLesson(courseId, lessonId)
  if (!ref) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <p className="text-slate-600 dark:text-slate-300">没有找到这节课。</p>
        <Link to="/learn" className="mt-3 inline-block text-sm text-indigo-600 hover:underline">返回课程目录</Link>
      </div>
    )
  }
  // key：切换课时时重置播放器状态
  return <LessonPlayer key={`${ref.course.id}/${ref.lesson.id}`} lessonRef={ref} />
}
