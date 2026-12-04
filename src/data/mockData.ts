// ─── Knowledge Graph Data ─────────────────────────────────────────────────────

export type NodeGroup =
  | 'cs_ds'       // 408 数据结构
  | 'cs_co'       // 408 计算机组成原理
  | 'cs_os'       // 408 操作系统
  | 'cs_net'      // 408 计算机网络
  | 'math_gaoshu' // 考研数学 · 高等数学
  | 'math_xiandai'// 考研数学 · 线性代数
  | 'math_gailv'  // 考研数学 · 概率统计

export interface GraphNode {
  id: string
  label: string
  group: NodeGroup
  r: number
  chapter?: string
  syllabusId?: string
}

export interface GraphLink {
  source: string
  target: string
}

export const graphNodes: GraphNode[] = [
  // ── 408 数据结构 ──
  { id: 'ds-complexity', label: '时间复杂度与渐近分析', group: 'cs_ds', r: 15, chapter: '一、绪论', syllabusId: '408_DS_BASE_01' },
  { id: 'ds-list', label: '线性表与双向链表', group: 'cs_ds', r: 13, chapter: '二、线性表', syllabusId: '408_DS_LIST_01' },
  { id: 'ds-stack-queue', label: '栈与循环队列', group: 'cs_ds', r: 14, chapter: '三、栈、队列和数组', syllabusId: '408_DS_LIST_02' },
  { id: 'ds-kmp', label: '串与KMP模式匹配', group: 'cs_ds', r: 14, chapter: '四、串', syllabusId: '408_DS_STR_01' },
  { id: 'ds-array-matrix', label: '稀疏矩阵压缩存储', group: 'cs_ds', r: 13, chapter: '三、栈、队列和数组', syllabusId: '408_DS_LIST_02' },
  { id: 'ds-tree-traverse', label: '二叉树遍历与线索化', group: 'cs_ds', r: 16, chapter: '五、树与二叉树', syllabusId: '408_DS_TREE_01' },
  { id: 'ds-avl-rbtree', label: '平衡二叉树与红黑树', group: 'cs_ds', r: 16, chapter: '七、查找', syllabusId: '408_DS_SEARCH_02' },
  { id: 'ds-huffman', label: '哈夫曼树与最优前缀码', group: 'cs_ds', r: 14, chapter: '五、树与二叉树', syllabusId: '408_DS_TREE_03' },
  { id: 'ds-union-heap', label: '并查集与树/森林转换', group: 'cs_ds', r: 14, chapter: '五、树与二叉树', syllabusId: '408_DS_TREE_04' },
  { id: 'ds-graph-traverse', label: '图的深度与广度搜索', group: 'cs_ds', r: 15, chapter: '六、图', syllabusId: '408_DS_GRAPH_01' },
  { id: 'ds-shortest-path', label: 'Dijkstra与拓扑排序', group: 'cs_ds', r: 17, chapter: '六、图', syllabusId: '408_DS_GRAPH_02' },
  { id: 'ds-internal-sort', label: '快速排序与堆排序', group: 'cs_ds', r: 16, chapter: '八、排序', syllabusId: '408_DS_SORT_01' },
  { id: 'ds-hash', label: '散列表与哈希冲突解决', group: 'cs_ds', r: 14, chapter: '七、查找', syllabusId: '408_DS_SEARCH_03' },

  // ── 408 计算机组成原理 ──
  { id: 'co-sys-bus', label: '性能指标与冯诺依曼结构', group: 'cs_co', r: 14, chapter: '一、计算机系统概述', syllabusId: '408_CO_SYS_01' },
  { id: 'co-ieee754', label: 'IEEE 754浮点数与溢出', group: 'cs_co', r: 15, chapter: '二、数据的表示和运算', syllabusId: '408_CO_DATA_02' },
  { id: 'co-cache-map', label: 'Cache组相联与替换策略', group: 'cs_co', r: 17, chapter: '三、存储器层次结构', syllabusId: '408_CO_MEM_01' },
  { id: 'co-ssd-flash', label: 'Flash与固态硬盘SSD', group: 'cs_co', r: 13, chapter: '三、存储器层次结构', syllabusId: '408_CO_MEM_04' },
  { id: 'co-pipeline', label: '指令流水线与数据冒险', group: 'cs_co', r: 18, chapter: '五、中央处理器(CPU)', syllabusId: '408_CO_CPU_02' },
  { id: 'co-multicore', label: '多核处理器与SMP结构', group: 'cs_co', r: 14, chapter: '五、中央处理器(CPU)', syllabusId: '408_CO_CPU_04' },
  { id: 'co-addressing', label: '指令寻址与操作码扩展', group: 'cs_co', r: 14, chapter: '四、指令系统', syllabusId: '408_CO_INST_01' },
  { id: 'co-interrupt', label: '中断响应系统与DMA方式', group: 'cs_co', r: 15, chapter: '七、输入/输出(I/O)系统', syllabusId: '408_CO_IO_02' },
  { id: 'co-datapath', label: '单周期与多周期数据通路', group: 'cs_co', r: 16, chapter: '五、中央处理器(CPU)', syllabusId: '408_CO_CPU_01' },

  // ── 408 操作系统 ──
  { id: 'os-boot-vm', label: '操作系统引导与虚拟机', group: 'cs_os', r: 14, chapter: '一、操作系统概述', syllabusId: '408_OS_SYS_02' },
  { id: 'os-schedule', label: '进程调度与内核级线程', group: 'cs_os', r: 15, chapter: '二、进程管理', syllabusId: '408_OS_PROC_03' },
  { id: 'os-pv-sync', label: 'PV操作与经典进程同步', group: 'cs_os', r: 18, chapter: '二、进程管理', syllabusId: '408_OS_PROC_01' },
  { id: 'os-deadlock', label: '死锁避免与银行家算法', group: 'cs_os', r: 16, chapter: '二、进程管理', syllabusId: '408_OS_PROC_02' },
  { id: 'os-paging', label: '页式虚拟存储与TLB快表', group: 'cs_os', r: 17, chapter: '三、内存管理', syllabusId: '408_OS_MEM_02' },
  { id: 'os-replacement', label: '页面置换算法(LRU/CLOCK)', group: 'cs_os', r: 15, chapter: '三、内存管理', syllabusId: '408_OS_MEM_01' },
  { id: 'os-filesystem', label: 'Inode索引节点与FAT目录', group: 'cs_os', r: 15, chapter: '四、文件管理', syllabusId: '408_OS_FILE_01' },
  { id: 'os-disk-schedule', label: '磁盘调度(SCAN/SSTF)', group: 'cs_os', r: 13, chapter: '五、输入/输出(I/O)管理', syllabusId: '408_OS_IO_02' },

  // ── 408 计算机网络 ──
  { id: 'net-phy-encoding', label: '奈奎斯特/香农与传输介质', group: 'cs_net', r: 14, chapter: '二、物理层', syllabusId: '408_CN_PHY_02' },
  { id: 'net-tcp-handshake', label: 'TCP三次握手与四次挥手', group: 'cs_net', r: 18, chapter: '五、传输层', syllabusId: '408_CN_TRANS_01' },
  { id: 'net-congestion', label: 'TCP拥塞控制与慢开始', group: 'cs_net', r: 16, chapter: '五、传输层', syllabusId: '408_CN_TRANS_02' },
  { id: 'net-subnet-cidr', label: 'IP子网划分与CIDR汇聚', group: 'cs_net', r: 16, chapter: '四、网络层', syllabusId: '408_CN_NET_01' },
  { id: 'net-multicast-mip', label: 'IP组播、IPv6与移动IP', group: 'cs_net', r: 13, chapter: '四、网络层', syllabusId: '408_CN_NET_03' },
  { id: 'net-route-ospf', label: '路由算法与RIP/OSPF', group: 'cs_net', r: 14, chapter: '四、网络层', syllabusId: '408_CN_NET_02' },
  { id: 'net-csma-cd', label: 'CSMA/CD冲突检测与以太网', group: 'cs_net', r: 14, chapter: '三、数据链路层', syllabusId: '408_CN_LINK_02' },
  { id: 'net-vlan-wifi', label: 'VLAN划分与802.11无线局域网', group: 'cs_net', r: 14, chapter: '三、数据链路层', syllabusId: '408_CN_LINK_03' },
  { id: 'net-dns-http', label: 'DNS解析流程与HTTPS加密', group: 'cs_net', r: 15, chapter: '六、应用层', syllabusId: '408_CN_APP_01' },

  // ── 考研数学一 · 高等数学（56% / 84分） ──
  { id: 'math-limits', label: '极限运算与未定式洛必达', group: 'math_gaoshu', r: 17, chapter: '一、函数、极限、连续', syllabusId: 'MATH_CALC_LIM_01' },
  { id: 'math-taylor', label: '泰勒公式与麦克劳林展开', group: 'math_gaoshu', r: 18, chapter: '二、一元函数微分学', syllabusId: 'MATH_CALC_DIFF_01' },
  { id: 'math-mvt', label: '微分中值定理与零点定理', group: 'math_gaoshu', r: 16, chapter: '二、一元函数微分学', syllabusId: 'MATH_CALC_DIFF_02' },
  { id: 'math-integral', label: '定积分性质与反常积分', group: 'math_gaoshu', r: 16, chapter: '三、一元函数积分学', syllabusId: 'MATH_CALC_INT_01' },
  { id: 'math-vector-space', label: '空间直线平面与二次曲面', group: 'math_gaoshu', r: 14, chapter: '四、向量代数和空间解析几何', syllabusId: 'MATH_CALC_VEC_02' },
  { id: 'math-multi-diff', label: '多元微分与偏导连续极值', group: 'math_gaoshu', r: 15, chapter: '五、多元函数微分学', syllabusId: 'MATH_CALC_MULTI_02' },
  { id: 'math-double-integral', label: '二重/三重积分与梯度散度', group: 'math_gaoshu', r: 16, chapter: '六、多元函数积分学', syllabusId: 'MATH_CALC_MULTI_03' },
  { id: 'math-line-surface-int', label: '曲线曲面积分与格林斯托克斯', group: 'math_gaoshu', r: 16, chapter: '六、多元函数积分学', syllabusId: 'MATH_CALC_MULTI_04' },
  { id: 'math-series', label: '幂级数收敛域与傅里叶级数', group: 'math_gaoshu', r: 15, chapter: '七、无穷级数', syllabusId: 'MATH_CALC_SER_01' },
  { id: 'math-differential-eq', label: '一阶与二阶微分方程', group: 'math_gaoshu', r: 15, chapter: '八、常微分方程', syllabusId: 'MATH_CALC_ODE_01' },

  // ── 考研数学一 · 线性代数（22% / 33分） ──
  { id: 'math-det', label: '行列式性质与按行展开', group: 'math_xiandai', r: 14, chapter: '一、行列式', syllabusId: 'MATH_LA_DET_01' },
  { id: 'math-matrix-rank', label: '矩阵的秩与初等行变换', group: 'math_xiandai', r: 17, chapter: '二、矩阵', syllabusId: 'MATH_LA_MAT_01' },
  { id: 'math-linear-eq', label: '线性方程组解的结构', group: 'math_xiandai', r: 16, chapter: '四、线性方程组', syllabusId: 'MATH_LA_EQ_01' },
  { id: 'math-vector-basis', label: '向量组极大无关组与基', group: 'math_xiandai', r: 15, chapter: '三、向量', syllabusId: 'MATH_LA_VEC_01' },
  { id: 'math-schmidt', label: '施密特正交规范化与向量空间', group: 'math_xiandai', r: 14, chapter: '三、向量', syllabusId: 'MATH_LA_VEC_03' },
  { id: 'math-eigen', label: '特征值特征向量与相似化', group: 'math_xiandai', r: 17, chapter: '五、矩阵的特征值和特征向量', syllabusId: 'MATH_LA_EIG_01' },
  { id: 'math-quadratic', label: '二次型化标准型与正定性', group: 'math_xiandai', r: 15, chapter: '六、二次型', syllabusId: 'MATH_LA_QUAD_01' },

  // ── 考研数学一 · 概率统计（22% / 33分） ──
  { id: 'math-bayes', label: '全概率公式与贝叶斯公式', group: 'math_gailv', r: 16, chapter: '一、随机事件和概率', syllabusId: 'MATH_PROB_EVT_01' },
  { id: 'math-2d-random', label: '二维随机变量与边缘分布', group: 'math_gailv', r: 15, chapter: '三、多维随机变量及其分布', syllabusId: 'MATH_PROB_VAR_02' },
  { id: 'math-expectation', label: '数学期望方差与切比雪夫', group: 'math_gailv', r: 16, chapter: '四、随机变量的数字特征', syllabusId: 'MATH_PROB_CHAR_01' },
  { id: 'math-clt', label: '中心极限定理与大数定律', group: 'math_gailv', r: 14, chapter: '五、大数定律和中心极限定理', syllabusId: 'MATH_PROB_LIMIT_01' },
  { id: 'math-mle', label: '参数矩估计与极大似然', group: 'math_gailv', r: 15, chapter: '七、参数估计', syllabusId: 'MATH_PROB_EST_01' },
  { id: 'math-hypothesis', label: '假设检验与χ²拟合优度', group: 'math_gailv', r: 13, chapter: '八、假设检验', syllabusId: 'MATH_PROB_HYP_01' },
]

