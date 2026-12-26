import { useCallback, useEffect, useRef, useState, lazy, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import { Activity, ArrowRight, Bell, BellOff, Brain, Check, Clock3, RefreshCw, RotateCcw, TrendingUp, Users, X } from 'lucide-react'
import type { Inbox, ReminderAction, RunSummary } from '../../../shared/agent-center'
import { getAuthHeaders } from '../../services/auth'
import { cognitiveApi, type EvolutionOverview } from '../../services/api'
import type { CognitiveHubTab } from '../CognitiveHubModal'

const CognitiveHubModal = lazy(() => import('../CognitiveHubModal'))

const kinds = { tutor: '伴学对话', agent: '知识库助手', chat: '笔记问答' }
const stages = { starting: '准备中', retrieving: '检索资料', reasoning: '分析问题', tools: '调用工具', answering: '生成回答' }
const statuses = { running: '进行中', completed: '已完成', failed: '未完成', stopping: '停止中', timeout: '已超时', cancelled: '已取消' }
type Runs = { active: RunSummary[]; recent: RunSummary[] }
const button = 'inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-50 cursor-pointer'

async function request<T>(url: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const res = await fetch('/api/agent-center/' + url, {
    method: body ? 'POST' : 'GET', headers: getAuthHeaders(), cache: 'no-store',
    body: body ? JSON.stringify(body) : undefined, signal,
  })
  if (!res.ok) throw Error('请求失败')
  return res.json()
}

export default function AgentCenter() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [tab, setTab] = useState<'inbox' | 'runs' | 'cognitive' | null>(null)
  const [inbox, setInbox] = useState<Inbox>()
  const [runs, setRuns] = useState<Runs>()
  const [evo, setEvo] = useState<EvolutionOverview>()
  const [hubTab, setHubTab] = useState<CognitiveHubTab | null>(null)
  const [offline, setOffline] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const pending = useRef<AbortController | null>(null)
  const read = useCallback(async (view: 'inbox' | 'runs' | 'cognitive') => {
    if (document.hidden) return
    pending.current?.abort()
    const c = new AbortController()
    pending.current = c
    try {
      if (view === 'inbox') {
        const result = await request<Inbox>('inbox', undefined, c.signal)
        if (!c.signal.aborted) setInbox(result)
      } else if (view === 'runs') {
        const result = await request<Runs>('runs', undefined, c.signal)
        if (!c.signal.aborted) setRuns(result)
      } else {
        const result = await cognitiveApi.getEvolution()
        if (!c.signal.aborted) setEvo(result.overview)
      }
      if (!c.signal.aborted) setOffline(false)
    } catch { if (!c.signal.aborted) setOffline(true) }
  }, [])

  useEffect(() => {
    const view = tab ?? 'inbox'
    let timer: number
    const refresh = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => void read(view), 150)
    }
    const events = ['focus', 'daily-errors-updated', 'coach-quiz-saved', 'study-plan-updated', 'coreforge-study-plan-updated']
    if (view === 'inbox') events.forEach(name => window.addEventListener(name, refresh))
    document.addEventListener('visibilitychange', refresh)
    const interval = window.setInterval(refresh, view === 'runs' ? 3000 : 300000)
    refresh()
    return () => {
      pending.current?.abort()
      clearTimeout(timer)
      clearInterval(interval)
      events.forEach(name => window.removeEventListener(name, refresh))
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [read, tab])

  useEffect(() => {
    if (tab !== 'inbox' || !inbox?.enabled) return
    const now = Date.now()
    const day = 86400000
    const midnight = now + day - (now + 8 * 3600000) % day
    const next = Math.min(midnight, inbox.wakeAt ?? Infinity)
    const timer = window.setTimeout(() => void read('inbox'), Math.max(1000, next - now + 1000))
    return () => clearTimeout(timer)
  }, [inbox, read, tab])

  async function change(url: string, body: unknown) {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await request(url, body)
    } catch { setError('操作未确认，已重新获取最新状态。') }
    finally {
      setBusy(false)
      void read(url === 'inbox' ? 'inbox' : 'runs')
    }
  }
  const mark = (key: string, action: ReminderAction) => change('inbox', { key, action })
  const handleEvoAction = async (id: string, action: 'apply' | 'dismiss' | 'revert') => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      const res = action === 'apply'
        ? await cognitiveApi.applyProposal(id)
        : action === 'revert'
          ? await cognitiveApi.revertProposal(id)
          : await cognitiveApi.dismissProposal(id)
      setEvo(res.overview)
      if (action !== 'dismiss') window.dispatchEvent(new CustomEvent('study-plan-updated'))
    } catch { setError('提案操作失败，请稍后重试。') }
    finally { setBusy(false) }
  }
  const openHub = (next: CognitiveHubTab) => {
    dialog.current?.close()
    setHubTab(next)
  }
  const unread = inbox?.events.filter(e => !e.read).length ?? 0
  const close = () => dialog.current?.close()
  return <>
    <button type="button" aria-label={'陪学中心，' + unread + ' 条未读提醒'} title="陪学中心 · 提醒与任务"
      onClick={() => { setTab('inbox'); dialog.current?.showModal() }}
      className="relative inline-flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer">
      {inbox?.enabled === false ? <BellOff size={15} /> : <Bell size={15} />}
      {unread > 0 && <span className="absolute -top-1 -right-1 rounded-full w-3.5 h-3.5 bg-indigo-600 text-white text-[10px] font-semibold leading-[14px]">{unread}</span>}
    </button>
    <dialog ref={dialog} onClose={() => { setTab(null); setError('') }} aria-label="陪学中心"
      className="fixed inset-0 m-auto w-[min(440px,94vw)] max-h-[82dvh] rounded-2xl bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 shadow-2xl backdrop:bg-slate-950/35 p-0">
      <div className="sticky top-0 bg-white dark:bg-zinc-900 p-4 pb-3 border-b border-slate-200 dark:border-zinc-700">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="mr-auto text-base font-bold">小维斯 · 陪学中心</h2>
          <button className={button} title="刷新" aria-label="刷新" onClick={() => void read(tab ?? 'inbox')}><RefreshCw size={15} /></button>
          <button className={button} aria-label="关闭" onClick={close}><X size={17} /></button>
        </div>
        <div className="flex gap-1 rounded-xl p-1 bg-slate-100 dark:bg-white/5">
          {(['inbox', 'runs', 'cognitive'] as const).map(view => <button key={view}
            onClick={() => { setTab(view); setError('') }} aria-pressed={tab === view}
            className={'flex-1 py-1.5 text-xs sm:text-sm rounded-lg cursor-pointer whitespace-nowrap ' + (tab === view ? 'bg-white dark:bg-zinc-700 shadow-sm font-medium' : '')}>
            {view === 'inbox' ? '学习提醒' : view === 'runs' ? '任务记录' : '认知进化'}
          </button>)}
        </div>
        {(error || offline) && <p role="status" className="mt-2 text-xs text-amber-600">{offline ? '暂时无法刷新，显示上次获取的内容。' : error}</p>}
      </div>
      {tab === 'inbox' && inbox && <div className="p-4 space-y-3">
        <div className="flex justify-between items-center text-xs text-slate-500 dark:text-zinc-400">
          <span>站内提醒 · 不消耗模型积分</span>
          <button role="switch" aria-checked={inbox.enabled} aria-label="站内学习提醒" className={button} disabled={busy}
            onClick={() => void change('inbox', { enabled: !inbox.enabled })}>{inbox.enabled ? '关闭提醒' : '开启提醒'}</button>
        </div>
        {!inbox.events.length && <p className="text-sm text-center py-5">{inbox.enabled ? '当前没有新的学习提醒' : '提醒已关闭，仍可查看任务记录。'}</p>}
        {inbox.events.map(item => <article key={item.key} className="rounded-xl border border-slate-200 dark:border-zinc-700 p-3">
          <div className="flex gap-2 items-center">
            {!item.read && <span aria-label="未读" className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />}
            <h3 className="mr-auto text-sm font-semibold">{item.title}</h3>
            <button className={button} aria-label="今天不再提醒" title="今天不再提醒" disabled={busy} onClick={() => void mark(item.key, 'dismiss')}><X size={14}/></button>
          </div>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400 my-2">{item.detail}</p>
          <div className="flex items-center flex-wrap gap-1">
            <button className={button + ' mr-auto text-indigo-600 dark:text-indigo-300 font-semibold'} disabled={busy}
              onClick={() => { void mark(item.key, 'read'); close(); navigate(item.route) }}>{item.action}<ArrowRight size={14}/></button>
            {!item.read && <button className={button} disabled={busy} onClick={() => void mark(item.key, 'read')}><Check size={13}/>已读</button>}
            <button className={button} disabled={busy} onClick={() => void mark(item.key, 'later')}><Clock3 size={13}/>一小时后</button>
          </div>
        </article>)}
      </div>}
      {tab === 'runs' && runs && <div className="p-4 space-y-3">
        <p className="text-xs text-slate-500 dark:text-zinc-400">进行中 {runs.active.length} · 最近 24 条记录，不保存问题与回答。停止任务不会撤销已执行的操作。</p>
        {![...runs.active, ...runs.recent].length && <p className="text-sm text-center py-5">还没有任务</p>}
        {[...runs.active, ...runs.recent].map(run => <article key={run.id} className="rounded-xl border border-slate-200 dark:border-zinc-700 p-3 space-y-2">
          <div className="flex gap-2 items-center text-sm"><Activity size={15} className="text-indigo-500" />
            <strong className="mr-auto">{kinds[run.kind]}</strong>
            <span className="text-xs">{statuses[run.status]}</span>
            {run.status === 'running' && <button className={button + ' text-rose-600'} disabled={busy}
              onClick={() => void change('runs/' + run.id + '/cancel', {})}>停止</button>}
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">{new Date(run.started).toLocaleString('zh-CN')} · {Math.max(0, ((run.ended ?? Date.now()) - run.started) / 1000).toFixed(1)} 秒 · {run.toolCalls} 次工具调用</p>
          <p className="text-xs leading-5">{run.steps.map(step => stages[step.stage]).join(' → ')}</p>
        </article>)}
      </div>}
      {tab === 'cognitive' && <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => openHub('memory')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer">
            <Brain size={14} className="text-indigo-500" /><span>五层记忆全景</span>
          </button>
          <button type="button" onClick={() => openHub('team')}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 py-2.5 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer">
            <Users size={14} className="text-emerald-500" /><span>六师协同会诊</span>
          </button>
        </div>
        {evo && <div className="text-xs text-slate-500 dark:text-zinc-400 flex items-center justify-between px-0.5">
          <span>已评估 {evo.summary.totalEvaluated} 次策略 · 待确认 {evo.summary.activePendingCount} 份</span>
          <button type="button" className={button + ' text-indigo-600 dark:text-indigo-300 font-semibold'} onClick={() => openHub('evolution')}>
            <TrendingUp size={13} />完整看板
          </button>
        </div>}
        {evo && evo.proposals.filter(p => p.status === 'pending' || p.status === 'applied').slice(0, 2).map(prop => (
          <article key={prop.id} className="rounded-xl border border-slate-200 dark:border-zinc-700 p-3 space-y-2">
            <div className="flex items-center gap-2">
              <span className={'text-[10px] px-1.5 py-0.5 rounded-full font-semibold ' + (prop.status === 'pending' ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300')}>
                {prop.status === 'pending' ? '待确认' : '已采纳'}
              </span>
              <h3 className="text-xs font-semibold truncate">{prop.triggerReason}</h3>
            </div>
            <p className="text-2xs text-slate-500 dark:text-zinc-400 tabular-nums">
              408 {prop.recommendedSubjectMinutes.cs_408}m · 数学 {prop.recommendedSubjectMinutes.math}m · 英语 {prop.recommendedSubjectMinutes.english}m · 政治 {prop.recommendedSubjectMinutes.politics}m
            </p>
            <div className="flex items-center gap-1.5">
              {prop.status === 'pending' ? <>
                <button type="button" disabled={busy} onClick={() => void handleEvoAction(prop.id, 'apply')}
                  className={button + ' bg-emerald-600 text-white hover:bg-emerald-700'}>一键采纳</button>
                <button type="button" disabled={busy} onClick={() => void handleEvoAction(prop.id, 'dismiss')}
                  className={button}>忽略</button>
              </> : <button type="button" disabled={busy} onClick={() => void handleEvoAction(prop.id, 'revert')}
                className={button}><RotateCcw size={13} />撤销恢复</button>}
            </div>
          </article>
        ))}
        {evo && !evo.proposals.some(p => p.status === 'pending' || p.status === 'applied') && (
          <p className="text-xs text-center text-slate-500 dark:text-zinc-400 py-4">暂无待确认的进化提案</p>
        )}
      </div>}
      {!offline && ((tab === 'inbox' && !inbox) || (tab === 'runs' && !runs) || (tab === 'cognitive' && !evo)) && <p className="p-6 text-sm">正在加载…</p>}
    </dialog>
    {hubTab && <Suspense fallback={null}>
      <CognitiveHubModal isOpen={Boolean(hubTab)} initialTab={hubTab} onClose={() => setHubTab(null)} />
    </Suspense>}
  </>
}
