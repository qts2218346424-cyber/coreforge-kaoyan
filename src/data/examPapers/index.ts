import type { ExamPaper, ExamPaperQuestion, PaperCategory, PaperType, PaperFilterSection } from './types'
import { MATH1_MATURE_2004_2015_EXAM_PAPERS as MATH1_MATURE_RAW } from './math1Mature2004_2015'
import { CLASSIC_MATH_EXAM_PAPERS as CLASSIC_RAW } from './classicMathPapers'
import { MATH1_EARLY_1987_2002_EXAM_PAPERS as MATH1_EARLY_RAW } from './math1Early1987_2002'
import { LILIN6_EXAM_PAPERS } from './lilin6Papers'
import { ENGLISH_EXAM_PAPERS } from './englishPapers'
import { CS408_REAL_EXAM_PAPERS } from './real/cs408Real'
import { MATH2_REAL_EXAM_PAPERS } from './real/math2Real'
import { MATH1_EXTRA_EXAM_PAPERS as MATH1_EXTRA_RAW } from './real/math1Extra'
import { ENGLISH1_REAL_EXAM_PAPERS } from './real/english1Real'
import { ENGLISH2_REAL_EXAM_PAPERS } from './real/english2Real'
import { MATH1_OWN_SOLUTIONS } from './ownSolutions'
import { attachExamFigures } from './figures'

/**
 * 自写解析覆盖表：math1Extra.ts 等试卷文件是自动生成的（请勿手改），
 * ownSolution 统一放在 ./ownSolutions/ 按年存放的覆盖表里，这里按题号合并进来，
 * 重新生成试卷文件不会丢失自写解析。
 */
function attachOwnSolutions(papers: ExamPaper[]): ExamPaper[] {
  return papers.map((p) => ({
    ...p,
    questions: p.questions.map((q) => {
      const own = MATH1_OWN_SOLUTIONS[q.id]
      return own ? { ...q, ownSolution: own } : q
    }),
  }))
}

export const MATH1_EXTRA_EXAM_PAPERS = attachOwnSolutions(MATH1_EXTRA_RAW)
export const MATH1_MATURE_2004_2015_EXAM_PAPERS = attachOwnSolutions(MATH1_MATURE_RAW)
export const CLASSIC_MATH_EXAM_PAPERS = attachOwnSolutions(CLASSIC_RAW)
export const MATH1_EARLY_1987_2002_EXAM_PAPERS = attachOwnSolutions(MATH1_EARLY_RAW)

export * from './types'
export { computeExamPaperAnalytics, type ExamPaperAnalytics, type ExamTopicStat, type ExamSubjectStat } from './analytics'
export { MATH2_REAL_EXAM_PAPERS as MATH_EXAM_PAPERS } from './real/math2Real'
export const MATH1_RECENT_EXAM_PAPERS = MATH1_EXTRA_EXAM_PAPERS.filter(
  (p) => p.year >= 2021 && p.year <= 2024
)
export const MATH1_MATURE_2016_2020_EXAM_PAPERS = MATH1_EXTRA_EXAM_PAPERS.filter(
  (p) => p.year >= 2016 && p.year <= 2020
)
export { LILIN6_EXAM_PAPERS } from './lilin6Papers'
export { CS408_REAL_EXAM_PAPERS as CS408_EXAM_PAPERS } from './real/cs408Real'
export { ENGLISH_EXAM_PAPERS } from './englishPapers'
export {
  CS408_REAL_EXAM_PAPERS,
  MATH2_REAL_EXAM_PAPERS,
  ENGLISH1_REAL_EXAM_PAPERS,
  ENGLISH2_REAL_EXAM_PAPERS,
}

/**
 * 合并试卷：同一卷种同一年份的真题以 preferred（新整理的完整整卷）为准，
 * 旧的残缺或待核实条目被替换；模拟卷不参与替换。
 */
function mergeRealPapers(base: ExamPaper[], preferred: ExamPaper[]): ExamPaper[] {
  const key = (p: ExamPaper) => `${p.category}::${p.year}::${p.paperType === 'mock' ? 'mock' : 'real'}`
  const preferredKeys = new Set(preferred.map(key))
  const kept = base.filter((p) => p.paperType === 'mock' || !preferredKeys.has(key(p)))
  return [...kept, ...preferred]
}

