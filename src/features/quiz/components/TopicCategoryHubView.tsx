import { useEffect, useMemo, useState } from 'react'
import {
  Search,
  Sparkles,
  Flame,
  ArrowRight,
  Check,
  Shuffle,
  ListOrdered,
  Upload,
  Filter,
  Layers,
} from 'lucide-react'
import type { ResourceDomain } from '../../../services/api'
import type { MathCategory } from '../../../types/subject'
import type { PopulatedTopicCategory, QuestionFormatFilter } from '../utils/questionTopics'

export type TopicSourceFilter = 'all' | 'non_real' | 'real'

interface TopicCategoryHubViewProps {
  categories: PopulatedTopicCategory[]
  mathCategory: MathCategory | 'all'
  onMathCategoryChange: (cat: MathCategory | 'all') => void
  mode: 'practice' | 'exam'
  onModeChange: (mode: 'practice' | 'exam') => void
  onStartTopics: (
    topicIds: string[],
    options: {
      shuffle: boolean
      onlyCustom?: boolean
      onlyReal?: boolean
      sourceFilter?: TopicSourceFilter
      questionFormat?: QuestionFormatFilter
    }
  ) => void
  onOpenImport: (tab?: 'books' | 'import_quiz' | 'analytics') => void
  workspaceDomain?: 'all' | 'cs_408' | 'math'
}

type GroupFilter =
  | 'all'
  | '高等数学'
  | '线性代数'
  | '概率论与数理统计'
  | 'cs_408'
  | 'english'
  | 'politics'
  | 'custom'
  | 'other'

