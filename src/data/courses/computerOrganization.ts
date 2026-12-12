import type { Course } from './types'

/**
 * 计算机组成原理系统课程（参考 408 大纲拆分 7 章；大纲共 6 章，
 * 本课程将总线与输入输出拆为两章）。
 *
 * v1：仅章节骨架，全部章节 'coming_soon'（待更新），无讲次内容；
 * 后续 PR 逐章充实。章节 id 发布后不要改名（resources.ts 的
 * chapters 字段引用这些 id）。
 */

export const COMPUTER_ORGANIZATION_COURSE: Course = {
  id: 'computer-organization',
  subject: '计算机组成原理',
  domain: 'cs_408',
  title: '计算机组成原理 · 系统课程',
  description: '参考 408 大纲拆分 7 章系统推进（大纲共 6 章）：数据表示、运算器、存储系统、指令系统、CPU 与总线 I/O（讲次待更新）。',
  status: 'coming_soon',
  chapters: [
    {
      id: 'co-ch1',
      title: '计算机系统概述',
      status: 'coming_soon',
      description: '计算机系统层次结构、性能指标（吞吐量、响应时间、CPU 时钟周期、CPI、MIPS、FLOPS）。',
      lessons: [],
    },
    {
      id: 'co-ch2',
      title: '数据的表示和运算',
      status: 'coming_soon',
      description: '数制与编码、定点数与浮点数表示、运算器与 ALU、整数与浮点运算。',
      lessons: [],
    },
    {
      id: 'co-ch3',
      title: '存储器层次结构',
      status: 'coming_soon',
      description: '存储器分类与层次结构、主存储器、Cache、虚拟存储器、外部存储器。',
      lessons: [],
    },
    {
      id: 'co-ch4',
      title: '指令系统',
      status: 'coming_soon',
      description: '指令格式、寻址方式、数据对齐与大小端、CISC 与 RISC、高级语言程序与机器级代码之间的对应。',
      lessons: [],
    },
    {
      id: 'co-ch5',
      title: '中央处理器',
      status: 'coming_soon',
      description: 'CPU 功能与结构、指令执行过程、数据通路、控制器、指令流水线、异常和中断机制、多处理器的基本概念。',
      lessons: [],
    },
    {
      id: 'co-ch6',
      title: '总线',
      status: 'coming_soon',
      description: '总线概念、分类、性能指标与事务。',
      lessons: [],
    },
    {
      id: 'co-ch7',
      title: '输入输出系统',
      status: 'coming_soon',
      description: 'I/O 接口、I/O 方式（程序查询、中断、DMA）。',
      lessons: [],
    },
  ],
}
