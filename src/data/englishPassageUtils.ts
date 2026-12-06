/**
 * 考研英语真题数据处理纯函数（分题型刷题 / 全真模拟共用）
 * 不依赖 React，可在 node 脚本里直接引用做数据断言。
 */
import type { ExamPaperQuestion, ExamPassage } from './examPapers/types'

// ── passage id 别名 ──────────────────────────────────────────────
// 真题数据里同一段落的 id 有多种写法（partb / partB / newtype、translation / partC），
// 查找时做大小写归一化 + 别名匹配，缺一不可。
export const NEWTYPE_PASSAGE_IDS = ['partb', 'newtype']
export const TRANSLATION_PASSAGE_IDS = ['translation', 'partc']
export const CLOZE_PASSAGE_IDS = ['cloze']
export const READING_PASSAGE_IDS = ['text1', 'text2', 'text3', 'text4']

export function findEnglishPassage(
  passages: ExamPassage[] | undefined,
  candidateIds: string[],
): ExamPassage | undefined {
  if (!passages || passages.length === 0) return undefined
  const wanted = new Set(candidateIds.map((id) => id.toLowerCase()))
  return passages.find((p) => wanted.has(String(p.id || '').toLowerCase()))
}

// ── 题型判定 ─────────────────────────────────────────────────────
export function isWritingQuestion(q: Pick<ExamPaperQuestion, 'sectionName'>): boolean {
  return /Writing/i.test(q.sectionName || '')
}

export function isNewTypeQuestion(q: ExamPaperQuestion): boolean {
  if (isWritingQuestion(q)) return false
  const pid = String(q.passageId || '').toLowerCase()
  if (pid && NEWTYPE_PASSAGE_IDS.includes(pid)) return true
  return /Reading Comprehension Part B|新题型/i.test(q.sectionName || '')
}

export function isTranslationQuestion(q: ExamPaperQuestion): boolean {
  const pid = String(q.passageId || '').toLowerCase()
  if (pid && TRANSLATION_PASSAGE_IDS.includes(pid)) return true
  return /Translation|Part C|翻译/i.test(q.sectionName || '')
}

// ── 段落切分 ─────────────────────────────────────────────────────
// passage 文本是"原文 + 指令 + 附加行"的大杂烩：
// 开头 Directions 行与排序卷文末的排序链附加行不属于正文，需剥离；
// 段落切分兼容空行与单换行两种口径：行内折行拼回，句末+大写开头视为新段。
export interface SplitPassageResult {
  /** 开头的 Directions 指令行（无则为空字符串） */
  instruction: string
  /** 正文段落（已把行内折行拼回空格） */
  paragraphs: string[]
  /** 文末附加行（排序链等，无则为空字符串） */
  footnote: string
}

const ORDER_CHAIN_LINE_RE =
  /^(?=[\s[\]A-H0-9.→,、，：:()（）\-–—\u4e00-\u9fa5。]*→)[\s[\]A-H0-9.→,、，：:()（）\-–—\u4e00-\u9fa5。]{0,200}$/

function isOrderChainLine(block: string): boolean {
  const t = block.trim()
  if (t.length === 0 || t.length > 200 || !t.includes('→')) return false
  return ORDER_CHAIN_LINE_RE.test(t)
}

