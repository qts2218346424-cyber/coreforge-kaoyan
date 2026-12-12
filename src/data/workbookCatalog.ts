export type WorkbookDomain = 'math' | 'cs_408' | 'politics'

export interface WorkbookChapter {
  id: string
  name: string
  defaultMaxNo: number
  subject: string
  defaultQuestionType?: string
}

export interface WorkbookDef {
  id: string
  name: string
  shortName: string
  domain: WorkbookDomain
  subject: string
  chapters: WorkbookChapter[]
}

export const BOOK_MISTAKE_REASONS = ['概念不清', '计算失误', '没思路'] as const
export type BookMistakeReason = (typeof BOOK_MISTAKE_REASONS)[number]

export const REVIEW_STAGE_DAYS = [1, 3, 7, 15] as const

export const WORKBOOK_CATALOG: WorkbookDef[] = [
  {
    id: 'math_660',
    name: '数学基础过关 660 题',
    shortName: '660 题',
    domain: 'math',
    subject: '考研数学',
    chapters: [
      { id: '660-c1', name: '第 1 章 · 高等数学（选择）', defaultMaxNo: 260, subject: '高等数学', defaultQuestionType: '极限计算与泰勒展开' },
      { id: '660-c2', name: '第 2 章 · 高等数学（填空）', defaultMaxNo: 180, subject: '高等数学', defaultQuestionType: '导数与微分应用' },
      { id: '660-c3', name: '第 3 章 · 线性代数（选择/填空）', defaultMaxNo: 110, subject: '线性代数', defaultQuestionType: '矩阵秩与线性方程组' },
      { id: '660-c4', name: '第 4 章 · 概率论与数理统计（选择/填空）', defaultMaxNo: 110, subject: '概率统计', defaultQuestionType: '概率分布与数字特征' },
    ],
  },
  {
    id: 'math_880',
    name: '李林精讲精练 880 题',
    shortName: '880 题',
    domain: 'math',
    subject: '考研数学',
    chapters: [
      { id: '880-c1', name: '第 1 章 · 函数、极限与连续', defaultMaxNo: 80, subject: '高等数学', defaultQuestionType: '极限计算与泰勒展开' },
      { id: '880-c2', name: '第 2 章 · 一元函数微分学', defaultMaxNo: 100, subject: '高等数学', defaultQuestionType: '中值定理构造辅助函数' },
      { id: '880-c3', name: '第 3 章 · 一元函数积分学', defaultMaxNo: 100, subject: '高等数学', defaultQuestionType: '定积分与反常积分' },
      { id: '880-c4', name: '第 4 章 · 多元函数微分与二重积分', defaultMaxNo: 90, subject: '高等数学', defaultQuestionType: '二重积分与极坐标' },
      { id: '880-c5', name: '第 5 章 · 微分方程与无穷级数', defaultMaxNo: 90, subject: '高等数学', defaultQuestionType: '级数敛散性与求和' },
      { id: '880-c6', name: '第 6 章 · 线性代数（综合）', defaultMaxNo: 150, subject: '线性代数', defaultQuestionType: '特征值与相似对角化' },
      { id: '880-c7', name: '第 7 章 · 概率统计（综合）', defaultMaxNo: 120, subject: '概率统计', defaultQuestionType: '参数估计与数理统计' },
    ],
  },
  {
    id: 'math_1800',
    name: '汤家凤接力题典 1800 题',
    shortName: '1800 题',
    domain: 'math',
    subject: '考研数学',
    chapters: [
      { id: '1800-b1', name: '基础篇 · 高等数学（极限/导数/积分）', defaultMaxNo: 260, subject: '高等数学', defaultQuestionType: '极限计算与泰勒展开' },
      { id: '1800-b2', name: '基础篇 · 多元微积分/微分方程/级数', defaultMaxNo: 220, subject: '高等数学', defaultQuestionType: '多元极值与条件极值' },
      { id: '1800-b3', name: '基础篇 · 线性代数', defaultMaxNo: 160, subject: '线性代数', defaultQuestionType: '矩阵秩与线性方程组' },
      { id: '1800-b4', name: '基础篇 · 概率论与数理统计', defaultMaxNo: 140, subject: '概率统计', defaultQuestionType: '概率分布与数字特征' },
      { id: '1800-a1', name: '提高篇 · 高等数学重难点', defaultMaxNo: 200, subject: '高等数学', defaultQuestionType: '中值定理构造辅助函数' },
      { id: '1800-a2', name: '提高篇 · 线代与概率拔高', defaultMaxNo: 150, subject: '线性代数', defaultQuestionType: '二次型与正交变换' },
    ],
  },
  {
    id: 'math_1000',
    name: '张宇题源探析经典 1000 题',
    shortName: '张宇 1000 题',
    domain: 'math',
    subject: '考研数学',
    chapters: [
      { id: '1000-a1', name: '基础篇 · 高等数学（极限/微分/积分）', defaultMaxNo: 180, subject: '高等数学', defaultQuestionType: '极限计算与泰勒展开' },
      { id: '1000-a2', name: '强化篇 · 高等数学（中值/二重/级数）', defaultMaxNo: 220, subject: '高等数学', defaultQuestionType: '中值定理构造辅助函数' },
      { id: '1000-a3', name: '基础/强化 · 线性代数', defaultMaxNo: 160, subject: '线性代数', defaultQuestionType: '矩阵秩与线性方程组' },
      { id: '1000-a4', name: '基础/强化 · 概率论与数理统计', defaultMaxNo: 140, subject: '概率统计', defaultQuestionType: '概率分布与数字特征' },
    ],
  },
  {
    id: 'math_yanxuan',
    name: '武忠祥高等数学严选题',
    shortName: '武忠祥严选',
    domain: 'math',
    subject: '考研数学',
    chapters: [
      { id: 'yx-c1', name: '第 1 篇 · 极限、连续与一元微分', defaultMaxNo: 120, subject: '高等数学', defaultQuestionType: '极限计算与泰勒展开' },
      { id: 'yx-c2', name: '第 2 篇 · 一元积分与中值定理', defaultMaxNo: 120, subject: '高等数学', defaultQuestionType: '定积分与反常积分' },
      { id: 'yx-c3', name: '第 3 篇 · 多元微分、二重积分与级数', defaultMaxNo: 140, subject: '高等数学', defaultQuestionType: '二重积分与极坐标' },
    ],
  },
  {
    id: 'wd_ds',
    name: '王道数据结构单科书',
    shortName: '王道数构',
    domain: 'cs_408',
    subject: '数据结构',
    chapters: [
      { id: 'wd-ds-1', name: '第 1 章 · 绪论与复杂度', defaultMaxNo: 40, subject: '数据结构' },
      { id: 'wd-ds-2', name: '第 2 章 · 线性表', defaultMaxNo: 60, subject: '数据结构' },
      { id: 'wd-ds-3', name: '第 3 章 · 栈、队列和数组', defaultMaxNo: 60, subject: '数据结构' },
      { id: 'wd-ds-4', name: '第 4 章 · 串与 KMP 算法', defaultMaxNo: 40, subject: '数据结构' },
      { id: 'wd-ds-5', name: '第 5 章 · 树与二叉树（AVL/哈夫曼）', defaultMaxNo: 80, subject: '数据结构' },
      { id: 'wd-ds-6', name: '第 6 章 · 图（最短路径/拓扑）', defaultMaxNo: 70, subject: '数据结构' },
      { id: 'wd-ds-7', name: '第 7 章 · 查找（BST/B树/散列）', defaultMaxNo: 70, subject: '数据结构' },
      { id: 'wd-ds-8', name: '第 8 章 · 排序（快排/堆/归并）', defaultMaxNo: 70, subject: '数据结构' },
    ],
  },
  {
    id: 'wd_co',
    name: '王道计算机组成原理单科书',
    shortName: '王道计组',
    domain: 'cs_408',
    subject: '计算机组成原理',
    chapters: [
      { id: 'wd-co-1', name: '第 1 章 · 计算机系统概述', defaultMaxNo: 40, subject: '计算机组成原理' },
      { id: 'wd-co-2', name: '第 2 章 · 数据的表示和运算（IEEE754）', defaultMaxNo: 75, subject: '计算机组成原理' },
      { id: 'wd-co-3', name: '第 3 章 · 存储系统（Cache/主存/页表）', defaultMaxNo: 85, subject: '计算机组成原理' },
      { id: 'wd-co-4', name: '第 4 章 · 指令系统', defaultMaxNo: 55, subject: '计算机组成原理' },
      { id: 'wd-co-5', name: '第 5 章 · 中央处理器（CPU 流水线）', defaultMaxNo: 80, subject: '计算机组成原理' },
      { id: 'wd-co-6', name: '第 6 章 · 总线', defaultMaxNo: 40, subject: '计算机组成原理' },
      { id: 'wd-co-7', name: '第 7 章 · 输入输出系统（中断/DMA）', defaultMaxNo: 60, subject: '计算机组成原理' },
    ],
  },
  {
    id: 'wd_os',
    name: '王道操作系统单科书',
    shortName: '王道 OS',
    domain: 'cs_408',
    subject: '操作系统',
    chapters: [
      { id: 'wd-os-1', name: '第 1 章 · 计算机系统概述', defaultMaxNo: 45, subject: '操作系统' },
      { id: 'wd-os-2', name: '第 2 章 · 进程与线程（PV 信号量/死锁）', defaultMaxNo: 95, subject: '操作系统' },
      { id: 'wd-os-3', name: '第 3 章 · 内存管理（页表/页面置换）', defaultMaxNo: 85, subject: '操作系统' },
      { id: 'wd-os-4', name: '第 4 章 · 文件管理', defaultMaxNo: 65, subject: '操作系统' },
      { id: 'wd-os-5', name: '第 5 章 · 输入输出管理（磁盘调度）', defaultMaxNo: 55, subject: '操作系统' },
    ],
  },
  {
    id: 'wd_cn',
    name: '王道计算机网络单科书',
    shortName: '王道计网',
    domain: 'cs_408',
    subject: '计算机网络',
    chapters: [
      { id: 'wd-cn-1', name: '第 1 章 · 计算机网络体系结构', defaultMaxNo: 45, subject: '计算机网络' },
      { id: 'wd-cn-2', name: '第 2 章 · 物理层', defaultMaxNo: 45, subject: '计算机网络' },
      { id: 'wd-cn-3', name: '第 3 章 · 数据链路层（CSMA/CD/滑动窗口）', defaultMaxNo: 80, subject: '计算机网络' },
      { id: 'wd-cn-4', name: '第 4 章 · 网络层（IP/子网/路由）', defaultMaxNo: 85, subject: '计算机网络' },
      { id: 'wd-cn-5', name: '第 5 章 · 传输层（TCP 握手/拥塞控制）', defaultMaxNo: 80, subject: '计算机网络' },
      { id: 'wd-cn-6', name: '第 6 章 · 应用层（DNS/HTTP）', defaultMaxNo: 50, subject: '计算机网络' },
    ],
  },
  {
    id: 'wd_408_real',
    name: '王道 408 历年真题与模拟卷',
    shortName: '王道 408 真题',
    domain: 'cs_408',
    subject: '408综合',
    chapters: [
      { id: 'wd-real-ds', name: '数据结构真题专项', defaultMaxNo: 150, subject: '数据结构' },
      { id: 'wd-real-co', name: '计算机组成原理真题专项', defaultMaxNo: 150, subject: '计算机组成原理' },
      { id: 'wd-real-os', name: '操作系统真题专项', defaultMaxNo: 150, subject: '操作系统' },
      { id: 'wd-real-cn', name: '计算机网络真题专项', defaultMaxNo: 150, subject: '计算机网络' },
      { id: 'wd-sim-8', name: '王道 408 最后 8 套模拟卷', defaultMaxNo: 45, subject: '408综合' },
    ],
  },
  {
    id: 'tq_408',
    name: '天勤 408 高分笔记与单科习题',
    shortName: '天勤 408',
    domain: 'cs_408',
    subject: '408综合',
    chapters: [
      { id: 'tq-ds', name: '数据结构高分笔记习题', defaultMaxNo: 90, subject: '数据结构' },
      { id: 'tq-co', name: '计算机组成原理高分笔记习题', defaultMaxNo: 90, subject: '计算机组成原理' },
      { id: 'tq-os', name: '操作系统高分笔记习题', defaultMaxNo: 90, subject: '操作系统' },
      { id: 'tq-cn', name: '计算机网络高分笔记习题', defaultMaxNo: 90, subject: '计算机网络' },
    ],
  },
  {
    id: 'xiao_1000',
    name: '肖秀荣 1000 题',
    shortName: '肖 1000',
    domain: 'politics',
    subject: '考研政治',
    chapters: [
      { id: 'x1000-1', name: '马原 · 唯物论与辩证法', defaultMaxNo: 120, subject: '马原' },
      { id: 'x1000-2', name: '马原 · 认识论与政经/科社', defaultMaxNo: 120, subject: '马原' },
      { id: 'x1000-3', name: '毛中特与习思想', defaultMaxNo: 260, subject: '新思想' },
      { id: 'x1000-4', name: '中国近现代史纲要', defaultMaxNo: 220, subject: '史纲' },
      { id: 'x1000-5', name: '思想道德与法治', defaultMaxNo: 160, subject: '思修法治' },
    ],
  },
]

