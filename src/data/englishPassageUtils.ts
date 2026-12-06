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
// 综合匹配：
// 1. 英文题干中的 "Paragraph 3" / "Para. 2"
// 2. 解析中的中文段落线索（"首段"/"第一段"、"末段"/"最后一段"、"第3段"/"第三段"）
// 3. 题干专有名词（如人名 Brooks / Orlando）在正文段落中的命中位置
// 无则默认 1。
const CN_NUM_MAP: Record<string, number> = {
  一: 1,
  二: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
  十: 10,
}

const ENTITY_STOPWORDS = new Set([
  'What', 'Which', 'Who', 'Whom', 'Whose', 'Where', 'When', 'Why', 'How',
  'According', 'Paragraph', 'Author', 'Text', 'Passage', 'The', 'From',
  'In', 'On', 'At', 'By', 'For', 'To', 'As', 'It', 'This', 'That', 'These',
])

export function inferTargetParagraph(
  stem: string,
  paraCount: number,
  explanation?: string,
  paragraphs?: string[],
): number {
  const safeCount = Math.max(1, paraCount)
  const clamp = (n: number) => Math.max(1, Math.min(n, safeCount))

  const m = String(stem || '').match(/(?:Paragraph|Para\.?)\s+(\d+)/i)
  if (m) {
    const n = parseInt(m[1], 10)
    if (Number.isFinite(n) && n >= 1) return clamp(n)
  }

  const exp = String(explanation || '')
  if (exp) {
    if (/(?:最后一段|末段|尾段)/.test(exp)) return safeCount
    if (/(?:首段|第一段|第\s*1\s*段)/.test(exp)) return 1
    const cnMatch = exp.match(/第\s*([二三四五六七八九十]|\d+)\s*段/)
    if (cnMatch) {
      const token = cnMatch[1]
      const parsed = /^\d+$/.test(token) ? parseInt(token, 10) : CN_NUM_MAP[token]
      if (parsed && parsed >= 1) return clamp(parsed)
    }
  }

  if (paragraphs && paragraphs.length > 0) {
    const entityTokens = [...String(stem || '').matchAll(/\b([A-Z][a-zA-Z]{2,})\b/g)]
      .map((em) => em[1])
      .filter((w) => !ENTITY_STOPWORDS.has(w))
    for (const entity of entityTokens) {
      const re = new RegExp(`\\b${entity.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`)
      const hitIdx = paragraphs.findIndex((p) => re.test(p))
      if (hitIdx >= 0) return clamp(hitIdx + 1)
    }
  }

  return 1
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

// ── 篇章内重复的题目清单剥离 ─────────────────────────────────────
// 部分真题数据把新题型的左栏人名（41. Ramni Jamnadass）与右栏选项（A. … G.）
// 原样拼在 passage 末尾，渲染时会被当成 "PARAGRAPH 8~14"。这些内容在题目的
// stem / options 里已经有一份，左侧原文栏只该显示文章本身。
// 排序题的 [A]~[H] 段落就是正文，不能剥离。
function normalizeLine(s: string): string {
  return String(s || '')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

export function stripDuplicatedQuestionLists(
  passageText: string,
  questions: Pick<ExamPaperQuestion, 'question' | 'paperQuestionNumber' | 'options'>[],
): string {
  const text = String(passageText || '')
  if (!text || questions.length === 0) return text
  // 排序题：[A]~[H] 段落即正文（选项里也会整段重复），一律不动
  if (parseOrderingInfo(text, questions)) return text
  if (questions.some((q) => /排序/.test(q.question || ''))) return text

  // 选项键：字母 + 内容，兼容 "A. xxx" / "[A] xxx" 两种写法
  const OPTION_RE = /^\[?\s*([A-H])\s*\]?[.、)]?\s+(\S.{3,})$/
  const optionKeys = new Set<string>()
  for (const q of questions) {
    for (const o of q.options || []) {
      const m = normalizeLine(o).match(OPTION_RE)
      if (m) optionKeys.add(`${m[1]}|${m[2]}`)
    }
  }
  const stems = questions.map((q) => normalizeLine(q.question))
  const stemByNumber = new Map(
    questions.map((q) => [q.paperQuestionNumber, normalizeLine(q.question)]),
  )
  const isItemLabel = (num: number, label: string) => {
    const clean = label.replace(/\s*_{2,}\s*$/, '').trim()
    return Boolean(clean) && (stemByNumber.get(num) || '').includes(clean)
  }

  let removed = 0
  const kept = text.split('\n').filter((line) => {
    const n = normalizeLine(line)
    if (!n) return true
    const opt = n.match(OPTION_RE)
    if (opt && optionKeys.has(`${opt[1]}|${opt[2]}`)) {
      removed++
      return false
    }
    const item = n.match(/^(4[1-5])[.、)]\s*(.{1,80})$/)
    if (item && isItemLabel(Number(item[1]), item[2])) {
      removed++
      return false
    }
    // "Left column: 41. Jay Dunwell / 42. Jason Stenquist / ..." 单行合写
    const inline = [...n.matchAll(/(4[1-5])\.\s*([^/]+?)\s*(?=\/|$)/g)]
    if (inline.length >= 3 && inline.every((mm) => isItemLabel(Number(mm[1]), mm[2]))) {
      removed++
      return false
    }
    return true
  })
  if (removed === 0) return text
  // 保险：剥离后正文不足原文一半，说明误把正文当成了选项，放弃剥离
  if (kept.join('\n').length < text.length * 0.5) return text

  // 选项/人名剥掉后，残留的栏目标签行（"右栏（A–G）："、"Right column:" 等）一并去掉
  const LABEL_RE =
    /^(左栏|右栏|备选小标题|小标题选项|选项|Left column|Right column|Subheadings?)[^。.!?]{0,30}[:：]?$/i
  return kept
    .filter((line) => !LABEL_RE.test(normalizeLine(line)) || stems.some((st) => st === normalizeLine(line)))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

// ── 翻译划线句定位 ──────────────────────────────────────────────
// 英语一 Part C 原卷是在原文里给 (46)~(50) 五处划线。数据里原文只保留了
// "(46)" 标记，划线句本身在对应题目的题干里；这里据题干把划线范围找回来。
export interface PassageMarkPiece {
  kind: 'text' | 'marker'
  text: string
  /** 题号（marker 才有） */
  num?: number
  /** marker 之后需划线的原句（翻译题才有） */
  underlined?: string
}

/** 从翻译题题干里取出待译原句：{46: "Tracing the history ..."} */
export function collectUnderlinedSegments(
  questions: Pick<ExamPaperQuestion, 'question' | 'paperQuestionNumber'>[],
): Map<number, string> {
  const map = new Map<number, string>()
  for (const q of questions) {
    const num = q.paperQuestionNumber
    if (!num || num < 46 || num > 50) continue
    const { material } = splitQuestionStem(q.question || '')
    const seg = material
      .replace(/^>\s*/gm, '')
      .replace(/^[^\n]*(?:划线|underlined)[^\n]*[：:]\s*\n/i, '')
      .trim()
    if (seg) map.set(num, seg)
  }
  return map
}

function segmentRegex(segment: string): RegExp | null {
  const words = normalizeLine(segment)
    .split(' ')
    .filter(Boolean)
    .map((w) =>
      w
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/'/g, "['‘’]")
        .replace(/"/g, '["“”]')
        .replace(/[—–-]/g, '[—–-]'),
    )
  if (words.length < 3) return null
  return new RegExp(words.join('\\s*'), 'y')
}