export default function TopicCategoryHubView({
  categories,
  mathCategory,
  onMathCategoryChange,
  mode,
  onModeChange,
  onStartTopics,
  onOpenImport,
  workspaceDomain = 'all',
}: TopicCategoryHubViewProps) {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>(() =>
    workspaceDomain === 'cs_408' ? 'cs_408' : 'all'
  )
  const [csSubjectFilter, setCsSubjectFilter] = useState<'all' | '数据结构' | '计算机组成原理' | '操作系统' | '计算机网络'>('all')
  const [searchKw, setSearchKw] = useState('')
  const [shuffleMode, setShuffleMode] = useState(true)
  const [sourceFilter, setSourceFilter] = useState<TopicSourceFilter>('all')
  const [questionFormat, setQuestionFormat] = useState<QuestionFormatFilter>('all')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    setGroupFilter(workspaceDomain === 'cs_408' ? 'cs_408' : 'all')
    setCsSubjectFilter('all')
    setSelectedIds(new Set())
  }, [workspaceDomain])

  // 按工作区隔离后的专题池
  const scopedCategories = useMemo(() => {
    if (workspaceDomain === 'cs_408') return categories.filter((c) => c.domain === 'cs_408')
    if (workspaceDomain === 'math') return categories.filter((c) => c.domain === 'math')
    return categories
  }, [categories, workspaceDomain])

  const getTopicNonRealCount = (cat: PopulatedTopicCategory): number =>
    Math.max(0, cat.totalCount - cat.realCount)

  const getTopicFormatCount = (cat: PopulatedTopicCategory): number => {
    if (questionFormat === 'choice') return cat.choiceCount
    if (questionFormat === 'blank') return cat.blankCount
    if (questionFormat === 'analysis') return cat.analysisCount
    if (sourceFilter === 'non_real') return getTopicNonRealCount(cat)
    if (sourceFilter === 'real') return cat.realCount
    return cat.totalCount
  }

  const totalQuestionsCount = useMemo(
    () => scopedCategories.reduce((acc, c) => acc + c.totalCount, 0),
    [scopedCategories]
  )
  const totalCustomCount = useMemo(
    () => scopedCategories.reduce((acc, c) => acc + c.customCount, 0),
    [scopedCategories]
  )

  const hasOtherDomains = useMemo(
    () => scopedCategories.some((c) => c.domain === 'general'),
    [scopedCategories]
  )

  const featuredTopics = useMemo(() => {
    const byFormat = scopedCategories.filter((c) => getTopicFormatCount(c) > 0)
    if (groupFilter === 'cs_408') {
      return byFormat.filter((c) => c.domain === 'cs_408' && c.isHot).slice(0, 8)
    }
    if (groupFilter === 'english' || groupFilter === 'politics') {
      return byFormat.filter((c) => c.domain === groupFilter).slice(0, 6)
    }
    if (groupFilter === '高等数学' || groupFilter === '线性代数' || groupFilter === '概率论与数理统计') {
      return byFormat.filter((c) => c.subjectGroup === groupFilter && c.isHot).slice(0, 6)
    }
    return byFormat.filter((c) => c.isHot).slice(0, 10)
  }, [scopedCategories, groupFilter, questionFormat, sourceFilter])

  const filteredCategories = useMemo(() => {
    const kw = searchKw.trim().toLowerCase()
    return scopedCategories.filter((cat) => {
      if (getTopicFormatCount(cat) === 0) return false
      if (groupFilter === '高等数学' && cat.subjectGroup !== '高等数学') return false
      if (groupFilter === '线性代数' && cat.subjectGroup !== '线性代数') return false
      if (groupFilter === '概率论与数理统计' && cat.subjectGroup !== '概率论与数理统计')
        return false
      if (groupFilter === 'cs_408') {
        if (cat.domain !== 'cs_408') return false
        if (csSubjectFilter !== 'all' && cat.subjectGroup !== csSubjectFilter) return false
      }
      if (groupFilter === 'english' && cat.domain !== 'english') return false
      if (groupFilter === 'politics' && cat.domain !== 'politics') return false
      if (groupFilter === 'custom' && !cat.hasImported) return false
      if (groupFilter === 'other' && cat.domain !== 'general') {
        return false
      }

      if (kw) {
        const hay = [cat.title, cat.shortDesc, cat.subjectGroup, ...cat.keywords]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(kw)) return false
      }
      return true
    })
  }, [scopedCategories, groupFilter, csSubjectFilter, searchKw, questionFormat, sourceFilter])

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedQuestionCount = useMemo(() => {
    return categories
      .filter((c) => selectedIds.has(c.id))
      .reduce((sum, c) => sum + getTopicFormatCount(c), 0)
  }, [categories, selectedIds, questionFormat, sourceFilter])

  const getDomainBadgeStyle = (domain: ResourceDomain, subjectGroup: string) => {
    if (subjectGroup === '高等数学') return 'bg-pink-50 text-pink-700 border-pink-200/80'
    if (subjectGroup === '线性代数') return 'bg-indigo-50 text-indigo-700 border-indigo-200/80'
    if (subjectGroup === '概率论与数理统计') return 'bg-teal-50 text-teal-700 border-teal-200/80'
    if (domain === 'cs_408') return 'bg-blue-50 text-blue-700 border-blue-200/80'
    if (domain === 'english') return 'bg-sky-50 text-sky-700 border-sky-200/80'
    if (domain === 'politics') return 'bg-rose-50 text-rose-700 border-rose-200/80'
    return 'bg-slate-100 text-slate-700 border-slate-200'
  }

  return (
    <div className="space-y-4 sm:space-y-5 min-w-0 max-w-full">
      {/* 顶部专题概览与热门速刷胶囊 */}
      <div className="bento-card rounded-2xl border border-neutral-200/85 bg-white p-4 sm:p-6 shadow-xs space-y-4 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-[11px] font-bold mb-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>智能题型归纳引擎 · 全题库 + 真题 + 个人导入统一聚合</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">
              高频题型专题专项突破
            </h2>
            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
              已按考研大纲考法自动归纳 <strong className="text-neutral-800">{scopedCategories.length} 个题型专项</strong>（共 <strong className="text-neutral-800">{totalQuestionsCount} 题</strong>
              {totalCustomCount > 0 ? `，含你导入的 ${totalCustomCount} 道题` : ''}），支持单专题一键开刷与多专题组合专练。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenImport('import_quiz')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>导入题目自动归类</span>
            </button>
          </div>
        </div>

        {/* 高频专题直达胶囊 */}
        {featuredTopics.length > 0 && (
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>考研高频专题直达（点击即刻开刷）：</span>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {featuredTopics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() =>
                    onStartTopics([topic.id], {
                      shuffle: shuffleMode,
                      sourceFilter,
                      onlyReal: sourceFilter === 'real',
                      questionFormat,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-slate-50 to-indigo-50/60 hover:from-indigo-50 hover:to-indigo-100/70 border border-slate-200 hover:border-indigo-300 text-xs font-semibold text-slate-800 transition-all cursor-pointer active:scale-95"
                >
                  <span>{topic.emoji}</span>
                  <span>{topic.title.replace(/专项.*$/, '').trim()}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-white text-indigo-600 border border-indigo-200/70">
                    {getTopicFormatCount(topic)}题
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 筛选与做题模式控制栏 */}
      <div className="bento-card rounded-2xl border border-neutral-200/85 bg-white p-3.5 sm:p-4 shadow-2xs space-y-3 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* 学科/专题分组切换 */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              workspaceDomain === 'cs_408'
                ? ([
                    { id: 'cs_408', label: '🖥️ 408 全部专题' },
                    ...(totalCustomCount > 0
                      ? [{ id: 'custom' as const, label: `📥 含导入 (${totalCustomCount})` }]
                      : []),
                  ] as Array<{ id: GroupFilter; label: string }>)
                : workspaceDomain === 'math'
                ? ([
                    { id: 'all', label: '全部数学专题' },
                    { id: '高等数学', label: '📐 高等数学' },
                    { id: '线性代数', label: '🔢 线性代数' },
                    { id: '概率论与数理统计', label: '🎲 概率统计' },
                    ...(totalCustomCount > 0
                      ? [{ id: 'custom' as const, label: `📥 含导入 (${totalCustomCount})` }]
                      : []),
                  ] as Array<{ id: GroupFilter; label: string }>)
                : ([
                    { id: 'all', label: '全部专题' },
                    { id: '高等数学', label: '📐 高等数学' },
                    { id: '线性代数', label: '🔢 线性代数' },
                    { id: '概率论与数理统计', label: '🎲 概率统计' },
                    { id: 'cs_408', label: '🖥️ 408计算机' },
                    { id: 'english', label: '📘 考研英语' },
                    { id: 'politics', label: '📕 考研政治' },
                    ...(totalCustomCount > 0
                      ? [{ id: 'custom' as const, label: `📥 含导入 (${totalCustomCount})` }]
                      : []),
                    ...(hasOtherDomains ? [{ id: 'other' as const, label: '📚 其他导入' }] : []),
                  ] as Array<{ id: GroupFilter; label: string }>)
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroupFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  groupFilter === tab.id
                    ? 'bg-neutral-900 text-white shadow-2xs'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 408 专业课科目筛选 */}
          {groupFilter === 'cs_408' && (
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-neutral-200/80 bg-neutral-100/90 p-1 text-xs">
              <span className="text-neutral-400 pl-1.5 pr-1 text-[11px]">408科目:</span>
              {(
                [
                  { id: 'all', label: '全部科目' },
                  { id: '数据结构', label: '🧮 数据结构' },
                  { id: '计算机组成原理', label: '🖥️ 计组' },
                  { id: '操作系统', label: '⚙️ 操作系统' },
                  { id: '计算机网络', label: '🌐 计网' },
                ] as const
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setCsSubjectFilter(sub.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                    csSubjectFilter === sub.id
                      ? 'bg-white text-neutral-900 shadow-xs font-bold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}

          {/* 数学卷种筛选 */}
          {workspaceDomain !== 'cs_408' &&
            (groupFilter === 'all' ||
              groupFilter === '高等数学' ||
              groupFilter === '线性代数' ||
              groupFilter === '概率论与数理统计' ||
              groupFilter === 'custom') && (
            <div className="flex items-center gap-1 rounded-xl border border-neutral-200/80 bg-neutral-100/90 p-1 text-xs">
              <span className="text-neutral-400 pl-1.5 pr-1 text-[11px]">卷种:</span>
              {(['all', '数一', '数二', '数三'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onMathCategoryChange(cat)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                    mathCategory === cat
                      ? 'bg-white text-neutral-900 shadow-xs font-bold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {cat === 'all' ? '全部' : cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 搜索框 + 题型筛选（选择题/填空/大题）+ 练法切换 */}
        <div className="flex flex-col gap-2.5 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-slate-500 mr-0.5">题型直选:</span>
              {(
                [
                  { id: 'all', label: '全部题型' },
                  { id: 'choice', label: '☑️ 选择题' },
                  { id: 'blank', label: '✏️ 填空题' },
                  { id: 'analysis', label: '📝 大题 / 解答题' },
                ] as const
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setQuestionFormat(fmt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer border ${
                    questionFormat === fmt.id
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>

            {filteredCategories.length > 0 && (
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span>匹配 <strong className="text-slate-800">{filteredCategories.length}</strong> 个专项</span>
                <button
                  type="button"
                  onClick={() => setSelectedIds(new Set(filteredCategories.map((c) => c.id)))}
                  className="text-indigo-600 hover:text-indigo-800 hover:underline font-semibold cursor-pointer"
                >
                  全选当前
                </button>
                {selectedIds.size > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedIds(new Set())}
                    className="text-rose-600 hover:text-rose-800 hover:underline font-semibold cursor-pointer"
                  >
                    清空({selectedIds.size})
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div className="relative flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchKw}
                onChange={(e) => setSearchKw(e.target.value)}
                placeholder="搜索题型（如：数列极限、中值定理、拉格朗日、曲面积分、矩阵的秩、PV、Cache）..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-indigo-400 outline-none text-xs text-slate-800 placeholder:text-slate-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* 模式切换 */}
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => onModeChange('practice')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                    mode === 'practice' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                  }`}
                >
                  📖 练习模式
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('exam')}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                    mode === 'exam' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                  }`}
                >
                  📋 考试模式
                </button>
              </div>

              {/* 顺序/乱序切换 */}
              <button
                type="button"
                onClick={() => setShuffleMode((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer"
                title="切换专题抽题顺序（顺序模式下真题按年份从新到旧排列）"
              >
                {shuffleMode ? (
                  <>
                    <Shuffle className="w-3.5 h-3.5 text-indigo-600" />
                    <span>随机乱序</span>
                  </>
                ) : (
                  <>
                    <ListOrdered className="w-3.5 h-3.5 text-emerald-600" />
                    <span>按年份顺序</span>
                  </>
                )}
              </button>

              {/* 三档题源切换：全部题源 / 非真题特训 / 历年真题 */}
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-0.5 text-[11px]">
                {(
                  [
                    { id: 'all', label: '全部题源' },
                    { id: 'non_real', label: '🌱 非真题特训' },
                    { id: 'real', label: '📜 历年真题' },
                  ] as const
                ).map((src) => (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => setSourceFilter(src.id)}
                    className={`px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      sourceFilter === src.id
                        ? src.id === 'non_real'
                          ? 'bg-emerald-600 text-white shadow-2xs'
                          : src.id === 'real'
                            ? 'bg-amber-600 text-white shadow-2xs'
                            : 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {src.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 专题卡片矩阵 */}
      {filteredCategories.length === 0 ? (
        <div className="bento-card rounded-2xl border border-neutral-200/85 bg-white p-10 text-center space-y-2">
          <Filter className="w-6 h-6 text-slate-300 mx-auto" />
          <div className="text-sm font-bold text-slate-700">当前筛选条件下暂无对应专题</div>
          <p className="text-xs text-slate-400">
            请尝试切换学科、卷种（如选回“全部卷”）或清空关键词，也可以直接导入个人错题自动生成专题。
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4 min-w-0">
          {filteredCategories.map((cat) => {
            const isChecked = selectedIds.has(cat.id)
            return (
              <div
                key={cat.id}
                className={`rounded-2xl border bg-white p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all shadow-2xs min-w-0 ${
                  isChecked
                    ? 'border-indigo-500 ring-1 ring-indigo-500/40 bg-indigo-50/15'
                    : 'border-slate-200/85 hover:border-slate-300 hover:shadow-sm'
                }`}
              >
                <div className="space-y-2.5 min-w-0">
                  {/* 顶部元数据 + 多选框 */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200/70 flex items-center justify-center text-base shrink-0">
                        {cat.emoji}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDomainBadgeStyle(
                          cat.domain,
                          cat.subjectGroup
                        )}`}
                      >
                        {cat.subjectGroup}
                      </span>
                      {cat.isHot && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          🔥 高频
                        </span>
                      )}
                      {cat.syllabusIds && cat.syllabusIds.length > 0 && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/80">
                          考纲 {cat.syllabusIds.length} 考点
                        </span>
                      )}
                      {cat.questionTypeHint && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-indigo-50/70 text-indigo-600 border border-indigo-200/60">
                          {cat.questionTypeHint}
                        </span>
                      )}
                      {cat.hasImported && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          📥 导入 +{cat.customCount}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSelect(cat.id)}
                      aria-label={`选择专题 ${cat.title}`}
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all shrink-0 cursor-pointer ${
                        isChecked
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white border-slate-300 text-transparent hover:border-indigo-400'
                      }`}
                      title="勾选用于多专题组合联刷"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* 标题与考法说明 */}
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 leading-snug">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                      {cat.shortDesc}
                    </p>
                  </div>

                  {/* 核心考法关键词（融合近 20 年真题高频考法） */}
                  <div className="flex flex-wrap gap-1">
                    {Array.from(new Set([...(cat.topKeyPoints || []), ...cat.keywords]))
                      .slice(0, 5)
                      .map((kw) => (
                        <span
                          key={kw}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100/90 text-slate-600 font-medium"
                        >
                          #{kw}
                        </span>
                      ))}
                  </div>
                </div>

                {/* 底部题量统计 + 题型微缩分布 + 开刷按钮 */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                  <div className="text-[11px] text-slate-500 font-medium flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-slate-800">{getTopicFormatCount(cat)} 题</span>
                    {cat.choiceCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartTopics([cat.id], {
                            shuffle: shuffleMode,
                            sourceFilter,
                            onlyReal: sourceFilter === 'real',
                            questionFormat: 'choice',
                          })
                        }
                        className="text-[10px] text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200/70 px-1.5 py-0.2 rounded cursor-pointer transition-colors"
                        title="直接只刷本专项的选择题"
                      >
                        选 {cat.choiceCount}
                      </button>
                    )}
                    {cat.blankCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartTopics([cat.id], {
                            shuffle: shuffleMode,
                            sourceFilter,
                            onlyReal: sourceFilter === 'real',
                            questionFormat: 'blank',
                          })
                        }
                        className="text-[10px] text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200/70 px-1.5 py-0.2 rounded cursor-pointer transition-colors"
                        title="直接只刷本专项的填空题"
                      >
                        填 {cat.blankCount}
                      </button>
                    )}
                    {cat.analysisCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartTopics([cat.id], {
                            shuffle: shuffleMode,
                            sourceFilter,
                            onlyReal: sourceFilter === 'real',
                            questionFormat: 'analysis',
                          })
                        }
                        className="text-[10px] text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200/70 px-1.5 py-0.2 rounded cursor-pointer transition-colors"
                        title="直接只刷本专项的大题/解答题"
                      >
                        大题 {cat.analysisCount}
                      </button>
                    )}
                    {getTopicNonRealCount(cat) > 0 && (
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                        非真题 {getTopicNonRealCount(cat)}
                      </span>
                    )}
                    {cat.realCount > 0 && (
                      <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded">
                        真题 {cat.realCount}
                        {cat.yearMin && cat.yearMax
                          ? ` (${cat.yearMin === cat.yearMax ? cat.yearMin : `${cat.yearMin}–${cat.yearMax}`})`
                          : ''}
                      </span>
                    )}
                    {cat.recent5YearsRealCount > 0 && (
                      <span className="text-[10px] text-rose-700 bg-rose-50 px-1.5 py-0.2 rounded font-semibold">
                        近5年 {cat.recent5YearsRealCount}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {cat.customCount > 0 && cat.customCount < cat.totalCount && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartTopics([cat.id], {
                            shuffle: shuffleMode,
                            onlyCustom: true,
                            questionFormat,
                          })
                        }
                        className="px-2.5 py-1.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold transition-colors cursor-pointer"
                        title="只刷本专题里我个人导入的题目"
                      >
                        只刷导入({cat.customCount})
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onStartTopics([cat.id], {
                          shuffle: shuffleMode,
                          sourceFilter,
                          onlyReal: sourceFilter === 'real',
                          questionFormat,
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition-colors cursor-pointer active:scale-95"
                    >
                      <span>
                        {questionFormat === 'choice'
                          ? '刷选择题'
                          : questionFormat === 'blank'
                            ? '刷填空题'
                            : questionFormat === 'analysis'
                              ? '刷大题'
                              : sourceFilter === 'non_real' && getTopicNonRealCount(cat) > 0
                                ? '刷非真题'
                                : sourceFilter === 'real' && cat.realCount > 0
                                  ? '开刷真题'
                                  : '开刷专项'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* 多专题联合组卷吸底操作条 */}
      {selectedIds.size > 0 && (
        <div className="sticky bottom-[calc(4.1rem+env(safe-area-inset-bottom,0px))] md:bottom-4 z-30 rounded-2xl bg-slate-900/95 text-white px-4 py-3 shadow-xl backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 border border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="text-xs font-bold truncate">
              已勾选 {selectedIds.size} 个题型专项（共 {selectedQuestionCount} 题）
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSelectedIds(new Set())}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer"
            >
              清空已选
            </button>
            <button
              type="button"
              disabled={selectedQuestionCount === 0}
              onClick={() =>
                onStartTopics(Array.from(selectedIds), {
                  shuffle: shuffleMode,
                  sourceFilter,
                  onlyReal: sourceFilter === 'real',
                  questionFormat,
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-45 text-xs font-bold text-white shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <span>联合开刷 ({selectedQuestionCount} 题)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
