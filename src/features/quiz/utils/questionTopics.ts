import { QUESTION_BANK, type QuizQuestion } from '../../../data/questions'
import { MATH_QUESTION_BANK } from '../../../data/questions/math'
import { ALL_EXAM_PAPERS, type ExamPaperQuestion } from '../../../data/examPapers'
import { SYLLABUS_PRESET_QUESTIONS } from '../../../data/questions/syllabus-preset-bank'
import type { ResourceDomain } from '../../../services/api'
import type { CsSubject, MathCategory, MathSubject, UnifiedQuestion } from '../../../types/subject'

export type AllSubject = CsSubject | MathSubject | string
export type QuizQuestionType = 'choice' | 'multiple' | 'blank' | 'analysis'

export interface ActiveQuizQuestion {
  id: string
  domain: ResourceDomain
  subject: AllSubject
  scope?: MathCategory[]
  chapter?: string
  type: QuizQuestionType
  difficulty: '简单' | '中等' | '困难' | '基础' | '提高'
  passage?: string
  question: string
  options?: { A: string; B: string; C: string; D: string; [key: string]: string | undefined }
  answer: string
  explanation: string
  /** 自写解析（双题解试点）：与 explanation（参考题解）并列，页面可切换 */
  ownSolution?: string
  steps?: string[]
  keyPoints?: string[]
  tags: string[]
  syllabusId?: string
  examScope?: string
  paperTitle?: string
  paperQuestionNumber?: number
  score?: number
  sectionName?: string
  sourceKind?: 'builtin' | 'real' | 'mock' | 'custom'
  isCustom?: boolean
  _cachedTopicId?: string | null
}

export interface TopicCategoryDef {
  id: string
  title: string
  shortDesc: string
  domain: ResourceDomain
  subjectGroup: string
  emoji: string
  keywords: string[]
  syllabusIds?: string[]
  questionTypeHint?: string
  isHot?: boolean
  order: number
}

export type QuestionFormatFilter = 'all' | 'choice' | 'blank' | 'analysis'

export function matchesQuestionFormat(q: ActiveQuizQuestion, format: QuestionFormatFilter): boolean {
  if (format === 'all') return true
  if (format === 'choice') return q.type === 'choice' || q.type === 'multiple'
  if (format === 'blank') return q.type === 'blank'
  if (format === 'analysis') return q.type === 'analysis'
  return true
}

export interface PopulatedTopicCategory extends TopicCategoryDef {
  questions: ActiveQuizQuestion[]
  totalCount: number
  choiceCount: number
  blankCount: number
  analysisCount: number
  realCount: number
  mockCount: number
  customCount: number
  builtinCount: number
  hasImported: boolean
  yearMin?: number
  yearMax?: number
  recent5YearsRealCount: number
  topKeyPoints: string[]
}

export interface RelatedQuestionMatch {
  question: ActiveQuizQuestion
  score: number
  year?: number
  sharedKeyPoints: string[]
  relationReason: string
}

/** 从题目的 paperTitle、id 或 tags 中提取 4 位年份（1990-2029） */
export function extractQuestionYear(q: ActiveQuizQuestion): number | undefined {
  const fromTitle = (q.paperTitle || '').match(/\b(199\d|20[0-2]\d)\b/)
  if (fromTitle) return Number(fromTitle[1])

  const fromId = (q.id || '').match(/(?:^|[-_])(199\d|20[0-2]\d)(?:[-_]|$)/)
  if (fromId) return Number(fromId[1])

  for (const tag of q.tags || []) {
    const m = String(tag).match(/(199\d|20[0-2]\d)/)
    if (m) return Number(m[1])
  }
  return undefined
}

function isUsefulTopicKeyPoint(kp: string, subjectGroup: string): boolean {
  const s = kp.trim()
  if (s.length < 2 || s.length > 20) return false
  if (/^\d{4}/.test(s)) return false
  if (s === subjectGroup) return false
  if (/^(高等数学|线性代数|概率论|数据结构|计算机组成原理|操作系统|计算机网络|考研数学|历年真题|核心考点综合|填空题核心突破)/.test(s)) {
    return false
  }
  return true
}

export function convertCsQuestion(q: QuizQuestion): ActiveQuizQuestion {
  const tags = q.tags || []
  const isPractice =
    q.id.includes('prac') ||
    tags.some(t => ['夯基母题', '非真题', '概念辨析', '阶梯训练', '强化变式'].includes(t))
  const isMock = !isPractice && tags.some(t => t.includes('模拟') || t.includes('押题'))
  const isReal =
    !isPractice &&
    !isMock &&
    (/(?:^|[-_])(20[0-2]\d)(?:[-_]|$)/.test(q.id) ||
      /真题/.test(q.question || '') ||
      tags.some(t => t !== '非真题' && t.includes('真题')))

  return {
    id: q.id,
    domain: 'cs_408',
    subject: q.subject,
    chapter: q.chapter,
    type: 'choice',
    difficulty: q.difficulty,
    question: q.question,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    tags,
    sourceKind: isPractice ? 'builtin' : isMock ? 'mock' : isReal ? 'real' : 'builtin',
  }
}

export function convertMathQuestion(q: UnifiedQuestion): ActiveQuizQuestion {
  const optArr = q.options || []
  const cleanOption = (text?: string) => (text ? text.replace(/^[A-D][.、\s]+/, '').trim() : '')

  let optionsObj: { A: string; B: string; C: string; D: string } | undefined
  if (optArr.length >= 2) {
    optionsObj = {
      A: cleanOption(optArr[0]),
      B: cleanOption(optArr[1]),
      C: cleanOption(optArr[2] || ''),
      D: cleanOption(optArr[3] || ''),
    }
  }

  const tags = q.tags || []
  const isPractice =
    q.id.includes('prac') ||
    tags.some(t => ['夯基母题', '非真题', '概念辨析', '阶梯训练', '强化变式'].includes(t))
  const isMock = !isPractice && (q.id.includes('lilin') || tags.some(t => t.includes('模拟') || t.includes('六套卷')))
  const isReal =
    !isPractice &&
    !isMock &&
    (q.id.includes('93') || tags.some(t => t !== '非真题' && t.includes('真题')))

  const ansStr = (q.correctAnswer || 'A').trim()
  const isMultiAns = Boolean(
    optionsObj &&
    /^[A-Fa-f](?:[\s,，、/]*[A-Fa-f])+$/.test(ansStr) &&
    new Set(ansStr.toUpperCase().match(/[A-F]/g) || []).size >= 2
  )

  return {
    id: q.id,
    domain: 'math',
    subject: q.subject as MathSubject,
    scope: q.scope,
    chapter: q.chapter,
    type: isMultiAns ? 'multiple' : (q.type || (optionsObj ? 'choice' : 'blank')),
    difficulty: q.difficulty,
    passage: (q as any).passage,
    question: q.question,
    options: optionsObj,
    answer: ansStr,
    explanation: q.explanation,
    ownSolution: q.ownSolution,
    steps: q.steps,
    keyPoints: q.keyPoints,
    tags,
    sourceKind: isPractice ? 'builtin' : isMock ? 'mock' : isReal ? 'real' : 'builtin',
  }
}

export function convertExamPaperQuestion(
  q: ExamPaperQuestion,
  paperTitle: string,
  paperType?: 'real' | 'mock'
): ActiveQuizQuestion {
  const optArr = q.options || []
  const cleanOption = (text?: string) => (text ? text.replace(/^[A-D][.、\s]+/, '').trim() : '')

  let optionsObj: { A: string; B: string; C: string; D: string } | undefined
  if (optArr.length >= 2) {
    optionsObj = {
      A: cleanOption(optArr[0]),
      B: cleanOption(optArr[1]),
      C: cleanOption(optArr[2] || ''),
      D: cleanOption(optArr[3] || ''),
    }
  }

  const ansStr = (q.correctAnswer || '见标准分步推导').trim()
  const isMultiAns = Boolean(
    optionsObj &&
    /^[A-Fa-f](?:[\s,，、/]*[A-Fa-f])+$/.test(ansStr) &&
    new Set(ansStr.toUpperCase().match(/[A-F]/g) || []).size >= 2
  )

  return {
    id: q.id,
    domain: q.domain,
    subject: q.subject,
    scope: q.scope,
    chapter: q.chapter,
    type: isMultiAns ? 'multiple' : (q.type || (optionsObj ? 'choice' : 'analysis')),
    difficulty: q.difficulty,
    passage: (q as any).passage,
    question: q.question,
    options: optionsObj,
    answer: ansStr,
    explanation: q.explanation,
    ownSolution: q.ownSolution,
    steps: q.steps,
    keyPoints: q.keyPoints,
    tags: q.tags || [],
    paperTitle,
    paperQuestionNumber: q.paperQuestionNumber,
    score: q.score,
    sectionName: q.sectionName,
    sourceKind: paperType === 'mock' ? 'mock' : 'real',
  }
}

/** 生成题干去重指纹，避免真题库与试卷库同一道题重复计入 */
function questionFingerprint(raw: string): string {
  return String(raw || '')
    .replace(/^【[^】]{2,40}】/, '')
    .replace(/（\s*）|\(\s*\)|_{2,}|\\underline\{\\hspace\{[^}]*\}\}/g, '')
    .replace(/[\s,，。；;：:、！？!?.]/g, '')
    .toLowerCase()
    .slice(0, 72)
}

interface StaticBasePoolCache {
  list: ActiveQuizQuestion[]
  byId: Map<string, ActiveQuizQuestion>
  byStem: Map<string, string>
}

let cachedStaticBase: StaticBasePoolCache | null = null
const cachedStaticTopicsByMathScope = new Map<string, PopulatedTopicCategory[]>()

function ensureStaticBasePool(): StaticBasePoolCache {
  if (cachedStaticBase) return cachedStaticBase

  const byId = new Map<string, ActiveQuizQuestion>()
  const byStem = new Map<string, string>()

  const upsert = (q: ActiveQuizQuestion) => {
    const existingById = byId.get(q.id)
    if (existingById) {
      if (!existingById.paperTitle && q.paperTitle) {
        byId.set(q.id, {
          ...existingById,
          paperTitle: q.paperTitle,
          paperQuestionNumber: q.paperQuestionNumber,
          score: q.score,
          sectionName: q.sectionName,
        })
      }
      return
    }

    const fp = questionFingerprint(q.question)
    if (fp.length >= 14 && byStem.has(fp)) {
      const targetId = byStem.get(fp)!
      const target = byId.get(targetId)
      if (target && !target.paperTitle && q.paperTitle) {
        byId.set(targetId, {
          ...target,
          paperTitle: q.paperTitle,
          paperQuestionNumber: q.paperQuestionNumber,
          score: q.score,
          sectionName: q.sectionName,
        })
      }
      return
    }

    byId.set(q.id, q)
    if (fp.length >= 14 && !byStem.has(fp)) {
      byStem.set(fp, q.id)
    }
  }

  // 优先注入最新核对的近 20 年真题整卷（real 优先于 mock），再合入常规题库，确保权威真题解析与 keyPoints 不被旧简略题遮蔽
  const realPapers = ALL_EXAM_PAPERS.filter(p => p.paperType !== 'mock')
  const mockPapers = ALL_EXAM_PAPERS.filter(p => p.paperType === 'mock')
  for (const paper of [...realPapers, ...mockPapers]) {
    for (const pq of paper.questions) {
      upsert(convertExamPaperQuestion(pq, paper.title, paper.paperType))
    }
  }
  for (const q of QUESTION_BANK) {
    upsert(convertCsQuestion(q))
  }
  for (const q of MATH_QUESTION_BANK) {
    upsert(convertMathQuestion(q))
  }
  for (const q of SYLLABUS_PRESET_QUESTIONS) {
    upsert(q)
  }

  const list = Array.from(byId.values())
  for (const item of list) {
    item._cachedTopicId = classifyQuestionTopicId(item)
  }

  cachedStaticBase = { list, byId, byStem }
  return cachedStaticBase
}

