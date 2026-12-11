import {
  getEssayMaxScore,
  getEssayWordCountRule,
  normalizeEssayScore,
  type EssayExamType,
} from '../../shared/data/englishEssays'

/**
 * 考研英语智能作文批改引擎
 * 融合考研官方大纲阅卷评分标准、离线多维度规则诊断与 AI 深度润色
 */

export interface EssayGradingResult {
  overallScore: number // 折算为满分制 (小作文10分，英一大作文20分，英二大作文15分)
  maxScore: number
  /** 官方档次（第五档最高），附分数区间，如“第四档（13~16分）” */
  tierLevel: string
  tierFeedback: string
  statistics: {
    wordCount: number
    paragraphCount: number
    sentenceCount: number
    avgWordsPerSentence: number
    typeTokenRatio: number // 词汇多样性 (不同词数/总词数)
    advancedWordCount: number
    complexSentenceRatio: number // 复合句比例
  }
  dimensionScores: {
    dimension: string
    score: number // 0-100
    weight: string
    comment: string
  }[]
  vocabularyUpgrades: {
    original: string
    suggested: string[]
    reason: string
    exampleSentence: string
  }[]
  syntaxAndGrammarIssues: {
    sentence: string
    issueType: '语法错误' | '标点规范' | '平庸句式' | '连词缺失' | '文体格式'
    description: string
    improvement: string
  }[]
  polishedVersion: string
  masterpieceHighlight: string
}

// 常见平庸词升级映射字典
const VOCABULARY_UPGRADE_RULES: Array<{
  pattern: RegExp
  original: string
  suggested: string[]
  reason: string
  exampleSentence: string
}> = [
  {
    pattern: /\bimportant\b/gi,
    original: 'important',
    suggested: ['crucial', 'pivotal', 'indispensable', 'paramount', 'of momentous significance'],
    reason: '考研阅卷人最易审阅疲劳的初级词，替换为高端形容词或 of + 抽象名词结构可迅速拉升语言档次。',
    exampleSentence: 'Self-discipline is of paramount importance for graduate aspirants.',
  },
  {
    pattern: /\bvery\s+good\b|\bgood\b/gi,
    original: 'good / very good',
    suggested: ['remarkable', 'exemplary', 'meritorious', 'splendid', 'unrivaled'],
    reason: 'good 过于口语平淡，建议换用具备学术与思辨色彩的褒义书面词汇。',
    exampleSentence: 'The project yielded remarkable and far-reaching achievements.',
  },
  {
    pattern: /\bmany\b|\ba\s+lot\s+of\b/gi,
    original: 'many / a lot of',
    suggested: ['a myriad of', 'an abundance of', 'a multitude of', 'countless', 'numerous'],
    reason: '数词量词多样化能体现词汇广度，myriad 与 multitude 属于考研英语高分闪光量词。',
    exampleSentence: 'A myriad of intertwining elements account for this trend.',
  },
  {
    pattern: /\bi\s+think\b/gi,
    original: 'I think',
    suggested: ['I harbor the conviction that', 'It is my staunch belief that', 'From my perspective,', 'I reckon that'],
    reason: '议论文大作文中避免滥用单调口语化的 I think，改用高阶名词同位语或倒装结构。',
    exampleSentence: 'I harbor the firm conviction that perseverance will ultimately triumph.',
  },
  {
    pattern: /\bbecause\b/gi,
    original: 'because',
    suggested: ['in that', 'seeing that', 'on account of the fact that', 'for the reason that'],
    reason: '以 in that 或 seeing that 替代普通 because，逻辑关系更紧密且文风古雅庄重。',
    exampleSentence: 'The policy succeeds in that it fully respects the public interest.',
  },
  {
    pattern: /\bhelp\b/gi,
    original: 'help',
    suggested: ['facilitate', 'bolster', 'reinforce', 'lend potent support to'],
    reason: 'help 词义单一，学术写作中根据语境选用促进 (facilitate) 或支撑 (bolster)。',
    exampleSentence: 'Advanced digital technologies drastically facilitate remote education.',
  },
  {
    pattern: /\bvery\s+(?!good\b)[a-z]+\b/gi,
    original: 'very + adj.',
    suggested: ['exceedingly', 'remarkably', 'profoundly', 'tremendously'],
    reason: '少用口语副词 very 叠加原级形容词，选用高级程度副词或更精确的强势形容词更显功底。',
    exampleSentence: 'Digital transformation is profoundly reshaping modern workplaces.',
  },
  {
    pattern: /\bbad\b/gi,
    original: 'bad',
    suggested: ['detrimental', 'adverse', 'undesirable', 'deleterious'],
    reason: '表达负面影响时用 detrimental/adverse 替代小学词汇 bad，学术感立刻提升。',
    exampleSentence: 'Excessive screen time exerts an adverse impact on teenagers.',
  },
  {
    pattern: /\bget\b/gi,
    original: 'get',
    suggested: ['acquire', 'obtain', 'attain', 'reap'],
    reason: 'get 在正式书面语中过于随意，依据语境替换为 acquire/attain/reap。',
    exampleSentence: 'Students can reap substantial benefits from disciplined daily reading.',
  },
  {
    pattern: /\bmake\b/gi,
    original: 'make',
    suggested: ['forge', 'foster', 'generate', 'render'],
    reason: '避免反复使用万能动词 make，换用精准动宾搭配可有效减少词频重复。',
    exampleSentence: 'Concerted efforts foster a harmonious and resilient community.',
  },
  {
    pattern: /\bbig\b/gi,
    original: 'big',
    suggested: ['substantial', 'considerable', 'pronounced', 'immense'],
    reason: '书面语中常用 substantial 或 considerable 取代泛指规模大小的 big。',
    exampleSentence: 'There exists a considerable gap between theory and real-world practice.',
  },
  {
    pattern: /\bpeople\b/gi,
    original: 'people',
    suggested: ['individuals', 'the general public', 'citizens', 'aspirants'],
    reason: '通篇高频出现 people 易显得单薄，建议交替使用 individuals/citizens/the public。',
    exampleSentence: 'More and more individuals attach growing weight to mental well-being.',
  },
]

