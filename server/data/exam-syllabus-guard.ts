import { CORE_SYLLABUS, type SyllabusNode } from './syllabus.js'

export type ExamScopeId =
  | 'auto'
  | 'cs_408'
  | 'math_1'
  | 'math_2'
  | 'math_3'
  | 'politics'
  | 'english_1'
  | 'english_2'

export type ConcreteExamScopeId = Exclude<ExamScopeId, 'auto'>

export interface OutOfScopePattern {
  pattern: RegExp
  reason: string
}

export interface ResolvedExamProfile {
  examScope: ConcreteExamScopeId
  examScopeLabel: string
  domain: 'cs_408' | 'math' | 'politics' | 'english' | 'general'
  subject: string
  matchedNodes: SyllabusNode[]
  allowedOutlineSummary: string
  forbiddenTopics: string[]
  outOfScopePatterns: OutOfScopePattern[]
}

const EXAM_SCOPE_LABELS: Record<ConcreteExamScopeId, string> = {
  cs_408: '408 计算机统考',
  math_1: '考研数学一',
  math_2: '考研数学二',
  math_3: '考研数学三',
  politics: '考研政治',
  english_1: '考研英语一',
  english_2: '考研英语二',
}

const FORBIDDEN_TOPICS_MAP: Record<ConcreteExamScopeId, string[]> = {
  cs_408: [
    '红黑树 / B树 / B+树 / AVL 树的复杂删除过程与底层实现代码细节（408 大纲只要求掌握其定义、性质、高度/查找特性与插入调整概念）',
    '竞赛级高级数据结构与算法：线段树、树状数组、字典树 (Trie)、AC 自动机、后缀数组、斐波那契堆、网络流/最大流/最小割、二分图匹配、Bellman-Ford / SPFA / Johnson 算法、状态压缩 DP / 数位 DP',
    '组成原理超纲硬件细节：超标量乱序执行、Tomasulo 算法、分支预测器 (BHT/BTB) 细节、MESI 缓存一致性协议状态机细节',
    '操作系统超纲工程细节：微内核架构源码细节、Linux 内核具体函数名、实时调度 EDF/RMS 算法计算',
    '计算机网络超纲协议细节：IPv6 隧道过渡计算、BGP 选路属性细节、HTTP/3 QUIC 底层帧格式、TLS 1.3 密码学握手细节、SDN OpenFlow、Redis/Kafka/K8s 等工程中间件',
  ],
  math_2: [
    '严禁出现无穷级数（常数项级数敛散性、幂级数收敛域与求和、泰勒/麦克劳林级数展开求和、傅里叶级数）',
    '严禁出现概率论与数理统计（随机变量、分布函数、概率密度、数学期望、方差、协方差、贝叶斯公式、大数定律、中心极限定理、参数估计）',
    '严禁出现空间解析几何与向量代数（空间直线/平面/曲面方程、方向导数、梯度、散度、旋度）',
    '严禁出现三重积分、曲线积分、曲面积分、格林公式、高斯公式、斯托克斯公式',
    '严禁出现本科数学专业课与竞赛超纲内容（实变函数、勒贝格积分、复变函数与留数定理、泛函分析、抽象代数/群环域、若尔当标准型/Jordan 块、拓扑学、微分流形）',
  ],
  math_1: [
    '严禁出现本科数学专业课与竞赛超纲内容：实变函数、测度论、勒贝格积分、复变函数与留数定理、泛函分析（巴拿赫/希尔伯特空间）、抽象代数（群环域）、微分几何/流形、拓扑学、若尔当标准型/Jordan 块、偏微分方程一般理论、超越统考大纲的冷门竞赛技巧',
  ],
  math_3: [
    '严禁出现空间解析几何与向量代数、三重积分、曲线积分、曲面积分、格林公式、高斯公式、斯托克斯公式、方向导数/梯度/散度/旋度',
    '严禁出现傅里叶级数、欧拉方程、伯努利微分方程、假设检验与置信区间估计',
    '严禁出现本科数学专业课与竞赛超纲内容：实变函数、勒贝格积分、复变函数留数、泛函分析、抽象代数、若尔当标准型/Jordan 块',
  ],
  politics: [
    '严禁考查冷门史料考据、未纳入最新版考研政治统考大纲的过时表述或偏僻学术争议；严格紧扣马原、毛中特与新时代思想、史纲、思修法治统考核心概念与官方规范表述',
  ],
  english_1: [
    '严禁考查 GRE/GMAT/医学/法律生僻专业词汇或纯语言学理论术语；严格紧扣考研英语一大纲 5500 词、熟词生义、长难句语法与真题阅读命题逻辑',
  ],
  english_2: [
    '严禁考查 GRE/GMAT/医学/法律生僻专业词汇或纯语言学理论术语；严格紧扣考研英语二大纲词汇、长难句语法与偏实用科普/商科真题阅读命题逻辑，不照搬英一偏难怪语法',
  ],
}