/**
 * 汇总内置 408 / 数学题库 + 历年真题/模拟整卷题 + 用户自定义导入题（按 ID 与题干指纹双重去重 + 静态基座 O(1) 缓存）
 */
export function buildUnifiedQuestionPool(customQuestions: ActiveQuizQuestion[]): ActiveQuizQuestion[] {
  const base = ensureStaticBasePool()
  if (!customQuestions || customQuestions.length === 0) {
    return base.list
  }

  const byId = new Map<string, ActiveQuizQuestion>(base.byId)
  for (const cq of customQuestions) {
    const existing = byId.get(cq.id)
    const merged: ActiveQuizQuestion = existing
      ? { ...existing, ...cq, sourceKind: 'custom', isCustom: true }
      : { ...cq, sourceKind: 'custom', isCustom: true }
    if (merged._cachedTopicId === undefined) {
      merged._cachedTopicId = classifyQuestionTopicId(merged)
    }
    byId.set(merged.id, merged)
  }

  return Array.from(byId.values())
}

// ── 精细题型专题字典 ─────────────────────────────────────────────────────────────

export const PRESET_TOPIC_DEFS: TopicCategoryDef[] = [
  // 高等数学 17 大细粒度专项
  {
    id: 'math-calc-limit',
    title: '函数极限、泰勒与无穷小比较',
    shortDesc: '0/0 与 ∞/∞ 未定式、泰勒展开、洛必达法则、无穷小阶的比较与 1^∞ 幂指极限',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '∞',
    keywords: ['函数极限', '泰勒展开', '无穷小比较', '洛必达'],
    syllabusIds: ['MATH_CALC_LIMIT_01'],
    questionTypeHint: '选择 / 填空 / 解答',
    isHot: true,
    order: 10,
  },
  {
    id: 'math-calc-limit-seq',
    title: '数列极限、单调有界与夹逼准则',
    shortDesc: '递推数列收敛证明、单调有界准则、夹逼定理、压缩映射与定积分定义求数列和极限',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '📏',
    keywords: ['数列极限', '单调有界', '夹逼准则', '递推数列'],
    syllabusIds: ['MATH_CALC_LIMIT_01'],
    questionTypeHint: '选择 / 压轴证明解答',
    isHot: true,
    order: 11,
  },
  {
    id: 'math-calc-continuity',
    title: '函数连续性、间断点与渐近线',
    shortDesc: '左右极限与连续判定、第一/二类间断点分类、零点定理介值定理及水平/铅直/斜渐近线',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '〰️',
    keywords: ['间断点分类', '渐近线', '连续性', '零点定理'],
    syllabusIds: ['MATH_CALC_LIMIT_02'],
    questionTypeHint: '选择 / 填空高频',
    order: 12,
  },
  {
    id: 'math-calc-single-diff',
    title: '导数定义、可导性与高阶求导',
    shortDesc: '导数定义与左右导数、隐函数/参数方程求导、反函数求导及莱布尼茨高阶导数公式',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '📈',
    keywords: ['导数定义', '可导性', '高阶导数', '隐函数求导'],
    syllabusIds: ['MATH_CALC_DIFF_01', 'MATH_CALC_DIFF_02'],
    questionTypeHint: '选择 / 填空',
    order: 13,
  },
  {
    id: 'math-calc-mvt',
    title: '微分中值定理与不等式证明',
    shortDesc: '罗尔、拉格朗日、柯西与泰勒中值定理辅助函数构造、方程根的存在性及单调不等式证明',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '⚖️',
    keywords: ['中值定理', '罗尔定理', '拉格朗日', '不等式证明'],
    syllabusIds: ['MATH_CALC_DIFF_03'],
    questionTypeHint: '证明解答大题',
    isHot: true,
    order: 14,
  },
  {
    id: 'math-calc-diff-app',
    title: '单调极值、凹凸拐点与曲率应用',
    shortDesc: '单调区间与极值判定、函数凹凸性与拐点充分条件、切线法线及曲率圆半径计算',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '🏔️',
    keywords: ['极值拐点', '凹凸性', '曲率半径', '切线法线'],
    syllabusIds: ['MATH_CALC_DIFF_04', 'MATH_CALC_DIFF_05'],
    questionTypeHint: '选择 / 填空 / 应用',
    order: 15,
  },
  {
    id: 'math-calc-single-int',
    title: '不定积分、定积分与变上限积分',
    shortDesc: '凑微分/三角换元/分部积分技巧、区间再现对称性、分段绝对值积分与变上限积分求导',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '∫',
    keywords: ['定积分计算', '变上限积分', '换元分部', '点火公式'],
    syllabusIds: ['MATH_CALC_INT_01', 'MATH_CALC_INT_02'],
    questionTypeHint: '选择 / 填空 / 计算解答',
    order: 16,
  },
  {
    id: 'math-calc-int-app',
    title: '反常积分敛散性与几何物理应用',
    shortDesc: '无穷限与无界函数反常积分敛散性比较判别、平面图形面积、旋转体体积及物理变力做功',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '🛸',
    keywords: ['反常积分', '敛散性', '旋转体体积', '几何应用'],
    syllabusIds: ['MATH_CALC_INT_02', 'MATH_CALC_INT_03'],
    questionTypeHint: '选择 / 填空 / 解答',
    order: 17,
  },
  {
    id: 'math-calc-ode',
    title: '一阶微分方程与可降阶方程',
    shortDesc: '可分离变量、齐次方程、一阶线性微分方程、伯努利方程及 y\'\'=f(x,y\')/f(y,y\') 可降阶求解',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '⚡',
    keywords: ['一阶线性', '伯努利方程', '可分离变量', '可降阶'],
    syllabusIds: ['MATH_CALC_ODE_01', 'MATH_CALC_ODE_02'],
    questionTypeHint: '填空 / 解答',
    order: 18,
  },
  {
    id: 'math-calc-ode-higher',
    title: '高阶线性微分方程与欧拉方程',
    shortDesc: '常系数齐次/非齐次线性方程特解构造、解的结构叠加原理、欧拉方程与差分方程（数三）',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '🌀',
    keywords: ['特征方程', '特解形式', '欧拉方程', '差分方程'],
    syllabusIds: ['MATH_CALC_ODE_02', 'MATH_CALC_ODE_03'],
    questionTypeHint: '选择 / 填空 / 综合大题',
    order: 19,
  },
  {
    id: 'math-calc-multi-diff',
    title: '多元偏导数、全微分与隐函数求导',
    shortDesc: '二元函数连续/偏导/可微关系、复合函数链式求偏导、隐函数（组）存在定理及微分方程化简',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '🧊',
    keywords: ['偏导全微分', '可微判定', '链式法则', '隐函数求导'],
    syllabusIds: ['MATH_CALC_MULTI_02'],
    questionTypeHint: '选择 / 填空 / 计算解答',
    order: 20,
  },
  {
    id: 'math-calc-multi-extrema',
    title: '多元函数极值与拉格朗日条件极值',
    shortDesc: '二元无条件极值判别（AC-B^2）、拉格朗日乘数法求条件极值、有界闭区域最值及几何最值',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '🎯',
    keywords: ['条件极值', '拉格朗日乘数', '无条件极值', '最值问题'],
    syllabusIds: ['MATH_CALC_MULTI_03'],
    questionTypeHint: '解答必考大题',
    isHot: true,
    order: 21,
  },
  {
    id: 'math-calc-vec-geom',
    title: '空间解析几何与梯度方向导数',
    shortDesc: '向量积混合积、空间直线平面位置关系、旋转曲面柱面、切平面法线与方向导数/梯度（数一）',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '🧭',
    keywords: ['空间曲面', '切平面法线', '方向导数', '梯度'],
    syllabusIds: ['MATH_CALC_VEC_01', 'MATH_CALC_VEC_02'],
    questionTypeHint: '选择 / 填空（数一）',
    order: 22,
  },
  {
    id: 'math-calc-multi-int',
    title: '二重积分（直角/极坐标与换序）',
    shortDesc: '直角与极坐标计算、交换积分次序、区域轮换对称性、奇偶性化简及分段绝对值被积函数',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '∬',
    keywords: ['二重积分', '极坐标换序', '对称性化简', '轮换对称'],
    syllabusIds: ['MATH_CALC_MULTI_01'],
    questionTypeHint: '选择 / 填空 / 必考大题',
    isHot: true,
    order: 23,
  },
  {
    id: 'math-calc-triple-int',
    title: '三重积分与重积分物理应用',
    shortDesc: '先一后二/先二后一截面法、柱面与球面坐标系计算三重积分，质心、形心与转动惯量（数一）',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '∭',
    keywords: ['三重积分', '球面/柱面坐标', '截面法', '形心转动惯量'],
    syllabusIds: ['MATH_CALC_MULTI_04'],
    questionTypeHint: '填空 / 计算解答（数一）',
    order: 24,
  },
  {
    id: 'math-calc-curve-int',
    title: '曲线积分与格林公式应用',
    shortDesc: '第一类对弧长曲线积分、第二类对坐标曲线积分、格林公式挖洞补线及路径无关（数一）',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '➰',
    keywords: ['第一类曲线', '第二类曲线', '格林公式', '路径无关'],
    syllabusIds: ['MATH_CALC_MULTI_05'],
    questionTypeHint: '选择 / 填空 / 大题（数一）',
    isHot: true,
    order: 25,
  },
  {
    id: 'math-calc-line-surface',
    title: '曲面积分、高斯与斯托克斯公式',
    shortDesc: '第一类对面积与第二类对坐标曲面积分（投影/合一法）、高斯公式补面、斯托克斯与通量散度',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '🌐',
    keywords: ['曲面积分', '高斯公式', '斯托克斯', '通量散度'],
    syllabusIds: ['MATH_CALC_MULTI_06'],
    questionTypeHint: '填空 / 压轴大题（数一）',
    isHot: true,
    order: 26,
  },
  {
    id: 'math-calc-series-const',
    title: '常数项级数敛散性判别',
    shortDesc: '正项级数比值/根值/比较判别法、交错级数莱布尼茨准则、绝对收敛与条件收敛判定',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '⚖️',
    keywords: ['正项级数', '交错级数', '绝对收敛', '条件收敛'],
    syllabusIds: ['MATH_CALC_SERIES_01'],
    questionTypeHint: '选择高频（数一/数三）',
    order: 27,
  },
  {
    id: 'math-calc-series',
    title: '幂级数求和、展开与傅里叶级数',
    shortDesc: '阿贝尔定理与收敛半径/收敛域、逐项求导积分求和、函数麦克劳林展开及傅里叶级数',
    domain: 'math',
    subjectGroup: '高等数学',
    emoji: '∑',
    keywords: ['幂级数求和', '收敛半径', '函数展开', '傅里叶级数'],
    syllabusIds: ['MATH_CALC_SERIES_02'],
    questionTypeHint: '填空 / 解答必考大题',
    isHot: true,
    order: 28,
  },

  // 线性代数 7 大细粒度专项
  {
    id: 'math-la-det-matrix',
    title: '行列式计算与代数余子式',
    shortDesc: '爪形/行和相等/范德蒙/三对角行列式技巧、余子式与代数余子式线性组合及抽象行列式',
    domain: 'math',
    subjectGroup: '线性代数',
    emoji: '▦',
    keywords: ['行列式计算', '代数余子式', '范德蒙', '抽象行列式'],
    syllabusIds: ['MATH_LA_DET_01'],
    questionTypeHint: '选择 / 填空',
    order: 30,
  },
  {
    id: 'math-la-matrix-rank',
    title: '矩阵运算、逆/伴随与矩阵的秩',
    shortDesc: '矩阵高次幂、初等变换与初等矩阵、伴随矩阵性质、分块矩阵求逆及矩阵秩的核心不等式',
    domain: 'math',
    subjectGroup: '线性代数',
    emoji: '🧮',
    keywords: ['伴随矩阵', '逆矩阵', '矩阵的秩', '初等矩阵'],
    syllabusIds: ['MATH_LA_MAT_01'],
    questionTypeHint: '选择 / 填空 / 证明',
    order: 31,
  },
  {
    id: 'math-la-vec-rel',
    title: '向量组相关性、表出与向量空间',
    shortDesc: '线性相关与线性无关充要条件、向量线性表出、极大线性无关组、向量组等价与基变换（数一）',
    domain: 'math',
    subjectGroup: '线性代数',
    emoji: '🧭',
    keywords: ['线性相关性', '线性表出', '极大无关组', '向量组等价'],
    syllabusIds: ['MATH_LA_VEC_01', 'MATH_LA_VEC_02', 'MATH_LA_VEC_03'],
    questionTypeHint: '选择 / 线代大题',
    isHot: true,
    order: 32,
  },
  {
    id: 'math-la-vec-eq',
    title: '线性方程组通解与同解公共解',
    shortDesc: 'Ax=0 基础解系、Ax=b 解的判定与通解结构、含参方程组讨论、同解与公共解求解',
    domain: 'math',
    subjectGroup: '线性代数',
    emoji: '🔗',
    keywords: ['基础解系', '非齐次通解', '同解公共解', '含参方程组'],
    syllabusIds: ['MATH_LA_EQ_01'],
    questionTypeHint: '选择 / 线代大题',
    isHot: true,
    order: 33,
  },
  {
    id: 'math-la-eigen',
    title: '特征值、特征向量与相似对角化',
    shortDesc: '特征值性质、抽象矩阵特征值、矩阵相似判定（迹/秩/行列式/特征值）与可对角化充要条件',
    domain: 'math',
    subjectGroup: '线性代数',
    emoji: '🔷',
    keywords: ['特征值', '特征向量', '矩阵相似', '可对角化'],
    syllabusIds: ['MATH_LA_EIGEN_01'],
    questionTypeHint: '选择 / 线代大题',
    isHot: true,
    order: 34,
  },
  {
    id: 'math-la-sym-ortho',
    title: '实对称矩阵与正交相似对角化',
    shortDesc: '实对称矩阵不同特征值特征向量正交、施密特正交化构造正交矩阵 Q 及矩阵反求',
    domain: 'math',
    subjectGroup: '线性代数',
    emoji: '💠',
    keywords: ['实对称矩阵', '施密特正交', '正交矩阵', '正交对角化'],
    syllabusIds: ['MATH_LA_EIGEN_01'],
    questionTypeHint: '线代必考大题',
    order: 35,
  },
  {
    id: 'math-la-quadratic',
    title: '二次型标准形、合同与正定矩阵',
    shortDesc: '正交变换/配方法化标准形与规范形、惯性指数与矩阵合同判定、二次型正定性及最值问题',
    domain: 'math',
    subjectGroup: '线性代数',
    emoji: '📐',
    keywords: ['标准形/规范形', '惯性指数', '合同矩阵', '正定判定'],
    syllabusIds: ['MATH_LA_EIGEN_02'],
    questionTypeHint: '选择 / 线代大题',
    isHot: true,
    order: 36,
  },

  // 概率论与数理统计 5 大细粒度专项（数一/数三）
  {
    id: 'math-prob-event',
    title: '随机事件、独立性与贝叶斯公式',
    shortDesc: '事件运算、古典/几何概型、事件独立性判定、条件概率、全概率公式与贝叶斯逆概公式',
    domain: 'math',
    subjectGroup: '概率论与数理统计',
    emoji: '🎯',
    keywords: ['条件概率', '全概率公式', '贝叶斯公式', '独立性'],
    syllabusIds: ['MATH_PROB_EVENT_01'],
    questionTypeHint: '选择 / 填空',
    order: 40,
  },
  {
    id: 'math-prob-dist',
    title: '一维随机变量与常见分布',
    shortDesc: '分布函数 F(x) 充要性质、二项/泊松/均匀/指数/正态分布及一维随机变量函数分布',
    domain: 'math',
    subjectGroup: '概率论与数理统计',
    emoji: '🎲',
    keywords: ['分布函数', '正态分布', '常见分布', '一维函数分布'],
    syllabusIds: ['MATH_PROB_VAR_01'],
    questionTypeHint: '选择 / 填空 / 解答',
    order: 41,
  },
  {
    id: 'math-prob-2d',
    title: '多维随机变量联合、边缘与条件分布',
    shortDesc: '二维联合密度、边缘密度与条件分布、随机变量独立性、Z=X+Y 卷积公式及 max/min 分布',
    domain: 'math',
    subjectGroup: '概率论与数理统计',
    emoji: '🧩',
    keywords: ['二维分布', '边缘条件分布', '卷积公式', 'max/min分布'],
    syllabusIds: ['MATH_PROB_VAR_02'],
    questionTypeHint: '概率必考大题',
    isHot: true,
    order: 42,
  },
  {
    id: 'math-prob-num',
    title: '数字特征（期望/方差/协方差）与极限定理',
    shortDesc: '期望方差协方差相关系数公式、独立 vs 不相关、切比雪夫不等式、大数定律与中心极限定理',
    domain: 'math',
    subjectGroup: '概率论与数理统计',
    emoji: '📊',
    keywords: ['期望与方差', '协方差相关系数', '切比雪夫', '中心极限定理'],
    syllabusIds: ['MATH_PROB_CHAR_01', 'MATH_PROB_LIMIT_01'],
    questionTypeHint: '选择 / 填空 / 解答',
    isHot: true,
    order: 43,
  },
  {
    id: 'math-prob-stat',
    title: '抽样分布与参数估计（矩估计/最大似然）',
    shortDesc: '三大抽样分布 (卡方/t/F)、正态总体统计量性质、矩估计、最大似然估计与无偏性/置信区间',
    domain: 'math',
    subjectGroup: '概率论与数理统计',
    emoji: '🔬',
    keywords: ['三大抽样分布', '最大似然估计', '矩估计', '无偏性'],
    syllabusIds: ['MATH_PROB_STAT_01', 'MATH_PROB_EST_01', 'MATH_PROB_EST_02', 'MATH_PROB_HYP_01'],
    questionTypeHint: '选择 / 填空 / 统计大题',
    isHot: true,
    order: 44,
  },

  // 408 计算机核心 25 大章节知识点专项（严格按考研大纲分模块）
  // ── 1. 数据结构（7大章节） ───────────────────────────────────
  {
    id: 'cs-ds-linear',
    title: '数据结构 · 线性表（顺序表与链表）',
    shortDesc: '顺序表插入删除与地址计算、单链表/双向链表指针变动、循环链表与双向循环链表操作',
    domain: 'cs_408',
    subjectGroup: '数据结构',
    emoji: '🔗',
    keywords: ['顺序表', '单链表', '双向链表', '循环链表', '静态链表', '头结点'],
    syllabusIds: ['408_DS_BASE_01', '408_DS_LIST_01', '408_DS_LIST_02'],
    questionTypeHint: '单选 / 41题算法设计',
    isHot: true,
    order: 40,
  },
  {
    id: 'cs-ds-stack-queue',
    title: '数据结构 · 栈、队列与数组矩阵',
    shortDesc: '后进先出出栈序列判定、循环队列判空判满、双端队列、表达式求值与特殊矩阵压缩',
    domain: 'cs_408',
    subjectGroup: '数据结构',
    emoji: '📦',
    keywords: ['出栈序列', '卡特兰数', '循环队列', '栈模拟队列', '矩阵压缩'],
    syllabusIds: ['408_DS_STACK_01', '408_DS_STACK_02'],
    questionTypeHint: '单选 / 综合应用',
    isHot: true,
    order: 41,
  },
  {
    id: 'cs-ds-string',
    title: '数据结构 · 串与 KMP 模式匹配',
    shortDesc: '字符串基础、KMP 算法模式匹配、next 数组与改进 nextval 数组分步推导',
    domain: 'cs_408',
    subjectGroup: '数据结构',
    emoji: '🔤',
    keywords: ['KMP算法', 'next数组', 'nextval数组', '模式串匹配'],
    syllabusIds: ['408_DS_STR_01'],
    questionTypeHint: '单选高频计算',
    order: 42,
  },
  {
    id: 'cs-ds-tree',
    title: '数据结构 · 树与二叉树专项',
    shortDesc: '二叉树五大性质、先中后序及层次遍历还原、线索二叉树、哈夫曼编码与并查集',
    domain: 'cs_408',
    subjectGroup: '数据结构',
    emoji: '🌲',
    keywords: ['二叉树性质', '遍历还原', '线索二叉树', '哈夫曼树', '并查集'],
    syllabusIds: ['408_DS_TREE_01', '408_DS_TREE_02', '408_DS_TREE_03', '408_DS_TREE_04'],
    questionTypeHint: '单选 / 算法与树形大题',
    isHot: true,
    order: 43,
  },
  {
    id: 'cs-ds-graph',
    title: '数据结构 · 图论与经典算法专项',
    shortDesc: '图的存储结构、BFS/DFS、Prim与Kruskal最小生成树、Dijkstra与Floyd最短路径、AOV拓扑与AOE关键路径',
    domain: 'cs_408',
    subjectGroup: '数据结构',
    emoji: '🕸️',
    keywords: ['邻接矩阵/表', 'BFS/DFS', '最小生成树', 'Dijkstra', '拓扑排序', '关键路径'],
    syllabusIds: ['408_DS_GRAPH_01', '408_DS_GRAPH_02'],
    questionTypeHint: '单选 / 图论综合大题',
    isHot: true,
    order: 44,
  },
  {
    id: 'cs-ds-search',
    title: '数据结构 · 查找与平衡二叉树',
    shortDesc: '折半查找、二叉排序树(BST)、AVL平衡二叉树旋转、红黑树、B树/B+树分裂合并、散列冲突处理与ASL',
    domain: 'cs_408',
    subjectGroup: '数据结构',
    emoji: '🔍',
    keywords: ['折半查找', '二叉排序树', 'AVL树', '红黑树', 'B树/B+树', '散列表ASL'],
    syllabusIds: ['408_DS_SEARCH_01', '408_DS_SEARCH_02', '408_DS_SEARCH_03'],
    questionTypeHint: '单选 / 手工建树大题',
    isHot: true,
    order: 45,
  },
  {
    id: 'cs-ds-sort',
    title: '数据结构 · 内部与外部排序专项',
    shortDesc: '直接插入/希尔、快排划分与最坏复杂度、堆排调整、二路归并、基数排序、外部排序及稳定性对比',
    domain: 'cs_408',
    subjectGroup: '数据结构',
    emoji: '📶',
    keywords: ['快速排序', '堆排序', '归并排序', '希尔排序', '外部排序', '稳定性'],
    syllabusIds: ['408_DS_SORT_01', '408_DS_SORT_02', '408_DS_SORT_03'],
    questionTypeHint: '单选 / 排序趟数分析',
    isHot: true,
    order: 46,
  },

  // ── 2. 计算机组成原理（6大章节） ──────────────────────────────
  {
    id: 'cs-co-data',
    title: '组成原理 · 数据的表示与运算专项',
    shortDesc: '数制转换、补码定点数加减与溢出、IEEE 754 浮点数规格化、大小端存储与校验码',
    domain: 'cs_408',
    subjectGroup: '计算机组成原理',
    emoji: '🔢',
    keywords: ['原反补移码', 'IEEE754浮点', '溢出判定', '大小端', '海明码/CRC', 'ALU'],
    syllabusIds: ['408_CO_SYS_01', '408_CO_DATA_01', '408_CO_DATA_02', '408_CO_DATA_03'],
    questionTypeHint: '单选 / 综合计算',
    order: 50,
  },
  {
    id: 'cs-co-memory',
    title: '组成原理 · 存储系统与主存扩展',
    shortDesc: '主存芯片字/位扩展、DRAM刷新机制、多体交叉编址流水存取与主存带宽计算',
    domain: 'cs_408',
    subjectGroup: '计算机组成原理',
    emoji: '💾',
    keywords: ['SRAM/DRAM', '主存扩展', '多体交叉', '双端口RAM', '存取周期'],
    syllabusIds: ['408_CO_MEM_03', '408_CO_MEM_04'],
    questionTypeHint: '单选 / 存储扩展大题',
    order: 51,
  },
  {
    id: 'cs-co-cache',
    title: '组成原理 · Cache 映射与虚拟存储',
    shortDesc: 'Cache 地址划分与容量开销、命中率与缺失损失、写回/写直达法、页式虚存与TLB',
    domain: 'cs_408',
    subjectGroup: '计算机组成原理',
    emoji: '⚡',
    keywords: ['直接/全/组相联', 'Cache命中率', '替换算法LRU', '写策略', 'TLB快表'],
    syllabusIds: ['408_CO_MEM_01', '408_CO_MEM_02'],
    questionTypeHint: '单选 / 43-44 计组大题',
    isHot: true,
    order: 52,
  },
  {
    id: 'cs-co-instruction',
    title: '组成原理 · 指令系统与寻址方式',
    shortDesc: '定长与扩展操作码设计、各类寻址方式有效地址计算、机器级代码栈帧与CISC/RISC',
    domain: 'cs_408',
    subjectGroup: '计算机组成原理',
    emoji: '📜',
    keywords: ['扩展操作码', '寻址方式', '有效地址EA', '机器级代码', 'CISC/RISC'],
    syllabusIds: ['408_CO_INST_01', '408_CO_INST_02'],
    questionTypeHint: '单选 / 汇编栈帧分析大题',
    order: 53,
  },
  {
    id: 'cs-co-cpu',
    title: '组成原理 · CPU 控制器与指令流水线',
    shortDesc: 'CPU数据通路、微指令格式与编码、指令流水线冒险与转发、异常中断分类与多核',
    domain: 'cs_408',
    subjectGroup: '计算机组成原理',
    emoji: '⚙️',
    keywords: ['数据通路', '微程序/硬布线', '流水线冒险', '异常中断', '结构/数据/控制冲突'],
    syllabusIds: ['408_CO_CPU_01', '408_CO_CPU_02', '408_CO_CPU_03', '408_CO_CPU_04'],
    questionTypeHint: '单选 / 数据通路与流水线大题',
    isHot: true,
    order: 54,
  },
  {
    id: 'cs-co-bus-io',
    title: '组成原理 · 总线与输入输出 I/O 系统',
    shortDesc: '总线标准与事务定时、固态硬盘SSD、中断全流程与屏蔽字设置、DMA周期挪用',
    domain: 'cs_408',
    subjectGroup: '计算机组成原理',
    emoji: '🔌',
    keywords: ['总线仲裁', '固态硬盘SSD', '中断处理', '中断屏蔽字', 'DMA传输'],
    syllabusIds: ['408_CO_IO_01', '408_CO_IO_02'],
    questionTypeHint: '单选 / 中断与DMA计算',
    order: 55,
  },

  // ── 3. 操作系统（7大章节） ───────────────────────────────────
  {
    id: 'cs-os-arch',
    title: '操作系统 · 体系结构与运行机制',
    shortDesc: '用户态/核心态转换、特权指令、系统调用传参机制、内外部中断与异常分类处理',
    domain: 'cs_408',
    subjectGroup: '操作系统',
    emoji: '🏛️',
    keywords: ['内核态与用户态', '特权指令', '系统调用', '中断与异常'],
    syllabusIds: ['408_OS_SYS_01', '408_OS_SYS_02'],
    questionTypeHint: '单选概念辨析',
    order: 60,
  },
  {
    id: 'cs-os-proc-schedule',
    title: '操作系统 · 进程线程与调度算法',
    shortDesc: '进程控制块PCB、进程状态变迁、用户/内核级线程机制、典型调度算法平均周转时间计算',
    domain: 'cs_408',
    subjectGroup: '操作系统',
    emoji: '🏃',
    keywords: ['PCB', '进程状态转换', '内核级/用户级线程', 'FCFS/SJF/RR', '周转时间'],
    syllabusIds: ['408_OS_PROC_03'],
    questionTypeHint: '单选 / 调度甘特图计算',
    order: 61,
  },
  {
    id: 'cs-os-sync-deadlock',
    title: '操作系统 · 进程同步互斥与死锁 (PV)',
    shortDesc: '临界区互斥准则、信号量机制、生产者消费者/读者写者经典模型、银行家算法安全性分析',
    domain: 'cs_408',
    subjectGroup: '操作系统',
    emoji: '🚦',
    keywords: ['信号量PV', '经典同步模型', '死锁必要条件', '银行家算法'],
    syllabusIds: ['408_OS_PROC_01', '408_OS_PROC_02'],
    questionTypeHint: '单选 / 45题 PV 算法大题',
    isHot: true,
    order: 62,
  },
  {
    id: 'cs-os-mem',
    title: '操作系统 · 内存管理与地址变换',
    shortDesc: '动态分区分配策略、基本分页与分段、多级页表访存次数与物理地址计算、TLB快表',
    domain: 'cs_408',
    subjectGroup: '操作系统',
    emoji: '🧠',
    keywords: ['连续分配', '基本分页/分段', '多级页表', '物理地址换算', '快表TLB'],
    syllabusIds: ['408_OS_MEM_02'],
    questionTypeHint: '单选 / 虚实地址变换大题',
    order: 63,
  },
  {
    id: 'cs-os-page-replace',
    title: '操作系统 · 虚拟内存与页面置换',
    shortDesc: '请求分页系统、缺页中断处理流程、OPT/FIFO/LRU/Clock页面置换算法与系统抖动',
    domain: 'cs_408',
    subjectGroup: '操作系统',
    emoji: '🔄',
    keywords: ['请求分页', '缺页异常', '页面置换OPT/LRU/Clock', '抖动与工作集'],
    syllabusIds: ['408_OS_MEM_01'],
    questionTypeHint: '单选 / 缺页次数计算',
    isHot: true,
    order: 64,
  },
  {
    id: 'cs-os-fs',
    title: '操作系统 · 文件系统与目录组织',
    shortDesc: '文件逻辑与物理结构、目录项与FCB、UNIX inode混合多级索引计算、硬链接与软链接',
    domain: 'cs_408',
    subjectGroup: '操作系统',
    emoji: '📁',
    keywords: ['inode混合索引', 'FCB', '硬链接与软链接', '空闲块管理', '目录项'],
    syllabusIds: ['408_OS_FILE_01', '408_OS_FILE_02'],
    questionTypeHint: '单选 / 46题文件系统大题',
    order: 65,
  },
  {
    id: 'cs-os-io-disk',
    title: '操作系统 · I/O 设备管理与磁盘调度',
    shortDesc: '设备独立性软件、SPOOLing技术、磁盘扇区物理结构、FCFS/SSTF/SCAN/C-SCAN寻道调度',
    domain: 'cs_408',
    subjectGroup: '操作系统',
    emoji: '💽',
    keywords: ['I/O软件层次', 'SPOOLing假脱机', '磁盘寻道', 'SCAN/C-SCAN/SSTF'],
    syllabusIds: ['408_OS_IO_01', '408_OS_IO_02', '408_OS_FILE_01'],
    questionTypeHint: '单选 / 寻道长度计算',
    order: 66,
  },

  // ── 4. 计算机网络（5大章节） ───────────────────────────────────
  {
    id: 'cs-cn-arch-phy',
    title: '计算机网络 · 体系结构与物理层',
    shortDesc: '分层参考模型与PDU、网络性能指标计算、香农公式与奈奎斯特定理、传输介质与编码',
    domain: 'cs_408',
    subjectGroup: '计算机网络',
    emoji: '📡',
    keywords: ['OSI与TCP/IP模型', '时延与带宽时延积', '奈奎斯特/香农公式', '编码与调制'],
    syllabusIds: ['408_CN_ARCH_01', '408_CN_PHY_01', '408_CN_PHY_02'],
    questionTypeHint: '单选定量计算',
    order: 70,
  },
  {
    id: 'cs-cn-link',
    title: '计算机网络 · 数据链路层与局域网',
    shortDesc: '停止等待/GBN/SR滑动窗口协议信道利用率、CSMA/CD最小帧长与CSMA/CA、MAC帧与交换机',
    domain: 'cs_408',
    subjectGroup: '计算机网络',
    emoji: '🔗',
    keywords: ['滑动窗口GBN/SR', 'CSMA/CD', 'CSMA/CA', '争用期与最小帧长', '交换机与VLAN'],
    syllabusIds: ['408_CN_LINK_01', '408_CN_LINK_02', '408_CN_LINK_03'],
    questionTypeHint: '单选 / 帧传输计算',
    order: 71,
  },
  {
    id: 'cs-cn-net',
    title: '计算机网络 · 网络层与 IP 寻址路由',
    shortDesc: 'IPv4报头与分片、CIDR子网划分与聚合、NAT技术、ARP与ICMP、RIP/OSPF/BGP路由协议',
    domain: 'cs_408',
    subjectGroup: '计算机网络',
    emoji: '🗺️',
    keywords: ['IPv4头部与分片', 'CIDR子网划分', '超网路由聚合', 'ARP/ICMP', 'RIP/OSPF/BGP'],
    syllabusIds: ['408_CN_NET_01', '408_CN_NET_02', '408_CN_NET_03'],
    questionTypeHint: '单选 / 47题路由表大题',
    isHot: true,
    order: 72,
  },
  {
    id: 'cs-cn-trans',
    title: '计算机网络 · 传输层与 TCP 可靠传输',
    shortDesc: 'UDP数据报、TCP报文格式与序号计算、连接建立与释放状态机、滑动窗口与四大拥塞控制算法',
    domain: 'cs_408',
    subjectGroup: '计算机网络',
    emoji: '🤝',
    keywords: ['UDP特点', 'TCP三次握手/四次挥手', '序号与确认号', '流量控制', '拥塞控制'],
    syllabusIds: ['408_CN_TRANS_01', '408_CN_TRANS_02'],
    questionTypeHint: '单选 / TCP拥塞与序号大题',
    isHot: true,
    order: 73,
  },
  {
    id: 'cs-cn-app',
    title: '计算机网络 · 应用层协议与网络安全',
    shortDesc: 'DNS递归与迭代查询、HTTP报文格式/状态码与持久连接、Cookie机制、FTP与电子邮件协议',
    domain: 'cs_408',
    subjectGroup: '计算机网络',
    emoji: '🛰️',
    keywords: ['DNS解析', 'HTTP/HTTPS与状态码', 'FTP/SMTP/POP3', '持久连接'],
    syllabusIds: ['408_CN_APP_01', '408_CN_APP_02'],
    questionTypeHint: '单选 / 综合应用',
    order: 74,
  },

  // ── 5. 考研政治 101（6大模块专题） ────────────────────────────
  {
    id: 'pol-my-phil',
    title: '考研政治 · 马原哲学（唯物论/辩证法/认识论/史观）',
    shortDesc: '物质意识辩证关系、对立统一三大规律、实践认识真理价值、唯物史观社会基本矛盾',
    domain: 'politics',
    subjectGroup: '马克思主义基本原理',
    emoji: '🧭',
    keywords: ['唯物论', '唯物辩证法', '认识论', '唯物史观', '矛盾'],
    syllabusIds: ['POL_MY_01', 'POL_MY_02', 'POL_MY_03', 'POL_MY_04'],
    questionTypeHint: '单选 / 多选 / 34题分析题',
    isHot: true,
    order: 80,
  },
  {
    id: 'pol-my-econ',
    title: '考研政治 · 马原政经与科社（剩余价值与垄断）',
    shortDesc: '商品二因素、劳动二重性、不变与可变资本、剩余价值率、垄断资本主义与科学社会主义',
    domain: 'politics',
    subjectGroup: '马克思主义基本原理',
    emoji: '⚖️',
    keywords: ['剩余价值', '不变资本', '可变资本', '政治经济学', '科学社会主义'],
    syllabusIds: ['POL_MY_05', 'POL_MY_06'],
    questionTypeHint: '单选 / 多选概念辨析',
    order: 81,
  },
  {
    id: 'pol-mzt',
    title: '考研政治 · 毛中特（新民主主义、三大改造与中特理论）',
    shortDesc: '毛泽东思想活的灵魂、新民主主义革命总路线、三大改造与邓小平/三个代表/科学发展观',
    domain: 'politics',
    subjectGroup: '毛泽东思想和中国特色社会主义理论体系概论',
    emoji: '🚩',
    keywords: ['毛中特', '活的灵魂', '新民主主义', '三大改造', '邓小平理论'],
    syllabusIds: ['POL_MZT_01', 'POL_MZT_02', 'POL_MZT_03'],
    questionTypeHint: '单选 / 多选',
    order: 82,
  },
  {
    id: 'pol-xi-thought',
    title: '考研政治 · 习思想（中国式现代化、高质量发展与法治）',
    shortDesc: '两个结合、中国式现代化五大特征、新质生产力、全过程人民民主、全面依法治国与大国外交',
    domain: 'politics',
    subjectGroup: '习近平新时代中国特色社会主义思想概论',
    emoji: '🌟',
    keywords: ['习思想', '两个结合', '中国式现代化', '高质量发展', '全过程人民民主'],
    syllabusIds: ['POL_XI_01', 'POL_XI_02', 'POL_XI_03', 'POL_XI_04'],
    questionTypeHint: '单选 / 多选 / 35题分析题',
    isHot: true,
    order: 83,
  },
  {
    id: 'pol-sg-history',
    title: '考研政治 · 中国近现代史纲要（重大转折与党史）',
    shortDesc: '近代救亡探索、辛亥革命、五四运动建党、遵义会议抗战、解放战争与改革开放',
    domain: 'politics',
    subjectGroup: '中国近现代史纲要',
    emoji: '📜',
    keywords: ['史纲', '五四运动', '遵义会议', '抗日战争', '十一届三中全会'],
    syllabusIds: ['POL_SG_01', 'POL_SG_02', 'POL_SG_03', 'POL_SG_04', 'POL_SG_05'],
    questionTypeHint: '单选 / 多选 / 36题史纲分析',
    isHot: true,
    order: 84,
  },
  {
    id: 'pol-sx-sz',
    title: '考研政治 · 思修法治与时政当代',
    shortDesc: '人生观理想信念、中国精神、社会主义核心价值观、宪法法治素养、年度时政与全球治理',
    domain: 'politics',
    subjectGroup: '思想道德与法治',
    emoji: '🕊️',
    keywords: ['思修', '中国精神', '核心价值观', '宪法', '时政'],
    syllabusIds: ['POL_SX_01', 'POL_SX_02', 'POL_SX_03', 'POL_SZ_01'],
    questionTypeHint: '单选 / 多选 / 37-38题分析',
    order: 85,
  },

  // ── 6. 考研英语一 / 英语二（6大题型专题） ────────────────────
  {
    id: 'eng-vocab-grammar',
    title: '考研英语 · 核心词汇熟词生义与长难句语法',
    shortDesc: '5500 大纲词汇熟词生义、语境词义辨析、三大从句、非谓语动词、虚拟语气与倒装句剖析',
    domain: 'english',
    subjectGroup: '语言知识',
    emoji: '🔤',
    keywords: ['熟词生义', '5500词', '长难句', '虚拟语气', '倒装句'],
    syllabusIds: ['ENG_VOCAB_01', 'ENG_GRAMMAR_01'],
    questionTypeHint: '基础词汇 / 长难句剖析',
    isHot: true,
    order: 90,
  },
  {
    id: 'eng-cloze',
    title: '考研英语 · 英语知识运用（完形填空）',
    shortDesc: '转折/因果/递进逻辑衔接词、原词复现、指代一致与高频动词介词固定搭配',
    domain: 'english',
    subjectGroup: '英语知识运用（完形填空）',
    emoji: '🧩',
    keywords: ['完形填空', '逻辑衔接', '固定搭配', '原词复现'],
    syllabusIds: ['ENG_CLOZE_01', 'ENG_CLOZE_02'],
    questionTypeHint: '完形 20 题（10 分）',
    order: 91,
  },
  {
    id: 'eng-read-detail',
    title: '考研英语 · 阅读理解 Part A（细节/词义/态度）',
    shortDesc: '精准回文定位与同义替换、干扰项排除、上下文词义推断、主旨例证与作者态度判别',
    domain: 'english',
    subjectGroup: '阅读理解 Part A',
    emoji: '📖',
    keywords: ['阅读理解', '细节定位', '同义替换', '词义猜测', '作者态度'],
    syllabusIds: ['ENG_READ_01', 'ENG_READ_02', 'ENG_READ_03'],
    questionTypeHint: '阅读 Part A（40 分）',
    isHot: true,
    order: 92,
  },
  {
    id: 'eng-new-type',
    title: '考研英语 · 阅读理解 Part B（新题型）',
    shortDesc: '英语一七选五/段落排序/小标题匹配，英语二多项对应与小标题对应解题方法论',
    domain: 'english',
    subjectGroup: '阅读理解 Part B（新题型）',
    emoji: '🔀',
    keywords: ['新题型', '七选五', '段落排序', '多项对应', '小标题'],
    syllabusIds: ['ENG_NEW_01', 'ENG_NEW_02'],
    questionTypeHint: '新题型 5 题（10 分）',
    order: 93,
  },
  {
    id: 'eng-translation',
    title: '考研英语 · 阅读理解 Part C（英译汉）',
    shortDesc: '英语一 5 句划线长难句拆分重组（10分），英语二约 150 词短文整段语篇连贯汉译（15分）',
    domain: 'english',
    subjectGroup: '阅读理解 Part C（英译汉）',
    emoji: '🌐',
    keywords: ['英译汉', '长难句翻译', '整段翻译', '定语从句翻译'],
    syllabusIds: ['ENG_TRANS_01', 'ENG_TRANS_02'],
    questionTypeHint: '英一 10 分 / 英二 15 分',
    order: 94,
  },
  {
    id: 'eng-writing',
    title: '考研英语 · 写作 Part A & B（应用文/图画/图表）',
    shortDesc: '应用文书信通知格式与功能句（10分）、英语一图画三段论（20分）、英语二图表数据描述（15分）',
    domain: 'english',
    subjectGroup: '写作',
    emoji: '✍️',
    keywords: ['小作文', '应用文', '图画作文', '图表作文'],
    syllabusIds: ['ENG_WRITING_01', 'ENG_WRITING_02', 'ENG_WRITING_03'],
    questionTypeHint: '小作文 10 分 + 大作文 20/15 分',
    order: 95,
  },
]

