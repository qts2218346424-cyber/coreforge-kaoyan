import type { Course } from './types'

/**
 * 计算机网络系统课程（按 408 大纲 6 章）。
 *
 * v1：仅章节骨架，全部章节 'coming_soon'（待更新），无讲次内容；
 * 后续 PR 逐章充实。章节 id 发布后不要改名（resources.ts 的
 * chapters 字段引用这些 id）。
 */

export const COMPUTER_NETWORK_COURSE: Course = {
  id: 'computer-network',
  subject: '计算机网络',
  domain: 'cs_408',
  title: '计算机网络 · 系统课程',
  description: '按 408 大纲 6 章系统推进：计算机网络概述、物理层到应用层逐层精讲（讲次待更新）。',
  status: 'coming_soon',
  chapters: [
    {
      id: 'cn-ch1',
      title: '计算机网络概述',
      status: 'coming_soon',
      description: '计算机网络的概念与组成、体系结构与分层结构、OSI 与 TCP/IP 模型、性能指标。',
      lessons: [],
    },
    {
      id: 'cn-ch2',
      title: '物理层',
      status: 'coming_soon',
      description: '通信基础、传输介质、物理层设备（中继器、集线器）。',
      lessons: [],
    },
    {
      id: 'cn-ch3',
      title: '数据链路层',
      status: 'coming_soon',
      description: '组帧、差错控制、流量控制与可靠传输、介质访问控制、局域网与广域网。',
      lessons: [],
    },
    {
      id: 'cn-ch4',
      title: '网络层',
      status: 'coming_soon',
      description: 'IPv4/IPv6、DHCP、路由算法与路由协议、IP 组播、移动 IP、网络层设备、SDN 基本概念、拥塞控制。',
      lessons: [],
    },
    {
      id: 'cn-ch5',
      title: '传输层',
      status: 'coming_soon',
      description: 'UDP、TCP（连接管理、可靠传输、流量控制、拥塞控制）。',
      lessons: [],
    },
    {
      id: 'cn-ch6',
      title: '应用层',
      status: 'coming_soon',
      description: '网络应用模型（客户/服务器 C/S、P2P）、DNS、FTP、电子邮件、万维网与 HTTP。',
      lessons: [],
    },
  ],
}
