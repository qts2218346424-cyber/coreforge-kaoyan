import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react'
import MarkdownRenderer from '../../../components/MarkdownRenderer'
import {
  COURSES,
  countableLessons,
  findLesson,
  flattenLessons,
  getCourseById,
  resourcesForLesson,
  type Course,
  type CourseContentStatus,
  type CourseExercise,
  type LessonLocation,
} from '../../../data/courses'

/**
 * 系统课程 tab：课程列表（科目卡片）→ 课程页（按大纲章节列讲次）
 * → 讲次页（目标 → 讲义 → 例题 → 随堂练习 → 小结/易错点 → 延伸资源）。
 *
 * 进度存储：localStorage，key 命名跟随现有惯例（coreforge_<feature>_v1，
 * 如 coreforge_flashcard_game_stats_v1）。值为 JSON：
 * { version: 1, completedLessonIds: string[],
 *   exerciseAnswers: { [lessonId]: { [exerciseIndex]: selectedIndex } },
 *   updatedAt: number }
 * 以讲次 id 为键；占位讲次充实为 ready 后 id 不变，进度自动延续。
 */
export const COURSE_PROGRESS_STORAGE_KEY = 'coreforge_course_progress_v1'

interface CourseProgressState {
  version: 1
  completedLessonIds: string[]
  exerciseAnswers: Record<string, Record<number, number>>
  updatedAt: number
}

const EMPTY_PROGRESS: CourseProgressState = {
  version: 1,
  completedLessonIds: [],
  exerciseAnswers: {},
  updatedAt: 0,
}

function loadProgress(): CourseProgressState {
  try {
    const raw = localStorage.getItem(COURSE_PROGRESS_STORAGE_KEY)
    if (!raw) return EMPTY_PROGRESS
    const parsed = JSON.parse(raw)
    return {
      version: 1,
      completedLessonIds: Array.isArray(parsed?.completedLessonIds)
        ? parsed.completedLessonIds.filter((id: unknown) => typeof id === 'string')
        : [],
      exerciseAnswers:
        parsed?.exerciseAnswers && typeof parsed.exerciseAnswers === 'object'
          ? parsed.exerciseAnswers
          : {},
      updatedAt: typeof parsed?.updatedAt === 'number' ? parsed.updatedAt : 0,
    }
  } catch {
    return EMPTY_PROGRESS
  }
}

function saveProgress(state: CourseProgressState) {
  try {
    localStorage.setItem(
      COURSE_PROGRESS_STORAGE_KEY,
      JSON.stringify({ ...state, updatedAt: Date.now() }),
    )
  } catch {
    // localStorage 不可用（隐私模式等）时静默降级为仅内存进度
  }
}

const STATUS_BADGE: Record<CourseContentStatus, { label: string; className: string }> = {
  ready: {
    label: '已开放',
    className: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
  },
  placeholder: {
    label: '试点开放 · 内容占位',
    className: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
  },
  coming_soon: {
    label: '待更新',
    className: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
  },
}

const DOMAIN_BADGE: Record<Course['domain'], { label: string; className: string }> = {
  cs_408: { label: '408 计算机', className: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  math: { label: '考研数学', className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' },
  english: { label: '考研英语', className: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' },
  politics: { label: '考研政治', className: 'bg-rose-500/10 text-rose-600 border-rose-500/20' },
  general: { label: '专业课/综合', className: 'bg-amber-500/10 text-amber-600 border-amber-500/20' },
}

function StatusBadge({ status, lessonLevel = false }: { status: CourseContentStatus; lessonLevel?: boolean }) {
  const badge = STATUS_BADGE[status]
  const label = lessonLevel && status === 'placeholder' ? '内容占位 · 待充实' : badge.label
  return (
    <span className={`text-2xs font-bold px-2 py-0.5 rounded border whitespace-nowrap ${badge.className}`}>
      {label}
    </span>
  )
}

function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div
        className="h-1.5 flex-1 min-w-0 rounded-full bg-cream-200 overflow-hidden"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`学习进度 ${pct}%`}
      >
        <div
          className="h-full rounded-full bg-accent-orange transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-2xs text-warm-400 font-mono whitespace-nowrap">
        {done}/{total} 讲 · {pct}%
      </span>
    </div>
  )
}

function SectionCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="bg-surface border border-cream-200 rounded-2xl p-4 sm:p-5 min-w-0">
      <h3 className="flex items-center gap-1.5 text-sm font-bold text-warm-800 mb-3">
        {icon}
        <span>{title}</span>
      </h3>
      {children}
    </section>
  )
}

function PendingNote({ text }: { text: string }) {
  return (
    <p className="text-xs text-warm-400 bg-cream-100/60 border border-dashed border-cream-300 rounded-xl px-3 py-2.5">
      {text}
    </p>
  )
}

function ExerciseItem({
  exercise,
  index,
  selected,
  onSelect,
  onReset,
}: {
  exercise: CourseExercise
  index: number
  selected: number | undefined
  onSelect: (optionIndex: number) => void
  onReset: () => void
}) {
  const answered = selected !== undefined
  const correct = answered && selected === exercise.answerIndex
  return (
    <div className="rounded-xl border border-cream-200 bg-cream-100/40 p-3.5 sm:p-4 min-w-0">
      <div className="flex items-start gap-2 min-w-0">
        <span className="text-2xs font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white shrink-0 mt-0.5">
          {index + 1}
        </span>
        <div className="text-sm text-warm-800 min-w-0 flex-1 break-words">
          <MarkdownRenderer content={exercise.stem} />
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {exercise.options.map((option, optionIndex) => {
          const isSelected = selected === optionIndex
          const isAnswer = optionIndex === exercise.answerIndex
          let className =
            'border-cream-300 bg-surface hover:border-slate-900 text-warm-700'
          if (answered && isAnswer) {
            className = 'border-emerald-500 bg-emerald-500/10 text-emerald-800'
          } else if (answered && isSelected && !isAnswer) {
            className = 'border-rose-500 bg-rose-500/10 text-rose-800'
          } else if (isSelected) {
            className = 'border-accent-orange bg-orange-50 text-warm-800'
          }
          return (
            <button
              key={optionIndex}
              type="button"
              onClick={() => onSelect(optionIndex)}
              aria-pressed={isSelected}
              className={`w-full flex items-start gap-2 text-left text-sm rounded-xl border px-3 py-2.5 transition-colors cursor-pointer min-w-0 ${className}`}
            >
              <span className="font-bold shrink-0">{String.fromCharCode(65 + optionIndex)}.</span>
              <span className="min-w-0 flex-1 break-words">
                <MarkdownRenderer content={option} inline />
              </span>
              {answered && isAnswer && <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />}
              {answered && isSelected && !isAnswer && <XCircle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />}
            </button>
          )
        })}
      </div>

      {answered && (
        <div
          className={`mt-3 rounded-xl border px-3 py-2.5 text-sm min-w-0 ${
            correct
              ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-900'
              : 'border-rose-500/30 bg-rose-500/5 text-rose-900'
          }`}
          role="status"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-xs flex items-center gap-1">
              {correct ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> 回答正确
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5 text-rose-500" /> 回答错误，正确答案是{' '}
                  {String.fromCharCode(65 + exercise.answerIndex)}
                </>
              )}
            </span>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-2xs font-medium text-warm-500 hover:text-warm-800 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> 重做本题
            </button>
          </div>
          {exercise.explanation && (
            <div className="mt-1.5 text-xs leading-relaxed break-words">
              <MarkdownRenderer content={exercise.explanation} />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

type View =
  | { type: 'list' }
  | { type: 'course'; courseId: string }
  | { type: 'lesson'; courseId: string; lessonId: string }

export default function CoursesTab() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [progress, setProgress] = useState<CourseProgressState>(loadProgress)
  const topRef = useRef<HTMLDivElement>(null)

  const [view, setView] = useState<View>(() => {
    const courseId = searchParams.get('course')
    const lessonId = searchParams.get('lesson')
    if (courseId && lessonId && findLesson(courseId, lessonId)) {
      return { type: 'lesson', courseId, lessonId }
    }
    if (courseId && getCourseById(courseId)) return { type: 'course', courseId }
    return { type: 'list' }
  })

  const completedSet = useMemo(
    () => new Set(progress.completedLessonIds),
    [progress.completedLessonIds],
  )

  const navigateTo = useCallback(
    (next: View) => {
      setView(next)
      const params = new URLSearchParams(searchParams)
      params.set('tab', 'courses')
      if (next.type === 'list') {
        params.delete('course')
        params.delete('lesson')
      } else if (next.type === 'course') {
        params.set('course', next.courseId)
        params.delete('lesson')
      } else {
        params.set('course', next.courseId)
        params.set('lesson', next.lessonId)
      }
      setSearchParams(params, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  // 切视图时回到顶部（学习中心内容区在 xl 下是内部滚动容器，scrollIntoView 两者都覆盖）；
  // 首次挂载不滚动，避免越过学习中心 hero 与 tab 栏
  const firstViewRef = useRef(true)
  useEffect(() => {
    if (firstViewRef.current) {
      firstViewRef.current = false
      return
    }
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [view])

  const updateProgress = useCallback((updater: (prev: CourseProgressState) => CourseProgressState) => {
    setProgress(prev => {
      const next = updater(prev)
      saveProgress(next)
      return next
    })
  }, [])

  const toggleLessonCompleted = useCallback(
    (lessonId: string) => {
      updateProgress(prev => ({
        ...prev,
        completedLessonIds: prev.completedLessonIds.includes(lessonId)
          ? prev.completedLessonIds.filter(id => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      }))
    },
    [updateProgress],
  )

  const setExerciseAnswer = useCallback(
    (lessonId: string, exerciseIndex: number, selected: number | undefined) => {
      updateProgress(prev => {
        const lessonAnswers = { ...(prev.exerciseAnswers[lessonId] || {}) }
        if (selected === undefined) delete lessonAnswers[exerciseIndex]
        else lessonAnswers[exerciseIndex] = selected
        return {
          ...prev,
          exerciseAnswers: { ...prev.exerciseAnswers, [lessonId]: lessonAnswers },
        }
      })
    },
    [updateProgress],
  )

  const courseProgress = useCallback(
    (course: Course) => {
      const lessons = countableLessons(course)
      const done = lessons.filter(lesson => completedSet.has(lesson.id)).length
      return { done, total: lessons.length }
    },
    [completedSet],
  )

  /* ---------------- 讲次页 ---------------- */
  if (view.type === 'lesson') {
    const location = findLesson(view.courseId, view.lessonId)
    if (!location) {
      return (
        <div ref={topRef} className="text-center py-16 text-warm-400 space-y-3">
          <BookOpen className="w-12 h-12 mx-auto opacity-30" />
          <div className="text-sm">未找到该讲次，可能链接已失效</div>
          <button
            type="button"
            onClick={() => navigateTo({ type: 'list' })}
            className="text-xs text-accent-orange hover:underline cursor-pointer"
          >
            返回课程列表
          </button>
        </div>
      )
    }
    const { course, chapter, chapterIndex, lesson } = location
    const flat = flattenLessons(course).filter(loc => loc.lesson.status !== 'coming_soon')
    const flatIndex = flat.findIndex(loc => loc.lesson.id === lesson.id)
    const prevLesson: LessonLocation | undefined = flatIndex > 0 ? flat[flatIndex - 1] : undefined
    const nextLesson: LessonLocation | undefined =
      flatIndex >= 0 && flatIndex < flat.length - 1 ? flat[flatIndex + 1] : undefined
    const resources = resourcesForLesson(course, chapter, lesson)
    const isCompleted = completedSet.has(lesson.id)
    const answers = progress.exerciseAnswers[lesson.id] || {}

    return (
      <div ref={topRef} className="space-y-3 sm:space-y-4 animate-fade-in min-w-0">
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <button
            type="button"
            onClick={() => navigateTo({ type: 'course', courseId: course.id })}
            className="inline-flex items-center gap-1 text-xs font-medium text-warm-500 hover:text-warm-800 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> 返回{course.subject}课程
          </button>
          <span className="text-2xs text-warm-400 truncate">
            第 {chapterIndex + 1} 章 {chapter.title} · {lesson.title}
          </span>
        </div>

        <div className="bg-surface border border-cream-200 rounded-2xl p-4 sm:p-5 min-w-0">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-warm-800 leading-snug break-words">
                {lesson.title}
              </h2>
              <p className="text-xs text-warm-500 mt-1">
                {course.title} · 第 {chapterIndex + 1} 章 {chapter.title}
                {lesson.estimatedMinutes ? ` · 预计 ${lesson.estimatedMinutes} 分钟` : ''}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
              <StatusBadge status={lesson.status} lessonLevel />
              {isCompleted && (
                <span className="text-2xs font-bold px-2 py-0.5 rounded border bg-emerald-500/10 text-emerald-700 border-emerald-500/20 inline-flex items-center gap-1">
                  <Check className="w-3 h-3" /> 已学完
                </span>
              )}
            </div>
          </div>
          {lesson.status === 'placeholder' && (
            <p className="mt-3 text-xs text-amber-800 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2.5 flex items-start gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>本讲为试点占位：讲次结构与提纲已就绪，完整讲义、例题与随堂练习待更新。</span>
            </p>
          )}
        </div>

        <SectionCard icon={<Target className="w-4 h-4 text-accent-orange" />} title="学习目标">
          {lesson.objectives.length > 0 ? (
            <ul className="space-y-1.5">
              {lesson.objectives.map((objective, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-warm-700 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="min-w-0 break-words">{objective}</span>
                </li>
              ))}
            </ul>
          ) : (
            <PendingNote text="学习目标待更新。" />
          )}
        </SectionCard>

        <SectionCard icon={<BookOpen className="w-4 h-4 text-accent-orange" />} title="讲义正文">
          {lesson.contentMd ? (
            <div className="text-sm leading-relaxed min-w-0 break-words">
              <MarkdownRenderer content={lesson.contentMd} />
            </div>
          ) : (
            <PendingNote text="讲义正文待更新。" />
          )}
        </SectionCard>

        <SectionCard icon={<Lightbulb className="w-4 h-4 text-accent-orange" />} title="例题精讲">
          {lesson.examples.length > 0 ? (
            <div className="space-y-3">
              {lesson.examples.map((example, i) => (
                <div key={i} className="rounded-xl border border-cream-200 bg-cream-100/40 p-3.5 sm:p-4 min-w-0">
                  <h4 className="text-sm font-bold text-warm-800 break-words">
                    例题 {i + 1}：{example.title}
                  </h4>
                  <div className="mt-2 text-sm text-warm-700 min-w-0 break-words">
                    <MarkdownRenderer content={example.problem} />
                  </div>
                  <div className="mt-3 pt-3 border-t border-cream-200/70">
                    <div className="text-2xs font-bold text-accent-orange mb-1">解析</div>
                    <div className="text-sm text-warm-700 min-w-0 break-words">
                      <MarkdownRenderer content={example.solutionMd} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <PendingNote text="例题精讲待更新。" />
          )}
        </SectionCard>

        <SectionCard icon={<ListChecks className="w-4 h-4 text-accent-orange" />} title="随堂练习">
          {lesson.exercises.length > 0 ? (
            <div className="space-y-3">
              {lesson.exercises.map((exercise, i) => (
                <ExerciseItem
                  key={exercise.id || i}
                  exercise={exercise}
                  index={i}
                  selected={answers[i]}
                  onSelect={optionIndex => setExerciseAnswer(lesson.id, i, optionIndex)}
                  onReset={() => setExerciseAnswer(lesson.id, i, undefined)}
                />
              ))}
            </div>
          ) : (
            <PendingNote text="随堂练习待更新。" />
          )}
        </SectionCard>

        <SectionCard icon={<CheckCircle2 className="w-4 h-4 text-accent-orange" />} title="本讲小结">
          {lesson.summary ? (
            <div className="text-sm leading-relaxed min-w-0 break-words">
              <MarkdownRenderer content={lesson.summary} />
            </div>
          ) : (
            <PendingNote text="本讲小结待更新。" />
          )}
          <h4 className="flex items-center gap-1.5 text-sm font-bold text-warm-800 mt-4 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" /> 易错点
          </h4>
          {lesson.pitfalls.length > 0 ? (
            <ul className="space-y-1.5">
              {lesson.pitfalls.map((pitfall, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-warm-700 min-w-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  <span className="min-w-0 break-words">{pitfall}</span>
                </li>
              ))}
            </ul>
          ) : (
            <PendingNote text="易错点待更新。" />
          )}
        </SectionCard>

        <SectionCard icon={<ExternalLink className="w-4 h-4 text-accent-orange" />} title="延伸免费资源">
          {resources.length > 0 ? (
            <ul className="space-y-2">
              {resources.map(resource => (
                <li key={resource.id} className="rounded-xl border border-cream-200 px-3.5 py-3 min-w-0">
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-accent-orange hover:underline break-words"
                  >
                    <span className="break-words">{resource.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                    <span className="text-2xs px-1.5 py-0.5 rounded bg-cream-200/60 text-warm-500">
                      {resource.language}
                    </span>
                    <span className="text-2xs px-1.5 py-0.5 rounded bg-cream-200/60 text-warm-500">
                      {resource.license}
                    </span>
                  </div>
                  {resource.note && (
                    <p className="mt-1.5 text-xs text-warm-500 leading-relaxed break-words">{resource.note}</p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <PendingNote text="延伸免费资源整理中（待更新）：将收录公开免费讲义 / 习题链接并标注许可。" />
          )}
        </SectionCard>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() =>
              prevLesson &&
              navigateTo({ type: 'lesson', courseId: course.id, lessonId: prevLesson.lesson.id })
            }
            className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-xl border border-cream-300 bg-surface text-xs font-medium text-warm-600 hover:bg-cream-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-w-0"
          >
            <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{prevLesson ? `上一讲：${prevLesson.lesson.title}` : '已是第一讲'}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleLessonCompleted(lesson.id)}
            aria-pressed={isCompleted}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer shrink-0 ${
              isCompleted
                ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/30 hover:bg-emerald-500/15'
                : 'bg-accent-orange text-white hover:bg-accent-orange/90 shadow-xs'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> 已学完（点击取消）
              </>
            ) : (
              <>
                <Check className="w-4 h-4" /> 标记本讲学完
              </>
            )}
          </button>

          <button
            type="button"
            disabled={!nextLesson}
            onClick={() =>
              nextLesson &&
              navigateTo({ type: 'lesson', courseId: course.id, lessonId: nextLesson.lesson.id })
            }
            className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-xl border border-cream-300 bg-surface text-xs font-medium text-warm-600 hover:bg-cream-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-w-0"
          >
            <span className="truncate">{nextLesson ? `下一讲：${nextLesson.lesson.title}` : '已是最后一讲'}</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    )
  }

  /* ---------------- 课程页 ---------------- */
  if (view.type === 'course') {
    const course = getCourseById(view.courseId)
    if (!course) {
      return (
        <div ref={topRef} className="text-center py-16 text-warm-400 space-y-3">
          <GraduationCap className="w-12 h-12 mx-auto opacity-30" />
          <div className="text-sm">未找到该课程，可能链接已失效</div>
          <button
            type="button"
            onClick={() => navigateTo({ type: 'list' })}
            className="text-xs text-accent-orange hover:underline cursor-pointer"
          >
            返回课程列表
          </button>
        </div>
      )
    }
    const { done, total } = courseProgress(course)
    const domainBadge = DOMAIN_BADGE[course.domain]

    return (
      <div ref={topRef} className="space-y-3 sm:space-y-4 animate-fade-in min-w-0">
        <button
          type="button"
          onClick={() => navigateTo({ type: 'list' })}
          className="inline-flex items-center gap-1 text-xs font-medium text-warm-500 hover:text-warm-800 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> 返回课程列表
        </button>

        <div className="bg-surface border border-cream-200 rounded-2xl p-4 sm:p-5 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-2xs font-bold px-2 py-0.5 rounded border ${domainBadge.className}`}>
              {domainBadge.label} · {course.subject}
            </span>
            <StatusBadge status={course.status} />
          </div>
          <h2 className="text-base sm:text-lg font-bold text-warm-800 mt-2 leading-snug break-words">
            {course.title}
          </h2>
          <p className="text-xs text-warm-500 mt-1 leading-relaxed break-words">{course.description}</p>
          <div className="mt-3 max-w-md">
            <ProgressBar done={done} total={total} />
          </div>
        </div>

        {course.chapters.length === 0 ? (
          <PendingNote text="本课程章节与讲次待更新，敬请期待。" />
        ) : (
          course.chapters.map((chapter, chapterIndex) => (
            <section
              key={chapter.id}
              className="bg-surface border border-cream-200 rounded-2xl p-4 sm:p-5 min-w-0"
            >
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-warm-800 break-words">
                    第 {chapterIndex + 1} 章 {chapter.title}
                  </h3>
                  {chapter.description && (
                    <p className="text-xs text-warm-500 mt-0.5 break-words">{chapter.description}</p>
                  )}
                </div>
                <StatusBadge status={chapter.status} />
              </div>

              <div className="mt-3 space-y-2">
                {chapter.lessons.length === 0 ? (
                  <PendingNote text="本章讲次待更新。" />
                ) : (
                  chapter.lessons.map(lesson => {
                    const isCompleted = completedSet.has(lesson.id)
                    const disabled = lesson.status === 'coming_soon'
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                          navigateTo({ type: 'lesson', courseId: course.id, lessonId: lesson.id })
                        }
                        className={`w-full flex items-center gap-2.5 text-left rounded-xl border px-3.5 py-3 min-w-0 transition-colors ${
                          disabled
                            ? 'border-cream-200 bg-cream-100/40 cursor-not-allowed opacity-70'
                            : 'border-cream-200 bg-surface hover:border-slate-900 cursor-pointer group'
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                        ) : (
                          <Circle className="w-4.5 h-4.5 text-warm-300 shrink-0" />
                        )}
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-medium text-warm-800 break-words group-hover:text-accent-orange transition-colors">
                            {lesson.title}
                          </span>
                          <span className="mt-0.5 flex items-center gap-2 flex-wrap">
                            {lesson.estimatedMinutes ? (
                              <span className="text-2xs text-warm-400 inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" /> 约 {lesson.estimatedMinutes} 分钟
                              </span>
                            ) : null}
                            {isCompleted && <span className="text-2xs text-emerald-600 font-medium">已学完</span>}
                          </span>
                        </span>
                        <StatusBadge status={lesson.status} lessonLevel />
                        {!disabled && (
                          <ChevronRight className="w-4 h-4 text-warm-300 shrink-0 group-hover:text-accent-orange transition-colors" />
                        )}
                      </button>
                    )
                  })
                )}
              </div>
            </section>
          ))
        )}
      </div>
    )
  }

  /* ---------------- 课程列表 ---------------- */
  return (
    <div ref={topRef} className="space-y-4 animate-fade-in min-w-0">
      <div className="bg-surface border border-cream-200 rounded-2xl p-4 sm:p-5 min-w-0">
        <h2 className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-warm-800">
          <GraduationCap className="w-4.5 h-4.5 text-accent-orange shrink-0" />
          系统课程
        </h2>
        <p className="text-xs text-warm-500 mt-1 leading-relaxed">
          按考试大纲章节系统推进：每讲包含学习目标、讲义正文、例题精讲、随堂练习与延伸免费资源。
          四科已开放 17 讲（数据结构 5、高数 5、英语 4、马原 3），其余章节与 408 另外三门待更新。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {COURSES.map(course => {
          const { done, total } = courseProgress(course)
          const domainBadge = DOMAIN_BADGE[course.domain]
          const disabled = course.status === 'coming_soon' && course.chapters.length === 0
          const chapterCount = course.chapters.length
          const lessonCount = countableLessons(course).length
          return (
            <div
              key={course.id}
              onClick={() => {
                if (!disabled) navigateTo({ type: 'course', courseId: course.id })
              }}
              className={`bg-surface border border-cream-200 rounded-2xl p-5 flex flex-col justify-between min-w-0 transition-all duration-200 ${
                disabled
                  ? 'opacity-75'
                  : 'hover:border-slate-900 cursor-pointer hover:shadow-sm group'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                  <span className={`text-2xs font-bold px-2 py-0.5 rounded border ${domainBadge.className}`}>
                    {domainBadge.label} · {course.subject}
                  </span>
                  <StatusBadge status={course.status} />
                </div>
                <h3 className="text-sm md:text-base font-bold text-warm-800 group-hover:text-accent-orange transition-colors leading-snug break-words">
                  {course.title}
                </h3>
                <p className="text-xs text-warm-500 mt-2 leading-relaxed break-words">
                  {course.description}
                </p>
                <p className="text-2xs text-warm-400 mt-2.5">
                  {disabled
                    ? '章节与讲次待更新'
                    : lessonCount > 0
                      ? `${chapterCount} 章大纲 · 已开放 ${lessonCount} 讲`
                      : `${chapterCount} 章大纲 · 讲次待更新`}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-cream-200/60 space-y-2.5">
                {!disabled && <ProgressBar done={done} total={total} />}
                <div className="flex items-center justify-end">
                  {disabled ? (
                    <span className="text-xs font-medium text-warm-400">待更新</span>
                  ) : (
                    <span className="text-xs font-semibold text-accent-orange group-hover:translate-x-0.5 transition-transform inline-flex items-center">
                      进入课程 <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