/** 句末兜底：到下一个 . ? ! (后接空白+大写/引号或段尾) 为止 */
function fallbackSentenceEnd(text: string, from: number): number {
  const re = /[.?!]["”’']?(?=\s+["“(A-Z]|\s*$)/g
  re.lastIndex = from
  const m = re.exec(text)
  return m ? m.index + m[0].length : text.length
}

/**
 * 把段落按 (41)~(50) 标记切片：标记单独成片，翻译题标记后紧跟的划线原句
 * 作为 underlined 挂在标记片上。没有标记时返回单个 text 片。
 */
export function splitPassageMarks(
  paraText: string,
  segments?: Map<number, string>,
): PassageMarkPiece[] {
  const text = String(paraText || '')
  const re = /\((4[1-9]|50)\)\s*/g
  const pieces: PassageMarkPiece[] = []
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    const num = Number(m[1])
    if (m.index > last) pieces.push({ kind: 'text', text: text.slice(last, m.index) })
    const bodyStart = m.index + m[0].length
    let bodyEnd = bodyStart
    if (num >= 46) {
      const seg = segments?.get(num)
      const sr = seg ? segmentRegex(seg) : null
      if (sr) {
        sr.lastIndex = bodyStart
        const hit = sr.exec(text)
        if (hit) bodyEnd = bodyStart + hit[0].length
      }
      if (bodyEnd === bodyStart) bodyEnd = fallbackSentenceEnd(text, bodyStart)
    }
    pieces.push({
      kind: 'marker',
      num,
      text: m[0].trim(),
      underlined: bodyEnd > bodyStart ? text.slice(bodyStart, bodyEnd) : undefined,
    })
    last = bodyEnd
    re.lastIndex = bodyEnd
  }
  if (last < text.length) pieces.push({ kind: 'text', text: text.slice(last) })
  return pieces.length ? pieces : [{ kind: 'text', text }]
}
