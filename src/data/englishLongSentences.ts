export interface SentenceChunk {
  text: string
  role: 'subject' | 'verb' | 'object' | 'clause' | 'modifier' | 'connector'
  label: string
}

export interface LongSentenceItem {
  id: string
  year: string
  exam: '英语一' | '英语二'
  sentence: string
  backbone: string
  translation: string
  grammarNotes: string[]
  chunks: SentenceChunk[]
  quizPrompt: string
  quizOptions: string[]
  quizAnswerIdx: number
}

export const ROLE_STYLE_MAP: Record<
  SentenceChunk['role'],
  { tag: string; cls: string }
> = {
  subject: { tag: '主语', cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30' },
  verb: { tag: '谓语', cls: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30' },
  object: { tag: '宾语/表语', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
  clause: { tag: '从句', cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30' },
  modifier: { tag: '修饰/状语', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30' },
  connector: { tag: '连词/引导词', cls: 'bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30' },
}

export const ENGLISH_LONG_SENTENCES: LongSentenceItem[] = [
  {
    id: 'ls-2010-1',
    year: '2010 Text 1',
    exam: '英语一',
    sentence:
      'The most thoroughgoing academic study of the decline of newspaper criticism, which was published last year by the Columbia Journalism Review, found that coverage of the arts had shrunk dramatically.',
    backbone: 'The study found that coverage had shrunk.',
    translation: '去年由《哥伦比亚新闻评论》发表的对报刊评论衰落现象最彻底的学术研究发现，有关艺术的报道已大幅缩水。',
    grammarNotes: [
      'which was published... 为非限制性定语从句，修饰 academic study。',
      'found 后接 that 引导的宾语从句，是全句的核心结论。',
    ],
    chunks: [
      { text: 'The most thoroughgoing academic study of the decline of newspaper criticism,', role: 'subject', label: '主语（含后置定语）' },
      { text: 'which was published last year by the Columbia Journalism Review,', role: 'clause', label: '非限制性定语从句' },
      { text: 'found', role: 'verb', label: '主句谓语' },
      { text: 'that coverage of the arts had shrunk dramatically.', role: 'object', label: 'that 宾语从句' },
    ],
    quizPrompt: '本句的主句谓语动词是哪一个？',
    quizOptions: ['was published', 'found', 'had shrunk', 'decline'],
    quizAnswerIdx: 1,
  },
  {
    id: 'ls-2011-2',
    year: '2011 Text 2',
    exam: '英语一',
    sentence:
      'What makes it so hard to break the cycle is that executives are rewarded for short-term stock performance rather than long-term strategic vision.',
    backbone: 'What makes it hard is that executives are rewarded...',
    translation: '之所以很难打破这一循环，是因为高管们因短期股价表现而非长远战略眼光获得回报。',
    grammarNotes: [
      'What makes it so hard to break the cycle 是主语从句，其中 it 作形式宾语，to break... 为真正宾语。',
      'is 为系动词，后接 that 引导的表语从句。',
    ],
    chunks: [
      { text: 'What makes it so hard to break the cycle', role: 'clause', label: 'What 主语从句' },
      { text: 'is', role: 'verb', label: '系动词' },
      { text: 'that executives are rewarded for short-term stock performance rather than long-term strategic vision.', role: 'object', label: 'that 表语从句' },
    ],
    quizPrompt: '主句的主语部分是什么结构？',
    quizOptions: ['it 形式主语', 'What 引导的主语从句', 'executives', 'the cycle'],
    quizAnswerIdx: 1,
  },
  {
    id: 'ls-2013-1',
    year: '2013 Text 1',
    exam: '英语一',
    sentence:
      'In an era when consumers are bombarded with endless choices, brands that fail to build genuine emotional trust will quickly lose their competitive edge.',
    backbone: 'Brands will lose their competitive edge.',
    translation: '在消费者被无穷无尽的选择轰炸的时代，未能建立真正情感信任的品牌将很快失去竞争优势。',
    grammarNotes: [
      'In an era when... 为时间状语，包含 when 引导的定语从句修饰 era。',
      'that fail to build... 是修饰 brands 的限制性定语从句。',
    ],
    chunks: [
      { text: 'In an era when consumers are bombarded with endless choices,', role: 'modifier', label: '时间状语（含定语从句）' },
      { text: 'brands', role: 'subject', label: '主语' },
      { text: 'that fail to build genuine emotional trust', role: 'clause', label: '定语从句修饰 brands' },
      { text: 'will quickly lose', role: 'verb', label: '谓语动词' },
      { text: 'their competitive edge.', role: 'object', label: '宾语' },
    ],
    quizPrompt: '去掉所有修饰和从句后，句子核心主干是？',
    quizOptions: [
      'Consumers are bombarded.',
      'Brands will lose their edge.',
      'Choices fail to build trust.',
      'An era will lose brands.',
    ],
    quizAnswerIdx: 1,
  },
  {
    id: 'ls-2016-3',
    year: '2016 Text 3',
    exam: '英语一',
    sentence:
      'While the new regulation aims to protect personal privacy, critics argue that overly strict rules could stifle technological innovation among small startups.',
    backbone: 'Critics argue that rules could stifle innovation.',
    translation: '尽管新规旨在保护个人隐私，但批评者认为过于严格的规则可能会扼杀小型初创企业的技术创新。',
    grammarNotes: [
      'While 位于句首常译为“尽管/虽然”，引导让步状语从句。',
      '主句为 critics argue that...，考研阅读高频观点引出句型。',
    ],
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
    id: 'ls-2019-2',
    year: '2019 Text 2',
    exam: '英语二',
    sentence:
      'Encouraging students to question conventional wisdom, rather than merely memorizing textbook definitions, is essential for cultivating independent scientific thinking.',
    backbone: 'Encouraging students is essential.',
    translation: '鼓励学生质疑传统观念，而不仅仅是背诵课本定义，对于培养独立的科学思维至关重要。',
    grammarNotes: [
      '动名词短语 Encouraging students... 作全句主语，谓语用单数 is。',
      'rather than... 为插入对比成分，阅读时可先跳过看主干。',
    ],
    chunks: [
      { text: 'Encouraging students to question conventional wisdom,', role: 'subject', label: '动名词短语作主语' },
      { text: 'rather than merely memorizing textbook definitions,', role: 'modifier', label: '插入对比成分' },
      { text: 'is', role: 'verb', label: '系动词' },
      { text: 'essential for cultivating independent scientific thinking.', role: 'object', label: '表语 + 目的状语' },
    ],
    quizPrompt: '本句主语的中心形式是？',
    quizOptions: ['动名词短语 Encouraging...', 'students', 'textbook definitions', 'scientific thinking'],
    quizAnswerIdx: 0,
  },
  {
    id: 'ls-2021-1',
    year: '2021 Text 1',
    exam: '英语一',
    sentence:
      'There is growing evidence that remote work, once considered a temporary compromise during emergencies, is reshaping urban real estate markets permanently.',
    backbone: 'There is evidence that remote work is reshaping markets.',
    translation: '越来越多的证据表明，曾被视为紧急情况下权宜之计的远程办公，正在永久性地重塑城市房地产市场。',
    grammarNotes: [
      'that remote work... is reshaping... 为 evidence 的同位语从句。',
      'once considered... 为过去分词短语作插入语/非限制性定语，修饰 remote work。',
    ],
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
    id: 'ls-2022-3',
    year: '2022 Text 3',
    exam: '英语二',
    sentence:
      'Only when policymakers balance environmental targets with affordable energy access can the transition to green infrastructure gain broad public support.',
    backbone: 'The transition can gain public support.',
    translation: '只有当政策制定者在环境目标与可负担的能源获取之间取得平衡时，向绿色基础设施的转型才能获得广泛的公众支持。',
    grammarNotes: [
      'Only + 状语从句置于句首，主句发生部分倒装（情态动词 can 提前至主语 the transition 之前）。',
    ],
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
    id: 'ls-2023-2',
    year: '2023 Text 2',
    exam: '英语一',
    sentence:
      'What distinguishes great researchers from ordinary ones is not merely their technical mastery, but their willingness to pursue questions whose answers remain uncertain.',
    backbone: 'What distinguishes researchers is not mastery, but willingness.',
    translation: '区分卓越研究者与普通研究者的，不仅仅是他们的技术熟练度，更是他们追寻答案尚不明确的问题的意愿。',
    grammarNotes: [
      'not merely A, but B（不仅A而且B）连接两个并列表语。',
      'whose answers remain uncertain 为定语从句，修饰 questions。',
    ],
    chunks: [
      { text: 'What distinguishes great researchers from ordinary ones', role: 'clause', label: 'What 主语从句' },
      { text: 'is', role: 'verb', label: '系动词' },
      { text: 'not merely their technical mastery, but their willingness to pursue questions', role: 'object', label: '并列表语（not...but...）' },
      { text: 'whose answers remain uncertain.', role: 'clause', label: 'whose 定语从句' },
    ],
    quizPrompt: '本句表语的核心对比结构是？',
    quizOptions: ['not merely... but...', 'so... that...', 'neither... nor...', 'too... to...'],
    quizAnswerIdx: 0,
  },
]

export function analyzeLongSentenceLocally(raw: string): {
  segments: Array<{ text: string; type: 'main' | 'clause' | 'prep'; note: string }>
  connectorsFound: string[]
  tip: string
} {
  const clean = raw.trim()
  if (!clean) {
    return { segments: [], connectorsFound: [], tip: '请先输入或粘贴一句英文长难句。' }
  }

  const connectors = [
    'which',
    'that',
    'who',
    'whom',
    'whose',
    'where',
    'when',
    'while',
    'although',
    'though',
    'because',
    'since',
    'unless',
    'whether',
    'what',
  ]
  const found: string[] = []
  const lower = clean.toLowerCase()
  for (const c of connectors) {
    if (new RegExp(`\\b${c}\\b`).test(lower)) {
      found.push(c)
    }
  }

  const rawParts = clean
    .split(/(?=[,;:]|\b(?:which|that|while|although|because|when|where|who)\b)/i)
    .map((s) => s.trim())
    .filter(Boolean)

  const segments = rawParts.map((part, idx) => {
    const isClause = /^(which|that|who|whom|whose|where|when|while|although|though|because|since|unless|whether|what)\b/i.test(part)
    const isPrep = /^(in|on|at|by|for|with|from|to|of|through|despite|during|among|between)\b/i.test(part)
    return {
      text: part,
      type: (isClause ? 'clause' : isPrep ? 'prep' : idx === 0 ? 'main' : 'main') as 'main' | 'clause' | 'prep',
      note: isClause ? '从句切分块（先标出引导词）' : isPrep ? '介词短语修饰块' : '核心主干候选块',
    }
  })

  return {
    segments,
    connectorsFound: found,
    tip:
      found.length > 0
        ? `识别到 ${found.length} 个关键连接/引导词（${found.join(' / ')}）：先划掉从句与介词短语，主谓宾主干立刻清晰。`
        : '建议先找句中唯一的主句谓语动词（非分词、非不定式），再向左找主语、向右找宾语。',
  }
}
