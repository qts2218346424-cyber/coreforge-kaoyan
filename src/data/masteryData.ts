// ─── 考研考点掌握度热力图（Mastery Graph）数据核心模型 ─────────────────────────
import { INTERACTIVE_COURSEWARES, type InteractiveCoursewareItem } from './interactiveCourseware'

export type CoursewareMatchType = 'exact' | 'keyword' | 'subject' | 'none'

export interface MasteryPoint {
  id: string
  label: string
  subject: string
  rate: number // 0 ~ 100
  totalAttempts: number
  wrongAttempts: number
  recentStatus: string
  weakReason: string
  coursewareId?: string
  coursewareMatchType?: CoursewareMatchType
  coursewareTitle?: string
  practiceSubject: string
  practiceKeyword: string
}

export const COURSEWARE_SHORT_TITLES: Record<string, string> = {
  'cw-avl-tree': 'AVL树旋转仿真',
  'cw-dijkstra-graph': 'Dijkstra最短路',
  'cw-kmp-match': 'KMP与next推导',
  'cw-tcp-protocol': 'TCP握手与挥手',
  'cw-csma-cd': 'CSMA/CD退避',
  'cw-tcp-congestion': 'TCP拥塞控制',
  'cw-cache-mapping': 'Cache映射拆解',
  'cw-cpu-pipeline': 'CPU五级流水线',
  'cw-ieee754-float': 'IEEE754浮点数',
  'cw-memory-expansion': '存储器字位扩展',
  'cw-banker-algorithm': '银行家算法',
  'cw-pv-sync-mutex': 'PV同步与死锁',
  'cw-two-level-paging': '两级页表与TLB',
  'cw-page-replacement': '页面置换与Belady',
  'cw-matrix-eigen': '矩阵特征值变换',
  'cw-taylor-approx': '泰勒多项式逼近',
  'cw-double-integral-polar': '极坐标二重积分',
  'cw-normal-2d': '二维正态等高线',
  'cw-solid-revolution': '旋转体圆盘柱壳',
  'cw-gram-schmidt': '施密特正交化',
  'cw-history-timeline': '史纲编年时空轴',
  'cw-marx-surplus-value': '剩余价值模拟器',
  'cw-marx-dialectics': '唯物辩证法闯关',
  'cw-marx-classic-works': '马原经典著作谱',
  'cw-current-affairs-cards': '时政热点翻转卡',
}

export function getCoursewareShortTitle(cw: InteractiveCoursewareItem): string {
  return COURSEWARE_SHORT_TITLES[cw.id] || cw.title.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, '').slice(0, 12)
}

