import type { ExamPaper, ExamPaperQuestion } from './types'
import { EXAM_FIGURE_DATA, EXAM_FIGURE_URL_REPLACEMENTS } from './figureData'

/**
 * 真题配图覆盖层：试卷数据文件多为脚本生成，原卷中的图统一放在
 * public/images/exam-figures/ 下自托管，并在这里按题目 id 合并进题干 / 选项。
 * 同时把数据里的外链图片（如 raw.githubusercontent.com，国内常无法访问）替换为本地副本。
 */
export interface ExamFigure {
  src: string
  alt: string
  /** question = 题干后；optionA..optionD = 对应选项后；passage = 所属篇章后 */
  target: 'question' | 'optionA' | 'optionB' | 'optionC' | 'optionD' | 'passage'
}

const imgMd = (f: ExamFigure) => `![${f.alt.replace(/[[\]]/g, '')}](${f.src})`

function replaceUrls<T>(value: T): T {
  const keys = Object.keys(EXAM_FIGURE_URL_REPLACEMENTS)
  if (keys.length === 0) return value
  let s = JSON.stringify(value)
  let changed = false
  for (const k of keys) {
    if (s.includes(k)) {
      s = s.split(k).join(EXAM_FIGURE_URL_REPLACEMENTS[k])
      changed = true
    }
  }
  return changed ? (JSON.parse(s) as T) : value
}

function attachToQuestion(q: ExamPaperQuestion): ExamPaperQuestion {
  const figs = EXAM_FIGURE_DATA[q.id]
  if (!figs || figs.length === 0) return q
  const next: ExamPaperQuestion = { ...q }
  const forQ = figs.filter((f) => f.target === 'question')
  if (forQ.length && !forQ.every((f) => q.question.includes(f.src))) {
    next.question = `${q.question}\n\n${forQ.map(imgMd).join('\n\n')}`
  }
  if (q.options && q.options.length) {
    next.options = q.options.map((opt, i) => {
      const letter = 'ABCD'[i]
      const add = figs.filter((f) => f.target === `option${letter}` && !opt.includes(f.src))
      return add.length ? `${opt} ${add.map(imgMd).join(' ')}` : opt
    })
  }
  return next
}

export function attachExamFigures(papers: ExamPaper[]): ExamPaper[] {
  return papers.map((raw) => {
    const p = replaceUrls(raw)
    const passageFigs = new Map<string, ExamFigure[]>()
    const questions = p.questions.map((q) => {
      const figs = EXAM_FIGURE_DATA[q.id]
      if (q.passageId && figs) {
        const list = figs.filter((f) => f.target === 'passage')
        if (list.length) passageFigs.set(q.passageId, [...(passageFigs.get(q.passageId) || []), ...list])
      }
      return attachToQuestion(q)
    })
    const passages = p.passages?.map((ps) => {
      const add = (passageFigs.get(ps.id) || []).filter((f, i, arr) => arr.findIndex((x) => x.src === f.src) === i && !ps.text.includes(f.src))
      return add.length ? { ...ps, text: `${ps.text}\n\n${add.map(imgMd).join('\n\n')}` } : ps
    })
    return { ...p, questions, ...(passages ? { passages } : {}) }
  })
}
