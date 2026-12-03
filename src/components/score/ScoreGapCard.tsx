import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Check,
  Edit3,
  Flame,
  Share2,
  Target,
} from 'lucide-react'
import { api, type ScoreGapSummary } from '../../services/api'
import { useThemeStyle } from '../../hooks/useThemeStyle'

interface ScoreGapCardProps {
  initialData?: ScoreGapSummary | null
  variant?: 'compact' | 'exam-result'
  latestExamTitle?: string
  latestExamAccuracy?: number
  onUpdated?: () => void
}

function drawScoreReportPng(data: ScoreGapSummary, latestExamTitle?: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 750
  canvas.height = 1040
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // 深色高质感背景
  const grad = ctx.createLinearGradient(0, 0, 750, 1040)
  grad.addColorStop(0, '#0b0e14')
  grad.addColorStop(1, '#151923')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 750, 1040)

  // 顶部暖橙光晕
  const glow = ctx.createRadialGradient(600, 120, 20, 600, 120, 320)
  glow.addColorStop(0, 'rgba(242,127,36,0.28)')
  glow.addColorStop(1, 'rgba(242,127,36,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, 750, 500)

  // 标题
  ctx.fillStyle = '#f9ae65'
  ctx.font = 'bold 26px system-ui, -apple-system, sans-serif'
  ctx.fillText('CoreForge 研核 · 考研分差诊断战报', 54, 86)

  ctx.fillStyle = '#94a3b8'
  ctx.font = '20px system-ui, -apple-system, sans-serif'
  ctx.fillText(
    `${new Date().toLocaleDateString('zh-CN')} · ${latestExamTitle || '日常学情实时评估'}`,
    54,
    124
  )

  // 核心大数字卡片
  ctx.fillStyle = 'rgba(255,255,255,0.05)'
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.roundRect(54, 165, 642, 250, 24)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#cbd5e1'
  ctx.font = '24px system-ui, -apple-system, sans-serif'
  ctx.fillText(`目标院校：${data.targetSchool || '未设置'}（分数线 ${data.targetScore} 分）`, 88, 222)

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 84px system-ui, -apple-system, sans-serif'
  ctx.fillText(`预估 ${data.estimatedTotal} 分`, 88, 322)

  ctx.fillStyle = data.gap > 0 ? '#fb7185' : '#34d399'
  ctx.font = 'bold 34px system-ui, -apple-system, sans-serif'
  ctx.fillText(
    data.gap > 0 ? `距目标还差 ${data.gap} 分` : `已超越目标线 ${Math.abs(data.gap)} 分`,
    88,
    382
  )

  // 四科分项条
  let y = 468
  ctx.fillStyle = '#e2e8f0'
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif'
  ctx.fillText('四科估分拆解', 54, y)
  y += 38

  for (const sub of data.subjectEstimates) {
    ctx.fillStyle = '#cbd5e1'
    ctx.font = '22px system-ui, -apple-system, sans-serif'
    ctx.fillText(sub.label, 54, y + 26)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif'
    ctx.fillText(`${sub.estimatedScore} / ${sub.maxScore}`, 560, y + 26)

    // 进度条底
    ctx.fillStyle = 'rgba(255,255,255,0.1)'
    ctx.beginPath()
    ctx.roundRect(54, y + 40, 642, 14, 7)
    ctx.fill()

    // 进度条填色
    const ratio = Math.min(1, Math.max(0.05, sub.estimatedScore / sub.maxScore))
    ctx.fillStyle = '#f27f24'
    ctx.beginPath()
    ctx.roundRect(54, y + 40, Math.round(642 * ratio), 14, 7)
    ctx.fill()

    y += 82
  }

  // 最容易提分建议框
  ctx.fillStyle = 'rgba(242,127,36,0.14)'
  ctx.strokeStyle = 'rgba(242,127,36,0.45)'
  ctx.beginPath()
  ctx.roundRect(54, 818, 642, 128, 20)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = '#f9ae65'
  ctx.font = 'bold 24px system-ui, -apple-system, sans-serif'
  ctx.fillText(`🎯 最容易提分：${data.easiestGain.label}（正确率 ${data.easiestGain.accuracy}%）`, 84, 870)

  ctx.fillStyle = '#e2e8f0'
  ctx.font = '21px system-ui, -apple-system, sans-serif'
  ctx.fillText(data.easiestGain.reason, 84, 912)

  // 底部水印
  ctx.fillStyle = '#64748b'
  ctx.font = '18px system-ui, -apple-system, sans-serif'
  ctx.fillText('开源免费的考研错题本 + 复习系统 · 本地私有数据', 54, 995)

  const url = canvas.toDataURL('image/png')
  const a = document.createElement('a')
  a.href = url
  a.download = `考研分差战报-${data.estimatedTotal}分-${new Date().toISOString().slice(0, 10)}.png`
  a.click()
}

