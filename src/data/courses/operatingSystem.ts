import type { Course } from './types'

/**
 * 操作系统系统课程（按 408 大纲 5 章）。
 *
 * v1：仅章节骨架，全部章节 'coming_soon'（待更新），无讲次内容；
 * 后续 PR 逐章充实。章节 id 发布后不要改名（resources.ts 的
 * chapters 字段引用这些 id）。
 */

export const OPERATING_SYSTEM_COURSE: Course = {
  id: 'operating-system',
  subject: '操作系统',
  domain: 'cs_408',
  title: '操作系统 · 系统课程',
  description: '按 408 大纲 5 章系统推进：进程管理、内存管理、文件管理、I/O 管理（讲次待更新）。',
  status: 'coming_soon',
  chapters: [
    {
      id: 'os-ch1',
      title: '操作系统概述',
      status: 'coming_soon',
      description: '操作系统的概念、特征、功能与提供的服务、发展与分类、运行环境、操作系统结构、系统引导、虚拟机。',
      lessons: [],
    },
    {
      id: 'os-ch2',
      title: '进程管理',
      status: 'coming_soon',
      description: '进程与线程、处理机调度、进程同步与互斥、死锁。',
      lessons: [],
    },
    {
      id: 'os-ch3',
      title: '内存管理',
      status: 'coming_soon',
      description: '内存管理概念、虚拟内存管理（请求分页、页面置换、抖动）。',
      lessons: [],
    },
    {
      id: 'os-ch4',
      title: '文件管理',
      status: 'coming_soon',
      description: '文件系统基础、目录、文件系统实现。',
      lessons: [],
    },
    {
      id: 'os-ch5',
      title: '输入输出管理',
      status: 'coming_soon',
      description: 'I/O 管理概念、I/O 核心子系统（设备独立软件、缓冲区管理）、假脱机技术、外存管理（磁盘组织与管理）。',
      lessons: [],
    },
  ],
}
