/**
 * 考研考试大纲考点表（课堂学习模块的内容边界）
 *
 * 规则：课程只讲大纲内的内容。每节课必须用 `Lesson.syllabus` 标注它讲的考点 id，
 * `npm run check:courses` 会检查：
 *   1. 已上线课时都标了考点，且 id 存在、属于本课程的科目；
 *   2. 课程文字里没有出现「超纲词」（OUT_OF_SYLLABUS）；
 *   3. 输出每个考点被哪些课覆盖、还有哪些考点没课。
 *
 * 考点名称依据教育部教育考试院公布的考试大纲（2022 版页面）整理，只列条目名称，不转载大纲正文。
 * 每年新大纲（高教社版）出来后要逐条核对，有增删就改这里，再跑一次检查。
 */
import type { CourseDomain } from './schema'

/** 数学课程的适用卷种；不填表示数一、数二、数三都考 */
export type MathExam = '数一' | '数二' | '数三'

export interface SyllabusPoint {
  /** 全局唯一，如 ds.2.2.1 */
  id: string
  title: string
  /** 仅数学：哪些卷种考这一条 */
  exams?: MathExam[]
}

export interface SyllabusSection {
  id: string
  title: string
  points: SyllabusPoint[]
}

export interface SubjectSyllabus {
  domain: CourseDomain
  /** 与 Course.subject 一致 */
  subject: string
  source: string
  sections: SyllabusSection[]
}

const p = (id: string, title: string, exams?: MathExam[]): SyllabusPoint => (exams ? { id, title, exams } : { id, title })

export const SYLLABUS: SubjectSyllabus[] = [
  {
    domain: 'cs_408',
    subject: '数据结构',
    source: '408 计算机学科专业基础考试大纲 · 数据结构',
    sections: [
      {
        id: 'ds.1',
        title: '基本概念',
        points: [p('ds.1.1', '数据结构的基本概念'), p('ds.1.2', '算法的基本概念（时间复杂度、空间复杂度）')],
      },
      {
        id: 'ds.2',
        title: '线性表',
        points: [
          p('ds.2.1', '线性表的基本概念'),
          p('ds.2.2.1', '线性表的实现：顺序存储'),
          p('ds.2.2.2', '线性表的实现：链式存储'),
          p('ds.2.3', '线性表的应用'),
        ],
      },
      {
        id: 'ds.3',
        title: '栈、队列和数组',
        points: [
          p('ds.3.1', '栈和队列的基本概念'),
          p('ds.3.2', '栈和队列的顺序存储结构'),
          p('ds.3.3', '栈和队列的链式存储结构'),
          p('ds.3.4', '多维数组的存储'),
          p('ds.3.5', '特殊矩阵的压缩存储'),
          p('ds.3.6', '栈、队列和数组的应用'),
        ],
      },
      {
        id: 'ds.4',
        title: '树与二叉树',
        points: [
          p('ds.4.1', '树的基本概念'),
          p('ds.4.2.1', '二叉树的定义及其主要特征'),
          p('ds.4.2.2', '二叉树的顺序存储结构和链式存储结构'),
          p('ds.4.2.3', '二叉树的遍历'),
          p('ds.4.2.4', '线索二叉树的基本概念和构造'),
          p('ds.4.3.1', '树的存储结构'),
          p('ds.4.3.2', '森林与二叉树的转换'),
          p('ds.4.3.3', '树和森林的遍历'),
          p('ds.4.4.1', '哈夫曼树和哈夫曼编码'),
          p('ds.4.4.2', '并查集及其应用'),
          p('ds.4.4.3', '堆及其应用'),
        ],
      },
      {
        id: 'ds.5',
        title: '图',
        points: [
          p('ds.5.1', '图的基本概念'),
          p('ds.5.2.1', '图的存储：邻接矩阵'),
          p('ds.5.2.2', '图的存储：邻接表'),
          p('ds.5.2.3', '图的存储：邻接多重表'),
          p('ds.5.2.4', '图的存储：十字链表'),
          p('ds.5.3.1', '深度优先搜索'),
          p('ds.5.3.2', '广度优先搜索'),
          p('ds.5.4.1', '最小（代价）生成树'),
          p('ds.5.4.2', '最短路径'),
          p('ds.5.4.3', '拓扑排序'),
          p('ds.5.4.4', '关键路径'),
        ],
      },
      {
        id: 'ds.6',
        title: '查找',
        points: [
          p('ds.6.1', '查找的基本概念'),
          p('ds.6.2', '顺序查找法'),
          p('ds.6.3', '分块查找法'),
          p('ds.6.4', '折半查找法'),
          p('ds.6.5.1', '二叉搜索树'),
          p('ds.6.5.2', '平衡二叉树'),
          p('ds.6.5.3', '红黑树'),
          p('ds.6.6', 'B 树及其基本操作、B+ 树的基本概念'),
          p('ds.6.7', '散列（Hash）表'),
          p('ds.6.8', '字符串模式匹配'),
          p('ds.6.9', '查找算法的分析及应用'),
        ],
      },
      {
        id: 'ds.7',
        title: '排序',
        points: [
          p('ds.7.1', '排序的基本概念'),
          p('ds.7.2', '直接插入排序'),
          p('ds.7.3', '折半插入排序'),
          p('ds.7.4', '起泡排序'),
          p('ds.7.5', '简单选择排序'),
          p('ds.7.6', '希尔排序'),
          p('ds.7.7', '快速排序'),
          p('ds.7.8', '堆排序'),
          p('ds.7.9', '二路归并排序'),
          p('ds.7.10', '基数排序'),
          p('ds.7.11', '外部排序'),
          p('ds.7.12', '排序算法的分析和应用'),
        ],
      },
    ],
  },
  {
    domain: 'math',
    subject: '高等数学',
    source: '数学考试大纲 · 高等数学（数一为全集，数二、数三按 exams 裁剪）',
    sections: [
      {
        id: 'ca.1',
        title: '函数、极限、连续',
        points: [
          p('ca.1.1', '函数的概念与性质（有界、单调、周期、奇偶；复合、反函数、分段、隐函数；初等函数）'),
          p('ca.1.2', '数列极限与函数极限的定义、性质，左右极限'),
          p('ca.1.3', '无穷小量与无穷大量，无穷小的比较'),
          p('ca.1.4', '极限的四则运算，单调有界准则与夹逼准则，两个重要极限'),
          p('ca.1.5', '函数连续的概念，间断点的类型，初等函数的连续性'),
          p('ca.1.6', '闭区间上连续函数的性质'),
        ],
      },
      {
        id: 'ca.2',
        title: '一元函数微分学',
        points: [
          p('ca.2.1', '导数和微分的概念，几何意义与物理意义，可导与连续的关系，切线和法线'),
          p('ca.2.2', '导数和微分的运算：四则运算、基本初等函数、复合函数、反函数、隐函数'),
          p('ca.2.3', '参数方程所确定的函数的求导', ['数一', '数二']),
          p('ca.2.4', '高阶导数，一阶微分形式的不变性'),
          p('ca.2.5', '微分中值定理，洛必达法则'),
          p('ca.2.6', '单调性、极值、凹凸性、拐点、渐近线，函数图形的描绘，最大值与最小值'),
          p('ca.2.7', '弧微分、曲率、曲率圆与曲率半径', ['数一', '数二']),
        ],
      },
      {
        id: 'ca.3',
        title: '一元函数积分学',
        points: [
          p('ca.3.1', '原函数和不定积分的概念、基本性质、基本积分公式'),
          p('ca.3.2', '定积分的概念、基本性质，定积分中值定理'),
          p('ca.3.3', '积分上限的函数及其导数，牛顿—莱布尼茨公式'),
          p('ca.3.4', '换元积分法与分部积分法'),
          p('ca.3.5', '有理函数、三角函数有理式和简单无理函数的积分'),
          p('ca.3.6', '反常（广义）积分'),
          p('ca.3.7', '定积分的应用'),
        ],
      },
    ],
  },
]