export const MATH_PROBLEM_TYPES = [
  '中值定理构造辅助函数',
  '极限计算与泰勒展开',
  '导数与微分应用',
  '定积分与反常积分',
  '多元极值与条件极值',
  '二重积分与极坐标',
  '三重积分与曲面积分',
  '微分方程求解',
  '级数敛散性与求和',
  '矩阵秩与线性方程组',
  '向量线性相关性',
  '特征值与相似对角化',
  '二次型与正交变换',
  '概率分布与数字特征',
  '二维随机变量分布',
  '参数估计与数理统计',
] as const

export function inferMathProblemType(chapterOrText: string, fallback = ''): string {
  const s = chapterOrText || ''
  if (/中值|罗尔|拉格朗日|柯西|辅助函数/.test(s)) return '中值定理构造辅助函数'
  if (/极限|泰勒|麦克劳林|洛必达|等价无穷小/.test(s)) return '极限计算与泰勒展开'
  if (/切线|单调|凹凸|拐点|曲率|导数/.test(s)) return '导数与微分应用'
  if (/反常积分|变限积分|定积分/.test(s)) return '定积分与反常积分'
  if (/极值|拉格朗日乘数|偏导|全微分|多元/.test(s)) return '多元极值与条件极值'
  if (/二重积分|极坐标|交换积分次序/.test(s)) return '二重积分与极坐标'
  if (/三重积分|曲线积分|曲面积分|高斯|格林/.test(s)) return '三重积分与曲面积分'
  if (/微分方程|齐次|特解|通解/.test(s)) return '微分方程求解'
  if (/级数|收敛|发散|幂级数|傅里叶/.test(s)) return '级数敛散性与求和'
  if (/方程组|矩阵的秩|初等变换|克拉默/.test(s)) return '矩阵秩与线性方程组'
  if (/线性相关|线性无关|极大无关组|向量空间/.test(s)) return '向量线性相关性'
  if (/特征值|特征向量|相似|对角化|施密特/.test(s)) return '特征值与相似对角化'
  if (/二次型|正定|惯性指数|正交变换/.test(s)) return '二次型与正交变换'
  if (/二维|边缘分布|条件分布|正态分布/.test(s)) return '二维随机变量分布'
  if (/期望|方差|协方差|分布函数|概率/.test(s)) return '概率分布与数字特征'
  if (/极大似然|矩估计|置信区间|假设检验/.test(s)) return '参数估计与数理统计'
  return fallback || '极限计算与泰勒展开'
}