export const graphLinks: GraphLink[] = [
  // 408 内部与交叉
  { source: 'ds-list', target: 'ds-stack-queue' },
  { source: 'ds-stack-queue', target: 'ds-kmp' },
  { source: 'ds-stack-queue', target: 'ds-array-matrix' },
  { source: 'ds-stack-queue', target: 'ds-tree-traverse' },
  { source: 'ds-tree-traverse', target: 'ds-avl-rbtree' },
  { source: 'ds-tree-traverse', target: 'ds-huffman' },
  { source: 'ds-tree-traverse', target: 'ds-union-heap' },
  { source: 'ds-union-heap', target: 'ds-shortest-path' },
  { source: 'ds-tree-traverse', target: 'ds-graph-traverse' },
  { source: 'ds-graph-traverse', target: 'ds-shortest-path' },
  { source: 'ds-internal-sort', target: 'ds-complexity' },
  { source: 'ds-hash', target: 'ds-complexity' },

  { source: 'co-sys-bus', target: 'co-datapath' },
  { source: 'co-ieee754', target: 'co-datapath' },
  { source: 'co-datapath', target: 'co-pipeline' },
  { source: 'co-pipeline', target: 'co-multicore' },
  { source: 'co-addressing', target: 'co-datapath' },
  { source: 'co-cache-map', target: 'co-ssd-flash' },
  { source: 'co-cache-map', target: 'os-paging' },          // 跨科：计组Cache 与 OS分页
  { source: 'co-pipeline', target: 'os-pv-sync' },           // 跨科：流水线与进程调度
  { source: 'co-interrupt', target: 'os-pv-sync' },

  { source: 'os-boot-vm', target: 'os-schedule' },
  { source: 'os-schedule', target: 'os-pv-sync' },
  { source: 'os-pv-sync', target: 'os-deadlock' },
  { source: 'os-paging', target: 'os-replacement' },
  { source: 'os-filesystem', target: 'os-disk-schedule' },
  { source: 'co-ssd-flash', target: 'os-disk-schedule' },
  { source: 'os-filesystem', target: 'net-dns-http' },

  { source: 'net-phy-encoding', target: 'net-csma-cd' },
  { source: 'net-csma-cd', target: 'net-vlan-wifi' },
  { source: 'net-tcp-handshake', target: 'net-congestion' },
  { source: 'net-tcp-handshake', target: 'net-dns-http' },
  { source: 'net-subnet-cidr', target: 'net-route-ospf' },
  { source: 'net-subnet-cidr', target: 'net-multicast-mip' },
  { source: 'net-csma-cd', target: 'net-subnet-cidr' },
  { source: 'net-tcp-handshake', target: 'os-pv-sync' },       // 跨科：网络TCP与操作系统套接字

  // 数学内部与交叉
  { source: 'math-limits', target: 'math-taylor' },
  { source: 'math-taylor', target: 'math-mvt' },
  { source: 'math-mvt', target: 'math-integral' },
  { source: 'math-integral', target: 'math-double-integral' },
  { source: 'math-vector-space', target: 'math-multi-diff' },
  { source: 'math-multi-diff', target: 'math-double-integral' },
  { source: 'math-double-integral', target: 'math-line-surface-int' },
  { source: 'math-taylor', target: 'math-series' },
  { source: 'math-integral', target: 'math-differential-eq' },

  { source: 'math-det', target: 'math-matrix-rank' },
  { source: 'math-matrix-rank', target: 'math-linear-eq' },
  { source: 'math-linear-eq', target: 'math-vector-basis' },
  { source: 'math-vector-basis', target: 'math-schmidt' },
  { source: 'math-schmidt', target: 'math-eigen' },
  { source: 'math-vector-basis', target: 'math-eigen' },
  { source: 'math-eigen', target: 'math-quadratic' },

  { source: 'math-bayes', target: 'math-2d-random' },
  { source: 'math-2d-random', target: 'math-expectation' },
  { source: 'math-expectation', target: 'math-clt' },
  { source: 'math-expectation', target: 'math-mle' },
  { source: 'math-double-integral', target: 'math-2d-random' }, // 跨科：二重积分与二维概率密度

  // 数学与 408 核心联动
  { source: 'math-limits', target: 'ds-complexity' },
  { source: 'math-matrix-rank', target: 'ds-graph-traverse' },
]