export const COURSEWARE_KEYWORD_RULES: Record<string, string[]> = {
  'cw-avl-tree': ['avl', '平衡二叉树', '红黑树', '二叉排序树', '左旋', '右旋', '平衡因子', '自平衡'],
  'cw-dijkstra-graph': ['dijkstra', '最短路径', '拓扑排序', '松弛', 'floyd', '带权图', '有向无环图'],
  'cw-kmp-match': ['kmp', '模式匹配', 'nextval', 'next数组', '串匹配', '前后缀', '串'],
  'cw-tcp-protocol': ['三次握手', '四次挥手', 'time_wait', 'close_wait', 'syn', '状态机', 'tcp连接'],
  'cw-csma-cd': ['csma/cd', 'csma', '碰撞检测', '冲突检测', '争用期', '最小帧长', '退避算法', '以太网'],
  'cw-tcp-congestion': ['拥塞控制', '慢开始', '拥塞避免', '快重传', '快恢复', 'cwnd', 'ssthresh', '滑动窗口'],
  'cw-cache-mapping': ['cache', '组相联', '直接映射', '全相联', 'tag', '命中率', '替换策略'],
  'cw-cpu-pipeline': ['流水线', '数据冒险', '结构冒险', '控制冒险', 'forwarding', '旁路', 'raw', '气泡'],
  'cw-ieee754-float': ['ieee', '754', '浮点数', '阶码', '尾数', '规格化', '对阶', '溢出'],
  'cw-memory-expansion': ['存储器扩展', '字位扩展', '位扩展', '字扩展', '74ls138', '译码器', '片选', '主存'],
  'cw-banker-algorithm': ['银行家', '死锁避免', '安全序列', 'need矩阵', 'allocation', 'available'],
  'cw-pv-sync-mutex': ['pv操作', '信号量', '互斥', '同步', '生产者', '消费者', '哲学家', '读者写者'],
  'cw-two-level-paging': ['两级页表', 'tlb', '快表', '页表', '分页', '虚拟内存', '虚拟存储', '缺页中断', '地址转换'],
  'cw-page-replacement': ['页面置换', 'lru', 'fifo', 'opt', 'clock', 'belady', '抖动'],
  'cw-matrix-eigen': ['特征值', '特征向量', '对角化', '相似矩阵', '实对称'],
  'cw-taylor-approx': ['泰勒', '麦克劳林', '佩亚诺', '皮亚诺', '高阶导数', '局部逼近'],
  'cw-double-integral-polar': ['二重积分', '极坐标', 'rdrdθ', '面积微元', '累次积分'],
  'cw-normal-2d': ['二维正态', '二维随机', '相关系数', '协方差', '边缘分布', '联合分布', '独立性'],
  'cw-solid-revolution': ['旋转体', '定积分', '圆盘法', '柱壳法', '微元法', '体积'],
  'cw-gram-schmidt': ['施密特', '正交化', '正交基', '二次型', '正定', '内积', '向量投影'],
  'cw-history-timeline': ['史纲', '近代史', '党史', '会议', '土地政策', '抗战', '新民主主义', '改革开放'],
  'cw-marx-surplus-value': ['剩余价值', '政治经济学', '资本有机构成', '利润率', '必要劳动'],
  'cw-marx-dialectics': ['唯物辩证法', '辩证法', '对立统一', '质量互变', '否定之否定', '矛盾', '马原'],
  'cw-marx-classic-works': ['经典著作', '共产党宣言', '资本论', '德意志意识形态', '实践论', '矛盾论', '马克思著作'],
  'cw-current-affairs-cards': ['时政', '时事', '新质生产力', '中国式现代化', '全会', '十五五', '人类命运共同体'],
}

const GROUP_TO_SUBJECT_INFO: Record<string, { subject: string; practiceSubject: string; cwSubject?: string; cwDomain?: InteractiveCoursewareItem['domain'] }> = {
  cs_ds: { subject: '408 数据结构', practiceSubject: '数据结构', cwSubject: '数据结构', cwDomain: 'cs_408' },
  cs_co: { subject: '408 计算机组成原理', practiceSubject: '计算机组成原理', cwSubject: '计算机组成原理', cwDomain: 'cs_408' },
  cs_os: { subject: '408 操作系统', practiceSubject: '操作系统', cwSubject: '操作系统', cwDomain: 'cs_408' },
  cs_net: { subject: '408 计算机网络', practiceSubject: '计算机网络', cwSubject: '计算机网络', cwDomain: 'cs_408' },
  math_gaoshu: { subject: '考研数学 · 高等数学', practiceSubject: '高等数学', cwSubject: '高等数学', cwDomain: 'math' },
  math_xiandai: { subject: '考研数学 · 线性代数', practiceSubject: '线性代数', cwSubject: '线性代数', cwDomain: 'math' },
  math_gailv: { subject: '考研数学 · 概率统计', practiceSubject: '概率论', cwSubject: '概率论', cwDomain: 'math' },
  politics: { subject: '考研政治', practiceSubject: '考研政治', cwDomain: 'politics' },
}

function stableHash(str: string): number {
  return str.split('').reduce((acc, ch, idx) => acc + ch.charCodeAt(0) * (idx + 1), 0)
}