/**
 * 超纲词：课程文字里出现即报出。
 * level=error 视为超纲内容，检查失败；level=warn 只提示，确认是在讲大纲内知识（例如作为对比一句带过）可以保留。
 */
export interface OutOfSyllabusTerm {
  term: string
  level: 'error' | 'warn'
  note?: string
}

export const OUT_OF_SYLLABUS: Record<string, OutOfSyllabusTerm[]> = {
  数据结构: [
    { term: '跳表', level: 'error' },
    { term: '跳跃表', level: 'error' },
    { term: '伸展树', level: 'error' },
    { term: 'Treap', level: 'error' },
    { term: '斐波那契堆', level: 'error' },
    { term: '二项堆', level: 'error' },
    { term: '左偏树', level: 'error' },
    { term: '线段树', level: 'error' },
    { term: '树状数组', level: 'error' },
    { term: '字典树', level: 'error' },
    { term: 'Trie', level: 'error' },
    { term: 'AC 自动机', level: 'error' },
    { term: 'AC自动机', level: 'error' },
    { term: '后缀数组', level: 'error' },
    { term: '后缀树', level: 'error' },
    { term: 'B*树', level: 'error' },
    { term: '2-3 树', level: 'warn', note: '大纲只要求 B 树；作为 3 阶 B 树的别名一句带过可以' },
    { term: 'Dinic', level: 'error' },
    { term: '网络流', level: 'error' },
    { term: 'A*', level: 'error' },
  ],
  高等数学: [
    { term: '留数', level: 'error' },
    { term: '洛朗', level: 'error' },
    { term: '拉普拉斯变换', level: 'error' },
    { term: '傅里叶变换', level: 'error', note: '数一只考傅里叶级数' },
    { term: '勒贝格', level: 'error' },
    { term: '一致连续', level: 'error' },
    { term: '上极限', level: 'warn' },
    { term: 'Stolz', level: 'warn', note: '可作为解题技巧提及，不单独成课' },
    { term: '施托尔茨', level: 'warn' },
  ],
}

const POINT_INDEX = new Map<string, { subject: string; section: SyllabusSection; point: SyllabusPoint }>()
for (const s of SYLLABUS) {
  for (const sec of s.sections) for (const pt of sec.points) POINT_INDEX.set(pt.id, { subject: s.subject, section: sec, point: pt })
}

export function getSyllabusPoint(id: string) {
  return POINT_INDEX.get(id)
}

export function getSubjectSyllabus(subject: string) {
  return SYLLABUS.find(s => s.subject === subject)
}

export function allPointIds(subject: string): string[] {
  const s = getSubjectSyllabus(subject)
  return s ? s.sections.flatMap(sec => sec.points.map(pt => pt.id)) : []
}