export const groupColors: Record<NodeGroup, string> = {
  cs_ds: '#10b981',       // 翡翠绿 · 数据结构
  cs_co: '#3b82f6',       // 科技蓝 · 计组原理
  cs_os: '#f43f5e',       // 玫瑰红 · 操作系统
  cs_net: '#f59e0b',      // 琥珀黄 · 计算机网络
  math_gaoshu: '#ef4444', // 热情红 · 高等数学
  math_xiandai: '#8b5cf6',// 典雅紫 · 线性代数
  math_gailv: '#06b6d4',  // 晴空青 · 概率统计
}

export const groupLabels: Record<NodeGroup, string> = {
  cs_ds: '408 数据结构',
  cs_co: '408 计算机组成',
  cs_os: '408 操作系统',
  cs_net: '408 计算机网络',
  math_gaoshu: '数学 · 高等数学',
  math_xiandai: '数学 · 线性代数',
  math_gailv: '数学 · 概率统计',
}


// ─── Dashboard Data ───────────────────────────────────────────────────────────

export const healthData = [
  { metric: '链接完整性', score: 72, fullMark: 100 },
  { metric: '元数据覆盖', score: 90, fullMark: 100 },
  { metric: '孤立笔记', score: 85, fullMark: 100 },
  { metric: '内容去重', score: 65, fullMark: 100 },
  { metric: '标签一致性', score: 78, fullMark: 100 },
  { metric: '模板遵从', score: 92, fullMark: 100 },
  { metric: '知识缺口', score: 55, fullMark: 100 },
  { metric: '更新时效', score: 80, fullMark: 100 },
]

