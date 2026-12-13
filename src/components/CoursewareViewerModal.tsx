import { createPortal } from 'react-dom'
import { useState, useMemo, useEffect } from 'react'
import {
  X,
  Code2,
  Target,
  Maximize2,
  Minimize2,
  CheckCircle,
  BookOpen,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import type { InteractiveCoursewareItem } from '../data/interactiveCourseware'
import { useThemeStyle } from '../hooks/useThemeStyle'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { enhanceCoursewareHtml, type CoursewareThemeVariant } from '../utils/coursewareThemePatch'

interface CoursewareViewerModalProps {
  isOpen: boolean
  onClose: () => void
  item: InteractiveCoursewareItem | null
  onPractice?: (item: InteractiveCoursewareItem) => void
}

export default function CoursewareViewerModal({
  isOpen,
  onClose,
  item,
  onPractice,
}: CoursewareViewerModalProps) {
  const { isDark, isEyecare } = useThemeStyle()
  useBodyScrollLock(isOpen)
  const [windowSize, setWindowSize] = useState<'compact' | 'standard' | 'fullscreen'>('standard')
  const [showGuide, setShowGuide] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [asyncHtml, setAsyncHtml] = useState<string>('')
  const [isLoadingHtml, setIsLoadingHtml] = useState<boolean>(false)

  // 每次切换打开新课件时重置状态，默认采用舒适的标准窗口尺寸
  useEffect(() => {
    if (isOpen && item) {
      setShowGuide(false)
      setWindowSize('standard')
      setReloadKey(k => k + 1)
      setAsyncHtml('')
      if (item.embedHtml) {
        setAsyncHtml(item.embedHtml)
      } else if (item.loadHtml) {
        setIsLoadingHtml(true)
        item.loadHtml()
          .then(html => setAsyncHtml(html))
          .catch(err => console.error('加载课件失败:', err))
          .finally(() => setIsLoadingHtml(false))
      }
    }
  }, [isOpen, item?.id])

  // 支持 ESC 快捷退出全屏或关闭弹窗
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (windowSize === 'fullscreen') {
        setWindowSize('standard')
      } else {
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, windowSize, onClose])

  const coursewareVariant: CoursewareThemeVariant = isDark
    ? 'studio-dark'
    : isEyecare
      ? 'studio-eyecare'
      : 'studio-light'

  const enhancedHtml = useMemo(() => {
    const raw = item?.embedHtml || asyncHtml
    if (!raw) return ''
    return enhanceCoursewareHtml(raw, { variant: coursewareVariant })
  }, [item?.embedHtml, asyncHtml, coursewareVariant])

  if (!isOpen || !item) return null

  const srcUrl = item.rawPath ? `/api/books/raw?path=${encodeURIComponent(item.rawPath)}` : undefined

  const sizeClasses =
    windowSize === 'fullscreen'
      ? 'w-full h-dvh rounded-none border-0'
      : windowSize === 'compact'
        ? 'w-[92vw] h-[72dvh] sm:w-[70vw] sm:max-w-[960px] sm:h-[68dvh] sm:max-h-[680px] rounded-2xl border ring-1'
        : 'w-[94vw] h-[80dvh] sm:w-[82vw] sm:max-w-[1160px] sm:h-[78dvh] sm:max-h-[780px] rounded-2xl border ring-1'

  const modalContent = (
    <div
      onClick={() => {
        if (windowSize !== 'fullscreen') onClose()
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-md animate-in fade-in duration-200 modal-backdrop-contain overscroll-none ${
        windowSize === 'fullscreen' ? 'p-0' : 'p-3 sm:p-6 md:p-8'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${
          isDark
            ? 'dark bg-[#07080a] border-white/[0.08] ring-white/[0.08] text-zinc-100'
            : isEyecare
              ? 'bg-[#f4f7f2] border-[#d7e4d4] ring-[#d7e4d4]/80 text-[#243329]'
              : 'bg-[#f8fafc] border-slate-200 ring-slate-200/80 text-slate-900'
        } flex flex-col shadow-[0_24px_70px_rgba(0,0,0,0.45)] overflow-hidden transition-all duration-200 ${sizeClasses}`}
      >
        {/* 顶部沉浸式工具栏 */}
        <div
          className={`px-3 sm:px-5 py-2.5 border-b flex items-center justify-between gap-2 shrink-0 ${
            isDark
              ? 'border-white/[0.08] bg-[#111216]/95'
              : isEyecare
                ? 'border-[#dbe6d7] bg-[#fafbf8]/95'
                : 'border-slate-200/90 bg-white/95'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-1.5 sm:p-2 rounded-xl bg-indigo-50 dark:bg-cyan-500/15 text-indigo-600 dark:text-cyan-400 border border-indigo-200/80 dark:border-cyan-500/25 shrink-0">
              <Code2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded text-2xs font-semibold bg-indigo-50 dark:bg-cyan-500/15 text-indigo-700 dark:text-cyan-300 border border-indigo-200/80 dark:border-cyan-500/25">
                  {item.domain === 'cs_408' ? '408 计算机' : item.domain === 'politics' ? '考研政治' : '考研数学'} · {item.subject}
                </span>
                <span className="px-1.5 py-0.5 rounded text-2xs font-medium bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/25 hidden xs:inline-block">
                  {item.difficulty}
                </span>
              </div>
              <h2 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 truncate max-w-[200px] xs:max-w-[260px] sm:max-w-xl">
                {item.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* 重置仿真按钮 */}
            <button
              type="button"
              onClick={() => setReloadKey(k => k + 1)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 text-xs font-medium transition-colors cursor-pointer"
              title="重新加载并复位课件状态"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">复位</span>
            </button>

            {/* 考点精讲抽屉开关 */}
            <button
              type="button"
              onClick={() => setShowGuide(v => !v)}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                showGuide
                  ? 'bg-indigo-600 dark:bg-cyan-500/25 text-white dark:text-cyan-200 border-indigo-600 dark:border-cyan-400/50 shadow-xs'
                  : 'bg-indigo-50 dark:bg-cyan-500/10 hover:bg-indigo-100 dark:hover:bg-cyan-500/20 text-indigo-700 dark:text-cyan-300 border-indigo-200 dark:border-cyan-500/25'
              }`}
              title="查看本课件核心考研要点与秒杀结论"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>考点精讲</span>
            </button>

            {/* 随堂真题测验 */}
            {onPractice && (
              <button
                type="button"
                onClick={() => onPractice(item)}
                className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-500/20 hover:bg-amber-100 dark:hover:bg-amber-500/30 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/35 text-xs font-semibold transition-all active:scale-95 cursor-pointer"
              >
                <Target className="w-3.5 h-3.5 text-amber-600 dark:text-orange-400" />
                <span className="hidden sm:inline">真题自测</span>
              </button>
            )}

            {/* 视窗三档尺寸切换（小窗 / 标准 / 全屏） */}
            <div
              role="group"
              aria-label="实验室窗口尺寸"
              className="hidden sm:inline-flex items-center rounded-xl bg-slate-100 dark:bg-white/[0.06] p-0.5 border border-slate-200/80 dark:border-white/10"
            >
              {(
                [
                  { id: 'compact', label: '小窗' },
                  { id: 'standard', label: '标准' },
                  { id: 'fullscreen', label: '全屏' },
                ] as const
              ).map((opt) => {
                const active = windowSize === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWindowSize(opt.id)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-white/15 text-slate-900 dark:text-white shadow-2xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                    }`}
                    title={`切换为${opt.label}视图`}
                  >
                    {opt.id === 'fullscreen' && <Maximize2 className="w-3 h-3" />}
                    {opt.id === 'compact' && <Minimize2 className="w-3 h-3" />}
                    <span>{opt.label}</span>
                  </button>
                )
              })}
            </div>

            {/* 关闭按钮 */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-white bg-white dark:bg-white/5 hover:bg-rose-50 dark:hover:bg-rose-500/20 border border-slate-200 dark:border-white/10 hover:border-rose-200 dark:hover:border-rose-500/30 transition-colors cursor-pointer"
              title="关闭仿真实验室"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* 主体区：100% 释放仿真画布视野 + 按需呼出考点精讲面板 */}
        <div className="flex-1 flex overflow-hidden relative">
          <div
            className={`flex-1 h-full relative overflow-hidden overscroll-contain ${
              isDark ? 'bg-[#07080a]' : isEyecare ? 'bg-[#f4f7f2]' : 'bg-[#f8fafc]'
            }`}
          >
            {isLoadingHtml ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400 gap-3">
                <CoursewareLoadingCard title={item.title} isDark={isDark} />
              </div>
            ) : srcUrl ? (
              <iframe
                key={`${item.id}-${reloadKey}`}
                src={srcUrl}
                title={item.title}
                className="w-full h-full border-0 block"
              />
            ) : enhancedHtml ? (
              <iframe
                key={`${item.id}-${reloadKey}`}
                srcDoc={enhancedHtml}
                title={item.title}
                className="w-full h-full border-0 block"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500 text-sm">
                课件内容加载失败
              </div>
            )}
          </div>

          {/* 考点精讲面板：桌面端右侧停靠栏 / 手机端底部弹出半屏毛玻璃抽屉 */}
          {showGuide && (
            <>
              <div
                onClick={() => setShowGuide(false)}
                className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-[2px] z-20"
              />
              <div className="fixed md:static inset-x-0 bottom-0 max-h-[72dvh] md:max-h-none md:w-80 lg:w-88 z-30 md:z-auto rounded-t-2xl md:rounded-none border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/10 bg-white/98 dark:bg-[#111216]/98 backdrop-blur-xl p-5 overflow-y-auto modal-scroll-contain overscroll-contain space-y-4 shrink-0 shadow-xl animate-in slide-in-from-bottom md:slide-in-from-right duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 dark:text-cyan-400">
                    <Sparkles className="w-4 h-4" />
                    课件要点与考研命题精讲
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowGuide(false)}
                    className="p-1 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-white/[0.03] p-3 rounded-xl border border-slate-200/80 dark:border-white/8">
                  {item.summary}
                </p>

                <div className="space-y-2.5 pt-2 border-t border-slate-200/80 dark:border-white/10">
                  <div className="text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    核心研学收获与考场结论
                  </div>
                  {item.learningPoints.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                {onPractice && (
                  <div className="pt-3 border-t border-slate-200/80 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        setShowGuide(false)
                        onPractice(item)
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-orange-500 dark:to-amber-500 text-white text-xs font-bold hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <Target className="w-4 h-4" />
                      即刻检验直观理解 (3道随堂真题)
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modalContent, document.body) : modalContent
}

function CoursewareLoadingCard({ title, isDark }: { title: string; isDark: boolean }) {
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setElapsed(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  const progress = Math.min(94, 22 + elapsed * 16)
  const stepText =
    elapsed < 2
      ? '第 1/3 步：正在拉取交互课件结构...'
      : elapsed < 5
        ? '第 2/3 步：正在初始化交互动画与画布引擎...'
        : `第 3/3 步：正在装载知识点演示实例（已耗时 ${elapsed} 秒）...`

  return (
    <div className="w-full flex flex-col items-center justify-center h-full px-6">
      <div
        className={`w-full max-w-sm rounded-2xl border p-6 shadow-xl space-y-4 ${
          isDark
            ? 'border-white/10 bg-[#111216]/95 text-slate-200'
            : 'border-slate-200/80 bg-white/95 text-slate-800'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className={`w-4 h-4 border-2 border-t-transparent rounded-full animate-spin shrink-0 ${
                isDark ? 'border-[#f27f24]' : 'border-indigo-600'
              }`}
            />
            <span className="font-semibold truncate">{title}</span>
          </div>
          <span className={`font-mono text-[11px] shrink-0 ${isDark ? 'text-[#f9ae65]' : 'text-indigo-600'}`}>
            {Math.round(progress)}%
          </span>
        </div>
        <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isDark ? 'bg-gradient-to-r from-[#f27f24] to-[#f9ae65]' : 'bg-gradient-to-r from-indigo-600 to-sky-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className={`text-[11px] font-medium ${isDark ? 'text-[#fdba74]' : 'text-indigo-700'}`}>{stepText}</div>
        <div
          className={`flex items-center justify-between text-[10px] pt-1 border-t ${
            isDark ? 'text-slate-400 border-white/10' : 'text-slate-500 border-slate-100'
          }`}
        >
          <span className={elapsed < 2 ? (isDark ? 'text-[#f9ae65] font-semibold' : 'text-indigo-600 font-semibold') : 'text-emerald-600'}>① 下载课件</span>
          <span className={elapsed >= 2 && elapsed < 5 ? (isDark ? 'text-[#f9ae65] font-semibold' : 'text-indigo-600 font-semibold') : elapsed >= 5 ? 'text-emerald-600' : ''}>② 启动引擎</span>
          <span className={elapsed >= 5 ? (isDark ? 'text-[#f9ae65] font-semibold' : 'text-indigo-600 font-semibold') : ''}>③ 渲染画布</span>
        </div>
      </div>
    </div>
  )
}
