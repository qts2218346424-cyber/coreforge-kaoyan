import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownToLine,
  ArrowUpToLine,
  Bot,
  CheckCircle2,
  Coins,
  Headphones,
  LoaderCircle,
  Minus,
  Pause,
  Play,
  Radio,
  RefreshCw,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Timer,
  Volume2,
  VolumeX,
  WifiOff,
  X,
} from 'lucide-react'
import { useAudioContext } from '../../contexts/AudioContext'
import { useAuth } from '../../contexts/AuthContext'
import { useThemeStyle } from '../../hooks/useThemeStyle'
import { LOFI_STATIONS } from '../../data/ambientSounds'
import {
  getDailyPomodoroStats,
  getPomodoroSyncState,
  onPomodoroSync,
  saveDailyPomodoroStats,
  setPomodoroSyncState,
  type PomodoroSyncState,
} from '../../utils/pomodoroSync'
import {
  PetChibiHead,
  useActivePetPersona,
  usePetEnabled,
} from '../Pet/LuluAvatar'

export const DESKTOP_PET_FLOAT_KEY = 'coreforge_desktop_pet_free_float'
export const DESKTOP_PET_FLOAT_EVENT = 'coreforge-desktop-pet-float-change'

export type PillPlacement = 'header' | 'floating'
export const PILL_PLACEMENT_KEY = 'coreforge_pill_placement'
export const PILL_PLACEMENT_EVENT = 'coreforge-pill-placement-change'

export function getSavedPillPlacement(): PillPlacement {
  if (typeof window === 'undefined') return 'header'
  try {
    return localStorage.getItem(PILL_PLACEMENT_KEY) === 'floating' ? 'floating' : 'header'
  } catch {
    return 'header'
  }
}

export function savePillPlacement(next: PillPlacement) {
  try {
    localStorage.setItem(PILL_PLACEMENT_KEY, next)
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent<PillPlacement>(PILL_PLACEMENT_EVENT, { detail: next }))
}