/** 行首标记：段落标记 [A] / 字母序号 A. / 数字序号 41. / Directions 句 */
const SEGMENT_START_RE = /^(?:\[\s*[A-H]\s*\]|[A-H][.、]\s|\d+[.、]\s|Directions\s*:?)/i
const SENTENCE_END_RE = /[.!? "”。]\s*$/

/**
 * 把 passage 文本切成"段"：先按空行分块，块内再按行首标记或句末+大写分行；
 * 折行（行中换行）拼回空格。空行与单换行两种分段口径都兼容。
 */
function splitIntoSegments(text: string): string[] {
  const blocks = String(text || '')
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
  const segments: string[] = []
  for (const block of blocks) {
    const lines = block
      .split(/\n/)
      .map((l) => l.trim())
      .filter(Boolean)
    let current = ''
    for (const line of lines) {
      const startsNew =
        current === '' ||
        SEGMENT_START_RE.test(line) ||
        (SENTENCE_END_RE.test(current) && /^[A-Z"“【(]/.test(line))
      if (startsNew) {
        if (current) segments.push(current.trim())
        current = line
      } else {
        current = `${current} ${line}`
      }
    }
    if (current) segments.push(current.trim())
  }
  return segments.filter(Boolean)
}

export function splitPassageText(text: string): SplitPassageResult {
  const segments = splitIntoSegments(text)
  let instruction = ''
  let footnote = ''
  const rest = [...segments]
  if (rest.length > 0 && /^Directions\s*:?/i.test(rest[0])) {
    instruction = rest.shift() as string
  }
  if (rest.length > 0 && isOrderChainLine(rest[rest.length - 1])) {
    footnote = rest.pop() as string
  }
  return { instruction, paragraphs: rest, footnote }
}

// ── 排序题预给段解析 ─────────────────────────────────────────────
export interface OrderingInfo {
  isOrdering: boolean
  /** 已给出的段落字母，如 ['F', 'H', 'C'] */
  givenParagraphs: string[]
  /** 完整顺序链，字母为预给段、数字为待填空题号，如 ['F', 41, 42, 'H', 43, 'C', 44, 45] */
  orderChain: Array<string | number>
  chainText: string
  /** 预给段是否与 Directions 句一致 */
  givenFromDirections: boolean
}

export function parseOrderChainFromText(text: string): Array<string | number> | null {
  const arrowIdx = text.indexOf('→')
  if (arrowIdx < 0) return null
  // 从第一个 → 向左右扩展，只保留链式字符（含箭头本身）
  const isChainChar = (ch: string) => /[A-H0-9[\].\s→]/.test(ch)
  let start = arrowIdx
  while (start > 0 && isChainChar(text[start - 1])) start--
  let end = arrowIdx
  while (end < text.length - 1 && isChainChar(text[end + 1])) end++
  const segment = text.slice(start, end + 1)
  const tokens = [...segment.matchAll(/\[?([A-H]|\d{2})\]?\.?/g)].map((m) => m[1])
  const numbers = tokens.filter((t) => /^\d+$/.test(t)).map(Number)
  const letters = tokens.filter((t) => /^[A-H]$/.test(t))
  const numbersOk = numbers.length === 5 && [41, 42, 43, 44, 45].every((n) => numbers.includes(n))
  const lettersOk =
    letters.length >= 2 && letters.length <= 3 && new Set(letters).size === letters.length
  if (!numbersOk || !lettersOk) return null
  return tokens.map((t) => (/^\d+$/.test(t) ? Number(t) : t))
}

export function parseOrderingInfo(
  passageText: string,
  questions?: Pick<ExamPaperQuestion, 'question' | 'paperQuestionNumber'>[],
): OrderingInfo | null {
  const text = String(passageText || '')
  const isOrdering =
    /given in a wrong order/i.test(text) ||
    (text.includes('→') &&
      (questions || []).some((q) => /段落排序|排序框|排序链/.test(q.question || '')))
  if (!isOrdering) return null

  // 预给段：Directions 句 "Paragraphs F, H, and C have been correctly placed."
  let givenFromDirections: string[] = []
  const dirMatch = text.match(
    /Paragraphs?\s+([A-H](?:\s*,?\s*(?:and\s+)?[A-H])*)\s+have been correctly placed/i,
  )
  if (dirMatch) {
    givenFromDirections = [...dirMatch[1].matchAll(/[A-H]/g)].map((m) => m[0])
  }

  // 顺序链：优先文末附加行，其次 Q41 题干
  const { footnote } = splitPassageText(text)
  let chain = footnote ? parseOrderChainFromText(footnote) : null
  if (!chain && questions) {
    const q41 =
      questions.find((q) => q.paperQuestionNumber === 41) ||
      questions.find((q) => (q.question || '').includes('→'))
    if (q41) chain = parseOrderChainFromText(q41.question || '')
  }

  const chainLetters = chain ? (chain.filter((t) => typeof t === 'string') as string[]) : []
  const givenParagraphs = chainLetters.length > 0 ? chainLetters : givenFromDirections
  if (givenParagraphs.length === 0 && !chain) return null

  return {
    isOrdering: true,
    givenParagraphs,
    orderChain: chain || [],
    chainText: chain ? chain.join('→') : '',
    givenFromDirections:
      givenFromDirections.length > 0 &&
      givenFromDirections.length === givenParagraphs.length &&
      givenFromDirections.every((g) => givenParagraphs.includes(g)),
  }
}

// ── 阅读定位段推断 ───────────────────────────────────────────────
// 题干里常写 "According to Paragraph 3" / "in Paragraph 2"，据此定位；无则默认 1。
export function inferTargetParagraph(stem: string, paraCount: number): number {
  const m = String(stem || '').match(/(?:Paragraph|Para\.?)\s+(\d+)/i)
  const n = m ? parseInt(m[1], 10) : 1
  if (!Number.isFinite(n) || n < 1) return 1
  return Math.min(n, Math.max(1, paraCount))
}

// ── 题干拆分：instruction / stem / material ─────────────────────
export interface SplitStemResult {
  /** 作答指令（如 Directions、"将原文第 46 处划线部分译成中文"） */
  instruction: string
  /** 题干本身 */
  stem: string
  /** 待处理内容（待译句、信件、图表说明等） */
  material: string
}

const LEADING_INSTRUCTION_RE =
  /^(Directions\s*:?|将原文第.*译成中文|请将|根据原文|Translate the underlined segment.*into Chinese)/i
const TRAILING_INSTRUCTION_RE =
  /^(You should write|Write your answer|Do not use|在答题纸上|注意[:：]|\(\s*\d+\s*points?\s*\))/i

function looksLikeQuestion(text: string): boolean {
  const t = text.trim()
  return /[?？]\s*$/.test(t) || /[：:]\s*$/.test(t) || /^第\s*\d+\s*题/.test(t)
}

export function splitQuestionStem(raw: string): SplitStemResult {
  const empty = { instruction: '', stem: '', material: '' }
  const cleaned = String(raw || '')
    .replace(/```(?:text|en|markdown)?\s*[\s\S]*?```/gi, '')
    .replace(/^]+】\s*/, '')
    .replace(/^\*\*题干\*\*[：:\s]*/i, '')
    .trim()
  if (!cleaned) return empty

  const blocks = cleaned
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
  if (blocks.length === 0) return empty

  // 单块内"指令：内容"同行（如"将划线部分 (46) 译成中文：AI can also..."）
  const inline =
    blocks[0].match(/^(将划线部分\s*\(\d+\)\s*译成中文：)\s*([\s\S]+)$/) ||
    blocks[0].match(/^(Translate the underlined segment\s*\(\d+\)\s*into Chinese:)\s*([\s\S]+)$/)
  if (inline && blocks.length === 1) {
    return { instruction: inline[1].trim(), stem: '', material: inline[2].trim() }
  }
  if (inline) {
    const rest = [inline[2], ...blocks.slice(1)].join('\n\n')
    return { instruction: inline[1].trim(), stem: '', material: rest.trim() }
  }

  // 单块 Directions：按首句切（指令句 + 其余内容）
  if (blocks.length === 1 && /^Directions\s*:?/i.test(blocks[0])) {
    const body = blocks[0].replace(/^Directions\s*:?\s*/i, '')
    const sentEnd = body.search(/[.!?。]\s+(?=[A-Z"“（(]|Hi |Dear)/)
    if (sentEnd > 30 && body.length - sentEnd > 40) {
      return {
        instruction: `Directions: ${body.slice(0, sentEnd + 1).trim()}`,
        stem: '',
        material: body.slice(sentEnd + 1).trim(),
      }
    }
    return { instruction: blocks[0], stem: '', material: '' }
  }

  // 多块：指令块（首部 Directions / 尾部作答要求）+ 中间内容块
  // 指令块可能出现在任意位置（如 Q52 的 "Write your answer..." 在中间），按模式逐块归类
  const instructionBlocks: string[] = []
  const middle: string[] = []
  for (const b of blocks) {
    if (LEADING_INSTRUCTION_RE.test(b) || TRAILING_INSTRUCTION_RE.test(b)) {
      instructionBlocks.push(b)
    } else {
      middle.push(b)
    }
  }
  const instruction = instructionBlocks.join('\n\n')

  if (instructionBlocks.length === 0) {
    // 无显式指令：最后一块若像提问句则为题干，其余为材料；否则首块为题干
    if (middle.length > 1 && looksLikeQuestion(middle[middle.length - 1])) {
      return {
        instruction: '',
        stem: middle[middle.length - 1],
        material: middle.slice(0, -1).join('\n\n'),
      }
    }
    return {
      instruction: '',
      stem: middle[0] || '',
      material: middle.slice(1).join('\n\n'),
    }
  }

  // 有指令：中间没有独立提问句时全部视为材料
  const stemBlock = middle.find((b) => looksLikeQuestion(b))
  const materialBlocks = stemBlock ? middle.filter((b) => b !== stemBlock) : middle
  return {
    instruction,
    stem: stemBlock || '',
    material: materialBlocks.join('\n\n'),
  }
}