/**
 * 历年考研真题与冲刺模拟整卷库（专精收录 408 计算机综合与考研数学）
 * 其它科目（如考研英语、考研政治）整卷与题目均收录于对应专属学科模块中
 * 默认按年份从新到旧倒序排列
 */
export const ALL_EXAM_PAPERS: ExamPaper[] = attachExamFigures(mergeRealPapers(
  [
    ...LILIN6_EXAM_PAPERS,
    ...MATH1_MATURE_2004_2015_EXAM_PAPERS,
    ...CLASSIC_MATH_EXAM_PAPERS,
    ...MATH1_EARLY_1987_2002_EXAM_PAPERS,
  ],
  [...CS408_REAL_EXAM_PAPERS, ...MATH2_REAL_EXAM_PAPERS, ...MATH1_EXTRA_EXAM_PAPERS]
)).sort((a, b) => b.year - a.year)

/**
 * 考研英语（一）（二）全国统考真题整卷（英语模块单独展示，不进入数学/408 组卷）
 */
export const ALL_ENGLISH_REAL_PAPERS: ExamPaper[] = attachExamFigures(mergeRealPapers(ENGLISH_EXAM_PAPERS, [
  ...ENGLISH1_REAL_EXAM_PAPERS,
  ...ENGLISH2_REAL_EXAM_PAPERS,
])).sort((a, b) => b.year - a.year || a.category.localeCompare(b.category))

/**
 * 解析试卷性质（未显式指定时默认归为历年真题 'real'）
 */
export function resolvePaperType(paper: ExamPaper): PaperType {
  return paper.paperType === 'mock' ? 'mock' : 'real'
}

/**
 * 根据试卷 ID 获取指定试卷
 */
export function getExamPaperById(paperId: string): ExamPaper | undefined {
  return ALL_EXAM_PAPERS.find(p => p.id === paperId)
}

/**
 * 获取试卷库中所有覆盖的年份列表（去重且降序）
 */
export function getAvailablePaperYears(papers: ExamPaper[] = ALL_EXAM_PAPERS): number[] {
  const years = Array.from(new Set(papers.map(p => p.year)))
  return years.sort((a, b) => b - a)
}

/**
 * 按试卷部分/题型细分抽取题目
 * - 'all': 整卷全部题目（全卷模考模式）
 * - 'choice': 仅单选题（客观选择题专练）
 * - 'blank': 仅填空题
 * - 'analysis': 仅解答题 / 综合大题（大题攻坚模式）
 */
export function filterPaperQuestions(
  paper: ExamPaper,
  section: PaperFilterSection = 'all'
): ExamPaperQuestion[] {
  if (section === 'all') {
    return paper.questions
  }
  if (section === 'choice') {
    return paper.questions.filter(q => q.type === 'choice')
  }
  if (section === 'blank') {
    return paper.questions.filter(q => q.type === 'blank')
  }
  if (section === 'analysis') {
    return paper.questions.filter(q => q.type === 'analysis')
  }
  return paper.questions
}

/**
 * 获取试卷题型与分值统计
 */
export function getPaperStats(paper: ExamPaper) {
  const choiceQuestions = paper.questions.filter(q => q.type === 'choice')
  const blankQuestions = paper.questions.filter(q => q.type === 'blank')
  const analysisQuestions = paper.questions.filter(q => q.type === 'analysis')

  const choiceScore = choiceQuestions.reduce((sum, q) => sum + (q.score || 0), 0)
  const blankScore = blankQuestions.reduce((sum, q) => sum + (q.score || 0), 0)
  const analysisScore = analysisQuestions.reduce((sum, q) => sum + (q.score || 0), 0)

  return {
    totalQuestions: paper.questions.length,
    choiceCount: choiceQuestions.length,
    choiceScore,
    blankCount: blankQuestions.length,
    blankScore,
    analysisCount: analysisQuestions.length,
    analysisScore,
  }
}