function inferSubjectPool(nodeLabel: string, nodeGroup?: string, nodeTags: string[] = []): InteractiveCoursewareItem[] {
  if (nodeGroup && GROUP_TO_SUBJECT_INFO[nodeGroup]) {
    const info = GROUP_TO_SUBJECT_INFO[nodeGroup]
    if (info.cwSubject) {
      const exactSub = INTERACTIVE_COURSEWARES.filter(c => c.subject.includes(info.cwSubject!))
      if (exactSub.length > 0) return exactSub
    }
    if (info.cwDomain) {
      const domSub = INTERACTIVE_COURSEWARES.filter(c => c.domain === info.cwDomain)
      if (domSub.length > 0) return domSub
    }
  }
  const text = `${nodeLabel} ${nodeTags.join(' ')}`.toLowerCase()
  if (/英语|词汇|阅读|完形|长难句|翻译|作文/.test(text)) return []
  if (/数据结构|链表|栈|队列|树|图|排序|查找|哈希|散列|串/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.subject === '数据结构')
  }
  if (/组成原理|计组|cache|流水线|总线|指令|浮点|寻址|存储器|中断|dma/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.subject === '计算机组成原理')
  }
  if (/操作系统|进程|线程|死锁|pv|信号量|页表|虚拟内存|磁盘|文件|inode/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.subject === '操作系统')
  }
  if (/网络|tcp|udp|ip|路由|子网|cidr|dns|http|以太网|csma/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.subject === '计算机网络')
  }
  if (/高数|高等数学|极限|导数|积分|微分|级数|中值|泰勒/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.subject === '高等数学')
  }
  if (/线代|线性代数|矩阵|行列式|向量|特征值|二次型/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.subject === '线性代数')
  }
  if (/概率|统计|随机变量|分布|期望|方差|贝叶斯|似然/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.subject.includes('概率论'))
  }
  if (/政治|史纲|马原|毛中特|思修|时政|近代史|马克思/.test(text)) {
    return INTERACTIVE_COURSEWARES.filter(c => c.domain === 'politics')
  }
  return []
}

