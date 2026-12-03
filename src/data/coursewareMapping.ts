import { INTERACTIVE_COURSEWARES, type InteractiveCoursewareItem } from './interactiveCourseware'

const SYLLABUS_TO_COURSEWARE: Record<string, string[]> = {
  '408_DS_TREE_02': ['cw-avl-tree', 'cw-huffman-tree'],
  '408_DS_GRAPH_02': ['cw-dijkstra-graph'],
  '408_DS_SORT_01': ['cw-sorting-algorithms'],
  '408_CO_DATA_01': ['cw-ieee754-float'],
  '408_CO_MEM_01': ['cw-cache-mapping'],
  '408_CO_MEM_02': ['cw-two-level-paging'],
  '408_CO_CPU_01': ['cw-cpu-pipeline'],
  '408_OS_PROC_01': ['cw-pv-sync-mutex'],
  '408_OS_PROC_02': ['cw-banker-algorithm'],
  '408_OS_MEM_01': ['cw-two-level-paging', 'cw-page-replacement'],
  '408_CN_LINK_01': ['cw-csma-cd'],
  '408_CN_TRANS_01': ['cw-tcp-protocol', 'cw-tcp-congestion'],
  'MATH_CALC_01': ['cw-taylor-approx'],
  'MATH_CALC_02': ['cw-double-integral-polar', 'cw-solid-revolution'],
  'MATH_LA_01': ['cw-matrix-eigen', 'cw-gram-schmidt'],
  'MATH_PROB_01': ['cw-normal-2d'],
}

const KEYWORD_RULES: Array<{ pattern: RegExp; cwId: string }> = [
  { pattern: /pv|信号量|同步|互斥|生产者|消费者|读者|写者/i, cwId: 'cw-pv-sync-mutex' },
  { pattern: /页表|虚拟内存|虚拟存储|tlb|地址转换|分段|分页/i, cwId: 'cw-two-level-paging' },
  { pattern: /页面置换|lru|fifo|opt|缺页|belady/i, cwId: 'cw-page-replacement' },
  { pattern: /银行家|死锁|安全序列/i, cwId: 'cw-banker-algorithm' },
  { pattern: /cache|高速缓存|组相联|直接映射|全相联|命中率/i, cwId: 'cw-cache-mapping' },
  { pattern: /流水线|冒险|旁路|forwarding|指令周期/i, cwId: 'cw-cpu-pipeline' },
  { pattern: /ieee|754|浮点|对阶|尾数/i, cwId: 'cw-ieee754-float' },
  { pattern: /存储器|字位扩展|74ls138|片选|ram|rom/i, cwId: 'cw-memory-expansion' },
  { pattern: /排序|快排|堆排|归并|希尔|稳定性/i, cwId: 'cw-sorting-algorithms' },
  { pattern: /avl|平衡二叉树|左旋|右旋/i, cwId: 'cw-avl-tree' },
  { pattern: /kmp|模式匹配|next/i, cwId: 'cw-kmp-match' },
  { pattern: /dijkstra|最短路径|floyd|松弛/i, cwId: 'cw-dijkstra-graph' },
  { pattern: /拥塞控制|慢开始|拥塞避免|快重传|快恢复|cwnd/i, cwId: 'cw-tcp-congestion' },
  { pattern: /tcp|三次握手|四次挥手|time_wait/i, cwId: 'cw-tcp-protocol' },
  { pattern: /csma|碰撞|退避|争用期|最小帧长/i, cwId: 'cw-csma-cd' },
  { pattern: /泰勒|麦克劳林/i, cwId: 'cw-taylor-approx' },
  { pattern: /二重积分|极坐标/i, cwId: 'cw-double-integral-polar' },
  { pattern: /旋转体|体积/i, cwId: 'cw-solid-revolution' },
  { pattern: /特征值|特征向量|相似对角化/i, cwId: 'cw-matrix-eigen' },
  { pattern: /施密特|正交化/i, cwId: 'cw-gram-schmidt' },
  { pattern: /二维正态|边缘分布/i, cwId: 'cw-normal-2d' },
  { pattern: /哈夫曼|huffman|wpl|前缀码/i, cwId: 'cw-huffman-tree' },
  { pattern: /磁盘调度|sstf|scan|电梯算法|寻道/i, cwId: 'cw-disk-scheduling' },
  { pattern: /地址划分|标记位|块内地址|tag位/i, cwId: 'cw-address-split' },
]

export function findCoursewareById(id?: string): InteractiveCoursewareItem | null {
  if (!id) return null
  return INTERACTIVE_COURSEWARES.find((c) => c.id === id) || null
}

export function findMatchingCoursewares(input: {
  coursewareId?: string
  syllabusId?: string
  subject?: string
  chapter?: string
  question?: string
  note?: string
}): InteractiveCoursewareItem[] {
  const matchedIds = new Set<string>()
  if (input.coursewareId) matchedIds.add(input.coursewareId)
  if (input.syllabusId && SYLLABUS_TO_COURSEWARE[input.syllabusId]) {
    for (const id of SYLLABUS_TO_COURSEWARE[input.syllabusId]) matchedIds.add(id)
  }
  const text = `${input.subject || ''} ${input.chapter || ''} ${input.question || ''} ${input.note || ''}`
  for (const rule of KEYWORD_RULES) {
    if (rule.pattern.test(text)) matchedIds.add(rule.cwId)
  }

  const results: InteractiveCoursewareItem[] = []
  for (const id of matchedIds) {
    const cw = findCoursewareById(id)
    if (cw) results.push(cw)
  }
  return results
}