export const noteDistribution = [
  { name: '健康笔记', value: 142, color: '#10b981' },
  { name: '需要修复', value: 23, color: '#f59e0b' },
  { name: '孤立笔记', value: 8, color: '#ef4444' },
  { name: '缺失元数据', value: 15, color: '#8b5cf6' },
]

export const activityData = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}`,
  摄取: Math.floor(Math.random() * 12 + 2),
  查询: Math.floor(Math.random() * 20 + 5),
  研究: Math.floor(Math.random() * 4),
}))

export const topEntities = [
  { name: 'PV操作与进程同步', mentions: 47 },
  { name: '泰勒公式展开', mentions: 42 },
  { name: 'TCP三次握手', mentions: 38 },
  { name: '平衡二叉树与红黑树', mentions: 31 },
  { name: 'Cache映射策略', mentions: 29 },
  { name: '特征值与相似对角化', mentions: 25 },
  { name: '指令流水线冒险', mentions: 22 },
  { name: '贝叶斯与极大似然', mentions: 18 },
]

// ─── Workflow Data ────────────────────────────────────────────────────────────

export interface WorkflowStep {
  id: string
  label: string
  desc: string
  icon: string
  status: 'done' | 'active' | 'pending'
}

export const ingestionSteps: WorkflowStep[] = [
  { id: '1', label: '资料导入', desc: 'PDF 教材 / 笔记 / 网页资料', icon: 'FileInput', status: 'done' },
  { id: '2', label: '解析与分块', desc: '识别章节结构与考点标签', icon: 'Cog', status: 'done' },
  { id: '3', label: '考点提取', desc: '智能识别核心概念与公式定理', icon: 'Search', status: 'done' },
  { id: '4', label: '知识点关联', desc: '自动建立笔记双向关联与引用', icon: 'Link', status: 'active' },
  { id: '5', label: '语义索引', desc: '构建本地考点向量检索索引', icon: 'Binary', status: 'pending' },
  { id: '6', label: '存入笔记库', desc: '生成结构化复习笔记', icon: 'CheckCircle', status: 'pending' },
]

export const researchSteps: WorkflowStep[] = [
  { id: '1', label: '发现薄弱点', desc: '从知识体检识别未掌握考点', icon: 'Lightbulb', status: 'done' },
  { id: '2', label: '真题检索', desc: '关联历年真题与权威解析', icon: 'Globe', status: 'done' },
  { id: '3', label: '综合归因', desc: '去重、对比正误与梳理推导步骤', icon: 'Puzzle', status: 'active' },
  { id: '4', label: '知识归档', desc: '生成复习卡片并连入考点图谱', icon: 'Archive', status: 'pending' },
]

export const lintSteps: WorkflowStep[] = [
  { id: '1', label: '扫描笔记库', desc: '遍历全部个人学习笔记', icon: 'FolderSearch', status: 'done' },
  { id: '2', label: '8 项体检', desc: '孤立笔记 / 失效链接 / 重复笔记等', icon: 'ShieldCheck', status: 'done' },
  { id: '3', label: '生成报告', desc: '按优先级列出优化建议', icon: 'FileText', status: 'done' },
  { id: '4', label: '一键优化', desc: '自动修复失效链接与补充标签', icon: 'Wrench', status: 'pending' },
]