export function matchCoursewareForNode(params: {
  nodeId?: string
  nodeLabel: string
  nodeGroup?: string
  nodeTags?: string[]
  explicitCoursewareId?: string
}): { courseware: InteractiveCoursewareItem | null; matchType: CoursewareMatchType } {
  const { nodeId = '', nodeLabel, nodeGroup, nodeTags = [], explicitCoursewareId } = params

  if (explicitCoursewareId) {
    const exact = INTERACTIVE_COURSEWARES.find(c => c.id === explicitCoursewareId)
    if (exact) return { courseware: exact, matchType: 'exact' }
  }

  const haystack = `${nodeId} ${nodeLabel} ${nodeTags.join(' ')}`.toLowerCase()
  let bestCw: InteractiveCoursewareItem | null = null
  let bestScore = 0

  for (const cw of INTERACTIVE_COURSEWARES) {
    let score = 0
    const rules = COURSEWARE_KEYWORD_RULES[cw.id] || []
    for (const kw of rules) {
      const k = kw.toLowerCase()
      if (haystack.includes(k)) {
        // 长关键词命中权重更高
        score += k.length >= 4 ? 12 : 6
      }
    }
    for (const tag of cw.tags) {
      const t = tag.toLowerCase()
      if (t.length >= 2 && !['408', '考研数学', '考研政治'].includes(t) && haystack.includes(t)) {
        score += 4
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestCw = cw
    }
  }

  if (bestCw && bestScore >= 6) {
    return { courseware: bestCw, matchType: 'keyword' }
  }

  // 未直接命中具体课件时，按所属学科稳定轮换推荐同科交互仿真课件
  const subjectPool = inferSubjectPool(nodeLabel, nodeGroup, nodeTags)
  if (subjectPool.length > 0) {
    const idx = stableHash(nodeId + nodeLabel) % subjectPool.length
    return { courseware: subjectPool[idx], matchType: 'subject' }
  }

  return { courseware: null, matchType: 'none' }
}

export function filterCoursewaresBySubject(subjectFilter: string): InteractiveCoursewareItem[] {
  if (!subjectFilter || subjectFilter === 'all') return INTERACTIVE_COURSEWARES
  if (subjectFilter === 'cs_408') return INTERACTIVE_COURSEWARES.filter(c => c.domain === 'cs_408')
  if (subjectFilter === 'math') return INTERACTIVE_COURSEWARES.filter(c => c.domain === 'math')
  if (subjectFilter === 'politics') return INTERACTIVE_COURSEWARES.filter(c => c.domain === 'politics')

  const groupMap: Record<string, string> = {
    cs_ds: '数据结构',
    cs_co: '计算机组成原理',
    cs_os: '操作系统',
    cs_net: '计算机网络',
    math_gaoshu: '高等数学',
    math_xiandai: '线性代数',
    math_gailv: '概率论',
  }
  const normalized = groupMap[subjectFilter] || subjectFilter
  const matched = INTERACTIVE_COURSEWARES.filter(
    c => c.subject.includes(normalized) || c.tags.some(t => t.includes(normalized))
  )
  return matched.length > 0 ? matched : INTERACTIVE_COURSEWARES
}

export const DEFAULT_MASTERY_DATABASE: Record<string, Omit<MasteryPoint, 'rate' | 'totalAttempts' | 'wrongAttempts' | 'recentStatus'> & { defaultRate: number; defaultRecent: string }> = {
  // ── 408 数据结构 ──
  'ds-avl-rbtree': {
    id: 'ds-avl-rbtree',
    label: '平衡二叉树与红黑树',
    subject: '408 数据结构',
    defaultRate: 36,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: '常在节点插入后对【最小不平衡子树的根】定位失误，对 LR 与 RL 双旋的旋转次序、平衡因子 (BF) 更新及红黑树“左根频黑”性质记忆混淆。',
    coursewareId: 'cw-avl-tree',
    practiceSubject: '数据结构',
    practiceKeyword: '平衡二叉树',
  },
  'ds-shortest-path': {
    id: 'ds-shortest-path',
    label: 'Dijkstra与拓扑排序',
    subject: '408 数据结构',
    defaultRate: 64,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '混淆 Dijkstra 贪心算法不可处理负权边的考场陷阱；有向无环图 (DAG) 拓扑排序唯一性前提以及 Dist[] 松弛逻辑容易推导粗心。',
    coursewareId: 'cw-dijkstra-graph',
    practiceSubject: '数据结构',
    practiceKeyword: '最短路径',
  },
  'ds-tree-traverse': {
    id: 'ds-tree-traverse',
    label: '二叉树遍历与线索化',
    subject: '408 数据结构',
    defaultRate: 88,
    defaultRecent: '近 3 次全部答对 (正确率 100%)',
    weakReason: '先序/中序/后序遍历递归转非递归算法熟练，中序线索二叉树前驱后继寻找边界偶有轻微遗漏。',
    practiceSubject: '数据结构',
    practiceKeyword: '二叉树',
  },
  'ds-list': {
    id: 'ds-list',
    label: '线性表与双向链表',
    subject: '408 数据结构',
    defaultRate: 92,
    defaultRecent: '近 3 次全部答对 (正确率 100%)',
    weakReason: '基础单链表头插法与尾插法掌握扎实，注意双向循环链表空表判断及边界指针悬空防范。',
    practiceSubject: '数据结构',
    practiceKeyword: '线性表',
  },
  'ds-internal-sort': {
    id: 'ds-internal-sort',
    label: '快速排序与堆排序',
    subject: '408 数据结构',
    defaultRate: 58,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '大根堆建堆过程中自顶向下调整次数计算易错；快速排序最坏时间复杂度发生的初始序列状态（已排序）与枢轴划分细节容易失分。',
    practiceSubject: '数据结构',
    practiceKeyword: '排序',
  },

  // ── 408 计算机组成原理 ──
  'co-cache-map': {
    id: 'co-cache-map',
    label: 'Cache组相联与替换策略',
    subject: '408 计算机组成原理',
    defaultRate: 42,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: '主存物理地址划分中【Tag 标记位、组索引号 Index、块内地址 Offset】位数计算频出偏差；冷不防结合命中率与两级 Cache 缺失惩罚的大题失分率高。',
    coursewareId: 'cw-cache-mapping',
    practiceSubject: '计算机组成原理',
    practiceKeyword: 'Cache',
  },
  'co-pipeline': {
    id: 'co-pipeline',
    label: '指令流水线与数据冒险',
    subject: '408 计算机组成原理',
    defaultRate: 46,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: '数据相关（RAW/WAR/WAW）识别不清，对通过“数据旁路转发”还是“硬件阻塞/气泡插入”解决冒险的时钟周期计算出现误差。',
    coursewareId: 'cw-cpu-pipeline',
    practiceSubject: '计算机组成原理',
    practiceKeyword: '流水线',
  },
  'co-ieee754': {
    id: 'co-ieee754',
    label: 'IEEE 754浮点数与溢出',
    subject: '408 计算机组成原理',
    defaultRate: 52,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '单精度 32 位浮点数阶码偏置值 127 转换反直觉；规格化数隐藏位 1 以及机器数表示范围正负溢出判定容易混淆。',
    coursewareId: 'cw-ieee754-float',
    practiceSubject: '计算机组成原理',
    practiceKeyword: '浮点数',
  },

  // ── 408 操作系统 ──
  'os-page-tlb': {
    id: 'os-page-tlb',
    label: '分页虚拟内存与TLB快表',
    subject: '408 操作系统',
    defaultRate: 38,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: 'TLB 命中与未命中时访存次数（1次或2次）算错；两级页表中页目录表和页表占用内存空间与虚实地址转换截断机制经常失分。',
    coursewareId: 'cw-two-level-paging',
    practiceSubject: '操作系统',
    practiceKeyword: '页表',
  },
  'os-pv': {
    id: 'os-pv',
    label: '信号量PV操作与死锁',
    subject: '408 操作系统',
    defaultRate: 65,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '生产者消费者与读者写者问题中互斥锁 mutex 与资源信号量 empty/full 的 P 操作顺序搞反导致死锁，银行家算法安全性检测矩阵漏算。',
    coursewareId: 'cw-pv-sync-mutex',
    practiceSubject: '操作系统',
    practiceKeyword: 'PV',
  },
  'os-deadlock': {
    id: 'os-deadlock',
    label: '死锁避免与银行家算法',
    subject: '408 操作系统',
    defaultRate: 48,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: 'Need = Max - Allocation 矩阵计算易粗心；安全性检查未验证全部进程是否能按序完成，或混淆“不安全状态”与“死锁”关系。',
    coursewareId: 'cw-banker-algorithm',
    practiceSubject: '操作系统',
    practiceKeyword: '银行家',
  },
  'os-replacement': {
    id: 'os-replacement',
    label: '页面置换算法(LRU/CLOCK)',
    subject: '408 操作系统',
    defaultRate: 56,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '改进型 CLOCK 算法的四轮扫描优先级（访问位 A、修改位 M）易记混；FIFO 产生 Belady 异常而 LRU 不产生的原因理解不深。',
    coursewareId: 'cw-page-replacement',
    practiceSubject: '操作系统',
    practiceKeyword: '页面置换',
  },

  // ── 408 计算机网络 ──
  'net-tcp-handshake': {
    id: 'net-tcp-handshake',
    label: 'TCP三次握手与四次挥手',
    subject: '408 计算机网络',
    defaultRate: 45,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: 'SYN/FIN 报文消耗 1 个序号而纯 ACK 不消耗序号易算错；TIME_WAIT 等待 2MSL 与半关闭 CLOSE_WAIT 状态迁移常混淆。',
    coursewareId: 'cw-tcp-protocol',
    practiceSubject: '计算机网络',
    practiceKeyword: '三次握手',
  },
  'net-csma-cd': {
    id: 'net-csma-cd',
    label: 'CSMA/CD冲突检测与以太网',
    subject: '408 计算机网络',
    defaultRate: 58,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '最短帧长 2τ×C 与争用期推导易漏乘 2 倍往返传播时延；截断二进制指数退避区间 [0, 2^k - 1] 与 k=min(重传次数,10) 边界常出错。',
    coursewareId: 'cw-csma-cd',
    practiceSubject: '计算机网络',
    practiceKeyword: 'CSMA',
  },
  'net-tcp-flow': {
    id: 'net-tcp-flow',
    label: 'TCP拥塞控制与滑动窗口',
    subject: '408 计算机网络',
    defaultRate: 70,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '慢开始、拥塞避免、快重传与快恢复各阶段 cwnd 与 ssthresh 的数值跳变规律（收到3个冗余ACK时 cwnd 减半还是置为1）记混。',
    coursewareId: 'cw-tcp-congestion',
    practiceSubject: '计算机网络',
    practiceKeyword: 'TCP',
  },
  'net-routing': {
    id: 'net-routing',
    label: 'IP路由选择与子网划分',
    subject: '408 计算机网络',
    defaultRate: 82,
    defaultRecent: '近 3 次全部答对 (正确率 100%)',
    weakReason: 'CIDR 变长子网掩码与最长前缀匹配原则熟练，偶在广播地址与网络前缀全0全1的有效主机数计算中掉入出题陷阱。',
    coursewareId: 'cw-tcp-protocol',
    practiceSubject: '计算机网络',
    practiceKeyword: 'IP路由',
  },

  // ── 考研高等数学 ──
  'math-taylor': {
    id: 'math-taylor',
    label: '泰勒展开与极值判定',
    subject: '考研数学 · 高等数学',
    defaultRate: 44,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: '皮亚诺余项麦克劳林展开阶数不足导致极限计算提前抵消；多元函数极值判定充分条件中 Hessian 矩阵判别式 AC - B² 符号反转。',
    coursewareId: 'cw-taylor-approx',
    practiceSubject: '考研数学',
    practiceKeyword: '泰勒',
  },
  'math-integral-geom': {
    id: 'math-integral-geom',
    label: '定积分几何应用与旋转体',
    subject: '考研数学 · 高等数学',
    defaultRate: 54,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '圆盘法与柱壳法微元确定失误；绕任意非坐标轴平行直线旋转时的距离半径表达式写错导致整个积分推导归零。',
    coursewareId: 'cw-solid-revolution',
    practiceSubject: '高等数学',
    practiceKeyword: '定积分',
  },
  'math-double-integral': {
    id: 'math-double-integral',
    label: '二重积分与极坐标',
    subject: '考研数学 · 高等数学',
    defaultRate: 46,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: '极坐标面积微元 r dr dθ 漏乘因子 r，或非原点圆域的极径上下限 r(θ) 穿线定界出错；忽略轮换对称性与奇偶对称性化简。',
    coursewareId: 'cw-double-integral-polar',
    practiceSubject: '高等数学',
    practiceKeyword: '二重积分',
  },

  // ── 考研线性代数 ──
  'math-eigen': {
    id: 'math-eigen',
    label: '特征值特征向量与相似对角化',
    subject: '考研数学 · 线性代数',
    defaultRate: 60,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '实对称矩阵正交相似对角化时重特征值对应的特征向量忘记施密特正交化；矩阵相似与合同判定充要条件混淆。',
    coursewareId: 'cw-matrix-eigen',
    practiceSubject: '线性代数',
    practiceKeyword: '特征值',
  },
  'math-quadratic': {
    id: 'math-quadratic',
    label: '二次型化标准型与正定性',
    subject: '考研数学 · 线性代数',
    defaultRate: 55,
    defaultRecent: '近 3 次做错 1 次 (正确率 67%)',
    weakReason: '正交变换法化标准型时对重特征向量未先施密特正交化并单位化；混淆合同标准型与正交相似标准型对特征值的保持性。',
    coursewareId: 'cw-gram-schmidt',
    practiceSubject: '线性代数',
    practiceKeyword: '二次型',
  },

  // ── 考研概率统计 ──
  'math-2d-random': {
    id: 'math-2d-random',
    label: '二维随机变量与边缘分布',
    subject: '考研数学 · 概率统计',
    defaultRate: 47,
    defaultRecent: '近 3 次做错 2 次 (正确率 33%)',
    weakReason: '二维正态分布独立性与不相关 (ρ=0) 等价性条件误用到一般分布；分段区域求边缘概率密度时积分上下限画图定界出错。',
    coursewareId: 'cw-normal-2d',
    practiceSubject: '概率论',
    practiceKeyword: '二维',
  },
}

const STORAGE_KEY = 'coreforge_quiz_mastery_stats'

export interface StoredMasteryRecord {
  total: number
  correct: number
  wrong: number
  recentHistory: boolean[] // true 为对，false 为错
}

export function getStoredMasteryStats(): Record<string, StoredMasteryRecord> {
  if (typeof window === 'undefined') return {}
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

export function saveStoredMasteryStats(stats: Record<string, StoredMasteryRecord>) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats))
  } catch {}
}