export function usePillPlacement(): [PillPlacement, (next: PillPlacement) => void] {
  const [placement, setPlacementState] = useState<PillPlacement>(() => getSavedPillPlacement())

  useEffect(() => {
    const sync = (e: Event) => {
      const detail = (e as CustomEvent<PillPlacement>).detail
      setPlacementState(detail === 'floating' || detail === 'header' ? detail : getSavedPillPlacement())
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === PILL_PLACEMENT_KEY) {
        setPlacementState(getSavedPillPlacement())
      }
    }
    window.addEventListener(PILL_PLACEMENT_EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(PILL_PLACEMENT_EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const update = (next: PillPlacement) => {
    setPlacementState(next)
    savePillPlacement(next)
  }

  return [placement, update]
}

export function getSavedDesktopPetFreeFloat(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return localStorage.getItem(DESKTOP_PET_FLOAT_KEY) === '1'
  } catch {
    return false
  }
}

export function setSavedDesktopPetFreeFloat(enabled: boolean) {
  try {
    localStorage.setItem(DESKTOP_PET_FLOAT_KEY, enabled ? '1' : '0')
  } catch {
    // ignore
  }
  window.dispatchEvent(new CustomEvent<boolean>(DESKTOP_PET_FLOAT_EVENT, { detail: enabled }))
}

interface CompanionDynamicPillProps {
  placement?: PillPlacement
  vaultSummary?: string
  networkState: 'online' | 'reconnecting' | 'offline' | 'restored'
  onProbeNetwork: () => Promise<boolean>
  onOpenCheckin?: () => void
  onOpenAiAssistant: () => void
}

function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec))
  const h = Math.floor(safe / 3600)
  const m = Math.floor((safe % 3600) / 60)
  const s = safe % 60
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function CompanionDynamicPill({
  placement = 'floating',
  vaultSummary,
  networkState,
  onProbeNetwork,
  onOpenCheckin,
  onOpenAiAssistant,
}: CompanionDynamicPillProps) {
  const { user, points, isLocalMode } = useAuth()
  const { isDark, isEyecare } = useThemeStyle()
  const [persona, setPetPersona] = useActivePetPersona()
  const [, setPetEnabled] = usePetEnabled()
  const [, setPillPlacement] = usePillPlacement()
  const { state: audioState, togglePlay, next, prev, setVolume, setQueue, stop } = useAudioContext()

  const closePetWithNotice = () => {
    const hadAudio = Boolean(audioState.currentTrack || audioState.isPlaying)
    if (hadAudio) {
      stop()
    }
    setExpanded(false)
    setPetEnabled(false)
    window.dispatchEvent(
      new CustomEvent('coreforge-feature-closed-toast', {
        detail: {
          title: hadAudio ? '已关闭灵动岛并暂停伴学音乐' : '已关闭伴学宠物与灵动岛',
          description: '可随时前往「系统设置 → 桌面伴学萌宠搭档与灵动岛」重新开启。',
          settingsPath: '/settings',
          undoEvent: 'reopen-pet',
        },
      })
    )
  }

  const [expanded, setExpanded] = useState(false)
  const [pomo, setPomo] = useState<PomodoroSyncState>(() => getPomodoroSyncState())
  const [freeFloatPet, setFreeFloatPet] = useState<boolean>(() => getSavedDesktopPetFreeFloat())
  const [dockCorner, setDockCorner] = useState<'center' | 'right'>(() => {
    try {
      return localStorage.getItem('coreforge_pill_dock') === 'right' ? 'right' : 'center'
    } catch {
      return 'center'
    }
  })
  const [minimized, setMinimized] = useState<boolean>(() => {
    try {
      return localStorage.getItem('coreforge_pill_minimized') === '1'
    } catch {
      return false
    }
  })

  const updateMinimized = (nextMin: boolean) => {
    setMinimized(nextMin)
    if (nextMin) setExpanded(false)
    try {
      localStorage.setItem('coreforge_pill_minimized', nextMin ? '1' : '0')
    } catch {
      // ignore
    }
  }

  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const unsub = onPomodoroSync(nextState => setPomo(nextState))
    return unsub
  }, [])

  // 当番茄钟正在运行时，每秒同步读表保证胶囊数字精准倒计时/正计时
  useEffect(() => {
    if (!pomo.isRunning) return
    const timer = window.setInterval(() => {
      const latest = getPomodoroSyncState()
      setPomo(latest)
      if (latest.timerType !== 'stopwatch' && latest.timeLeft === 0 && latest.isRunning) {
        if (latest.mode === 'focus') {
          const mins = Math.max(1, Math.round((latest.totalDuration || 25 * 60) / 60))
          const stats = getDailyPomodoroStats()
          saveDailyPomodoroStats(stats.count + 1, stats.minutes + mins)
        }
        setPomodoroSyncState({ isRunning: false, timeLeft: 0 })
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [pomo.isRunning])

  useEffect(() => {
    const onFloatChange = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail
      setFreeFloatPet(typeof detail === 'boolean' ? detail : getSavedDesktopPetFreeFloat())
    }
    window.addEventListener(DESKTOP_PET_FLOAT_EVENT, onFloatChange)
    return () => window.removeEventListener(DESKTOP_PET_FLOAT_EVENT, onFloatChange)
  }, [])

  useEffect(() => {
    if (!expanded) return
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setExpanded(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [expanded])

  const togglePomodoroRun = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    const current = getPomodoroSyncState()
    if (current.timerType === 'stopwatch') {
      setPomodoroSyncState({
        isRunning: !current.isRunning,
        elapsed: Math.max(0, current.elapsed || 0),
      })
      return
    }
    if (current.timeLeft <= 0) {
      setPomodoroSyncState({ isRunning: true, timeLeft: current.totalDuration || 25 * 60 })
      return
    }
    setPomodoroSyncState({ isRunning: !current.isRunning })
  }

  const switchTimerType = (nextType: 'countdown' | 'stopwatch') => {
    const current = getPomodoroSyncState()
    if ((current.timerType || 'countdown') === nextType) return
    setPomodoroSyncState({
      isRunning: false,
      timerType: nextType,
      elapsed: Math.max(0, current.elapsed || 0),
    })
  }

  const selectPomodoroPreset = (minutes: number, mode: 'focus' | 'shortBreak') => {
    setPomodoroSyncState({
      isRunning: false,
      timerType: 'countdown',
      mode,
      timeLeft: minutes * 60,
      totalDuration: minutes * 60,
    })
  }

  const resetPomodoro = () => {
    const current = getPomodoroSyncState()
    if (current.timerType === 'stopwatch') {
      const elapsedSec = Math.max(0, current.elapsed || 0)
      if (elapsedSec >= 60) {
        const mins = Math.floor(elapsedSec / 60)
        const stats = getDailyPomodoroStats()
        saveDailyPomodoroStats(stats.count + 1, stats.minutes + mins)
      }
      setPomodoroSyncState({
        isRunning: false,
        timerType: 'stopwatch',
        elapsed: 0,
      })
      return
    }
    setPomodoroSyncState({
      isRunning: false,
      timerType: 'countdown',
      timeLeft: current.totalDuration || 25 * 60,
    })
  }

  const isStopwatch = pomo.timerType === 'stopwatch'
  const displayClockSec = isStopwatch ? (pomo.elapsed || 0) : pomo.timeLeft

  const startDefaultLofiRadio = () => {
    if (LOFI_STATIONS.length === 0) return
    setQueue(LOFI_STATIONS, 0)
  }

  const toggleDock = () => {
    const nextDock = dockCorner === 'center' ? 'right' : 'center'
    setDockCorner(nextDock)
    try {
      localStorage.setItem('coreforge_pill_dock', nextDock)
    } catch {
      // ignore
    }
  }

  const isHeader = placement === 'header'

  const pillSurface = isDark
    ? 'bg-[#101114]/94 border-white/[0.12] text-zinc-100 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.85)]'
    : isEyecare
    ? 'bg-[#f4f7f1]/95 border-emerald-300/80 text-[#1d2e22] shadow-[0_14px_34px_-10px_rgba(16,60,35,0.22)]'
    : 'bg-white/95 border-slate-200/90 text-slate-800 shadow-[0_14px_36px_-10px_rgba(15,23,42,0.16)]'

  const headerIslandSurface = isDark
    ? 'bg-[#090a0d] border-white/[0.14] text-zinc-100 shadow-[0_4px_18px_-4px_rgba(0,0,0,0.75)]'
    : isEyecare
    ? 'bg-[#1f3b2c] border-emerald-700/60 text-emerald-50 shadow-[0_4px_16px_-4px_rgba(20,55,35,0.25)]'
    : 'bg-[#1d1d1f] border-black/15 text-white shadow-[0_4px_16px_-4px_rgba(15,23,42,0.28)]'

  const positionClass =
    dockCorner === 'right'
      ? 'right-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] md:bottom-3 md:right-4'
      : 'right-2.5 bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] md:right-auto md:left-1/2 md:-translate-x-1/2 md:bottom-3'

  if (minimized && !isHeader) {
    return (
      <div
        ref={rootRef}
        className="fixed z-40 right-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] md:bottom-3 md:right-3"
      >
        <button
          type="button"
          onClick={() => updateMinimized(false)}
          title="展开伴学灵动岛"
          aria-label="展开伴学灵动岛"
          className={`w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center opacity-75 hover:opacity-100 hover:scale-105 active:scale-95 transition-all cursor-pointer ${pillSurface}`}
        >
          <PetChibiHead className="w-6 h-6" />
        </button>
      </div>
    )
  }

  if (minimized && isHeader) {
    return (
      <div ref={rootRef} className="relative inline-flex items-center justify-center">
        <button
          type="button"
          onClick={() => updateMinimized(false)}
          title="展开顶部伴学灵动岛"
          aria-label="展开顶部伴学灵动岛"
          className={`h-8 inline-flex items-center gap-1.5 pl-1.5 pr-2.5 rounded-full border text-xs font-medium transition-all hover:scale-[1.03] active:scale-95 cursor-pointer ${headerIslandSurface}`}
        >
          <PetChibiHead className="w-5 h-5 shrink-0" />
          <span className="font-mono text-[11px] font-bold tabular-nums opacity-90">{formatClock(pomo.timeLeft)}</span>
          {audioState.isPlaying && (
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          )}
        </button>
      </div>
    )
  }

  const expandedPanelNode = expanded && (
    <div
      role="dialog"
      aria-label="心流伴学控制面板"
      className={`${
        isHeader
          ? 'absolute top-full left-1/2 -translate-x-1/2 mt-2.5 z-50 w-[min(92vw,356px)]'
          : `mb-2.5 w-[min(92vw,348px)] ${dockCorner === 'center' ? 'md:mx-auto' : 'ml-auto'}`
      } rounded-2xl border backdrop-blur-md p-4 space-y-3.5 animate-fade-in-up ${pillSurface}`}
    >
      {/* 1. 头部：萌宠人设 + 顶栏/底部切换 + 缩角落 + 关闭 */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
            <PetChibiHead className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold flex items-center gap-1.5">
              <span className="truncate">{persona.name} · 伴学灵动舱</span>
            </div>
            <div className={`text-[10px] truncate ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
              {vaultSummary || (persona.id === 'feiyu' ? '干饭 whale 正在为你护航专注~' : '奶龙陪你死磕 408 与数学！')}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setPetPersona(persona.id === 'nailong' ? 'feiyu' : 'nailong')}
            title="切换奶龙 / 大肥鱼"
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ${
              isDark ? 'border-white/10 hover:bg-white/[0.06]' : 'border-slate-200 hover:bg-slate-100'
            }`}
          >
            换萌宠
          </button>

          {/* 桌面端支持在「顶部居中 ↔ 底部悬浮」间一键切换 */}
          <button
            type="button"
            onClick={() => {
              setExpanded(false)
              setPillPlacement(isHeader ? 'floating' : 'header')
            }}
            title={isHeader ? '将灵动岛移至页面底部' : '将灵动岛放回顶部栏正中'}
            className={`hidden md:inline-flex items-center gap-0.5 px-2 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ${
              isDark ? 'border-white/10 hover:bg-white/[0.06]' : 'border-slate-200 hover:bg-slate-100'
            }`}
          >
            {isHeader ? <ArrowDownToLine className="w-3 h-3" /> : <ArrowUpToLine className="w-3 h-3" />}
            <span>{isHeader ? '置底' : '置顶'}</span>
          </button>

          {!isHeader && (
            <button
              type="button"
              onClick={toggleDock}
              title="切换底部居中 / 靠右"
              className={`hidden md:inline-flex px-2 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ${
                isDark ? 'border-white/10 hover:bg-white/[0.06]' : 'border-slate-200 hover:bg-slate-100'
              }`}
            >
              {dockCorner === 'center' ? '靠右' : '居中'}
            </button>
          )}

          <button
            type="button"
            onClick={() => updateMinimized(true)}
            title="收起为微缩胶囊"
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ${
              isDark ? 'border-white/10 hover:bg-white/[0.06]' : 'border-slate-200 hover:bg-slate-100'
            }`}
          >
            收起
          </button>
          <button
            type="button"
            onClick={closePetWithNotice}
            title="关闭伴学宠物与灵动岛并暂停音乐（可在系统设置重新打开）"
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ${
              isDark
                ? 'border-rose-400/25 text-rose-300 hover:bg-rose-500/15'
                : 'border-rose-200 text-rose-600 hover:bg-rose-50'
            }`}
          >
            关闭
          </button>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="收起伴学面板"
            className="w-6 h-6 rounded-lg inline-flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. 番茄自习钟区 */}
      <div className={`rounded-xl border p-3 space-y-2.5 ${
        isDark ? 'border-white/[0.08] bg-white/[0.03]' : 'border-slate-200/80 bg-slate-50/75'
      }`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <Timer className={`w-3.5 h-3.5 ${isStopwatch ? 'text-emerald-500' : 'text-orange-500'}`} />
              <span className="text-xs font-bold">番茄专注钟</span>
            </div>
            <div
              className={`inline-flex items-center p-0.5 rounded-lg border text-[10px] font-semibold shrink-0 ${
                isDark ? 'border-white/10 bg-white/[0.04]' : 'border-slate-200 bg-white'
              }`}
              role="group"
              aria-label="计时模式切换"
            >
              <button
                type="button"
                onClick={() => switchTimerType('countdown')}
                className={`px-1.5 py-0.5 rounded-md cursor-pointer transition-colors ${
                  !isStopwatch
                    ? isDark
                      ? 'bg-[#f27f24] text-[#07080a] font-bold'
                      : 'bg-slate-900 text-white font-bold'
                    : isDark
                    ? 'text-zinc-400 hover:text-zinc-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                倒计时
              </button>
              <button
                type="button"
                onClick={() => switchTimerType('stopwatch')}
                className={`px-1.5 py-0.5 rounded-md cursor-pointer transition-colors ${
                  isStopwatch
                    ? 'bg-emerald-600 text-white font-bold'
                    : isDark
                    ? 'text-zinc-400 hover:text-zinc-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                正计时
              </button>
            </div>
          </div>
          <span className={`text-sm font-mono font-extrabold tabular-nums ${
            isStopwatch && pomo.isRunning ? 'text-emerald-500' : ''
          }`}>
            {formatClock(displayClockSec)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-1.5">
          {isStopwatch ? (
            <div className={`text-[11px] font-medium truncate ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
              {(pomo.elapsed || 0) >= 60
                ? `正计时中 · 归零计入 ${Math.floor((pomo.elapsed || 0) / 60)}m`
                : '自由累计学习（≥1分钟归零入账）'}
            </div>
          ) : (
            <div className="flex items-center gap-1">
              {[
                { min: 25, label: '25m', mode: 'focus' as const },
                { min: 45, label: '45m', mode: 'focus' as const },
                { min: 5, label: '休息', mode: 'shortBreak' as const },
              ].map(preset => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => selectPomodoroPreset(preset.min, preset.mode)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition-colors ${
                    pomo.totalDuration === preset.min * 60
                      ? isDark
                        ? 'bg-[#f27f24] text-[#07080a] font-bold'
                        : 'bg-slate-900 text-white font-bold'
                      : isDark
                      ? 'bg-white/[0.05] text-zinc-300 hover:bg-white/[0.1]'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => togglePomodoroRun()}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                pomo.isRunning
                  ? 'bg-amber-500 text-white'
                  : isStopwatch
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {pomo.isRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{pomo.isRunning ? '暂停' : '开始'}</span>
            </button>
            <button
              type="button"
              onClick={resetPomodoro}
              title={isStopwatch ? '归零（≥1分钟自动计入今日专注）' : '重置倒计时'}
              className="p-1 rounded-lg opacity-70 hover:opacity-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. 自习声学电台区 */}
      <div className={`rounded-xl border p-3 space-y-2 ${
        isDark ? 'border-white/[0.08] bg-white/[0.03]' : 'border-slate-200/80 bg-slate-50/75'
      }`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Radio className="w-3.5 h-3.5 text-purple-500 shrink-0" />
            <span className="text-xs font-bold truncate">
              {audioState.currentTrack ? audioState.currentTrack.title : '高速自习与白噪音电台'}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link to="/music" onClick={() => setExpanded(false)} className="text-[10px] text-indigo-500 hover:underline">
              全部电台 →
            </Link>
            {audioState.currentTrack && (
              <button
                type="button"
                onClick={stop}
                title="停止播放并退出电台"
                className="px-1.5 py-0.5 rounded-md bg-rose-500/10 text-[10px] font-semibold text-rose-500 hover:bg-rose-500/20 cursor-pointer"
              >
                停止音乐
              </button>
            )}
          </div>
        </div>

        {audioState.currentTrack ? (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <button type="button" onClick={prev} className="p-1 rounded-lg hover:bg-black/5 cursor-pointer" title="上一首">
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="w-7 h-7 rounded-full bg-slate-900 dark:bg-[#f27f24] text-white dark:text-[#07080a] inline-flex items-center justify-center cursor-pointer"
                title={audioState.isPlaying ? '暂停' : '播放'}
              >
                {audioState.status === 'loading' ? (
                  <LoaderCircle className="w-3.5 h-3.5 animate-spin" />
                ) : audioState.isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                )}
              </button>
              <button type="button" onClick={next} className="p-1 rounded-lg hover:bg-black/5 cursor-pointer" title="下一首">
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setVolume(audioState.volume > 0 ? 0 : 0.7)}
                className="opacity-70 hover:opacity-100 cursor-pointer"
                title="静音切换"
              >
                {audioState.volume === 0 ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={audioState.volume}
                onChange={e => setVolume(Number(e.target.value))}
                className="w-16 h-1 accent-indigo-600 cursor-pointer"
                aria-label="电台音量"
              />
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={startDefaultLofiRadio}
            className={`w-full py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              isDark ? 'bg-white/[0.08] hover:bg-white/[0.12] text-zinc-200' : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Headphones className="w-3.5 h-3.5 text-purple-500" />
            <span>一键开启 {LOFI_STATIONS[0]?.title || 'Lo-Fi'} 专注电台</span>
          </button>
        )}
      </div>

      {/* 4. 快捷动作栏：AI 导师 + 积分打卡 */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            setExpanded(false)
            onOpenAiAssistant()
          }}
          className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
        >
          <Bot className="w-3.5 h-3.5" />
          <span>AI 导师追问</span>
        </button>

        {!isLocalMode && user && onOpenCheckin ? (
          <button
            type="button"
            onClick={() => {
              setExpanded(false)
              onOpenCheckin()
            }}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
              isDark ? 'border-[#f27f24]/35 bg-[#f27f24]/15 text-[#f9ae65]' : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            <span className="font-mono tabular-nums">{points.toFixed(1)} 积分</span>
          </button>
        ) : (
          <Link
            to="/pomodoro"
            onClick={() => setExpanded(false)}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-bold ${
              isDark ? 'border-white/10 bg-white/[0.05] text-zinc-200' : 'border-slate-200 bg-slate-100 text-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>完整番茄页</span>
          </Link>
        )}
      </div>

      <div className="flex items-center justify-between pt-0.5 text-[11px]">
        <button
          type="button"
          onClick={() => setSavedDesktopPetFreeFloat(!freeFloatPet)}
          className={`hover:underline cursor-pointer ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}
        >
          {freeFloatPet ? '🔽 收起桌面大号萌宠' : '✨ 放出桌面 3D 萌宠'}
        </button>
        <button
          type="button"
          onClick={() => void onProbeNetwork()}
          className="inline-flex items-center gap-1 opacity-80 hover:opacity-100 cursor-pointer"
        >
          <span className={`w-1.5 h-1.5 rounded-full ${
            networkState === 'offline' ? 'bg-rose-500' : networkState === 'reconnecting' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'
          }`} />
          <span>{networkState === 'offline' ? '已离线' : networkState === 'reconnecting' ? '重连中' : '云同步正常'}</span>
        </button>
      </div>
    </div>
  )

  return (
    <div ref={rootRef} className={isHeader ? 'relative inline-flex items-center justify-center max-w-full' : `fixed z-40 ${positionClass}`}>
      {/* 底部悬浮态时：面板在胶囊上方展开 */}
      {!isHeader && expandedPanelNode}

      {/* 收起态胶囊（顶栏居中 Dynamic Island vs 底部悬浮） */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setExpanded(v => !v)}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setExpanded(v => !v)
          }
        }}
        aria-expanded={expanded}
        aria-label="展开伴学灵动岛"
        className={`${
          isHeader
            ? `h-8.5 inline-flex items-center gap-2 pl-1.5 pr-2.5 rounded-full border cursor-pointer select-none transition-all duration-150 hover:scale-[1.015] active:scale-[0.985] max-w-full ${headerIslandSurface}`
            : `h-9 inline-flex items-center gap-2 sm:gap-2.5 pl-1.5 pr-3 rounded-full border backdrop-blur-md cursor-pointer select-none transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] motion-reduce:transition-none ${pillSurface}`
        }`}
      >
        {/* 1. 微缩奶龙/大肥鱼头像 */}
        <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
          isHeader ? 'bg-white/10' : 'bg-amber-500/15'
        }`}>
          <PetChibiHead className="w-5 h-5" />
        </span>

        {/* 2. 番茄钟实时倒计时 / 正计时 */}
        <button
          type="button"
          onClick={togglePomodoroRun}
          title={
            isStopwatch
              ? pomo.isRunning
                ? '暂停学习正计时'
                : '点击继续学习正计时'
              : pomo.isRunning
              ? '暂停番茄倒计时'
              : '点击立即启动番茄专注'
          }
          className={`inline-flex items-center gap-1 text-xs font-mono font-bold tabular-nums cursor-pointer px-1.5 py-0.5 rounded-full transition-colors shrink-0 ${
            pomo.isRunning
              ? isStopwatch
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-orange-500/20 text-orange-300'
              : isHeader
              ? 'text-white/90 hover:bg-white/10'
              : 'opacity-85 hover:opacity-100'
          }`}
        >
          <Timer
            className={`w-3 h-3 ${
              pomo.isRunning
                ? isStopwatch
                  ? 'animate-pulse text-emerald-400'
                  : 'animate-pulse text-orange-400'
                : 'opacity-75'
            }`}
          />
          <span>{formatClock(displayClockSec)}</span>
        </button>

        <span className={`w-px h-3.5 shrink-0 ${isHeader || isDark ? 'bg-white/15' : 'bg-slate-200'}`} />

        {/* 3. 音频微动波纹 + 正在播放频道简名 */}
        <span
          className="inline-flex items-center gap-1.5 min-w-0"
          title={audioState.currentTrack ? `正在播放：${audioState.currentTrack.title}` : '点击展开自习电台'}
        >
          {audioState.isPlaying ? (
            <>
              <span className="inline-flex items-end gap-0.5 h-3 shrink-0">
                <span className="w-0.5 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="w-0.5 h-3 bg-emerald-400 rounded-full animate-pulse [animation-delay:150ms]" />
                <span className="w-0.5 h-1.5 bg-emerald-400 rounded-full animate-pulse [animation-delay:300ms]" />
              </span>
              {isHeader && audioState.currentTrack && (
                <span className="hidden xl:inline text-[11px] font-medium text-white/85 truncate max-w-[100px]">
                  {audioState.currentTrack.title}
                </span>
              )}
            </>
          ) : (
            <Headphones className={`w-3.5 h-3.5 shrink-0 ${isHeader ? 'text-white/65' : 'opacity-65'}`} />
          )}
        </span>

        {/* 4. 算力积分（仅悬浮非header时在胶囊内显示，header模式下积分已在右侧工具条） */}
        {!isHeader && !isLocalMode && user && (
          <>
            <span className={`hidden sm:inline-block w-px h-3.5 ${isDark ? 'bg-white/10' : 'bg-slate-200'}`} />
            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono font-bold tabular-nums text-amber-600 dark:text-[#f9ae65]">
              <Coins className="w-3 h-3" />
              <span>{points.toFixed(1)}</span>
            </span>
          </>
        )}

        {/* 5. 同步状态点 */}
        <span
          className="inline-flex items-center shrink-0"
          title={
            networkState === 'offline'
              ? '已离线'
              : networkState === 'reconnecting'
              ? '重连中'
              : vaultSummary || '同步正常'
          }
        >
          {networkState === 'reconnecting' ? (
            <RefreshCw className="w-3 h-3 text-amber-400 animate-spin" />
          ) : networkState === 'offline' ? (
            <WifiOff className="w-3 h-3 text-rose-400" />
          ) : networkState === 'restored' ? (
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
          )}
        </span>

        {/* 6. 快捷收起 & 关闭 */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            updateMinimized(true)
          }}
          title={isHeader ? '收起为微缩胶囊' : '最小化为右下角图标（防遮挡题目与解析）'}
          aria-label="收起灵动岛"
          className={`ml-0.5 w-5 h-5 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isHeader || isDark ? 'hover:bg-white/15 text-zinc-400 hover:text-white' : 'hover:bg-slate-200/80 text-slate-400 hover:text-slate-700'
          }`}
        >
          <Minus className="w-3 h-3" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            closePetWithNotice()
          }}
          title="关闭伴学宠物与灵动岛并停止音乐（可在系统设置重新开启）"
          aria-label="关闭伴学宠物与灵动岛"
          className={`w-5 h-5 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isHeader || isDark ? 'hover:bg-rose-500/25 text-zinc-400 hover:text-rose-300' : 'hover:bg-rose-100 text-slate-400 hover:text-rose-600'
          }`}
        >
          <X className="w-3 h-3" />
        </button>
      </div>

      {/* 顶部居中态时：面板在灵动岛正下方弹出 */}
      {isHeader && expandedPanelNode}
    </div>
  )
}