// 考研大纲高级词汇探测集合
const ADVANCED_ACADEMIC_WORDS = new Set([
  'indispensable', 'paramount', 'burgeoning', 'deterioration', 'precipitate',
  'endeavor', 'perseverance', 'epitomize', 'transcend', 'subsidies', 'momentum',
  'paradigm', 'unprecedented', 'staggering', 'quandary', 'alleviate', 'constructive',
  'trajectory', 'intertwine', 'disparity', 'harmonious', 'counter-current', 'resurgence',
  'artisanal', 'nostalgia', 'underscore', 'disembodied', 'stifle', 'orchestrate',
])

/**
 * 本地多维度智能作文批改算法 (即便在离线或未挂载大型模型时亦能 0 毫秒极速产出专业诊断)
 */
export function gradeEssayLocally(
  essayText: string,
  essayType: 'small_essay' | 'big_essay' = 'big_essay',
  examType: EssayExamType | 'both' = 'english_1'
): EssayGradingResult {
  const cleanText = essayText.trim()
  const words = cleanText.match(/[a-zA-Z]+(?:'[a-zA-Z]+)?/g) || []
  const wordCount = words.length
  const paragraphs = cleanText.split(/\n+/).filter((p) => p.trim().length > 0)
  const paragraphCount = paragraphs.length
  const rawSentences = cleanText.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean)
  const sentenceCount = rawSentences.length || 1

  const avgWordsPerSentence = Math.round((wordCount / sentenceCount) * 10) / 10

  // 词汇多样性 TTR
  const uniqueWords = new Set(words.map((w) => w.toLowerCase()))
  const typeTokenRatio = wordCount > 0 ? Math.round((uniqueWords.size / wordCount) * 100) / 100 : 0

  // 高阶大纲词命中统计
  let advancedWordCount = 0
  words.forEach((w) => {
    if (ADVANCED_ACADEMIC_WORDS.has(w.toLowerCase())) {
      advancedWordCount++
    }
  })

  // 复合句统计 (包含 which, that, where, although, whereas, because, if, unless 等连接词)
  const complexConnectors = /\b(which|that|who|whom|whose|where|when|why|although|though|even though|whereas|while|because|since|unless|if|as long as)\b/i
  let complexSentenceCount = 0
  rawSentences.forEach((s) => {
    if (complexConnectors.test(s)) complexSentenceCount++
  })
  const complexSentenceRatio = Math.round((complexSentenceCount / sentenceCount) * 100)

  // 词汇升级分析（小作文注重得体自然，不误把 I think 替换为议论文浮夸套话）
  const vocabularyUpgrades: EssayGradingResult['vocabularyUpgrades'] = []
  VOCABULARY_UPGRADE_RULES.forEach((rule) => {
    if (essayType === 'small_essay' && rule.original === 'I think') return
    if (rule.pattern.test(cleanText)) {
      vocabularyUpgrades.push({
        original: rule.original,
        suggested: rule.suggested,
        reason: rule.reason,
        exampleSentence: rule.exampleSentence,
      })
    }
  })

  // 句式、拼写与高频中式英语语法诊断
  const syntaxAndGrammarIssues: EssayGradingResult['syntaxAndGrammarIssues'] = []
  const CHINESE_ENGLISH_CHECKS: Array<{
    pattern: RegExp
    issueType: EssayGradingResult['syntaxAndGrammarIssues'][number]['issueType']
    description: string
    fix: (matched: string) => string
  }> = [
    {
      pattern: /\bi\b(?!['’]?[a-z])/g,
      issueType: '语法错误',
      description: '英文第一人称主格代词 I 在任何位置都必须大写。',
      fix: () => 'I',
    },
    {
      pattern: /\b([a-z]{2,})\s+\1\b/i,
      issueType: '标点规范',
      description: '检测到相邻重复单词，属于常见笔误或手写漏查，务必通读剔除多余词。',
      fix: (m) => m.split(/\s+/)[0],
    },
    {
      pattern: /\ba\s+(apple|important|essay|hour|honest|idea|organization|environment|example|effect|opportunity|issue|increase|event|opinion)\b/i,
      issueType: '语法错误',
      description: '以元音音素开头的单词前应使用不定冠词 an 而非 a。',
      fix: (m) => m.replace(/^a\s+/i, 'an '),
    },
    {
      pattern: /\bI\s+am\s+agree\b/i,
      issueType: '语法错误',
      description: 'agree 为实义动词，不能在前面直接套系动词 am（常见中式英语高频扣分错）。',
      fix: () => 'I agree',
    },
    {
      pattern: /\bvery\s+(?:like|enjoy|love|hope|want)\b/i,
      issueType: '语法错误',
      description: 'very 不可直接修饰实义动词，应改用 very much 置于句末，或换用 deeply/keenly/genuinely 等副词。',
      fix: (m) => m.replace(/\bvery\s+/i, 'genuinely '),
    },
    {
      pattern: /\bmore\s+(?:better|easier|harder|worse|faster|higher|stronger)\b/i,
      issueType: '语法错误',
      description: '单音节比较级前不能再叠加 more 构成双重比较级。',
      fix: (m) => m.replace(/\bmore\s+/i, 'far '),
    },
    {
      pattern: /\bin\s+the\s+future\s+years\b/i,
      issueType: '语法错误',
      description: 'future 无需与 years 堆叠成 in the future years，地道表达为 in the coming years 或 in the future。',
      fix: () => 'in the coming years',
    },
    {
      pattern: /\bthere\s+(?:have|has)\b/i,
      issueType: '语法错误',
      description: 'There be 存现句不可混用 have/has 替代 is/are。',
      fix: () => 'there are',
    },
    {
      pattern: /\b(?:although|though)\b[^.?!]{1,120}\bbut\b/i,
      issueType: '语法错误',
      description: '英文中 although/though 与 but 不能在同一复句中同时连用，保留其一即可。',
      fix: (m) => m.replace(/\bbut\b/i, '').replace(/\s{2,}/g, ' ').trim(),
    },
    {
      pattern: /\bbecause\b[^.?!]{1,120}\bso\b/i,
      issueType: '语法错误',
      description: '英文中 because 与 so 不可同时使用，请删去其中之一。',
      fix: (m) => m.replace(/\bso\b/i, '').replace(/\s{2,}/g, ' ').trim(),
    },
  ]

  rawSentences.forEach((sentence) => {
    // 句首小写检查（跳过落款缩写或纯数字起始）
    if (/^[a-z]/.test(sentence)) {
      syntaxAndGrammarIssues.push({
        sentence,
        issueType: '标点规范',
        description: '英文句子首字母未大写，属于阅卷印象扣分细节。',
        improvement: sentence.charAt(0).toUpperCase() + sentence.slice(1),
      })
    }

    for (const chk of CHINESE_ENGLISH_CHECKS) {
      chk.pattern.lastIndex = 0
      const match = chk.pattern.exec(sentence)
      if (match) {
        syntaxAndGrammarIssues.push({
          sentence,
          issueType: chk.issueType,
          description: chk.description,
          improvement: sentence.replace(match[0], chk.fix(match[0])),
        })
      }
    }

    // 检查逗号连接两句无连词 (Comma Splice 初步扫描)
    if (sentence.includes(',') && sentence.split(',').length >= 3 && !complexConnectors.test(sentence)) {
      syntaxAndGrammarIssues.push({
        sentence,
        issueType: '连词缺失',
        description: '单句中并列从句较长但缺少适当从属连词，易造成逗号拼接句 (Comma Splice) 语法扣分。',
        improvement: '可适度拆分为两句，或在分句前添加 Although, While 或分号连接。',
      })
    }
    // 检查过短的碎片句 (少于 5 词)
    const sWords = sentence.split(/\s+/).length
    if (sWords > 0 && sWords < 5 && essayType === 'big_essay') {
      syntaxAndGrammarIssues.push({
        sentence,
        issueType: '平庸句式',
        description: '句子过短，缺乏考研英语议论文所要求的学术延展度与从属层次。',
        improvement: '建议利用分词短语 (doing/done) 或同位语从句与后句进行自然合并。',
      })
    }
  })

  // 满分基准与官方大纲词数规则
  const maxScore = getEssayMaxScore(examType, essayType)
  const wordRule = getEssayWordCountRule(examType, essayType)

  // 零档门控：有效英文单词不足 15 词，无法按大纲标准评价
  if (wordCount < 15) {
    const zeroNorm = normalizeEssayScore(0, examType, essayType)
    return {
      overallScore: zeroNorm.score,
      maxScore: zeroNorm.maxScore,
      tierLevel: `${zeroNorm.tier.tier}（${zeroNorm.tier.range}分）`,
      tierFeedback: '所传达的信息或所用语言太少（不足 15 词），对照官方《考试大纲》评定为零档，请完整作答后再提交批改。',
      statistics: {
        wordCount,
        paragraphCount,
        sentenceCount: rawSentences.length,
        avgWordsPerSentence,
        typeTokenRatio,
        advancedWordCount,
        complexSentenceRatio,
      },
      dimensionScores:
        essayType === 'small_essay'
          ? [
              { dimension: '内容篇幅与词数规格', score: 5, weight: '25%', comment: `当前仅 ${wordCount} 词（大纲要求 ${wordRule.label}），内容严重不足。` },
              { dimension: '文体格式与语体恰当性', score: 5, weight: '30%', comment: '文本过短，无法判断应用文格式与交际语体是否恰当。' },
              { dimension: '语言准确性与逻辑衔接', score: 5, weight: '25%', comment: '语料过少，无法形成有效连贯表达。' },
              { dimension: '词汇得体度与表达清晰度', score: 5, weight: '20%', comment: '请补充完整书信/告示正文内容。' },
            ]
          : [
              { dimension: '篇幅规格与要点承载', score: 5, weight: '25%', comment: `当前仅 ${wordCount} 词（大纲要求 ${wordRule.label}），内容严重不足。` },
              { dimension: '词汇多样度与大纲高阶词', score: 5, weight: '25%', comment: '有效词汇不足，无法评估词汇广度。' },
              { dimension: '句式丰富度与语法严谨性', score: 5, weight: '30%', comment: '缺乏完整论述句段。' },
              { dimension: '篇章结构与逻辑衔接', score: 5, weight: '20%', comment: '尚未形成完整篇章结构。' },
            ],
      vocabularyUpgrades,
      syntaxAndGrammarIssues,
      polishedVersion: cleanText,
      masterpieceHighlight:
        essayType === 'small_essay'
          ? '“I would be truly grateful if you could take my suggestions into consideration, and I am looking forward to your favorable reply at your earliest convenience.”'
          : '“Only through concerted endeavors and unwavering perseverance can we embrace a more enlightened future.”',
    }
  }

  // 1. 内容篇幅与词数规格分（无 50 分虚高保底，严格对照官方词数阶梯）
  let lenScore = 92
  if (wordCount < wordRule.severeUnderMin) {
    lenScore = Math.max(25, Math.round((wordCount / wordRule.severeUnderMin) * 48))
  } else if (wordCount < wordRule.softUnderMin) {
    lenScore = 68
  } else if (wordCount < wordRule.officialMin) {
    lenScore = 78
  } else if (wordCount <= wordRule.officialMax) {
    lenScore = 96
  } else if (wordCount <= wordRule.softOverMax) {
    lenScore = 90
  } else {
    lenScore = 85
  }

  // 2. 词汇多样度与大纲词汇分（去掉 Math.max(50, ...) 保底）
  let vocabScore = Math.round(typeTokenRatio * 88 + advancedWordCount * 6 + (wordCount >= wordRule.softUnderMin ? 14 : 4))
  vocabScore = Math.max(20, Math.min(98, vocabScore))

  // 3. 句式多样性与语法规范分（去掉 Math.max(50, ...) 保底）
  let syntaxScore = Math.round(
    complexSentenceRatio * 0.72 +
      (avgWordsPerSentence >= 14 ? 32 : avgWordsPerSentence >= 10 ? 22 : 12) +
      (wordCount >= wordRule.softUnderMin ? 12 : 4)
  )
  if (syntaxAndGrammarIssues.length > 0) {
    syntaxScore -= Math.min(24, syntaxAndGrammarIssues.length * 7)
  }
  syntaxScore = Math.max(20, Math.min(96, syntaxScore))

  const cohesionRegex = /\b(however|moreover|furthermore|therefore|consequently|firstly|secondly|in conclusion|to sum up|in addition|on the other hand|first of all|additionally|meanwhile)\b/gi
  const cohesionMatches = cleanText.match(cohesionRegex)?.length || 0

  let dimensionScores: EssayGradingResult['dimensionScores']
  let weightedTotal = 0

  if (essayType === 'small_essay') {
    // A 节小作文（应用文）：侧重要点覆盖、文体格式与语体恰当、语言准确与连贯衔接
    const hasSalutation = /^(dear\s+|to\s+whom|hi\s+|hello\s+|notice\b|announcement\b)/im.test(cleanText)
    const hasSignOff = /(yours\s+(sincerely|faithfully|truly)|sincerely|best\s+regards|li\s+ming|student\s+union)/i.test(cleanText)
    const hasCommTone = /\b(writing to|thank you|look forward|inform|invite|apologize|recommend|suggest|apply|grateful|appreciate)\b/i.test(cleanText)

    if (!hasSalutation) {
      syntaxAndGrammarIssues.push({
        sentence: paragraphs[0] || cleanText.slice(0, 60),
        issueType: '文体格式',
        description: '未检测到标准的英文应用文称呼/标题（如 Dear Sir or Madam, / Dear Paul, / Notice），可能按 A 节格式要求扣分。',
        improvement: '建议在首行补全对应收件人称呼或告示标题，并与正文空行区分。',
      })
    }
    if (!hasSignOff) {
      syntaxAndGrammarIssues.push({
        sentence: paragraphs[paragraphs.length - 1] || cleanText.slice(-60),
        issueType: '文体格式',
        description: '未检测到应用文规范落款与署名（考研书信按指令须用 Li Ming，告示可用 Student Union 等）。',
        improvement: '请在文末补全礼貌结尾语及落款（例如 Yours sincerely,\\nLi Ming），切忌使用真实姓名。',
      })
    }

    let formatScore = 45
    if (hasSalutation) formatScore += 22
    if (hasSignOff) formatScore += 22
    if (hasCommTone) formatScore += 10
    if (paragraphCount >= 3 && paragraphCount <= 6) formatScore = Math.min(98, formatScore + 3)
    else if (paragraphCount === 1) formatScore = Math.min(formatScore, 55)
    formatScore = Math.max(20, Math.min(98, formatScore))

    let structCohesionScore = paragraphCount >= 3 && paragraphCount <= 6 ? 88 : paragraphCount === 2 ? 80 : 45
    structCohesionScore = Math.min(96, structCohesionScore + Math.min(8, cohesionMatches * 3))
    const langAccuracyScore = Math.max(20, Math.min(96, Math.round(syntaxScore * 0.65 + structCohesionScore * 0.35)))

    weightedTotal = lenScore * 0.25 + formatScore * 0.3 + langAccuracyScore * 0.25 + vocabScore * 0.2

    dimensionScores = [
      {
        dimension: '内容篇幅与词数规格',
        score: lenScore,
        weight: '25%',
        comment: `当前共 ${wordCount} 词（大纲 A 节要求 ${wordRule.label}），分段 ${paragraphCount} 段。${
          wordCount >= wordRule.officialMin && wordCount <= wordRule.officialMax
            ? '篇幅精炼恰当，符合应用文黄金长度。'
            : wordCount < wordRule.softUnderMin
              ? '词数偏少，易导致题目要求要点展开不足而被酌情扣分。'
              : '建议微调篇幅控制在 100 词左右，注意对照真题要点逐一覆盖。'
        }`,
      },
      {
        dimension: '文体格式与语体恰当性',
        score: formatScore,
        weight: '30%',
        comment: `${hasSalutation ? '✓ 已含称呼/标题' : '✗ 缺少称呼/标题'}；${hasSignOff ? '✓ 已含落款署名' : '✗ 缺少规范落款'}；${
          hasCommTone ? '交际目的明确，语体较得体。' : '建议强化首段写信目的句与礼貌交际用语。'
        }`,
      },
      {
        dimension: '语言准确性与逻辑衔接',
        score: langAccuracyScore,
        weight: '25%',
        comment: `平均句长 ${avgWordsPerSentence} 词，复合句占比 ${complexSentenceRatio}%，衔接词命中 ${cohesionMatches} 处。小作文重在表意准确清晰，少出语法低级失误。`,
      },
      {
        dimension: '词汇得体度与表达清晰度',
        score: vocabScore,
        weight: '20%',
        comment: `词汇丰富度为 ${typeTokenRatio}。应用文不强求生僻长难词堆砌，关键在于搭配地道、语域贴合。`,
      },
    ]
  } else {
    // B 节大作文（议论文）：侧重篇幅要点阐述、词汇/句式多样性与准确性、结构连贯
    let structScore = 82
    if (paragraphCount === 3 || paragraphCount === 4) structScore = 92
    else if (paragraphCount === 2) structScore = 76
    else if (paragraphCount === 1) structScore = 30
    structScore = Math.max(20, Math.min(98, structScore + Math.min(6, cohesionMatches * 2)))

    weightedTotal = lenScore * 0.25 + vocabScore * 0.25 + syntaxScore * 0.3 + structScore * 0.2

    dimensionScores = [
      {
        dimension: '篇幅规格与要点承载',
        score: lenScore,
        weight: '25%',
        comment: `当前共 ${wordCount} 词（大纲 B 节要求 ${wordRule.label}），分段 ${paragraphCount} 段。${
          wordCount >= wordRule.officialMin && wordCount <= wordRule.officialMax
            ? '篇幅饱满，完全符合考研大纲黄金字数区间。'
            : wordCount < wordRule.severeUnderMin
              ? '词数严重不足，难以充分完成描述、阐释与评论三项任务。'
              : '建议将篇幅调控至大纲目标区间，避免因过短或冗长影响阅卷观感。'
        }`,
      },
      {
        dimension: '词汇多样度与大纲高阶词',
        score: vocabScore,
        weight: '25%',
        comment: `词汇丰富度为 ${typeTokenRatio}，识别出 ${advancedWordCount} 个考研高阶大纲词汇。建议替换文中的通用平庸词。`,
      },
      {
        dimension: '句式丰富度与语法严谨性',
        score: syntaxScore,
        weight: '30%',
        comment: `复合句占比 ${complexSentenceRatio}%，平均句长 ${avgWordsPerSentence} 词。长短句错落有致，有助于博得高档次分。`,
      },
      {
        dimension: '篇章结构与逻辑衔接',
        score: structScore,
        weight: '20%',
        comment: `${
          paragraphCount === 3 || paragraphCount === 4
            ? `采用清晰${paragraphCount}段式论述框架，检测到 ${cohesionMatches} 处显性逻辑衔接词。`
            : '建议采用经典三段式（描述图画/图表 -> 阐释原因/意义 -> 个人评论/建议）以增强层次感。'
        }`,
      },
    ]
  }

  let rawOverall = (weightedTotal / 100) * maxScore
  const severeUnderWord = wordCount < wordRule.severeUnderMin
  if (severeUnderWord) {
    rawOverall = Math.min(rawOverall, maxScore * 0.55)
  }

  const normalized = normalizeEssayScore(rawOverall, examType, essayType)
  const overallScore = normalized.score
  const officialTier = normalized.tier
  const tierLevel = `${officialTier.tier}（${officialTier.range}分）`
  const TIER_FEEDBACK: Record<string, string> = {
    第五档: '接近大纲第五档描述：要点齐全且阐述充分，语法结构和词汇丰富准确，衔接自然。保持即可，注意检查拼写与标点。',
    第四档: '接近大纲第四档：要点基本齐全，语言基本准确。想进第五档，重点把每个要点展开说透，并减少复杂句里的个别错误。',
    第三档: '接近大纲第三档：多数要点已覆盖，但有遗漏或阐述不足，存在一些语法和词汇错误。先逐条对照题目要求补全要点，再提升句式多样性。',
    第二档: '接近大纲第二档：有要点遗漏或无关内容，语法结构单调，错误较多影响理解。建议先按题目要求列提纲，保证每个要点都写到。',
    第一档: '接近大纲第一档：明显遗漏主要内容，语言错误多、缺少分段。建议从真题范文精读和基础句型训练开始。',
    零档: '信息或语言太少，无法评价，或内容与题目无关。请先完整作答再提交批改。',
  }
  const tierFeedback =
    (TIER_FEEDBACK[officialTier.tier] || '') +
    (severeUnderWord ? '（注：当前词数明显低于大纲要求，已按评分原则酌情降分。）' : '')

  // 规则轻度润色示范（小作文避免生硬替换 I think）
  let polishedVersion = cleanText
    .replace(/\bimportant\b/gi, 'paramount')
    .replace(/\bmany\b/gi, 'a myriad of')
    .replace(/\bbecause\b/gi, 'in that')
    .replace(/\bvery good\b/gi, 'exceptional')
  if (essayType === 'big_essay') {
    polishedVersion = polishedVersion.replace(/\bi think\b/gi, 'I harbor the conviction that')
  }

  return {
    overallScore,
    maxScore,
    tierLevel,
    tierFeedback,
    statistics: {
      wordCount,
      paragraphCount,
      sentenceCount,
      avgWordsPerSentence,
      typeTokenRatio,
      advancedWordCount,
      complexSentenceRatio,
    },
    dimensionScores,
    vocabularyUpgrades,
    syntaxAndGrammarIssues,
    polishedVersion,
    masterpieceHighlight:
      essayType === 'small_essay'
        ? '“I would be truly grateful if you could take my suggestions into consideration, and I am looking forward to your favorable reply at your earliest convenience.”'
        : '“Only through concerted endeavors and unwavering perseverance can we embrace a more enlightened future.”',
  }
}
