import type { ExamLink } from '../../data/courses'
import type { ActiveQuizQuestion } from '../quiz/utils/questionTopics'

export interface RelatedExamItem {
  question: ActiveQuizQuestion
  year: number
  number: number
}

/** 真题库体积大：只在用户点开「相关真题」时按需加载（与刷题中心共用 chunk） */
export async function loadRelatedExamQuestions(link: ExamLink): Promise<RelatedExamItem[]> {
  const [{ ALL_EXAM_PAPERS, ALL_ENGLISH_REAL_PAPERS, resolvePaperType }, { convertExamPaperQuestion }] = await Promise.all([
    import('../../data/examPapers'),
    import('../quiz/utils/questionTopics'),
  ])
  const papers = link.domain === 'english' ? ALL_ENGLISH_REAL_PAPERS : ALL_EXAM_PAPERS

  const all = link.chapterAll || []
  const any = link.chapterAny || []
  const seen = new Set<string>()
  const out: RelatedExamItem[] = []

  for (const paper of papers) {
    if (paper.domain !== link.domain || resolvePaperType(paper) !== 'real') continue
    for (const q of paper.questions) {
      if (q.subject !== link.subject) continue
      const chapter = q.chapter || ''
      if (!all.every(k => chapter.includes(k))) continue
      if (any.length > 0 && !any.some(k => chapter.includes(k))) continue
      if (seen.has(q.id)) continue
      seen.add(q.id)
      out.push({
        question: convertExamPaperQuestion(q, paper.title, 'real'),
        year: paper.year,
        number: q.paperQuestionNumber,
      })
    }
  }

  return out.sort((a, b) => b.year - a.year || a.number - b.number).slice(0, 40)
}
