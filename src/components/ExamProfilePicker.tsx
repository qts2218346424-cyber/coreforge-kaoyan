import { useState } from 'react'
import { FolderTree, Sparkles, Check, ChevronDown, ChevronUp } from 'lucide-react'
import type { ExamProfile, MathTrack, EnglishTrack, PoliticsTrack, MajorTrack } from '../types/auth'
import {
  EXAM_PROFILE_PRESETS,
  previewInitialFoldersForProfile,
} from '../utils/examProfile'

interface ExamProfilePickerProps {
  value: ExamProfile
  onChange: (next: ExamProfile) => void
  theme?: 'dark' | 'light'
  compact?: boolean
  showFolderPreview?: boolean
  collapsibleDetails?: boolean
}

export default function ExamProfilePicker({
  value,
  onChange,
  theme = 'light',
  compact = false,
  showFolderPreview = true,
  collapsibleDetails = false,
}: ExamProfilePickerProps) {
  const isDark = theme === 'dark'
  const [detailsOpen, setDetailsOpen] = useState(!collapsibleDetails || value.major === 'custom')

  const applyPreset = (presetId: string) => {
    const found = EXAM_PROFILE_PRESETS.find(p => p.id === presetId)
    if (!found) return
    if (found.profile.major === 'custom') {
      setDetailsOpen(true)
    }
    onChange({
      ...value,
      ...found.profile,
      configured: true,
    })
  }

  const updateField = <K extends keyof ExamProfile>(key: K, fieldVal: ExamProfile[K]) => {
    const next: ExamProfile = {
      ...value,
      presetId: 'custom',
      [key]: fieldVal,
      configured: true,
    }
    // 防全部置空：至少保留一门有效科目
    if (
      next.math === 'none' &&
      next.english === 'none' &&
      next.politics === 'none' &&
      next.major === 'none'
    ) {
      return
    }
    onChange(next)
  }

  const previewFolders = previewInitialFoldersForProfile(value)
  const customInputStr = (value.customMajorSubjects || []).join('、')

  const summaryText = [
    value.politics === 'politics' ? '政治(101)' : null,
    value.english === 'english_1' ? '英语一' : value.english === 'english_2' ? '英语二' : null,
    value.math === 'math_1'
      ? '数学一'
      : value.math === 'math_2'
      ? '数学二'
      : value.math === 'math_3'
      ? '数学三'
      : null,
    value.major === 'cs_408'
      ? '408 统考'
      : value.major === 'custom'
      ? value.customMajorSubjects?.length
        ? value.customMajorSubjects.join('/')
        : '自命题专业课'
      : null,
  ]
    .filter(Boolean)
    .join(' · ')

  const boxCls = isDark
    ? 'rounded-2xl bg-white/[0.04] border border-white/[0.09] p-3.5 space-y-3'
    : 'rounded-xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-3.5'

  const labelCls = isDark ? 'text-[11px] font-medium text-[#c8ccd4]' : 'text-xs font-semibold text-slate-700'
  const subLabelCls = isDark ? 'text-[11px] text-[#8a8f98]' : 'text-[11px] text-slate-500'

  const chipClass = (active: boolean) =>
    isDark
      ? `px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-all cursor-pointer ${
          active
            ? 'bg-[#2997ff]/20 border-[#2997ff]/60 text-white shadow-2xs'
            : 'bg-white/[0.03] border-white/[0.08] text-[#9ea3ae] hover:text-white hover:bg-white/[0.07]'
        }`
      : `px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
          active
            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
            : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-slate-900'
        }`

  return (
    <div className={boxCls}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-[#2997ff]' : 'text-indigo-600'}`} />
          <span className={labelCls}>定制你的考研科目画像（隔离无关学科）</span>
        </div>
        <span className={subLabelCls}>可随时在设置中修改</span>
      </div>

      {/* 1. 一键套餐预设 */}
      <div>
        <div className={`mb-1.5 ${subLabelCls}`}>快捷套餐一键选择</div>
        <div className="flex flex-wrap gap-1.5">
          {EXAM_PROFILE_PRESETS.map(preset => {
            const active = value.presetId === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={chipClass(active)}
                title={preset.subtitle}
              >
                <span className="inline-flex items-center gap-1">
                  {active && <Check className="w-3 h-3 shrink-0" />}
                  <span>{preset.label}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {collapsibleDetails && (
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/[0.07]">
          <span className={`text-[11px] truncate ${isDark ? 'text-[#a1a7b3]' : 'text-slate-600'}`}>
            已选：{summaryText || '未选科目'}
          </span>
          <button
            type="button"
            onClick={() => setDetailsOpen(v => !v)}
            className={`shrink-0 inline-flex items-center gap-1 text-[11px] font-medium cursor-pointer ${
              isDark ? 'text-[#4da6ff] hover:text-[#7cc0ff]' : 'text-indigo-600 hover:text-indigo-700'
            }`}
          >
            <span>{detailsOpen ? '收起细项' : '微调科目'}</span>
            {detailsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {/* 2. 四维细项组合 */}
      {detailsOpen && (
      <div className={`grid ${compact ? 'grid-cols-1 gap-2.5' : 'grid-cols-1 sm:grid-cols-2 gap-3'}`}>
        {/* 政治 */}
        <div className="space-y-1">
          <div className={subLabelCls}>思想政治理论</div>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'politics', label: '考政治 (101)' },
              { id: 'none', label: '不考政治' },
            ] as Array<{ id: PoliticsTrack; label: string }>).map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateField('politics', opt.id)}
                className={chipClass(value.politics === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 英语 */}
        <div className="space-y-1">
          <div className={subLabelCls}>外国语（考研英语）</div>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'english_1', label: '英语一' },
              { id: 'english_2', label: '英语二' },
              { id: 'none', label: '不考英语' },
            ] as Array<{ id: EnglishTrack; label: string }>).map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateField('english', opt.id)}
                className={chipClass(value.english === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 数学 */}
        <div className="space-y-1">
          <div className={subLabelCls}>考研数学（数二自动排除概率论）</div>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'math_1', label: '数学一' },
              { id: 'math_2', label: '数学二' },
              { id: 'math_3', label: '数学三' },
              { id: 'none', label: '不考数学' },
            ] as Array<{ id: MathTrack; label: string }>).map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateField('math', opt.id)}
                className={chipClass(value.math === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 专业课 */}
        <div className="space-y-1">
          <div className={subLabelCls}>专业课类型</div>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'cs_408', label: '408 统考' },
              { id: 'custom', label: '自命题专业课' },
              { id: 'none', label: '暂不需要专业课' },
            ] as Array<{ id: MajorTrack; label: string }>).map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateField('major', opt.id)}
                className={chipClass(value.major === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* 自命题专业课名称输入 */}
      {value.major === 'custom' && (
        <div className="space-y-1">
          <div className={subLabelCls}>自命题科目名称（多个用顿号或逗号隔开，用于自动建文件夹）</div>
          <input
            type="text"
            value={customInputStr}
            onChange={(e) => {
              const list = e.target.value
                .split(/[,，、;\n]/)
                .map(s => s.trim())
                .filter(Boolean)
                .slice(0, 4)
              onChange({
                ...value,
                presetId: 'custom',
                customMajorSubjects: list,
                configured: true,
              })
            }}
            placeholder="例如：801数据结构、信号与系统"
            className={
              isDark
                ? 'w-full py-2 px-3 rounded-xl bg-white/[0.05] border border-white/[0.1] focus:border-[#2997ff] text-xs text-white placeholder-[#6e737d] outline-none'
                : 'w-full py-2 px-3 rounded-lg bg-white border border-slate-200 focus:border-indigo-500 text-xs text-slate-900 placeholder-slate-400 outline-none'
            }
          />
        </div>
      )}

      {/* 3. 将生成的初始知识库目录实时预览 */}
      {detailsOpen && showFolderPreview && (
        <div
          className={
            isDark
              ? 'pt-2 border-t border-white/[0.07] space-y-1.5'
              : 'pt-2.5 border-t border-slate-200/70 space-y-1.5'
          }
        >
          <div className={`flex items-center gap-1.5 ${subLabelCls}`}>
            <FolderTree className="w-3 h-3 shrink-0" />
            <span>将为你精准构建以下专属知识库分区（未选科目自动屏蔽）：</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {previewFolders.map(folder => (
              <span
                key={folder}
                className={
                  isDark
                    ? 'text-[10.5px] font-mono px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-[#b9c0cc]'
                    : 'text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600'
                }
              >
                {folder}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