/**
 * 精准识别一道题属于哪个细粒度专项
 */
export function classifyQuestionTopicId(q: ActiveQuizQuestion): string | null {
  if (q.syllabusId) {
    const bySyllabus = PRESET_TOPIC_DEFS.find(def => def.syllabusIds?.includes(q.syllabusId!))
    if (bySyllabus) return bySyllabus.id
  }

  const ch = (q.chapter || '').trim()
  const tagsAndPoints = [...(q.tags || []), ...(q.keyPoints || [])].join(' ')
  const stem = q.question || ''
  const primaryText = `${ch} ${tagsAndPoints} ${stem}`
  const fallbackText = `${primaryText} ${(q.explanation || '').slice(0, 120)}`

  // ── 1. 考研数学 ───────────────────────────────────────────────
  if (q.domain === 'math' || ['高等数学', '线性代数', '概率论与数理统计'].includes(q.subject)) {
    const sub = q.subject || ''
    // 剔除泛学科名称“概率论与数理统计”，避免“统计”二字误吸全部概率题
    const cleanCh = ch.replace(/概率论与数理统计/g, '').trim()
    const cleanTags = [...(q.tags || []), ...(q.keyPoints || [])]
      .filter(t => !/^概率论与数理统计$/.test(String(t).trim()))
      .join(' ')
    const probPrimaryText = `${cleanCh} ${cleanTags} ${stem}`

    // 1A. 线性代数（7 大细粒度专项）
    if (
      sub === '线性代数' ||
      /行列式|伴随矩阵|线性相关|线性无关|基础解系|特征值|特征向量|相似对角|实对称|二次型|正定|惯性指数|施密特/.test(
        `${ch} ${tagsAndPoints}`
      )
    ) {
      if (/二次型|惯性指数|正定|标准形|规范形|合同/.test(primaryText)) {
        return 'math-la-quadratic'
      }
      if (/实对称|施密特正交|正交矩阵|正交相似|正交对角/.test(primaryText)) {
        return 'math-la-sym-ortho'
      }
      if (/特征值|特征向量|相似|对角化/.test(primaryText)) {
        return 'math-la-eigen'
      }
      if (/方程组|基础解系|齐次|非齐次|同解|公共解|Ax\s*=\s*0|Ax\s*=\s*b/i.test(primaryText)) {
        return 'math-la-vec-eq'
      }
      if (/线性相关|线性无关|线性表示|线性表出|极大无关|向量组|向量空间|基变换|维数/.test(primaryText)) {
        return 'math-la-vec-rel'
      }
      if (/伴随矩阵|逆矩阵|初等矩阵|初等变换|分块矩阵|矩阵的秩|r\(A\)/i.test(primaryText)) {
        return 'math-la-matrix-rank'
      }
      return 'math-la-det-matrix'
    }

    // 1B. 概率论与数理统计（5 大细粒度专项）
    if (
      sub === '概率论与数理统计' ||
      /随机事件|条件概率|全概率|贝叶斯|随机变量|分布函数|边缘分布|期望|方差|协方差|卡方|最大似然|矩估计|中心极限定理|大数定律|抽样分布/.test(`${ch} ${tagsAndPoints}`)
    ) {
      if (/数理统计|抽样分布|卡方|\\chi\^2|t分布|F分布|矩估计|最大似然|似然估计|无偏|置信区间|假设检验|总体均值|样本方差/.test(probPrimaryText)) {
        return 'math-prob-stat'
      }
      if (/数字特征|期望|方差|协方差|相关系数|不相关|切比雪夫|大数定律|中心极限定理|E\(|D\(|Cov/.test(probPrimaryText)) {
        return 'math-prob-num'
      }
      if (/二维|多维|联合分布|联合密度|边缘分布|边缘密度|条件密度|Z\s*=\s*X\s*\+\s*Y|卷积|max|min/i.test(probPrimaryText)) {
        return 'math-prob-2d'
      }
      if (/随机事件|样本空间|条件概率|全概率|贝叶斯|独立事件|伯努利概型|古典概型|几何概型/.test(probPrimaryText)) {
        return 'math-prob-event'
      }
      return 'math-prob-dist'
    }

    // 1C. 高等数学（17 大细粒度专项）
    // ① 曲面积分 / 高斯 / 斯托克斯（优先于曲线积分拆分）
    if (
      /曲面积分|第一类曲面|第二类曲面|对面积|对坐标的曲面|高斯公式|斯托克斯|stokes|通量|散度|旋度|\\iint_\\Sigma|\\iint_S|dydz|dzdx/i.test(
        primaryText
      ) ||
      /曲面积分|高斯公式|斯托克斯/.test(fallbackText)
    ) {
      return 'math-calc-line-surface'
    }

    // ② 曲线积分 / 格林公式
    if (
      /曲线积分|线面积分|第一类曲线|第二类曲线|对弧长|对坐标的曲线|格林公式|路径无关|环量|\\oint|\\int_L/i.test(
        primaryText
      ) ||
      /曲线积分|格林公式/.test(fallbackText)
    ) {
      return 'math-calc-curve-int'
    }

    // ③ 常微分方程（高阶常系数/欧拉/差分 vs 一阶/可降阶）
    if (
      /微分方程/.test(ch) ||
      /微分方程|通解|特解|特征方程|欧拉方程|伯努利|可分离变量|齐次线性|非齐次线性|差分方程/.test(primaryText) ||
      (/y''|y'''|\\frac\{d\^2y\}|y\s*y''/.test(stem) && !/切平面|法线|曲率|极值|拐点/.test(stem))
    ) {
      if (/二阶|高阶|特征方程|欧拉方程|差分方程|非齐次线性|特解形式|y''|y'''|\\frac\{d\^2y\}/.test(primaryText)) {
        return 'math-calc-ode-higher'
      }
      return 'math-calc-ode'
    }

    // ④ 无穷级数（常数项敛散 vs 幂级数/傅里叶）
    if (
      /级数/.test(ch) ||
      /级数|收敛域|收敛半径|阿贝尔|莱布尼茨|比值判别|根值判别|傅里叶|幂级数|交错级数|\\sum_\{?[nk]=/.test(primaryText)
    ) {
      if (/幂级数|收敛半径|收敛域|阿贝尔|逐项求导|逐项积分|傅里叶|麦克劳林|泰勒级数|求和函数/.test(primaryText)) {
        return 'math-calc-series'
      }
      return 'math-calc-series-const'
    }

    // ⑤ 重积分（三重积分 vs 二重积分）
    if (
      /重积分|二重积分|三重积分|多元函数积分/.test(ch) ||
      /二重积分|三重积分|重积分|极坐标积分|换序|交换积分次序|柱面坐标|球面坐标|形心|质心|转动惯量|\\iiint|\\iint(?![_\\]?[\\SigmaS])/.test(
        primaryText
      )
    ) {
      if (/三重积分|柱面坐标|球面坐标|形心|质心|转动惯量|\\iiint/.test(primaryText)) {
        return 'math-calc-triple-int'
      }
      return 'math-calc-multi-int'
    }

    // ⑥ 多元函数微分与空间解析几何（拆分：极值/空间几何/偏导全微分）
    if (
      /多元函数微分|空间解析几何|向量代数/.test(ch) ||
      /偏导|全微分|方向导数|梯度|隐函数求导|条件极值|拉格朗日乘数|切平面|法线|旋转曲面|投影柱面|二元函数|\\frac\{\\partial/.test(
        primaryText
      )
    ) {
      if (/极值|最值|拉格朗日乘数|条件极值/.test(primaryText)) {
        return 'math-calc-multi-extrema'
      }
      if (/空间|向量|切平面|法线|方向导数|梯度|旋转曲面|投影柱面|直线的方向向量/.test(primaryText)) {
        return 'math-calc-vec-geom'
      }
      return 'math-calc-multi-diff'
    }

    // ⑦ 极限、无穷小与连续间断（拆分：连续间断渐近线 / 数列极限 / 函数极限）
    const isExplicitLimitChapter = /极限|函数与连续|连续与间断/.test(ch)
    const tagStr = (q.tags || []).join(' ')
    const hasExplicitLimitTag = /极限|间断点|无穷小|无穷大|渐近线|连续性/.test(`${ch} ${tagStr}`)
    const isExplicitDerivOrIntChapter = /导数|微分中值|一元函数微分|一元函数积分|定积分|不定积分/.test(ch)

    if (
      isExplicitLimitChapter ||
      hasExplicitLimitTag ||
      (!isExplicitDerivOrIntChapter && /极限|无穷小|无穷大|间断点|渐近线|洛必达|泰勒|夹逼|单调有界|\\lim_/.test(primaryText))
    ) {
      if (/连续|间断点|渐近线|零点定理|介值定理/.test(primaryText)) {
        return 'math-calc-continuity'
      }
      if (/数列|递推|单调有界|夹逼|x_n|a_n|n\\to\\infty/i.test(primaryText)) {
        return 'math-calc-limit-seq'
      }
      return 'math-calc-limit'
    }

    // ⑧ 一元积分学（拆分：反常积分与几何物理应用 vs 不定/定积分计算）
    const isExplicitSingleDiffChapter = /导数|微分中值|一元函数微分/.test(ch)
    if (
      /一元函数积分|定积分|不定积分|反常积分/.test(ch) ||
      /定积分|不定积分|反常积分|广义积分|旋转体体积|平面图形面积|弧长/.test(
        primaryText
      ) ||
      (!isExplicitSingleDiffChapter && (/变上限积分|分部积分|换元积分/.test(primaryText) || /\\int[_^]/.test(stem)))
    ) {
      if (/反常积分|广义积分|瑕积分|旋转体体积|平面图形面积|弧长|形心|变力做功/.test(primaryText)) {
        return 'math-calc-int-app'
      }
      return 'math-calc-single-int'
    }

    // ⑨ 一元导数、中值定理与几何应用（拆分：中值定理证明 / 极值拐点曲率应用 / 导数定义与求导）
    if (
      isExplicitSingleDiffChapter ||
      /导数|可导|高阶导数|罗尔|拉格朗日|柯西|中值定理|极大值|极小值|拐点|凹凸|曲率|渐近|单调/.test(primaryText)
    ) {
      if (/罗尔|拉格朗日|柯西|中值定理|证明/.test(primaryText)) {
        return 'math-calc-mvt'
      }
      if (/极值|拐点|凹凸|曲率|单调区间|切线|法线/.test(primaryText)) {
        return 'math-calc-diff-app'
      }
      return 'math-calc-single-diff'
    }

    if (/\\lim/.test(fallbackText)) return 'math-calc-limit'
    if (sub === '高等数学') return 'math-calc-single-diff'
  }

  // ── 2. 408 计算机综合（细分 25 大考纲章节知识点专项） ─────────────────
  if (q.domain === 'cs_408' || ['数据结构', '计算机组成原理', '操作系统', '计算机网络'].includes(q.subject)) {
    const sub = q.subject
    const text = (primaryText + ' ' + (q.explanation || '').slice(0, 80)).toLowerCase()

    // 2A. 数据结构
    if (sub === '数据结构' || /数据结构|二叉树|kmp|排序|散列表|栈|队列|链表|dijkstra|prim|kruskal|avl/i.test(`${ch} ${tagsAndPoints}`)) {
      // ① 图论与经典算法
      if (/图|邻接|拓扑|关键路径|aoe|aov|dijkstra|floyd|prim|kruskal|生成树|连通|无向图|有向图|完全图|度数|路径长度/.test(text)) {
        return 'cs-ds-graph'
      }
      // ② 内部与外部排序算法
      if (/排序|快排|快速排序|堆排|堆排序|大顶堆|小顶堆|希尔|归并|二路归并|冒泡|基数排序|外部排序|稳定性|最坏情况.*时间复杂度/.test(text)) {
        return 'cs-ds-sort'
      }
      // ③ 查找与散列表
      if (/查找|折半|二分|asl|平均查找长度|二叉排序树|bst|avl|平衡二叉树|红黑树|b树|b\+树|散列|哈希|装填因子|冲突/.test(text)) {
        return 'cs-ds-search'
      }
      // ④ 树与二叉树
      if (/树|二叉树|满二叉树|完全二叉树|线索|后序|先序|前序|中序|层次遍历|哈夫曼|wpl|带权路径|并查集|森林/.test(text)) {
        return 'cs-ds-tree'
      }
      // ⑤ 串与 KMP 模式匹配
      if (/kmp|next数组|nextval|模式串|字符串匹配|模式匹配|子串/.test(text)) {
        return 'cs-ds-string'
      }
      // ⑥ 栈、队列与数组矩阵
      if (/栈|队列|循环队列|出栈|入栈|卡特兰|后缀表达式|前缀表达式|中缀|表达式求值|递归|斐波那契|对称矩阵|稀疏矩阵|双端队列/.test(text)) {
        return 'cs-ds-stack-queue'
      }
      // ⑦ 线性表（顺序表与链表）
      return 'cs-ds-linear'
    }

    // 2B. 计算机组成原理
    if (sub === '计算机组成原理' || /组成原理|计组|cache|ieee|补码|流水线|risc|dma|总线|寻址/i.test(`${ch} ${tagsAndPoints}`)) {
      // ① Cache 映射与虚拟存储
      if (/cache|高速缓存|命中率|组相联|直接映射|全相联|写回|写直达|脏位|有效位|替换算法|lru|缺失损失/.test(text)) {
        return 'cs-co-cache'
      }
      // ② 存储系统与主存扩展
      if (/主存|存储器|sram|dram|多体交叉|芯片扩展|位扩展|字扩展|刷新|带宽|存取周期|双端口/.test(text)) {
        return 'cs-co-memory'
      }
      // ③ 数据的表示与运算
      if (/ieee|浮点|补码|原码|反码|移码|溢出|大端|小端|海明|crc|校验|alu|加法器|乘法|除法|数制|定点|规格化/.test(text)) {
        return 'cs-co-data'
      }
      // ④ 指令系统与寻址方式
      if (/指令|寻址|操作码|risc|cisc|操作数|有效地址|ea\b|扩展操作码/.test(text)) {
        return 'cs-co-instruction'
      }
      // ⑤ 总线与输入输出 I/O 系统
      if (/总线|仲裁|中断|dma|i\/o|接口|通道|统一编址|独立编址|周期挪用|屏蔽字/.test(text)) {
        return 'cs-co-bus-io'
      }
      // ⑥ CPU 控制器与指令流水线
      return 'cs-co-cpu'
    }

    // 2C. 操作系统
    if (sub === '操作系统' || /操作系统|进程|信号量|pv操作|死锁|页面置换|inode|磁盘|分页/i.test(`${ch} ${tagsAndPoints}`)) {
      // ① 虚拟内存与页面置换
      if (/虚拟内存|置换|缺页|page|lru|clock|opt|fifo|抖动|工作集|请求分页/.test(text)) {
        return 'cs-os-page-replace'
      }
      // ② 内存管理与地址变换
      if (/分页|分段|段页式|页表|多级页表|tlb|物理地址|逻辑地址|内存分配|动态分区/.test(text)) {
        return 'cs-os-mem'
      }
      // ③ 进程同步互斥与死锁 (PV)
      if (/pv|信号量|互斥|同步|临界区|死锁|银行家|管程|哲学家|生产者|读者/.test(text)) {
        return 'cs-os-sync-deadlock'
      }
      // ④ 文件系统与目录组织
      if (/文件|inode|fcb|目录|硬链接|软链接|索引|成组链接|空闲块/.test(text)) {
        return 'cs-os-fs'
      }
      // ⑤ I/O 设备管理与磁盘调度
      if (/磁盘|磁道|寻道|scan|c-scan|sstf|spooling|设备|缓冲区|i\/o调度/.test(text)) {
        return 'cs-os-io-disk'
      }
      // ⑥ 进程线程与调度算法
      if (/调度|周转时间|fcfs|sjf|rr|优先级|进程状态|pcb|线程|用户级线程/.test(text)) {
        return 'cs-os-proc-schedule'
      }
      // ⑦ 体系结构与运行机制
      return 'cs-os-arch'
    }

    // 2D. 计算机网络
    if (sub === '计算机网络' || /计算机网络|tcp|udp|ipv4|cidr|csma|路由|dns|http|滑动窗口/i.test(`${ch} ${tagsAndPoints}`)) {
      // ① 应用层协议与网络安全
      if (/dns|http|https|smtp|pop3|ftp|dhcp|应用层|url|cookie|加密|非对称|对称加密/.test(text)) {
        return 'cs-cn-app'
      }
      // ② 传输层与 TCP 可靠传输
      if (/tcp|udp|三次握手|四次挥手|拥塞控制|慢开始|拥塞避免|快重传|快恢复|滑动窗口|流量控制|序号|确认号/.test(text)) {
        return 'cs-cn-trans'
      }
      // ③ 网络层与 IP 寻址路由
      if (/ip|ipv4|ipv6|cidr|子网|超网|路由|rip|ospf|bgp|arp|icmp|nat|路由器|转发表/.test(text)) {
        return 'cs-cn-net'
      }
      // ④ 数据链路层与局域网
      if (/链路|以太网|csma|mac|交换机|vlan|帧|gbn|sr|差错|crc|停止等待/.test(text)) {
        return 'cs-cn-link'
      }
      // ⑤ 体系结构与物理层
      return 'cs-cn-arch-phy'
    }
  }

  // ── 3. 考研政治 101 ────────────────────────────────────────────
  if (
    q.domain === 'politics' ||
    ['马克思主义基本原理', '毛泽东思想和中国特色社会主义理论体系概论', '习近平新时代中国特色社会主义思想概论', '中国近现代史纲要', '思想道德与法治', '形势与政策以及当代世界经济与政治'].includes(q.subject)
  ) {
    const sub = q.subject || ''
    if (sub === '马克思主义基本原理' || /马原|唯物论|辩证法|认识论|剩余价值|商品二因素/.test(primaryText)) {
      if (/剩余价值|不变资本|可变资本|商品二因素|劳动二重性|政治经济学|垄断资本主义|科学社会主义/.test(primaryText)) {
        return 'pol-my-econ'
      }
      return 'pol-my-phil'
    }
    if (sub === '习近平新时代中国特色社会主义思想概论' || /习思想|两个结合|中国式现代化|高质量发展|新质生产力|全过程人民民主/.test(primaryText)) {
      return 'pol-xi-thought'
    }
    if (sub === '毛泽东思想和中国特色社会主义理论体系概论' || /毛中特|活的灵魂|新民主主义|三大改造|邓小平理论|三个代表|科学发展观/.test(primaryText)) {
      return 'pol-mzt'
    }
    if (sub === '中国近现代史纲要' || /史纲|五四运动|遵义会议|辛亥革命|抗日战争|十一届三中全会|解放战争/.test(primaryText)) {
      return 'pol-sg-history'
    }
    return 'pol-sx-sz'
  }

  // ── 4. 考研英语（一/二） ──────────────────────────────────────
  if (
    q.domain === 'english' ||
    ['语言知识', '英语知识运用（完形填空）', '阅读理解 Part A', '阅读理解 Part B（新题型）', '阅读理解 Part C（英译汉）', '写作'].includes(q.subject)
  ) {
    const sub = q.subject || ''
    if (sub === '英语知识运用（完形填空）' || /完形/.test(primaryText)) return 'eng-cloze'
    if (sub === '阅读理解 Part B（新题型）' || /新题型|七选五|段落排序|多项对应|小标题对应/.test(primaryText)) return 'eng-new-type'
    if (sub === '阅读理解 Part C（英译汉）' || /翻译|英译汉|划线句|整段翻译/.test(primaryText)) return 'eng-translation'
    if (sub === '写作' || /写作|小作文|大作文|应用文|图画作文|图表作文/.test(primaryText)) return 'eng-writing'
    if (sub === '语言知识' || /熟词生义|5500词|长难句|虚拟语气|倒装/.test(primaryText)) return 'eng-vocab-grammar'
    return 'eng-read-detail'
  }

  return null
}

/** 根据官方考纲节点 ID 反查关联的题型专题定义 */
export function getTopicDefsBySyllabusId(syllabusId: string): TopicCategoryDef[] {
  if (!syllabusId) return []
  return PRESET_TOPIC_DEFS.filter(def => def.syllabusIds?.includes(syllabusId))
}

/** 根据题型专题 ID 获取关联的官方考纲节点 ID 列表 */
export function resolveTopicSyllabusIds(topicId: string): string[] {
  const def = PRESET_TOPIC_DEFS.find(d => d.id === topicId)
  return def?.syllabusIds ? [...def.syllabusIds] : []
}

/**
 * 构建所有「题型归纳专项」，兼容内置真题/模拟题与用户导入题（保证一道不漏）
 */
export function buildPopulatedTopicCategories(
  pool: ActiveQuizQuestion[],
  mathCategory: MathCategory | 'all' = 'all'
): PopulatedTopicCategory[] {
  const isPureStaticPool = cachedStaticBase !== null && pool === cachedStaticBase.list
  if (isPureStaticPool) {
    const hit = cachedStaticTopicsByMathScope.get(mathCategory)
    if (hit) return hit
  }

  const buckets = new Map<string, ActiveQuizQuestion[]>()
  const dynamicDefs = new Map<string, TopicCategoryDef>()

  const filteredPool = pool.filter(q => {
    if (q.domain === 'math' && mathCategory !== 'all') {
      if (q.scope && !q.scope.includes(mathCategory)) return false
    }
    return true
  })

  for (const q of filteredPool) {
    let topicId = q._cachedTopicId !== undefined ? q._cachedTopicId : classifyQuestionTopicId(q)
    if (q._cachedTopicId === undefined) {
      q._cachedTopicId = topicId
    }
    if (!topicId) {
      const subName = (q.subject || '综合专业课').trim()
      const chName = (q.chapter || '综合练习').trim()
      topicId = `custom-${q.domain || 'general'}-${subName}-${chName}`
      if (!dynamicDefs.has(topicId)) {
        const emoji =
          q.domain === 'english' ? '📖' :
          q.domain === 'politics' ? '🏛️' :
          q.domain === 'math' ? '📐' :
          q.domain === 'cs_408' ? '🖥️' : '📚'
        dynamicDefs.set(topicId, {
          id: topicId,
          title: chName && chName !== subName ? `${subName} · ${chName}专项` : `${subName}专项`,
          shortDesc: `汇总「${subName} / ${chName}」方向全部导入与归档习题`,
          domain: q.domain || 'general',
          subjectGroup: subName,
          emoji,
          keywords: Array.from(new Set([subName, chName, ...(q.tags || []).slice(0, 2)])).slice(0, 4),
          order: 200,
        })
      }
    }

    const list = buckets.get(topicId) || []
    list.push(q)
    buckets.set(topicId, list)
  }

  const allDefs: TopicCategoryDef[] = [...PRESET_TOPIC_DEFS, ...Array.from(dynamicDefs.values())]
  const result: PopulatedTopicCategory[] = []

  for (const def of allDefs) {
    const qs = buckets.get(def.id) || []
    if (qs.length === 0) continue

    let realCount = 0
    let choiceCount = 0
    let blankCount = 0
    let analysisCount = 0
    let mockCount = 0
    let customCount = 0
    let builtinCount = 0
    let yearMin: number | undefined
    let yearMax: number | undefined
    let recent5YearsRealCount = 0
    const kpFreq = new Map<string, number>()

    for (const q of qs) {
      if (q.type === 'choice' || q.type === 'multiple') choiceCount++
      else if (q.type === 'blank') blankCount++
      else if (q.type === 'analysis') analysisCount++

      if (q.isCustom || q.sourceKind === 'custom') customCount++
      else if (q.sourceKind === 'real') realCount++
      else if (q.sourceKind === 'mock') mockCount++
      else builtinCount++

      if (q.sourceKind === 'real') {
        const yr = extractQuestionYear(q)
        if (yr) {
          if (yearMin === undefined || yr < yearMin) yearMin = yr
          if (yearMax === undefined || yr > yearMax) yearMax = yr
          if (yr >= 2022) recent5YearsRealCount++
        }
        for (const rawKp of q.keyPoints || []) {
          const kp = String(rawKp || '').trim()
          if (isUsefulTopicKeyPoint(kp, def.subjectGroup)) {
            kpFreq.set(kp, (kpFreq.get(kp) || 0) + 1)
          }
        }
      }
    }

    const topKeyPoints = Array.from(kpFreq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([kp]) => kp)

    result.push({
      ...def,
      questions: qs,
      totalCount: qs.length,
      choiceCount,
      blankCount,
      analysisCount,
      realCount,
      mockCount,
      customCount,
      builtinCount,
      hasImported: customCount > 0,
      yearMin,
      yearMax,
      recent5YearsRealCount,
      topKeyPoints,
    })
  }

  const sorted = [...result].sort((a, b) => a.order - b.order || b.totalCount - a.totalCount)
  if (isPureStaticPool) {
    cachedStaticTopicsByMathScope.set(mathCategory, sorted)
  }
  return sorted
}

// ── 408 章节知识点模块定义与辅助选择器 ──────────────────────────────

export interface CsChapterModuleItem {
  id: string
  subject: CsSubject
  title: string
  shortTitle: string
  emoji: string
  keywords: string[]
  isHot?: boolean
  order: number
}

export const CS_CHAPTER_MODULES: CsChapterModuleItem[] = [
  // 数据结构
  { id: 'cs-ds-linear', subject: '数据结构', title: '数据结构 · 线性表（顺序表与链表）', shortTitle: '线性表', emoji: '🔗', keywords: ['顺序表', '单链表', '双向链表', '循环链表'], isHot: true, order: 40 },
  { id: 'cs-ds-stack-queue', subject: '数据结构', title: '数据结构 · 栈、队列与数组矩阵', shortTitle: '栈与队列', emoji: '📦', keywords: ['出栈序列', '循环队列', '栈模拟队列', '矩阵压缩'], isHot: true, order: 41 },
  { id: 'cs-ds-string', subject: '数据结构', title: '数据结构 · 串与 KMP 模式匹配', shortTitle: '串与KMP', emoji: '🔤', keywords: ['KMP算法', 'next数组', '模式串匹配'], order: 42 },
  { id: 'cs-ds-tree', subject: '数据结构', title: '数据结构 · 树与二叉树专项', shortTitle: '树与二叉树', emoji: '🌲', keywords: ['二叉树遍历', '线索树', '哈夫曼树', '并查集'], isHot: true, order: 43 },
  { id: 'cs-ds-graph', subject: '数据结构', title: '数据结构 · 图论与经典算法专项', shortTitle: '图论算法', emoji: '🕸️', keywords: ['邻接表/矩阵', '最小生成树', 'Dijkstra', '拓扑排序'], isHot: true, order: 44 },
  { id: 'cs-ds-search', subject: '数据结构', title: '数据结构 · 查找与平衡二叉树', shortTitle: '查找算法', emoji: '🔍', keywords: ['折半查找', '二叉排序树', 'AVL树', '散列ASL'], isHot: true, order: 45 },
  { id: 'cs-ds-sort', subject: '数据结构', title: '数据结构 · 内部与外部排序专项', shortTitle: '排序算法', emoji: '📶', keywords: ['快速排序', '堆排序', '归并排序', '稳定性'], isHot: true, order: 46 },

  // 计算机组成原理
  { id: 'cs-co-data', subject: '计算机组成原理', title: '组成原理 · 数据的表示与运算专项', shortTitle: '数据表示与运算', emoji: '🔢', keywords: ['原反补移码', 'IEEE754浮点', '溢出判定', '校验码'], order: 50 },
  { id: 'cs-co-memory', subject: '计算机组成原理', title: '组成原理 · 存储系统与主存扩展', shortTitle: '存储系统与主存', emoji: '💾', keywords: ['主存芯片扩展', 'DRAM刷新', '多体交叉'], order: 51 },
  { id: 'cs-co-cache', subject: '计算机组成原理', title: '组成原理 · Cache 映射与虚拟存储', shortTitle: 'Cache与虚存', emoji: '⚡', keywords: ['组相联/全相联', 'Cache命中率', '替换LRU', 'TLB快表'], isHot: true, order: 52 },
  { id: 'cs-co-instruction', subject: '计算机组成原理', title: '组成原理 · 指令系统与寻址方式', shortTitle: '指令系统', emoji: '📜', keywords: ['寻址方式', '扩展操作码', 'CISC/RISC'], order: 53 },
  { id: 'cs-co-cpu', subject: '计算机组成原理', title: '组成原理 · CPU 控制器与指令流水线', shortTitle: 'CPU与流水线', emoji: '⚙️', keywords: ['数据通路', '微程序/硬布线', '流水线冲突冒险'], isHot: true, order: 54 },
  { id: 'cs-co-bus-io', subject: '计算机组成原理', title: '组成原理 · 总线与输入输出 I/O 系统', shortTitle: '总线与I/O', emoji: '🔌', keywords: ['总线仲裁', '统一/独立编址', '中断', 'DMA'], order: 55 },

  // 操作系统
  { id: 'cs-os-arch', subject: '操作系统', title: '操作系统 · 体系结构与运行机制', shortTitle: '体系结构', emoji: '🏛️', keywords: ['内核态与用户态', '特权指令', '系统调用', '中断异常'], order: 60 },
  { id: 'cs-os-proc-schedule', subject: '操作系统', title: '操作系统 · 进程线程与调度算法', shortTitle: '进程与调度', emoji: '🏃', keywords: ['PCB', '进程状态', 'FCFS/SJF/RR', '平均周转时间'], order: 61 },
  { id: 'cs-os-sync-deadlock', subject: '操作系统', title: '操作系统 · 进程同步互斥与死锁 (PV)', shortTitle: '同步互斥与死锁', emoji: '🚦', keywords: ['信号量PV', '经典同步模型', '银行家算法'], isHot: true, order: 62 },
  { id: 'cs-os-mem', subject: '操作系统', title: '操作系统 · 内存管理与地址变换', shortTitle: '内存管理', emoji: '🧠', keywords: ['基本分页/分段', '多级页表', '物理地址换算', '快表TLB'], order: 63 },
  { id: 'cs-os-page-replace', subject: '操作系统', title: '操作系统 · 虚拟内存与页面置换', shortTitle: '虚拟内存置换', emoji: '🔄', keywords: ['请求分页', '缺页异常', 'OPT/LRU/Clock置换'], isHot: true, order: 64 },
  { id: 'cs-os-fs', subject: '操作系统', title: '操作系统 · 文件系统与目录组织', shortTitle: '文件系统', emoji: '📁', keywords: ['inode混合索引', 'FCB', '硬链接与软链接', '空闲块'], order: 65 },
  { id: 'cs-os-io-disk', subject: '操作系统', title: '操作系统 · I/O 设备管理与磁盘调度', shortTitle: 'I/O与磁盘管理', emoji: '💽', keywords: ['SPOOLing', '磁盘扇区', 'SCAN/C-SCAN寻道调度'], order: 66 },

  // 计算机网络
  { id: 'cs-cn-arch-phy', subject: '计算机网络', title: '计算机网络 · 体系结构与物理层', shortTitle: '体系结构与物理层', emoji: '📡', keywords: ['OSI/TCP-IP模型', '奈奎斯特/香农公式', '时延计算'], order: 70 },
  { id: 'cs-cn-link', subject: '计算机网络', title: '计算机网络 · 数据链路层与局域网', shortTitle: '数据链路层', emoji: '🔗', keywords: ['滑动窗口GBN/SR', 'CSMA/CD最小帧长', '交换机与VLAN'], order: 71 },
  { id: 'cs-cn-net', subject: '计算机网络', title: '计算机网络 · 网络层与 IP 寻址路由', shortTitle: '网络层与IP', emoji: '🗺️', keywords: ['IPv4与分片', 'CIDR子网划分', '超网聚合', 'RIP/OSPF/BGP'], isHot: true, order: 72 },
  { id: 'cs-cn-trans', subject: '计算机网络', title: '计算机网络 · 传输层与 TCP 可靠传输', shortTitle: '传输层与TCP', emoji: '🤝', keywords: ['UDP特点', 'TCP三次握手', '拥塞控制四大算法'], isHot: true, order: 73 },
  { id: 'cs-cn-app', subject: '计算机网络', title: '计算机网络 · 应用层协议与网络安全', shortTitle: '应用层与安全', emoji: '🛰️', keywords: ['DNS解析', 'HTTP/HTTPS与状态码', 'FTP/DHCP', '对称加密'], order: 74 },
]

export function getCsChapterModules(subject?: CsSubject | string): CsChapterModuleItem[] {
  if (!subject || subject === 'all') return CS_CHAPTER_MODULES
  return CS_CHAPTER_MODULES.filter(m => m.subject === subject)
}

/**
 * 举一反三：基于核心考点（keyPoints）、题型专项与章节，从全库中串联跨年份同源历年真题
 */
export function findRelatedRealQuestions(
  current: ActiveQuizQuestion,
  pool: ActiveQuizQuestion[],
  limit = 4
): RelatedQuestionMatch[] {
  if (!current || !pool || pool.length === 0) return []

  const curFp = questionFingerprint(current.question)
  const curTopicId = current._cachedTopicId !== undefined ? current._cachedTopicId : classifyQuestionTopicId(current)
  const curYear = extractQuestionYear(current)
  const curKps = (current.keyPoints || [])
    .map(k => String(k || '').trim())
    .filter(k => k.length >= 2 && !/^\d{4}|真题$|核心考点综合|填空题核心突破/.test(k))
  const curChapter = (current.chapter || '').trim()

  const candidates: RelatedQuestionMatch[] = []

  for (const item of pool) {
    if (item.id === current.id) continue
    if (item.domain !== current.domain || item.subject !== current.subject) continue
    if (curFp.length >= 14 && questionFingerprint(item.question) === curFp) continue

    const itemTopicId = item._cachedTopicId !== undefined ? item._cachedTopicId : classifyQuestionTopicId(item)
    const itemYear = extractQuestionYear(item)
    const itemKps = (item.keyPoints || []).map(k => String(k || '').trim()).filter(k => k.length >= 2)

    const sharedKeyPoints: string[] = []
    for (const ck of curKps) {
      const ckLow = ck.toLowerCase()
      const hit = itemKps.find(ik => {
        const ikLow = ik.toLowerCase()
        return ikLow === ckLow || (ckLow.length >= 3 && (ikLow.includes(ckLow) || ckLow.includes(ikLow)))
      })
      if (hit) sharedKeyPoints.push(ck)
    }

    const sameTopic = Boolean(curTopicId && itemTopicId && curTopicId === itemTopicId)
    const sameChapter = Boolean(
      curChapter &&
      item.chapter &&
      curChapter !== '核心考点综合' &&
      (item.chapter.includes(curChapter) || curChapter.includes(item.chapter))
    )

    let score = 0
    if (item.sourceKind === 'real') score += 20
    score += sharedKeyPoints.length * 40
    if (sameTopic) score += 25
    if (sameChapter) score += 15
    if (curYear && itemYear && curYear !== itemYear) score += 10

    if (score < 45) continue

    const topicTitle = curTopicId
      ? PRESET_TOPIC_DEFS.find(d => d.id === curTopicId)?.title.replace(/专项.*$/, '').trim()
      : ''

    let relationReason = '同专题高频真题'
    if (sharedKeyPoints.length > 0) {
      relationReason = `同考「${sharedKeyPoints[0]}」`
    } else if (sameChapter && item.chapter) {
      relationReason = `同属「${item.chapter.split('·').pop() || item.chapter}」`
    } else if (topicTitle) {
      relationReason = `同属「${topicTitle}」`
    }

    candidates.push({
      question: item,
      score,
      year: itemYear,
      sharedKeyPoints,
      relationReason,
    })
  }

  candidates.sort((a, b) => b.score - a.score || (b.year || 0) - (a.year || 0))

  // 优先保证跨年份多样性，每个年份先取最高分 1 题
  const picked: RelatedQuestionMatch[] = []
  const usedYears = new Set<number>()
  for (const cand of candidates) {
    if (cand.year && !usedYears.has(cand.year)) {
      picked.push(cand)
      usedYears.add(cand.year)
      if (picked.length >= limit) return picked
    }
  }
  for (const cand of candidates) {
    if (!picked.includes(cand)) {
      picked.push(cand)
      if (picked.length >= limit) break
    }
  }
  return picked
}