/** 根据所属学科域过滤匹配的参考教程/习题册清单（严格隔离 408 / 数学 / 政治） */
export function getWorkbooksByDomain(domain?: 'all' | WorkbookDomain): WorkbookDef[] {
  if (!domain || domain === 'all') return WORKBOOK_CATALOG
  return WORKBOOK_CATALOG.filter((book) => book.domain === domain)
}

/** 返回所属学科域在错题本/秒录弹窗中的名称与对应教辅示例提示 */
export function getWorkbookDomainLabel(domain?: 'all' | WorkbookDomain): {
  title: string
  bookHint: string
} {
  if (domain === 'cs_408') {
    return {
      title: '408 计算机',
      bookHint: '王道数构 / 王道计组 / 王道 OS / 王道计网 / 王道 408 真题 / 天勤',
    }
  }
  if (domain === 'math') {
    return {
      title: '考研数学',
      bookHint: '660 题 / 880 题 / 张宇 1000 题 / 1800 题 / 武忠祥严选',
    }
  }
  if (domain === 'politics') {
    return {
      title: '考研政治',
      bookHint: '肖秀荣 1000 题',
    }
  }
  return {
    title: '全学科',
    bookHint: '660 / 880 / 1000 / 1800 / 王道四本 / 肖 1000',
  }
}
