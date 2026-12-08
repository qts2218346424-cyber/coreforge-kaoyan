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

/**
 * 将真实配图 Markdown 就地注入题干，并移除仅作无图代偿用的「【图】...」文字占位说明：
 * 1. 若存在以 `【图】` 开头的独立段落（含单行或多行列表/子图块），替换首个为 `imgBlock`，删除其余同类占位段；
 * 2. 若段落内某行以 `【图】` 开头（与上下题干用 `\n` 相连），就地替换为 `imgBlock` 并完整保留上下设问句；
 * 3. 若题干本身无任何 `【图】` 标记，保持在末尾追加 `imgBlock`。
 */
export function injectFiguresIntoQuestionText(question: string, imgBlock: string): string {
  if (!question.includes('【图】')) {
    return `${question}\n\n${imgBlock}`
  }

  let inserted = false
  const paragraphs = question.split('\n\n')
  const nextParagraphs: string[] = []

  for (const para of paragraphs) {
    const trimmed = para.trimStart()
    if (trimmed.startsWith('【图】')) {
      if (!inserted) {
        nextParagraphs.push(imgBlock)
        inserted = true
      }
      continue
    }

    if (para.includes('【图】')) {
      const lines = para.split('\n')
      const nextLines: string[] = []
      for (const line of lines) {
        if (line.trimStart().startsWith('【图】')) {
          if (!inserted) {
            nextLines.push('', imgBlock, '')
            inserted = true
          }
        } else {
          nextLines.push(line)
        }
      }
      const rebuilt = nextLines
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
      if (rebuilt) nextParagraphs.push(rebuilt)
      continue
    }

    nextParagraphs.push(para)
  }

  if (!inserted) {
    nextParagraphs.push(imgBlock)
  }
  return nextParagraphs.join('\n\n')
}

/**
 * 清理选项中因旧数据无图而写的 `【图】...` 文字说明：
 * - 若选项存在专属独立图片（optionA..D），就地替换 `【图】...`；
 * - 若题干已挂包含四选项图的合图，则将 `A. 【图】...` 精简为 `A. 见上图 A`。
 */
export function cleanOptionFigurePlaceholder(
  option: string,
  letter: string,
  hasCombinedOptionFigure: boolean,
  ownOptionImgBlock?: string,
): string {
  if (ownOptionImgBlock) {
    if (option.includes('【图】')) {
      return option.replace(/【图】[\s\S]*/, ownOptionImgBlock).trim()
    }
    return `${option} ${ownOptionImgBlock}`
  }
  if (hasCombinedOptionFigure && /^([A-D])\.\s*【图】/.test(option.trimStart())) {
    return `${letter}. 见上图 ${letter}`
  }
  return option
}

function attachToQuestion(q: ExamPaperQuestion): ExamPaperQuestion {
  const figs = EXAM_FIGURE_DATA[q.id]
  if (!figs || figs.length === 0) return q
  const next: ExamPaperQuestion = { ...q }
  const forQ = figs.filter((f) => f.target === 'question')
  if (forQ.length && !forQ.every((f) => q.question.includes(f.src))) {
    next.question = injectFiguresIntoQuestionText(q.question, forQ.map(imgMd).join('\n\n'))
  }
  const hasCombinedOptionFigure = forQ.some((f) => /选项|A[～~-]D/.test(f.alt))
  if (q.options && q.options.length) {
    next.options = q.options.map((opt, i) => {
      const letter = 'ABCD'[i]
      const add = figs.filter((f) => f.target === `option${letter}` && !opt.includes(f.src))
      const ownBlock = add.length ? add.map(imgMd).join(' ') : undefined
      return cleanOptionFigurePlaceholder(opt, letter, hasCombinedOptionFigure, ownBlock)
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