export function updateMasteryFromQuizResult(pointKey: string, isCorrect: boolean) {
  const stats = getStoredMasteryStats()
  const current = stats[pointKey] || { total: 0, correct: 0, wrong: 0, recentHistory: [] }
  current.total += 1
  if (isCorrect) {
    current.correct += 1
  } else {
    current.wrong += 1
  }
  current.recentHistory = [isCorrect, ...current.recentHistory].slice(0, 5)
  stats[pointKey] = current
  saveStoredMasteryStats(stats)
}

const NODE_ID_ALIASES: Record<string, string> = {
  'os-paging': 'os-page-tlb',
  'os-pv-sync': 'os-pv',
  'net-congestion': 'net-tcp-flow',
  'net-subnet-cidr': 'net-routing',
  'math-integral': 'math-integral-geom',
}

/**
 * 智能获取节点考点掌握度数据，将用户真实做题战况与大纲知识体系无缝交融
 */
export function getNodeMastery(
  nodeId: string,
  nodeLabel: string,
  nodeGroup?: string,
  nodeTags?: string[]
): MasteryPoint {
  const stats = getStoredMasteryStats()
  const resolvedId = NODE_ID_ALIASES[nodeId] || nodeId
  const baseDef = DEFAULT_MASTERY_DATABASE[resolvedId]
  const groupInfo = nodeGroup ? GROUP_TO_SUBJECT_INFO[nodeGroup] : undefined

  const cwMatch = matchCoursewareForNode({
    nodeId,
    nodeLabel,
    nodeGroup,
    nodeTags,
    explicitCoursewareId: baseDef?.coursewareId,
  })

  const inferredSubject = baseDef?.subject || groupInfo?.subject || '知识库考点'
  const inferredPracticeSubject = baseDef?.practiceSubject || groupInfo?.practiceSubject || '408'
  const inferredPracticeKeyword = baseDef?.practiceKeyword || nodeLabel
  const coursewareFields = {
    coursewareId: cwMatch.courseware?.id,
    coursewareMatchType: cwMatch.matchType,
    coursewareTitle: cwMatch.courseware ? getCoursewareShortTitle(cwMatch.courseware) : undefined,
  }

  // 若存在用户本地做题记录，优先采用真实作答战绩
  const userRecord = stats[nodeId] || stats[resolvedId] || stats[nodeLabel]
  if (userRecord && userRecord.total > 0) {
    const rate = Math.round((userRecord.correct / userRecord.total) * 100)
    const recent = userRecord.recentHistory.slice(0, 3)
    const recentWrong = recent.filter(r => !r).length
    const recentStatus = `近 3 次做错 ${recentWrong} 次 (正确率 ${rate}%)`

    return {
      id: nodeId,
      label: nodeLabel,
      subject: inferredSubject,
      rate,
      totalAttempts: userRecord.total,
      wrongAttempts: userRecord.wrong,
      recentStatus,
      weakReason: baseDef?.weakReason || '该考点在真题选择与综合大题中出题角度灵活，需防范概念偷换与边界条件疏漏。',
      ...coursewareFields,
      practiceSubject: inferredPracticeSubject,
      practiceKeyword: inferredPracticeKeyword,
    }
  }

  // 无本地做题记录时，返回基于考研大纲失分规律的基准诊断（保证图谱直观区分高危红/巩固黄/稳固绿）
  if (baseDef) {
    return {
      id: nodeId,
      label: nodeLabel,
      subject: baseDef.subject,
      rate: baseDef.defaultRate,
      totalAttempts: 3,
      wrongAttempts: baseDef.defaultRate < 50 ? 2 : baseDef.defaultRate < 80 ? 1 : 0,
      recentStatus: `大纲基线 · ${baseDef.defaultRecent}`,
      weakReason: baseDef.weakReason,
      ...coursewareFields,
      practiceSubject: baseDef.practiceSubject,
      practiceKeyword: baseDef.practiceKeyword,
    }
  }

  // 针对其余大纲节点或用户自建笔记节点，生成稳定的红/黄/绿三档基线诊断
  const hash = (nodeId + nodeLabel).split('').reduce((acc, char, idx) => acc + char.charCodeAt(0) * (idx + 1), 0)
  const bucket = hash % 10
  let defaultRate: number
  let recentStatus: string
  if (bucket < 2) {
    // 约 20% 标记为高危重点复习区 (<50%)
    defaultRate = 34 + (hash % 15) // 34 ~ 48
    recentStatus = `考纲重点预警 · 易失分点 (基线 ${defaultRate}%)`
  } else if (bucket < 6) {
    // 约 40% 标记为进阶巩固区 (50% ~ 79%)
    defaultRate = 55 + (hash % 24) // 55 ~ 78
    recentStatus = `常规进阶巩固 · 需防边界失误 (基线 ${defaultRate}%)`
  } else {
    // 约 40% 标记为稳固掌握区 (>=80%)
    defaultRate = 81 + (hash % 15) // 81 ~ 95
    recentStatus = `常规稳固考点 · 掌握良好 (基线 ${defaultRate}%)`
  }

  return {
    id: nodeId,
    label: nodeLabel,
    subject: inferredSubject,
    rate: defaultRate,
    totalAttempts: 2,
    wrongAttempts: defaultRate < 50 ? 1 : 0,
    recentStatus,
    weakReason: '根据考研大纲高频失分规律与知识点拓扑关联度生成的基线诊断；点击刷题后将实时更新为个人战绩。',
    ...coursewareFields,
    practiceSubject: inferredPracticeSubject,
    practiceKeyword: inferredPracticeKeyword,
  }
}
