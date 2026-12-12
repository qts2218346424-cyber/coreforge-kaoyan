import type { Course, CourseLesson } from './types'

/**
 * 数据结构系统课程骨架（按 408 大纲 8 章）。
 *
 * v1 框架阶段：第 1、2 章预留讲次位，正文为简短占位（status: 'placeholder'，
 * UI 明确标注「内容占位 · 待充实」）；第 3~8 章为 'coming_soon'（待更新）。
 * 后续整合任务把真实讲次内容填入对应讲次的 objectives / contentMd /
 * examples / exercises / summary / pitfalls / resourceIds，并把 status
 * 改为 'ready' 即可上线，讲次 id 保持不变以免丢失用户进度。
 */

const PLACEHOLDER_NOTE =
  '> 本讲为框架占位内容：讲次结构已预留，完整讲义、例题与随堂练习正在编写中（待更新）。以下仅列出本讲拟覆盖的知识点提纲，请勿当作完整讲义使用。'

function placeholderLesson(
  lesson: Pick<CourseLesson, 'id' | 'title' | 'objectives' | 'contentMd'>,
): CourseLesson {
  return {
    ...lesson,
    status: 'placeholder',
    contentMd: `${PLACEHOLDER_NOTE}\n\n${lesson.contentMd}`,
    examples: [],
    exercises: [],
    summary: '',
    pitfalls: [],
    resourceIds: [],
  }
}

export const DATA_STRUCTURE_COURSE: Course = {
  id: 'data-structure',
  subject: '数据结构',
  domain: 'cs_408',
  title: '数据结构 · 系统课程',
  description: '按 408 大纲 8 章系统推进：讲义精讲 + 例题 + 随堂练习，试点开放第 1、2 章讲次位。',
  status: 'placeholder',
  chapters: [
    {
      id: 'ds-ch1',
      title: '绪论',
      status: 'placeholder',
      description: '数据结构的基本概念、算法效率的度量方法。',
      lessons: [
        placeholderLesson({
          id: 'ds-1-1',
          title: '1.1 数据结构的基本概念',
          objectives: [
            '说清数据、数据元素、数据项、数据对象四个基本概念的区别',
            '区分逻辑结构与存储结构，理解四类基本逻辑结构',
            '理解抽象数据类型（ADT）的含义',
          ],
          contentMd: [
            '## 拟覆盖提纲',
            '',
            '- 数据与数据结构的基本概念：数据、数据元素、数据项、数据对象',
            '- 逻辑结构：集合、线性、树形、图状（网状）',
            '- 存储结构：顺序、链式、索引、散列',
            '- 抽象数据类型（ADT）的定义方式',
          ].join('\n'),
        }),
        placeholderLesson({
          id: 'ds-1-2',
          title: '1.2 算法与复杂度分析',
          objectives: [
            '掌握算法五大特性与「好算法」的评价标准',
            '会用大 O 表示法分析时间复杂度与空间复杂度',
            '能分析简单循环 / 递归程序的复杂度量级',
          ],
          contentMd: [
            '## 拟覆盖提纲',
            '',
            '- 算法的定义与五大特性：有穷性、确定性、可行性、输入、输出',
            '- 时间复杂度：最坏 / 平均 / 最好情况，大 $O$ 表示法与常见量级排序',
            '- 空间复杂度：原地工作（$O(1)$ 辅助空间）的含义',
            '- 循环与递归程序的复杂度分析方法',
          ].join('\n'),
        }),
      ],
    },
    {
      id: 'ds-ch2',
      title: '线性表',
      status: 'placeholder',
      description: '顺序表与链表的定义、基本操作与复杂度对比。',
      lessons: [
        placeholderLesson({
          id: 'ds-2-1',
          title: '2.1 线性表的定义与顺序表',
          objectives: [
            '掌握线性表的逻辑结构特征与基本操作集',
            '理解顺序表的存储方式与随机存取特性',
            '会分析顺序表插入 / 删除的平均移动次数与复杂度',
          ],
          contentMd: [
            '## 拟覆盖提纲',
            '',
            '- 线性表的定义与基本操作（InitList / ListInsert / ListDelete 等）',
            '- 顺序表的存储结构：静态分配与动态分配',
            '- 顺序表插入、删除、按值查找的实现与复杂度分析',
          ].join('\n'),
        }),
        placeholderLesson({
          id: 'ds-2-2',
          title: '2.2 单链表',
          objectives: [
            '掌握带头结点 / 不带头结点单链表的结构差异',
            '熟练写出单链表的建立、插入、删除、查找代码',
            '理解指针操作顺序对链表正确性的影响',
          ],
          contentMd: [
            '## 拟覆盖提纲',
            '',
            '- 单链表的结点定义与头指针、头结点的区别',
            '- 头插法与尾插法建立单链表',
            '- 按序号 / 按值查找、插入、删除的实现与复杂度',
          ].join('\n'),
        }),
        placeholderLesson({
          id: 'ds-2-3',
          title: '2.3 双链表、循环链表与静态链表',
          objectives: [
            '掌握双链表插入 / 删除的指针修改顺序',
            '理解循环单链表、循环双链表的判空与判尾条件',
            '理解静态链表的存储方式与适用场景',
            '能对比顺序表与链表的优缺点并做选型判断',
          ],
          contentMd: [
            '## 拟覆盖提纲',
            '',
            '- 双链表的插入与删除（四步指针修改）',
            '- 循环链表：判空、判尾条件，尾指针的优势',
            '- 静态链表：数组 + 游标的实现方式',
            '- 顺序表与链表的对比：存取方式、插入删除、空间分配',
          ].join('\n'),
        }),
      ],
    },
    {
      id: 'ds-ch3',
      title: '栈和队列',
      status: 'coming_soon',
      description: '栈、队列、双端队列及应用（括号匹配、表达式求值、递归）。',
      lessons: [],
    },
    {
      id: 'ds-ch4',
      title: '串',
      status: 'coming_soon',
      description: '串的存储与模式匹配（朴素算法、KMP）。',
      lessons: [],
    },
    {
      id: 'ds-ch5',
      title: '树与二叉树',
      status: 'coming_soon',
      description: '二叉树遍历、线索二叉树、哈夫曼树、并查集。',
      lessons: [],
    },
    {
      id: 'ds-ch6',
      title: '图',
      status: 'coming_soon',
      description: '图的存储、遍历、最小生成树、最短路径、拓扑排序。',
      lessons: [],
    },
    {
      id: 'ds-ch7',
      title: '查找',
      status: 'coming_soon',
      description: '顺序 / 折半 / 分块查找、二叉排序树、平衡二叉树、B 树、散列表。',
      lessons: [],
    },
    {
      id: 'ds-ch8',
      title: '排序',
      status: 'coming_soon',
      description: '插入、交换、选择、归并、基数排序与外部排序。',
      lessons: [],
    },
  ],
}