const OUT_OF_SCOPE_PATTERNS_MAP: Record<ConcreteExamScopeId, OutOfScopePattern[]> = {
  cs_408: [
    {
      pattern: /线段树|树状数组|AC自动机|后缀数组|斐波那契堆|网络流|最大流|最小割|Bellman-Ford|SPFA|Johnson算法|Tomasulo|MESI|OpenFlow|QUIC|红黑树.{0,6}删除|B\+?树.{0,6}删除/i,
      reason: '命中 408 统考明确超纲的竞赛算法或底层工程扩展知识点',
    },
  ],
  math_2: [
    {
      pattern: /无穷级数|常数项级数|幂级数|收敛半径|傅里叶级数|随机变量|概率密度|数学期望|方差\s*D\(|协方差|正态分布|泊松分布|贝叶斯|三重积分|曲线积分|曲面积分|格林公式|高斯公式|斯托克斯公式|方向导数|散度|旋度|勒贝格|留数定理|泛函分析|若尔当|Jordan/i,
      reason: '命中考研数学二明确不考内容（级数 / 概率统计 / 空间解析几何 / 三重及线面积分 / 专业数学）',
    },
  ],
  math_1: [
    {
      pattern: /勒贝格|测度论|留数定理|复变函数|泛函分析|巴拿赫|希尔伯特空间|群论|环论|若尔当|Jordan块|微分流形|拓扑空间/i,
      reason: '命中考研数学一明确超纲的数学专业课内容',
    },
  ],
  math_3: [
    {
      pattern: /三重积分|曲线积分|曲面积分|格林公式|高斯公式|斯托克斯公式|傅里叶级数|方向导数|散度|旋度|欧拉方程|假设检验|置信区间|勒贝格|留数定理|泛函分析|若尔当|Jordan/i,
      reason: '命中考研数学三明确不考内容（线面积分 / 空间几何 / 傅里叶级数 / 假设检验 / 专业数学）',
    },
  ],
  politics: [],
  english_1: [],
  english_2: [],
}

function countKeywordMatches(text: string, keywords: string[]): number {
  let score = 0
  for (const kw of keywords) {
    if (text.includes(kw.toLowerCase())) {
      score += 1
    }
  }
  return score
}

function isValidExamScope(scope?: string): scope is ConcreteExamScopeId {
  return Boolean(
    scope &&
    ['cs_408', 'math_1', 'math_2', 'math_3', 'politics', 'english_1', 'english_2'].includes(scope)
  )
}

function detectMathSubSubject(lowerText: string, examScope: ConcreteExamScopeId): string {
  const laScore = countKeywordMatches(lowerText, [
    '线性代数', '线代', '矩阵', '行列式', '特征值', '特征向量', '伴随矩阵',
    '逆矩阵', '矩阵的秩', '二次型', '正定', '线性相关', '线性无关', '基础解系', '相似对角化',
  ])
  const probScore = examScope === 'math_2'
    ? 0
    : countKeywordMatches(lowerText, [
        '概率论', '数理统计', '随机变量', '分布函数', '概率密度', '数学期望', '方差',
        '协方差', '相关系数', '正态分布', '泊松分布', '贝叶斯', '全概率', '大数定律', '中心极限定理',
      ])
  const calcScore = countKeywordMatches(lowerText, [
    '高等数学', '高数', '微积分', '极限', '连续', '导数', '微分', '中值定理',
    '罗尔', '拉格朗日', '泰勒', '洛必达', '积分', '二重积分', '微分方程', '级数', '偏导数',
  ])

  if (probScore > 0 && probScore >= laScore && probScore >= calcScore) {
    return '概率论与数理统计'
  }
  if (laScore > 0 && laScore >= calcScore) {
    return '线性代数'
  }
  return '高等数学'
}

function detect408SubSubject(lowerText: string): string {
  const dsScore = countKeywordMatches(lowerText, [
    '数据结构', '线性表', '链表', '栈', '队列', '二叉树', '哈夫曼', 'wpl',
    'avl', '并查集', '图', '邻接矩阵', 'bfs', 'dfs', '最小生成树', 'dijkstra',
    '拓扑排序', '关键路径', '折半查找', '散列表', '哈希', '快速排序', '堆排序', '归并排序',
  ])
  const coScore = countKeywordMatches(lowerText, [
    '组成原理', '组原', '补码', 'ieee 754', '浮点数', '定点数', 'cache',
    '高速缓存', '直接映射', '组相联', '主存', '虚拟存储器', 'tlb', '流水线',
    '数据冒险', '指令系统', '数据通路', '中断', 'dma', '总线', 'cpu',
  ])
  const osScore = countKeywordMatches(lowerText, [
    '操作系统', '进程', '线程', 'pv操作', '信号量', '临界区', '互斥', '同步',
    '死锁', '银行家算法', '页面置换', 'lru', 'fifo', 'clock', 'belady',
    '请求分页', '缺页', 'inode', '混合索引', '磁盘调度', '文件系统',
  ])
  const cnScore = countKeywordMatches(lowerText, [
    '计算机网络', '计网', '物理层', '数据链路层', 'csma/cd', '最小帧长', '以太网',
    '网络层', 'ipv4', 'cidr', '子网掩码', 'arp', '路由', 'icmp', '传输层',
    'tcp', 'udp', '三次握手', '四次挥手', '滑动窗口', '拥塞控制', '慢开始', '快恢复', 'dns', 'http',
  ])

  const candidates: Array<{ subject: string; score: number }> = [
    { subject: '数据结构', score: dsScore },
    { subject: '计算机组成原理', score: coScore },
    { subject: '操作系统', score: osScore },
    { subject: '计算机网络', score: cnScore },
  ].sort((a, b) => b.score - a.score)

  return candidates[0].score > 0 ? candidates[0].subject : '数据结构'
}

function detectPoliticsSubSubject(lowerText: string): string {
  if (countKeywordMatches(lowerText, ['马原', '马克思主义', '唯物辩证法', '唯物史观', '矛盾', '实践', '认识论', '剩余价值', '商品二因素']) > 0) {
    return '马克思主义基本原理'
  }
  if (countKeywordMatches(lowerText, ['习思想', '新时代', '中国式现代化', '高质量发展', '新质生产力', '两个结合', '两个确立', '总体国家安全观']) > 0) {
    return '习近平新时代中国特色社会主义思想概论'
  }
  if (countKeywordMatches(lowerText, ['史纲', '近代史', '辛亥革命', '五四运动', '长征', '遵义会议', '抗日战争', '解放战争', '十一届三中全会']) > 0) {
    return '中国近现代史纲要'
  }
  if (countKeywordMatches(lowerText, ['思修', '法治', '道德', '人生观', '价值观', '核心价值观', '宪法', '依法治国']) > 0) {
    return '思想道德与法治'
  }
  if (countKeywordMatches(lowerText, ['时政', '形势与政策', '当代世界经济与政治', '全球治理', '人类命运共同体']) > 0) {
    return '形势与政策以及当代世界经济与政治'
  }
  return '毛泽东思想和中国特色社会主义理论体系概论'
}

function detectEnglishSubSubject(lowerText: string): string {
  if (countKeywordMatches(lowerText, ['完形', '完形填空', '知识运用', '固定搭配', '原词复现']) > 0) {
    return '英语知识运用（完形填空）'
  }
  if (countKeywordMatches(lowerText, ['新题型', '七选五', '段落排序', '多项对应', '小标题对应']) > 0) {
    return '阅读理解 Part B（新题型）'
  }
  if (countKeywordMatches(lowerText, ['翻译', '英译汉', '划线句', '整段翻译']) > 0) {
    return '阅读理解 Part C（英译汉）'
  }
  if (countKeywordMatches(lowerText, ['作文', '写作', '小作文', '大作文', '图画作文', '图表作文', '应用文', '书信']) > 0) {
    return '写作'
  }
  if (countKeywordMatches(lowerText, ['5500', '词汇', '熟词生义', '词根', '长难句', '定语从句', '虚拟语气', '倒装']) > 0) {
    return '语言知识'
  }
  return '阅读理解 Part A'
}

function selectRelevantSyllabusNodes(
  lowerText: string,
  domain: ResolvedExamProfile['domain'],
  subject: string,
  examScope: ConcreteExamScopeId
): SyllabusNode[] {
  if (domain === 'general') {
    return []
  }

  const scopedSyllabus = CORE_SYLLABUS.filter(
    n => n.domain === domain && (!n.examScopes || n.examScopes.includes(examScope))
  )
  const subjectNodes = scopedSyllabus.filter(n => n.subject === subject)
  const pool = subjectNodes.length > 0 ? subjectNodes : scopedSyllabus

  const scored = pool.map(node => {
    let score = 0
    for (const kw of node.keywords) {
      if (lowerText.includes(kw.toLowerCase())) score += 3
    }
    if (lowerText.includes(node.level1.toLowerCase())) score += 3
    if (lowerText.includes(node.level2.toLowerCase())) score += 2
    if (lowerText.includes(node.level3.toLowerCase())) score += 2
    return { node, score }
  })

  scored.sort((a, b) => b.score - a.score)
  const topMatched = scored.filter(item => item.score > 0).slice(0, 5).map(item => item.node)
  if (topMatched.length >= 2) {
    return topMatched
  }
  return pool.slice(0, 4)
}

export function resolveExamProfile(params: {
  title?: string
  content?: string
  path?: string
  explicitDomain?: string
  explicitExamScope?: ExamScopeId
  explicitSubject?: string
  preferredMathScope?: 'math_1' | 'math_2' | 'math_3'
}): ResolvedExamProfile {
  const {
    title = '',
    content = '',
    path: filePath = '',
    explicitDomain,
    explicitExamScope,
    explicitSubject,
    preferredMathScope,
  } = params

  const metaText = `${title} ${filePath}`.toLowerCase()
  const contentSample = (content || '').slice(0, 2500).toLowerCase()
  const combinedText = `${metaText} ${contentSample}`

  let examScope: ConcreteExamScopeId = 'cs_408'
  let domain: ResolvedExamProfile['domain'] = 'cs_408'

  if (isValidExamScope(explicitExamScope)) {
    examScope = explicitExamScope
    if (examScope === 'cs_408') domain = 'cs_408'
    else if (examScope.startsWith('math_')) domain = 'math'
    else if (examScope === 'politics') domain = 'politics'
    else domain = 'english'
  } else {
    // 先依据显式 domain，再结合标题/路径/正文关键词打分
    if (explicitDomain === 'math') domain = 'math'
    else if (explicitDomain === 'cs_408') domain = 'cs_408'
    else if (explicitDomain === 'politics') domain = 'politics'
    else if (explicitDomain === 'english') domain = 'english'
    else {
      const mathScore = countKeywordMatches(combinedText, [
        '数学', '高数', '线代', '微积分', '概率', '极限', '导数', '矩阵', '行列式',
        '特征值', '中值定理', '积分', '级数', '随机变量', '方差', '数学期望', '数一', '数二', '数三',
      ])
      const csScore = countKeywordMatches(combinedText, [
        '408', '数据结构', '组成原理', '组原', '操作系统', '计算机网络', '计网',
        '二叉树', '哈夫曼', '链表', 'cache', '流水线', '信号量', 'pv操作', '死锁',
        '页表', 'tcp', 'ip', '子网掩码', '排序', '图遍历', '复杂度',
      ])
      const politicsScore = countKeywordMatches(combinedText, [
        '政治', '马原', '毛中特', '史纲', '思修', '唯物辩证法', '剩余价值', '马克思主义', '新民主主义',
      ])
      const englishScore = countKeywordMatches(combinedText, [
        '考研英语', '英语一', '英语二', '长难句', '阅读理解', '完形填空', '新题型', '熟词生义',
      ])

      const best = [
        { domain: 'cs_408' as const, score: csScore },
        { domain: 'math' as const, score: mathScore },
        { domain: 'politics' as const, score: politicsScore },
        { domain: 'english' as const, score: englishScore },
      ].sort((a, b) => b.score - a.score)[0]

      domain = best.score > 0 ? best.domain : 'cs_408'
    }

    if (domain === 'cs_408') {
      examScope = 'cs_408'
    } else if (domain === 'politics') {
      examScope = 'politics'
    } else if (domain === 'english') {
      if (combinedText.includes('英语二') || combinedText.includes('英二')) {
        examScope = 'english_2'
      } else {
        examScope = 'english_1'
      }
    } else {
      // 考研数学卷种识别：优先文本显式声明，其次用户偏好，最后兜底数学一
      if (combinedText.includes('数学二') || combinedText.includes('数二')) {
        examScope = 'math_2'
      } else if (combinedText.includes('数学三') || combinedText.includes('数三')) {
        examScope = 'math_3'
      } else if (combinedText.includes('数学一') || combinedText.includes('数一')) {
        examScope = 'math_1'
      } else if (preferredMathScope && isValidExamScope(preferredMathScope)) {
        examScope = preferredMathScope
      } else {
        examScope = 'math_1'
      }
    }
  }

  let subject = explicitSubject?.trim() || ''
  if (!subject) {
    if (domain === 'math') {
      subject = detectMathSubSubject(combinedText, examScope)
    } else if (domain === 'cs_408') {
      subject = detect408SubSubject(combinedText)
    } else if (domain === 'politics') {
      subject = detectPoliticsSubSubject(combinedText)
    } else {
      subject = detectEnglishSubSubject(combinedText)
    }
  } else if (examScope === 'math_2' && subject === '概率论与数理统计') {
    subject = '高等数学'
  }

  const matchedNodes = selectRelevantSyllabusNodes(combinedText, domain, subject, examScope)
  const allowedOutlineSummary = matchedNodes.length > 0
    ? matchedNodes
        .map(n => `- [${n.subject}] ${n.level1} > ${n.level2}：${n.level3}`)
        .join('\n')
    : `- [${subject}] 严格围绕「${EXAM_SCOPE_LABELS[examScope]}」最新版教育部统考考试大纲规定的基础核心概念、定理与高频考法命题`

  return {
    examScope,
    examScopeLabel: EXAM_SCOPE_LABELS[examScope],
    domain,
    subject,
    matchedNodes,
    allowedOutlineSummary,
    forbiddenTopics: FORBIDDEN_TOPICS_MAP[examScope] || [],
    outOfScopePatterns: OUT_OF_SCOPE_PATTERNS_MAP[examScope] || [],
  }
}

export function buildSyllabusGuardPrompt(profile: ResolvedExamProfile): string {
  const forbiddenBlock = profile.forbiddenTopics.length > 0
    ? profile.forbiddenTopics.map((item, idx) => `   ${idx + 1}. ${item}`).join('\n')
    : '   1. 严禁脱离统考大纲范围命制偏题、怪题或前沿工程拓展题。'

  return `【考纲严格对齐与防超纲铁律（最高优先级，必须 100% 遵守）】：
- 本次锁定考试范围：【${profile.examScopeLabel}】（学科：${profile.subject}）
- 参考考纲核心锚点（仅允许围绕以下及同级统考核心考点命题）：
${profile.allowedOutlineSummary}
- 【材料超纲内容主动过滤】：如果笔记或对话内容中夹杂了竞赛技巧、本科专业课延伸、工程框架实战或不属于【${profile.examScopeLabel}】的内容，**必须主动剔除过滤，绝不可据此命制超纲题**！
- 【明确超纲红线禁区（绝对禁止触碰）】：
${forbiddenBlock}
- 【命题风格对标】：题干难度、设问方式与干扰项设计严格对标近 10 年全国硕士研究生统一入学考试真题，考基础理解、经典结论与典型计算，不炫技、不出偏题怪题。
- 【考纲显式溯源】：每道题必须输出 \`"examScope": "${profile.examScopeLabel}"\` 与 \`"syllabusPoint": "对应的具体考纲章节/考点名称"\`（例如："${profile.subject} · 核心考点"）。`
}

export function detectOutOfScopeQuestion(
  q: any,
  profile: ResolvedExamProfile
): { isOutOfScope: boolean; reason?: string } {
  if (!q || typeof q !== 'object' || profile.outOfScopePatterns.length === 0) {
    return { isOutOfScope: false }
  }

  const optionsText = q.options && typeof q.options === 'object'
    ? Object.values(q.options).join(' ')
    : ''
  const combined = `${q.question || ''} ${optionsText} ${q.explanation || ''} ${q.syllabusPoint || ''}`

  for (const rule of profile.outOfScopePatterns) {
    if (rule.pattern.test(combined)) {
      return { isOutOfScope: true, reason: rule.reason }
    }
  }

  return { isOutOfScope: false }
}