export default function ScoreGapCard({
  initialData = null,
  variant = 'compact',
  latestExamTitle,
  latestExamAccuracy,
  onUpdated,
}: ScoreGapCardProps) {
  const { isEyecare, isDark, isMinimal } = useThemeStyle()
  const [data, setData] = useState<ScoreGapSummary | null>(initialData)
  const [loading, setLoading] = useState(!initialData)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const [schoolInput, setSchoolInput] = useState('')
  const [majorInput, setMajorInput] = useState('')
  const [cutoffInput, setCutoffInput] = useState('370')
  const [selfMath, setSelfMath] = useState('')
  const [self408, setSelf408] = useState('')
  const [selfEn, setSelfEn] = useState('')
  const [selfPol, setSelfPol] = useState('')

  const loadScoreGap = useCallback(async () => {
    try {
      const res = await api.getScoreGap()
      setData(res)
      setSchoolInput(res.targetSchool || '')
      setMajorInput(res.targetMajor || '')
      setCutoffInput(String(res.targetScore || 370))
      const m = res.subjectEstimates.find((s) => s.domain === 'math')
      const c = res.subjectEstimates.find((s) => s.domain === 'cs_408')
      const e = res.subjectEstimates.find((s) => s.domain === 'english')
      const p = res.subjectEstimates.find((s) => s.domain === 'politics')
      if (m) setSelfMath(String(m.estimatedScore))
      if (c) setSelf408(String(c.estimatedScore))
      if (e) setSelfEn(String(e.estimatedScore))
      if (p) setSelfPol(String(p.estimatedScore))
    } catch {
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (initialData) {
      setData(initialData)
      setSchoolInput(initialData.targetSchool || '')
      setMajorInput(initialData.targetMajor || '')
      setCutoffInput(String(initialData.targetScore || 370))
      setLoading(false)
    } else {
      loadScoreGap()
    }
  }, [initialData, loadScoreGap])

  const handleSaveTarget = async () => {
    setSaving(true)
    try {
      const cutoff = Math.min(500, Math.max(100, Number(cutoffInput) || 370))
      await api.updateGoalSettings({
        targetSchool: schoolInput.trim() || '目标院校',
        targetMajor: majorInput.trim(),
        lastYearCutoff: cutoff,
        targetTotalScore: cutoff,
        estimatedSelfScores: {
          math: Number(selfMath) || undefined,
          cs_408: Number(self408) || undefined,
          english: Number(selfEn) || undefined,
          politics: Number(selfPol) || undefined,
        },
      })
      await loadScoreGap()
      setEditing(false)
      setToast('已更新目标院校与分数线')
      setTimeout(() => setToast(null), 2500)
      onUpdated?.()
    } catch {
      setToast('保存失败，请稍后重试')
    } finally {
      setSaving(false)
    }
  }

  if (loading && !data) {
    return <div className="h-32 rounded-2xl bg-slate-100 dark:bg-white/5 animate-pulse" />
  }
  if (!data) return null

  const reachedTarget = data.gap <= 0
  const isExam = variant === 'exam-result'
  const cardSurface = isExam
    ? 'bg-gradient-to-br from-slate-900 via-[#151822] to-[#1b1f2b] text-white border-amber-500/35 shadow-lg'
    : isEyecare
    ? 'bg-[#FAFBF8] border-[#dce6d8] text-[#243329] shadow-xs'
    : isDark
    ? 'bg-[#12141a] border-white/10 text-zinc-100 shadow-xs'
    : 'bg-white border-slate-200/80 text-slate-900 shadow-xs'

  const badgeCls = isExam
    ? 'bg-amber-500/20 text-amber-300'
    : isEyecare
    ? 'bg-[#EBF0E7] text-[#2D6A4F]'
    : isMinimal
    ? 'bg-zinc-100 text-zinc-800'
    : 'bg-amber-500/12 text-amber-700 dark:text-amber-300'

  const primaryActionCls = isExam
    ? 'bg-amber-500 hover:bg-amber-600 text-white'
    : isEyecare
    ? 'bg-[#2D6A4F] hover:bg-[#23543e] text-white'
    : isDark
    ? 'bg-[#f27f24] hover:bg-[#ea580c] text-[#07080a]'
    : 'bg-slate-900 hover:bg-slate-800 text-white'

  const gainBoxCls = isExam
    ? 'bg-amber-500/12 border-amber-500/35 text-amber-100'
    : isEyecare
    ? 'bg-[#EBF0E7] border-[#c5d9c0] text-[#1b4332]'
    : isDark
    ? 'bg-[#f27f24]/10 border-[#f27f24]/30 text-amber-100'
    : 'bg-amber-50/90 border-amber-200/80 text-amber-950'

  const gainBarFill = isExam
    ? 'bg-amber-500'
    : isEyecare
    ? 'bg-[#2D6A4F]'
    : isDark
    ? 'bg-[#f27f24]'
    : 'bg-slate-900'

  return (
    <section
      className={`rounded-2xl border p-4 sm:p-5 space-y-3.5 transition-all ${cardSurface}`}
    >
      {/* 头部：目标院校与分差大数字 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${badgeCls}`}
            >
              <Target className="w-3 h-3" />
              <span>离目标院校还差几分</span>
            </span>
            <span
              className={`text-xs font-semibold truncate ${
                variant === 'exam-result' ? 'text-slate-300' : 'text-slate-500 dark:text-zinc-400'
              }`}
            >
              {data.targetSchool}（去年复试线 {data.targetScore} 分）
            </span>
          </div>

          <div className="flex items-baseline gap-2.5 flex-wrap pt-0.5">
            <span className="text-2xl sm:text-3xl font-black tabular-nums tracking-tight">
              预估总分 {data.estimatedTotal}
            </span>
            <span
              className={`text-sm sm:text-base font-extrabold tabular-nums ${
                reachedTarget
                  ? 'text-emerald-500 dark:text-emerald-400'
                  : variant === 'exam-result'
                  ? 'text-rose-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {reachedTarget
                ? `已超目标线 ${Math.abs(data.gap)} 分`
                : `距目标 ${data.targetScore} 差 ${data.gap} 分`}
            </span>
            {typeof latestExamAccuracy === 'number' && (
              <span className="text-xs text-amber-300 font-semibold">
                本次模考正确率 {latestExamAccuracy}%
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setEditing((v) => !v)}
            className={`min-h-[38px] px-3 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-all ${
              variant === 'exam-result'
                ? 'border-white/15 bg-white/10 text-white hover:bg-white/15'
                : 'border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] text-slate-700 dark:text-zinc-200 hover:bg-slate-100'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{editing ? '收起设置' : '改目标院校'}</span>
          </button>

          <button
            type="button"
            onClick={() => drawScoreReportPng(data, latestExamTitle)}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shadow-xs transition-all active:scale-[0.98] ${primaryActionCls}`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>生成分享战报</span>
          </button>
        </div>
      </div>

      {toast && (
        <div className="text-xs font-semibold text-emerald-500 flex items-center gap-1">
          <Check className="w-3.5 h-3.5" />
          <span>{toast}</span>
        </div>
      )}

      {/* 最容易提分诊断条 */}
      <div
        className={`rounded-xl border px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${gainBoxCls}`}
      >
        <div className="flex items-center gap-2 text-xs sm:text-[13px] min-w-0">
          <Flame className={`w-4 h-4 shrink-0 ${isEyecare ? 'text-[#2D6A4F]' : 'text-amber-500'}`} />
          <span className="truncate">
            最容易提分的是 <strong>{data.easiestGain.label}</strong>（正确率{' '}
            <strong className="tabular-nums">{data.easiestGain.accuracy}%</strong>）· {data.easiestGain.reason}
          </span>
        </div>
        <Link
          to={data.easiestGain.route}
          className={`text-xs font-extrabold hover:underline inline-flex items-center gap-1 shrink-0 ${
            isEyecare ? 'text-[#2D6A4F]' : 'text-amber-600 dark:text-amber-300'
          }`}
        >
          <span>立即抢分</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* 四科估分小条 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {data.subjectEstimates.map((sub) => {
          const pct = Math.min(100, Math.round((sub.estimatedScore / sub.maxScore) * 100))
          return (
            <div
              key={sub.domain}
              className={`rounded-xl border p-2.5 space-y-1.5 ${
                variant === 'exam-result'
                  ? 'bg-white/[0.05] border-white/10'
                  : isEyecare
                  ? 'bg-[#F2F6EF] border-[#dce6d8]'
                  : 'bg-slate-50/80 dark:bg-white/[0.03] border-slate-200/70 dark:border-white/10'
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold opacity-80">{sub.label}</span>
                <span className="font-bold tabular-nums">
                  {sub.estimatedScore}/{sub.maxScore}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${gainBarFill}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* 目标院校与去年分数线编辑表单 */}
      {editing && (
        <div
          className={`rounded-xl border p-3.5 space-y-3 ${
            variant === 'exam-result'
              ? 'bg-white/[0.06] border-white/15 text-white'
              : 'bg-slate-50 dark:bg-white/[0.04] border-slate-200 dark:border-white/10'
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div>
              <label className="block text-[11px] font-bold opacity-75 mb-1">目标院校</label>
              <input
                type="text"
                value={schoolInput}
                onChange={(e) => setSchoolInput(e.target.value)}
                placeholder="例如：华中科技大学"
                className="w-full min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#191c24] text-slate-900 dark:text-zinc-100 px-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold opacity-75 mb-1">报考专业</label>
              <input
                type="text"
                value={majorInput}
                onChange={(e) => setMajorInput(e.target.value)}
                placeholder="例如：计算机专硕"
                className="w-full min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#191c24] text-slate-900 dark:text-zinc-100 px-2.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold opacity-75 mb-1">去年复试分数线</label>
              <input
                type="number"
                value={cutoffInput}
                onChange={(e) => setCutoffInput(e.target.value)}
                min={100}
                max={500}
                className="w-full min-h-[38px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#191c24] text-slate-900 dark:text-zinc-100 px-2.5 text-xs font-bold tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <label className="block text-[10px] opacity-75 mb-1">数学自估 (150)</label>
              <input
                type="number"
                value={selfMath}
                onChange={(e) => setSelfMath(e.target.value)}
                className="w-full min-h-[34px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#191c24] text-slate-900 dark:text-zinc-100 px-2 text-xs tabular-nums"
              />
            </div>
            <div>
              <label className="block text-[10px] opacity-75 mb-1">408 自估 (150)</label>
              <input
                type="number"
                value={self408}
                onChange={(e) => setSelf408(e.target.value)}
                className="w-full min-h-[34px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#191c24] text-slate-900 dark:text-zinc-100 px-2 text-xs tabular-nums"
              />
            </div>
            <div>
              <label className="block text-[10px] opacity-75 mb-1">英语自估 (100)</label>
              <input
                type="number"
                value={selfEn}
                onChange={(e) => setSelfEn(e.target.value)}
                className="w-full min-h-[34px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#191c24] text-slate-900 dark:text-zinc-100 px-2 text-xs tabular-nums"
              />
            </div>
            <div>
              <label className="block text-[10px] opacity-75 mb-1">政治自估 (100)</label>
              <input
                type="number"
                value={selfPol}
                onChange={(e) => setSelfPol(e.target.value)}
                className="w-full min-h-[34px] rounded-lg border border-slate-300 dark:border-white/15 bg-white dark:bg-[#191c24] text-slate-900 dark:text-zinc-100 px-2 text-xs tabular-nums"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="px-3 py-1.5 rounded-lg text-xs opacity-80 hover:opacity-100"
            >
              取消
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSaveTarget}
              className="px-4 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold inline-flex items-center gap-1"
            >
              <Award className="w-3.5 h-3.5" />
              <span>{saving ? '保存中...' : '保存目标分'}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
