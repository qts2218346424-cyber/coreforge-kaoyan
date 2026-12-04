import { ALL_ENGLISH_REAL_PAPERS } from './examPapers'

export interface SentenceChunk {
  text: string
  role: 'subject' | 'verb' | 'object' | 'clause' | 'modifier' | 'connector'
  label: string
}

export interface LongSentenceItem {
  id: string
  year: string
  yearNum: number
  exam: '英语一' | '英语二'
  sourceType: 'partC' | 'translation' | 'reading'
  sourceLabel: string
  difficulty: '简单' | '中等' | '困难'
  sentence: string
  backbone: string
  translation: string
  explanation?: string
  grammarNotes: string[]
  keyPoints: string[]
  chunks: SentenceChunk[]
  quizPrompt?: string
  quizOptions?: string[]
  quizAnswerIdx?: number
}

export const ROLE_STYLE_MAP: Record<
  SentenceChunk['role'],
  { tag: string; cls: string }
> = {
  subject: { tag: '主干候选', cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30' },
  verb: { tag: '谓语/核心动词', cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30' },
  object: { tag: '宾语/表语/结果', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
  clause: { tag: '从句', cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30' },
  modifier: { tag: '修饰/状语/插入', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30' },
  connector: { tag: '连词/引导词', cls: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30' },
}

const CLAUSE_TRIGGER_RE =
  /^(which|that|who|whom|whose|where|when|while|whereas|although|though|because|since|unless|whether|what|whereby|even\s+though|even\s+if|in\s+which|by\s+which|on\s+which|for\s+which|from\s+which|to\s+which)\b/i

const PREP_TRIGGER_RE =
  /^(in|on|at|by|for|with|from|to|of|through|despite|during|among|between|without|against|beyond|according\s+to|rather\s+than|instead\s+of|as\s+a\s+result)\b/i

const ALL_CONNECTOR_WORDS = [
  'which',
  'that',
  'who',
  'whom',
  'whose',
  'where',
  'when',
  'while',
  'whereas',
  'although',
  'though',
  'because',
  'since',
  'unless',
  'whether',
  'what',
  'whereby',
]

/**
 * 将长难句按从句引导词、逗号短语、分号及破折号插入语切分为语义块，供真题提取器与自测拆解器复用
 */
export function buildSentenceChunks(raw: string): {
  chunks: SentenceChunk[]
  connectorsFound: string[]
} {
  const clean = raw.replace(/\s+/g, ' ').trim()
  if (!clean) return { chunks: [], connectorsFound: [] }

  const lower = clean.toLowerCase()
  const connectorsFound = ALL_CONNECTOR_WORDS.filter((w) =>
    new RegExp(`\\b${w}\\b`).test(lower)
  )

  // 先按分号、破折号、逗号与高频从句连接词边界切分
  const splitParts = clean
    .split(
      /(?=[;:])|(?:\s*(?=——|—[^—]+—|--[^-]+--)\s*)|(?<=,)\s+|\s+(?=\b(?:which|that|while|whereas|although|though|because|unless|whether|whereby|who|whom|whose)\b)/i
    )
    .map((p) => p.trim())
    .filter(Boolean)

  const chunks: SentenceChunk[] = splitParts.map((part, idx) => {
    if (/^[—-]{1,2}/.test(part) || /\(.+\)/.test(part)) {
      return {
        text: part,
        role: 'modifier',
        label: '插入语 / 补充说明',
      }
    }
    if (CLAUSE_TRIGGER_RE.test(part)) {
      const trigger = part.match(CLAUSE_TRIGGER_RE)?.[1]?.toLowerCase() || ''
      let label = '从句结构'
      if (['which', 'who', 'whom', 'whose', 'where', 'in which', 'by which', 'on which'].includes(trigger)) {
        label = '定语从句'
      } else if (['although', 'though', 'while', 'whereas', 'even though'].includes(trigger)) {
        label = '让步/对比状语从句'
      } else if (['because', 'since'].includes(trigger)) {
        label = '原因状语从句'
      } else if (['when', 'unless', 'even if'].includes(trigger)) {
        label = '时间/条件状语从句'
      } else if (trigger === 'that' || trigger === 'what' || trigger === 'whether') {
        label = idx === 0 ? '名词性从句 (主语)' : 'that / 名词性从句'
      }
      return {
        text: part,
        role: 'clause',
        label,
      }
    }
    if (PREP_TRIGGER_RE.test(part) || /^[A-Z]?[a-z]+(ing|ed)\b/.test(part) && part.endsWith(',')) {
      return {
        text: part,
        role: 'modifier',
        label: part.endsWith(',') ? '状语 / 分词修饰' : '介词短语修饰',
      }
    }
    if (idx === 0) {
      return {
        text: part,
        role: 'subject',
        label: '句首核心 / 主句片段',
      }
    }
    return {
      text: part,
      role: 'object',
      label: '谓宾主干 / 后续分句',
    }
  })

  return { chunks, connectorsFound }
}

/**
 * 精选阅读理解经典句（保留交互式“找主干微测”题型）
 */
const FEATURED_READING_SENTENCES: LongSentenceItem[] = [
  {
    id: 'ls-read-2023-2',
    year: '2023 · 阅读精析',
    yearNum: 2023,
    exam: '英语一',
    sourceType: 'reading',
    sourceLabel: '2023 考研英语(一) Text 2 典型句型示范',
    difficulty: '中等',
    sentence:
      'What distinguishes great researchers from ordinary ones is not merely their technical mastery, but their willingness to pursue questions whose answers remain uncertain.',
    backbone: 'What distinguishes researchers is not mastery, but willingness.',
    translation:
      '区分卓越研究者与普通研究者的，不仅仅是他们的技术熟练度，更是他们追寻答案尚不明确的问题的意愿。',
    grammarNotes: [
      'What distinguishes... 是主语从句，作全句主语。',
      'not merely A, but B（不仅 A 而且 B）连接两个并列表语。',
      'whose answers remain uncertain 为定语从句，修饰 questions。',
    ],
    keyPoints: ['主语从句', 'not merely...but...', 'whose 定语从句'],
    chunks: [
      { text: 'What distinguishes great researchers from ordinary ones', role: 'clause', label: 'What 主语从句' },
      { text: 'is', role: 'verb', label: '系动词' },
      { text: 'not merely their technical mastery, but their willingness to pursue questions', role: 'object', label: '并列表语 (not...but...)' },
      { text: 'whose answers remain uncertain.', role: 'clause', label: 'whose 定语从句' },
    ],
    quizPrompt: '本句表语的核心对比结构是？',
    quizOptions: ['not merely... but...', 'so... that...', 'neither... nor...', 'too... to...'],
    quizAnswerIdx: 0,
  },
  {
    id: 'ls-read-2022-3',
    year: '2022 · 阅读精析',
    yearNum: 2022,
    exam: '英语二',
    sourceType: 'reading',
    sourceLabel: '2022 考研英语(二) 倒装结构经典示范',
    difficulty: '中等',
    sentence:
      'Only when policymakers balance environmental targets with affordable energy access can the transition to green infrastructure gain broad public support.',
    backbone: 'The transition can gain public support.',
    translation:
      '只有当政策制定者在环境目标与可负担的能源获取之间取得平衡时，向绿色基础设施的转型才能获得广泛的公众支持。',
    grammarNotes: [
      'Only + 状语从句置于句首，主句发生部分倒装（情态动词 can 提前至主语 the transition 之前）。',
    ],
    keyPoints: ['Only + 状语从句部分倒装'],
    chunks: [
      { text: 'Only when policymakers balance environmental targets with affordable energy access', role: 'modifier', label: 'Only + 状语从句前置' },
      { text: 'can', role: 'verb', label: '部分倒装助动词' },
      { text: 'the transition to green infrastructure', role: 'subject', label: '主句主语' },
      { text: 'gain broad public support.', role: 'object', label: '实义谓语 + 宾语' },
    ],
    quizPrompt: '为什么 can 出现在 the transition 前面？',
    quizOptions: ['疑问句语序', 'Only + 状语前置引发部分倒装', '虚拟语气省略 if', '打印错误'],
    quizAnswerIdx: 1,
  },
  {
    id: 'ls-read-2021-1',
    year: '2021 · 阅读精析',
    yearNum: 2021,
    exam: '英语一',
    sourceType: 'reading',
    sourceLabel: '2021 考研英语(一) 同位语从句与插入语示范',
    difficulty: '中等',
    sentence:
      'There is growing evidence that remote work, once considered a temporary compromise during emergencies, is reshaping urban real estate markets permanently.',
    backbone: 'There is evidence that remote work is reshaping markets.',
    translation:
      '越来越多的证据表明，曾被视为紧急情况下权宜之计的远程办公，正在永久性地重塑城市房地产市场。',
    grammarNotes: [
      'that remote work... is reshaping... 为 evidence 的同位语从句。',
      'once considered... 为过去分词短语作插入修饰，阅读时可先跳过。',
    ],
    keyPoints: ['同位语从句', '过去分词插入语'],
    chunks: [
      { text: 'There is growing evidence', role: 'subject', label: 'There be 主句' },
      { text: 'that remote work,', role: 'connector', label: '同位语从句主语' },
      { text: 'once considered a temporary compromise during emergencies,', role: 'modifier', label: '过去分词插入修饰' },
      { text: 'is reshaping urban real estate markets permanently.', role: 'clause', label: '同位语从句谓宾' },
    ],
    quizPrompt: 'that 引导的从句在句中作什么成分？',
    quizOptions: ['定语从句修饰 growing', 'evidence 的同位语从句', '状语从句', '宾语从句'],
    quizAnswerIdx: 1,
  },
  {
    id: 'ls-read-2016-3',
    year: '2016 · 阅读精析',
    yearNum: 2016,
    exam: '英语一',
    sourceType: 'reading',
    sourceLabel: '2016 考研英语(一) 让步状语从句示范',
    difficulty: '简单',
    sentence:
      'While the new regulation aims to protect personal privacy, critics argue that overly strict rules could stifle technological innovation among small startups.',
    backbone: 'Critics argue that rules could stifle innovation.',
    translation:
      '尽管新规旨在保护个人隐私，但批评者认为过于严格的规则可能会扼杀小型初创企业的技术创新。',
    grammarNotes: [
      'While 位于句首常译为“尽管/虽然”，引导让步状语从句。',
      '主句为 critics argue that...，考研阅读高频观点引出句型。',
    ],
    keyPoints: ['While 句首让步', '观点引出句型'],
    chunks: [
      { text: 'While the new regulation aims to protect personal privacy,', role: 'clause', label: 'While 让步状语从句' },
      { text: 'critics', role: 'subject', label: '主语' },
      { text: 'argue', role: 'verb', label: '谓语' },
      { text: 'that overly strict rules could stifle technological innovation among small startups.', role: 'object', label: 'that 宾语从句' },
    ],
    quizPrompt: '句首 While 在本句中的逻辑关系是？',
    quizOptions: ['时间“当……时”', '让步“尽管”', '原因“既然”', '条件“只要”'],
    quizAnswerIdx: 1,
  },
  {
    id: 'ls-read-2011-2',
    year: '2011 · 阅读精析',
    yearNum: 2011,
    exam: '英语一',
    sourceType: 'reading',
    sourceLabel: '2011 考研英语(一) 形式宾语与表语从句示范',
    difficulty: '简单',
    sentence:
      'What makes it so hard to break the cycle is that executives are rewarded for short-term stock performance rather than long-term strategic vision.',
    backbone: 'What makes it hard is that executives are rewarded...',
    translation:
      '之所以很难打破这一循环，是因为高管们因短期股价表现而非长远战略眼光获得回报。',
    grammarNotes: [
      'What makes it so hard to break the cycle 是主语从句，其中 it 作形式宾语，to break... 为真正宾语。',
      'is 为系动词，后接 that 引导的表语从句。',
    ],
    keyPoints: ['What 主语从句', 'it 形式宾语', 'that 表语从句'],
    chunks: [
      { text: 'What makes it so hard to break the cycle', role: 'clause', label: 'What 主语从句' },
      { text: 'is', role: 'verb', label: '系动词' },
      { text: 'that executives are rewarded for short-term stock performance rather than long-term strategic vision.', role: 'object', label: 'that 表语从句' },
    ],
    quizPrompt: '主句的主语部分是什么结构？',
    quizOptions: ['it 形式主语', 'What 引导的主语从句', 'executives', 'the cycle'],
    quizAnswerIdx: 1,
  },
]

function cleanEng1TranslationQuestion(raw: string): string {
  return raw
    .replace(/^将原文第\s*\(\d+\)\s*处划线部分译成中文[：:]\s*/i, '')
    .replace(/^Translate the underlined segment\s*\(\d+\)\s*into Chinese[：:]\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function cleanEng2Directions(raw: string): string {
  return raw.replace(/^Directions:[\s\S]*?\(\d+\s*points?\)\s*/i, '').trim()
}

function extractBackboneSummary(explanation: string | undefined): string {
  if (!explanation) return '请先划去下方紫色“从句”与琥珀色“修饰/插入语”色块，提炼主谓宾主干。'
  const firstClause = explanation.split(/[；。\n]/).find((s) => s.trim().length > 4)
  return firstClause ? firstClause.trim() : explanation.slice(0, 90)
}

/**
 * 从 20 年全真英语试卷库（ALL_ENGLISH_REAL_PAPERS）自动提取 Part C / Section III 长难句与翻译语段
 */
function buildRealExamLongSentences(): LongSentenceItem[] {
  const extracted: LongSentenceItem[] = []

  for (const paper of ALL_ENGLISH_REAL_PAPERS) {
    const isEng1 = paper.category === '英语一'
    const transQuestions = paper.questions.filter(
      (q) =>
        q.passageId === 'translation' ||
        q.passageId === 'partC' ||
        q.subject === '英译汉' ||
        q.sectionName?.includes('Translation') ||
        q.sectionName?.includes('Part C')
    )

    if (isEng1) {
      for (const q of transQuestions) {
        const sentenceText = cleanEng1TranslationQuestion(q.question || '')
        const translationText = String(q.correctAnswer || '').trim()
        if (!sentenceText || !translationText) continue

        const { chunks } = buildSentenceChunks(sentenceText)
        const qNum = q.paperQuestionNumber || 46
        extracted.push({
          id: `real-${q.id}`,
          year: `${paper.year} · 第${qNum}题`,
          yearNum: paper.year,
          exam: '英语一',
          sourceType: 'partC',
          sourceLabel: `${paper.year} 考研英语(一) Part C 英译汉 · 第 ${qNum} 题`,
          difficulty: (q.difficulty as '简单' | '中等' | '困难') || '中等',
          sentence: sentenceText,
          backbone: extractBackboneSummary(q.explanation),
          translation: translationText,
          explanation: q.explanation,
          grammarNotes: q.steps && q.steps.length > 0 ? q.steps : q.explanation ? [q.explanation] : [],
          keyPoints: q.keyPoints || [],
          chunks,
        })
      }
    } else {
      // 英语二：Section III 段落翻译，按自然段落一一对齐英文原文与参考译文
      for (const q of transQuestions) {
        const enBody = cleanEng2Directions(q.question || '')
        const enParas = enBody
          .split(/\n\s*\n/)
          .map((x) => x.replace(/\s+/g, ' ').trim())
          .filter(Boolean)
        const zhParas = String(q.correctAnswer || '')
          .split(/\n\s*\n/)
          .map((x) => x.trim())
          .filter(Boolean)

        if (enParas.length === 0 || zhParas.length === 0) continue

        const pairCount = enParas.length === zhParas.length ? enParas.length : 1
        for (let i = 0; i < pairCount; i++) {
          const paraEn = pairCount === 1 ? enParas.join('\n\n') : enParas[i]
          const paraZh = pairCount === 1 ? zhParas.join('\n\n') : zhParas[i]
          const { chunks } = buildSentenceChunks(paraEn)
          const stepSlice =
            q.steps && q.steps.length === enParas.length
              ? [q.steps[i]]
              : q.steps || []

          extracted.push({
            id: `real-${q.id}-p${i + 1}`,
            year: `${paper.year} · 翻译第${i + 1}段`,
            yearNum: paper.year,
            exam: '英语二',
            sourceType: 'translation',
            sourceLabel: `${paper.year} 考研英语(二) Section III 段落翻译 · 第 ${i + 1} 段`,
            difficulty: (q.difficulty as '简单' | '中等' | '困难') || '中等',
            sentence: paraEn,
            backbone: extractBackboneSummary(stepSlice[0] || q.explanation),
            translation: paraZh,
            explanation: q.explanation,
            grammarNotes: stepSlice.length > 0 ? stepSlice : q.explanation ? [q.explanation] : [],
            keyPoints: q.keyPoints || [],
            chunks,
          })
        }
      }
    }
  }

  return extracted
}

const REAL_EXAM_LONG_SENTENCES = buildRealExamLongSentences()

export const ENGLISH_LONG_SENTENCES: LongSentenceItem[] = [
  ...REAL_EXAM_LONG_SENTENCES,
  ...FEATURED_READING_SENTENCES,
].sort((a, b) => b.yearNum - a.yearNum)

export function analyzeLongSentenceLocally(raw: string): {
  segments: Array<{ text: string; type: 'main' | 'clause' | 'prep'; note: string }>
  connectorsFound: string[]
  tip: string
} {
  const clean = raw.trim()
  if (!clean) {
    return { segments: [], connectorsFound: [], tip: '请先输入或粘贴一句英文长难句。' }
  }

  const { chunks, connectorsFound } = buildSentenceChunks(clean)
  const segments = chunks.map((chunk) => ({
    text: chunk.text,
    type: (chunk.role === 'clause' ? 'clause' : chunk.role === 'modifier' ? 'prep' : 'main') as
      | 'main'
      | 'clause'
      | 'prep',
    note: chunk.label,
  }))

  return {
    segments,
    connectorsFound,
    tip:
      connectorsFound.length > 0
        ? `识别到 ${connectorsFound.length} 个关键连接/引导词（${connectorsFound.join(' / ')}）：先划掉紫色从句与琥珀色修饰语，主谓宾主干立刻清晰。`
        : '建议先找句中唯一的主句谓语动词（非分词、非不定式），再向左找主语、向右找宾语。',
  }
}
