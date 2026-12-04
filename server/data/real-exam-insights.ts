/**
 * 由 scripts/extract_real_exam_knowledge.py 从近 20 年统考真题离线提取生成。
 * 将历年真题考频、出题年份、高频命题角度与代表真题索引内化进考纲知识库节点。
 */

export interface RealExamSampleRef {
  id: string
  year: number
  category: string
  questionNumber?: number
  type: string
  brief: string
}

export interface SyllabusRealExamInsight {
  syllabusId: string
  totalCount: number
  recent5YearsCount: number
  years: number[]
  heatLevel: '必考高频' | '常考重点' | '低频轮考'
  topAngles: string[]
  sampleQuestions: RealExamSampleRef[]
}

export const REAL_EXAM_INSIGHTS_BY_SYLLABUS: Record<string, SyllabusRealExamInsight> = {
  "408_CN_APP_01": {
    "syllabusId": "408_CN_APP_01",
    "totalCount": 9,
    "recent5YearsCount": 3,
    "years": [
      2026,
      2024,
      2022,
      2020,
      2019,
      2018,
      2016,
      2015,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "递归查询",
      "Cookie 用途",
      "非持久连接 RTT 计算",
      "持久连接",
      "TCP 建立连接与慢开始"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-40",
        "year": 2026,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "电子商务类 Web 应用通常采用 Cookie 技术解决 HTTP 协议无状态的问题。下列…"
      },
      {
        "id": "408-2024-40",
        "year": 2024,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "若浏览器不支持并行 TCP 连接，使用非持久的 HTTP/1.0 协议请求浏览1个 Web…"
      },
      {
        "id": "408-2022-40",
        "year": 2022,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "假设主机 H 通过 HTTP/1.1 请求浏览某 Web 服务器 S 上的 Web 页 n…"
      },
      {
        "id": "408-2020-40",
        "year": 2020,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "假设下图所示网络中的本地域名服务器只提供递归查询服务，其他域名服务器均只提供迭代查询服务；…"
      }
    ]
  },
  "408_CN_APP_02": {
    "syllabusId": "408_CN_APP_02",
    "totalCount": 8,
    "recent5YearsCount": 2,
    "years": [
      2025,
      2023,
      2018,
      2017,
      2014,
      2013,
      2012,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "SMTP",
      "POP3",
      "FTP",
      "控制连接",
      "数据连接"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-40",
        "year": 2025,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "下列关于 POP3 协议的叙述中，正确的是 Ⅰ．支持用户代理从邮件服务器读取邮件 Ⅱ．支持…"
      },
      {
        "id": "408-2023-47",
        "year": 2023,
        "category": "408",
        "questionNumber": 47,
        "type": "analysis",
        "brief": "（9分）某网络拓扑如题47图所示，主机 H 登录 FTP 服务器后，向服务器上传一个大小为…"
      },
      {
        "id": "408-2018-40",
        "year": 2018,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "无须转换即可由 SMTP 协议直接传输的内容是"
      },
      {
        "id": "408-2017-40",
        "year": 2017,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "下列关于 FTP 协议的叙述中，错误的是"
      }
    ]
  },
  "408_CN_ARCH_01": {
    "syllabusId": "408_CN_ARCH_01",
    "totalCount": 12,
    "recent5YearsCount": 7,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2017,
      2014,
      2013,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "传播时延",
      "发送时延",
      "存储转发",
      "分层结构优缺点",
      "信道极限传输速率"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-33",
        "year": 2026,
        "category": "408",
        "questionNumber": 33,
        "type": "choice",
        "brief": "下列关于分层网络体系结构的叙述中，**错误**的是"
      },
      {
        "id": "408-2025-33",
        "year": 2025,
        "category": "408",
        "questionNumber": 33,
        "type": "choice",
        "brief": "某网络拓扑及各链路带宽如题33图所示。网络按电路交换方式运行时，主机 H1 与 H2 建立…"
      },
      {
        "id": "408-2024-33",
        "year": 2024,
        "category": "408",
        "questionNumber": 33,
        "type": "choice",
        "brief": "若某分组交换网络及每段链路的带宽如题33图所示，则 H1 到 H2 的最大吞吐量约为 【图…"
      },
      {
        "id": "408-2023-33",
        "year": 2023,
        "category": "408",
        "questionNumber": 33,
        "type": "choice",
        "brief": "在下图所示的分组交换网络中，主机 H1 和 H2 通过路由器互连，2段链路的带宽均为100…"
      }
    ]
  },
  "408_CN_LINK_01": {
    "syllabusId": "408_CN_LINK_01",
    "totalCount": 20,
    "recent5YearsCount": 6,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "确认机制",
      "二进制指数退避",
      "交换机自学习",
      "冲突域",
      "广播域"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-35",
        "year": 2026,
        "category": "408",
        "questionNumber": 35,
        "type": "choice",
        "brief": "假设某采用 CSMA/CA 的 IEEE 802.11 无线局域网，数据传输速率为300…"
      },
      {
        "id": "408-2025-35",
        "year": 2025,
        "category": "408",
        "questionNumber": 35,
        "type": "choice",
        "brief": "在某个10 BaseT以太网的冲突域内，若主机甲向主机乙发送数据帧时发生了连续11次冲突，…"
      },
      {
        "id": "408-2024-35",
        "year": 2024,
        "category": "408",
        "questionNumber": 35,
        "type": "choice",
        "brief": "如题35图所示的支持 VLAN 划分的交换机，已按端口划分了3个 VLAN，部分端口连接主…"
      },
      {
        "id": "408-2023-36",
        "year": 2023,
        "category": "408",
        "questionNumber": 36,
        "type": "choice",
        "brief": "已知10BaseT以太网的争用时间片为51.2 μs。若网卡在发送某帧时发生了连续4次冲突…"
      }
    ]
  },
  "408_CN_LINK_02": {
    "syllabusId": "408_CN_LINK_02",
    "totalCount": 15,
    "recent5YearsCount": 4,
    "years": [
      2025,
      2024,
      2023,
      2020,
      2019,
      2018,
      2017,
      2015,
      2014,
      2013,
      2012,
      2011,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "信道利用率",
      "超时重传",
      "停-等协议",
      "GBN",
      "海明距离"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-34",
        "year": 2025,
        "category": "408",
        "questionNumber": 34,
        "type": "choice",
        "brief": "若某差错编码的编码集为{1001 1010，0101 1100，1111 0000，000…"
      },
      {
        "id": "408-2024-37",
        "year": 2024,
        "category": "408",
        "questionNumber": 37,
        "type": "choice",
        "brief": "主机甲通过选择重传（SR）滑动窗口协议向主机乙发送帧的部分过程如题37图所示，Fx 为数据…"
      },
      {
        "id": "408-2023-35",
        "year": 2023,
        "category": "408",
        "questionNumber": 35,
        "type": "choice",
        "brief": "假设通过同一条信道，数据链路层分别采用停-等协议、GBN 协议和 SR 协议（发送窗口和接…"
      },
      {
        "id": "408-2020-36",
        "year": 2020,
        "category": "408",
        "questionNumber": 36,
        "type": "choice",
        "brief": "假设主机甲采用停—等协议向主机乙发送数据帧，数据帧长与确认帧长均为1000 B，数据传输速…"
      }
    ]
  },
  "408_CN_LINK_03": {
    "syllabusId": "408_CN_LINK_03",
    "totalCount": 3,
    "recent5YearsCount": 0,
    "years": [
      2020,
      2018,
      2017
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "DIFS",
      "SIFS",
      "帧间间隔",
      "CSMA/CA",
      "RTS/CTS"
    ],
    "sampleQuestions": [
      {
        "id": "408-2020-37",
        "year": 2020,
        "category": "408",
        "questionNumber": 37,
        "type": "choice",
        "brief": "某 IEEE 802.11 无线局域网中，主机 H 与 AP 之间发送或接收 CSMA/C…"
      },
      {
        "id": "408-2018-35",
        "year": 2018,
        "category": "408",
        "questionNumber": 35,
        "type": "choice",
        "brief": "IEEE 802.11 无线局域网的 MAC 协议 CSMA/CA 进行信道预约的方法是"
      },
      {
        "id": "408-2017-35",
        "year": 2017,
        "category": "408",
        "questionNumber": 35,
        "type": "choice",
        "brief": "在下图所示的网络中，若主机 H 发送一个封装访问 Internet 的 IP 分组的 IE…"
      }
    ]
  },
  "408_CN_NET_01": {
    "syllabusId": "408_CN_NET_01",
    "totalCount": 27,
    "recent5YearsCount": 6,
    "years": [
      2026,
      2025,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "默认网关",
      "子网划分",
      "NAT",
      "ARP",
      "广播地址"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-39",
        "year": 2026,
        "category": "408",
        "questionNumber": 39,
        "type": "choice",
        "brief": "若将 IP 网络123.4.4.0/22划分为规模均等的32个子网，则 IP 地址123.…"
      },
      {
        "id": "408-2025-36",
        "year": 2025,
        "category": "408",
        "questionNumber": 36,
        "type": "choice",
        "brief": "一台新接入网络的主机 H 通过 DHCP 服务器动态请求 IP 地址过程中，与 DHCP…"
      },
      {
        "id": "408-2023-38",
        "year": 2023,
        "category": "408",
        "questionNumber": 38,
        "type": "choice",
        "brief": "某网络拓扑如下图所示，其中路由器 R2 实现 NAT 功能。若主机 H 向 Interne…"
      },
      {
        "id": "408-2022-35",
        "year": 2022,
        "category": "408",
        "questionNumber": 35,
        "type": "choice",
        "brief": "若某主机的 IP 地址是183.80.72.48，子网掩码是255.255.192.0，则…"
      }
    ]
  },
  "408_CN_NET_02": {
    "syllabusId": "408_CN_NET_02",
    "totalCount": 15,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2024,
      2023,
      2022,
      2021,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "最长前缀匹配",
      "路由聚合",
      "TTL",
      "RIP",
      "BGP"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-37",
        "year": 2026,
        "category": "408",
        "questionNumber": 37,
        "type": "choice",
        "brief": "某网络在 t_0 时刻的网络拓扑以及 R1 的路由表如下图所示，R1～R4 为路由器，基于…"
      },
      {
        "id": "408-2024-47",
        "year": 2024,
        "category": "408",
        "questionNumber": 47,
        "type": "analysis",
        "brief": "（本题9分）网络空间是继陆海空天之后的“第五疆域”，网络技术是网络疆域建设与治理的基础。路…"
      },
      {
        "id": "408-2023-40",
        "year": 2023,
        "category": "408",
        "questionNumber": 40,
        "type": "choice",
        "brief": "下列关于 IPv4 和 IPv6 的叙述中，正确的是 Ⅰ．IPv6 地址空间是 IPv4…"
      },
      {
        "id": "408-2022-37",
        "year": 2022,
        "category": "408",
        "questionNumber": 37,
        "type": "choice",
        "brief": "在 SDN 网络体系结构中，SDN 控制器向数据平面的 SDN 交换机下发流表时所使用的接…"
      }
    ]
  },
  "408_CN_PHY_01": {
    "syllabusId": "408_CN_PHY_01",
    "totalCount": 15,
    "recent5YearsCount": 3,
    "years": [
      2024,
      2023,
      2022,
      2021,
      2020,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "奈奎斯特定理",
      "香农定理",
      "分组交换",
      "曼彻斯特编码",
      "FSK"
    ],
    "sampleQuestions": [
      {
        "id": "408-2024-34",
        "year": 2024,
        "category": "408",
        "questionNumber": 34,
        "type": "choice",
        "brief": "在下列二进制数字调制方法中，需要2个不同频率载波的是"
      },
      {
        "id": "408-2023-34",
        "year": 2023,
        "category": "408",
        "questionNumber": 34,
        "type": "choice",
        "brief": "某无噪声理想信道带宽为4 MHz，采用 QAM 调制，若该信道的最大数据传输速率是48 M…"
      },
      {
        "id": "408-2022-34",
        "year": 2022,
        "category": "408",
        "questionNumber": 34,
        "type": "choice",
        "brief": "在一条带宽为200 kHz的无噪声信道上，若采用4个幅值的 ASK 调制，则该信道的最大数…"
      },
      {
        "id": "408-2021-34",
        "year": 2021,
        "category": "408",
        "questionNumber": 34,
        "type": "choice",
        "brief": "若下图为一段差分曼彻斯特编码信号波形，则其编码的二进制位串是 【图】差分曼彻斯特编码波形，…"
      }
    ]
  },
  "408_CN_PHY_02": {
    "syllabusId": "408_CN_PHY_02",
    "totalCount": 2,
    "recent5YearsCount": 0,
    "years": [
      2019,
      2018
    ],
    "heatLevel": "低频轮考",
    "topAngles": [
      "传输介质",
      "100BaseT",
      "物理层接口特性"
    ],
    "sampleQuestions": [
      {
        "id": "408-2019-34",
        "year": 2019,
        "category": "408",
        "questionNumber": 34,
        "type": "choice",
        "brief": "100BaseT 快速以太网使用的导向传输介质是"
      },
      {
        "id": "408-2018-34",
        "year": 2018,
        "category": "408",
        "questionNumber": 34,
        "type": "choice",
        "brief": "下列选项中，不属于物理层接口规范定义范畴的是"
      }
    ]
  },
  "408_CN_TRANS_01": {
    "syllabusId": "408_CN_TRANS_01",
    "totalCount": 25,
    "recent5YearsCount": 6,
    "years": [
      2026,
      2025,
      2024,
      2022,
      2021,
      2020,
      2019,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "慢开始",
      "发送窗口",
      "三次握手",
      "确认号",
      "拥塞避免"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-47",
        "year": 2026,
        "category": "408",
        "questionNumber": 47,
        "type": "analysis",
        "brief": "（本题9分）人工智能（AI）是引领未来的战略性技术，其发展高度依赖强大的算力供给，通过网络…"
      },
      {
        "id": "408-2025-38",
        "year": 2025,
        "category": "408",
        "questionNumber": 38,
        "type": "choice",
        "brief": "主机甲通过 TCP 向主机乙发送数据的部分过程如题38图所示，seq 为序号，ack_se…"
      },
      {
        "id": "408-2024-38",
        "year": 2024,
        "category": "408",
        "questionNumber": 38,
        "type": "choice",
        "brief": "假设主机 H 通过 TCP 向服务器发送长度为3000 B的报文，往返时间 RTT=10…"
      },
      {
        "id": "408-2022-38",
        "year": 2022,
        "category": "408",
        "questionNumber": 38,
        "type": "choice",
        "brief": "假设主机甲和主机乙已建立一个 TCP 连接，最大段长 MSS = 1 KB，甲一直有数据向…"
      }
    ]
  },
  "408_CN_TRANS_02": {
    "syllabusId": "408_CN_TRANS_02",
    "totalCount": 6,
    "recent5YearsCount": 2,
    "years": [
      2025,
      2024,
      2021,
      2018,
      2014,
      2009
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "NAPT",
      "UDP 校验和伪首部",
      "反码求和",
      "UDP 首部 8 B",
      "TCP 首部最短 20 B"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-37",
        "year": 2025,
        "category": "408",
        "questionNumber": 37,
        "type": "choice",
        "brief": "假设路由器实现 NAT 功能，内网中主机 H 的 IP 地址为192.168.1.5/24…"
      },
      {
        "id": "408-2024-39",
        "year": 2024,
        "category": "408",
        "questionNumber": 39,
        "type": "choice",
        "brief": "若 UDP 协议在计算校验和过程中，计算得到中间结果为1011 1001 1011 011…"
      },
      {
        "id": "408-2021-39",
        "year": 2021,
        "category": "408",
        "questionNumber": 39,
        "type": "choice",
        "brief": "若大小为12 B的应用层数据分别通过1个 UDP 数据报和1个 TCP 段传输，则该 UD…"
      },
      {
        "id": "408-2018-39",
        "year": 2018,
        "category": "408",
        "questionNumber": 39,
        "type": "choice",
        "brief": "UDP 协议实现分用（demultiplexing）时所依据的头部字段是"
      }
    ]
  },
  "408_CO_CPU_01": {
    "syllabusId": "408_CO_CPU_01",
    "totalCount": 15,
    "recent5YearsCount": 3,
    "years": [
      2025,
      2024,
      2023,
      2020,
      2019,
      2018,
      2017,
      2016,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "数据冒险",
      "流水线冒险",
      "RAW相关",
      "流水线时钟周期",
      "程序计数器"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-19",
        "year": 2025,
        "category": "408",
        "questionNumber": 19,
        "type": "choice",
        "brief": "下列关于 CPU 中的数据通路和控制器的叙述中，**错误**的是"
      },
      {
        "id": "408-2024-19",
        "year": 2024,
        "category": "408",
        "questionNumber": 19,
        "type": "choice",
        "brief": "对于采用“取指、译码/取数、执行、访存、写回”5段流水线的 RISC 数据通路，下列关于指…"
      },
      {
        "id": "408-2023-19",
        "year": 2023,
        "category": "408",
        "questionNumber": 19,
        "type": "choice",
        "brief": "在采用“取指、译码/取数、执行、访存、写回”5段流水线的 RISC 处理器中，执行如下指令…"
      },
      {
        "id": "408-2020-17",
        "year": 2020,
        "category": "408",
        "questionNumber": 17,
        "type": "choice",
        "brief": "下列给出的处理器类型中，理想情况下，CPI 为1的是 Ⅰ．单周期 CPU Ⅱ．多周期 CP…"
      }
    ]
  },
  "408_CO_CPU_02": {
    "syllabusId": "408_CO_CPU_02",
    "totalCount": 19,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2024,
      2023,
      2022,
      2021,
      2019,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "数据通路",
      "程序员可见寄存器",
      "多路选择器",
      "扩展器控制",
      "取指周期"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-44",
        "year": 2026,
        "category": "408",
        "questionNumber": 44,
        "type": "analysis",
        "brief": "（本题13分）假定题43中计算机 C 的部分数据通路如题44图所示。 【图】题44图（部分…"
      },
      {
        "id": "408-2024-13",
        "year": 2024,
        "category": "408",
        "questionNumber": 13,
        "type": "choice",
        "brief": "通常情况下，将汇编语言程序中实现特定功能的指令序列定义成一条伪指令（pseudoinstr…"
      },
      {
        "id": "408-2023-18",
        "year": 2023,
        "category": "408",
        "questionNumber": 18,
        "type": "choice",
        "brief": "数据通路由组合逻辑元件（操作元件）和时序逻辑元件（状态元件）组成。下列给出的元件中，属于操…"
      },
      {
        "id": "408-2022-43",
        "year": 2022,
        "category": "408",
        "questionNumber": 43,
        "type": "analysis",
        "brief": "（15分）某 CPU 中部分数据通路如题43图所示，其中，GPRs 为通用寄存器组，FR…"
      }
    ]
  },
  "408_CO_CPU_03": {
    "syllabusId": "408_CO_CPU_03",
    "totalCount": 3,
    "recent5YearsCount": 0,
    "years": [
      2020,
      2019,
      2015
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "陷阱",
      "内部异常",
      "缺页处理",
      "故障返回",
      "故障"
    ],
    "sampleQuestions": [
      {
        "id": "408-2020-18",
        "year": 2020,
        "category": "408",
        "questionNumber": 18,
        "type": "choice",
        "brief": "下列关于“自陷”（Trap，也称陷阱）的叙述中，错误的是"
      },
      {
        "id": "408-2019-14",
        "year": 2019,
        "category": "408",
        "questionNumber": 14,
        "type": "choice",
        "brief": "下列关于缺页处理的叙述中，错误的是"
      },
      {
        "id": "408-2015-22",
        "year": 2015,
        "category": "408",
        "questionNumber": 22,
        "type": "choice",
        "brief": "内部异常（内中断）可分为故障（fault）、陷阱（trap）和终止（abort）三类。下列…"
      }
    ]
  },
  "408_CO_CPU_04": {
    "syllabusId": "408_CO_CPU_04",
    "totalCount": 1,
    "recent5YearsCount": 1,
    "years": [
      2022
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "Flynn 分类",
      "硬件多线程",
      "SMP"
    ],
    "sampleQuestions": [
      {
        "id": "408-2022-22",
        "year": 2022,
        "category": "408",
        "questionNumber": 22,
        "type": "choice",
        "brief": "下列关于并行处理技术的叙述中，**不正确**的是"
      }
    ]
  },
  "408_CO_DATA_01": {
    "syllabusId": "408_CO_DATA_01",
    "totalCount": 22,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2018,
      2017,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "IEEE 754",
      "单精度格式",
      "补码",
      "对阶",
      "阶码溢出"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-14",
        "year": 2026,
        "category": "408",
        "questionNumber": 14,
        "type": "choice",
        "brief": "已知 float 型变量用 IEEE 754 单精度浮点数格式表示，采用就近舍入（中间值取…"
      },
      {
        "id": "408-2025-13",
        "year": 2025,
        "category": "408",
        "questionNumber": 13,
        "type": "choice",
        "brief": "已知 float 型变量用 IEEE 754 单精度浮点数格式表示。若 float 型变量…"
      },
      {
        "id": "408-2024-14",
        "year": 2024,
        "category": "408",
        "questionNumber": 14,
        "type": "choice",
        "brief": "某科学实验中，需要使用大量的整型参数，为了在保证表达精度的基础上提高运算速度，需要选择合理…"
      },
      {
        "id": "408-2023-14",
        "year": 2023,
        "category": "408",
        "questionNumber": 14,
        "type": "choice",
        "brief": "已知 float 型变量用 IEEE 754 单精度浮点数格式表示。若 float 型变量…"
      }
    ]
  },
  "408_CO_DATA_02": {
    "syllabusId": "408_CO_DATA_02",
    "totalCount": 15,
    "recent5YearsCount": 5,
    "years": [
      2025,
      2023,
      2022,
      2021,
      2019,
      2018,
      2016,
      2015,
      2013,
      2012,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "补码",
      "符号扩展",
      "补码减法",
      "溢出标志 OF",
      "补码除法器"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-12",
        "year": 2025,
        "category": "408",
        "questionNumber": 12,
        "type": "choice",
        "brief": "在32位计算机上执行下列 C 语言代码段后， {ui} 的值是 ```c short si…"
      },
      {
        "id": "408-2023-13",
        "year": 2023,
        "category": "408",
        "questionNumber": 13,
        "type": "choice",
        "brief": "若 short 型变量 x=-8190，则 x 的机器数是"
      },
      {
        "id": "408-2022-13",
        "year": 2022,
        "category": "408",
        "questionNumber": 13,
        "type": "choice",
        "brief": "32位补码所能表示的整数范围是"
      },
      {
        "id": "408-2021-13",
        "year": 2021,
        "category": "408",
        "questionNumber": 13,
        "type": "choice",
        "brief": "已知带符号整数用补码表示，变量 x、y、z 的机器数分别为 FFFDH、FFDFH、7FF…"
      }
    ]
  },
  "408_CO_DATA_03": {
    "syllabusId": "408_CO_DATA_03",
    "totalCount": 7,
    "recent5YearsCount": 3,
    "years": [
      2026,
      2024,
      2023,
      2020,
      2018,
      2011
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "算术移位",
      "RISC-V 风格指令格式",
      "OF/CF 标志",
      "扩展器",
      "lw 地址计算"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-13",
        "year": 2026,
        "category": "408",
        "questionNumber": 13,
        "type": "choice",
        "brief": "对机器数1010 0110B先算术右移3位，再算术左移2位，最终结果是"
      },
      {
        "id": "408-2024-43",
        "year": 2024,
        "category": "408",
        "questionNumber": 43,
        "type": "analysis",
        "brief": "（本题13分）假定计算机 M 字长为32位，按字节编址，采用32位定长指令字，指令 add…"
      },
      {
        "id": "408-2023-16",
        "year": 2023,
        "category": "408",
        "questionNumber": 16,
        "type": "choice",
        "brief": "已知 x,y 为 int 类型，当 x=100,y=200 时，执行“x 减 y”指令得到…"
      },
      {
        "id": "408-2020-12",
        "year": 2020,
        "category": "408",
        "questionNumber": 12,
        "type": "choice",
        "brief": "下列给出的部件中，其位数（宽度）一定与机器字长相同的是 Ⅰ．ALU Ⅱ．指令寄存器 Ⅲ．通…"
      }
    ]
  },
  "408_CO_INST_01": {
    "syllabusId": "408_CO_INST_01",
    "totalCount": 22,
    "recent5YearsCount": 8,
    "years": [
      2026,
      2025,
      2023,
      2022,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "变址寻址",
      "相对寻址",
      "扩展操作码",
      "基址寻址",
      "有效地址"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-16",
        "year": 2026,
        "category": "408",
        "questionNumber": 16,
        "type": "choice",
        "brief": "对于下列选项中给出的相关内容，**不是**由指令集体系结构规定的是"
      },
      {
        "id": "408-2025-16",
        "year": 2025,
        "category": "408",
        "questionNumber": 16,
        "type": "choice",
        "brief": "下列选项中，由指令集体系结构（ISA）规定的是"
      },
      {
        "id": "408-2023-17",
        "year": 2023,
        "category": "408",
        "questionNumber": 17,
        "type": "choice",
        "brief": "某运算类指令中有一个地址码为通用寄存器编号，对应通用寄存器中存放的是操作数或操作数的地址，…"
      },
      {
        "id": "408-2022-18",
        "year": 2022,
        "category": "408",
        "questionNumber": 18,
        "type": "choice",
        "brief": "下列选项中，属于指令集体系结构（ISA）规定的内容是 Ⅰ．指令字格式和指令类型 Ⅱ．CPU…"
      }
    ]
  },
  "408_CO_INST_02": {
    "syllabusId": "408_CO_INST_02",
    "totalCount": 7,
    "recent5YearsCount": 3,
    "years": [
      2026,
      2024,
      2022,
      2021,
      2019,
      2016,
      2015
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "条件转移",
      "小端方式",
      "过程调用",
      "陷阱指令",
      "数组访问的机器级表示"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-17",
        "year": 2026,
        "category": "408",
        "questionNumber": 17,
        "type": "choice",
        "brief": "下列指令中，执行后有可能按存放顺序执行其下一条指令的是 Ⅰ．条件跳转指令 Ⅱ．过程调用指令…"
      },
      {
        "id": "408-2024-44",
        "year": 2024,
        "category": "408",
        "questionNumber": 44,
        "type": "analysis",
        "brief": "（本题10分）对于题43中的计算机 M，C 语言程序 P 包含语句“sum+=a[i];”…"
      },
      {
        "id": "408-2022-20",
        "year": 2022,
        "category": "408",
        "questionNumber": 20,
        "type": "choice",
        "brief": "将高级语言源程序转换为可执行目标文件的主要过程是"
      },
      {
        "id": "408-2021-17",
        "year": 2021,
        "category": "408",
        "questionNumber": 17,
        "type": "choice",
        "brief": "下列寄存器中，汇编语言程序员可见的是 Ⅰ．指令寄存器 Ⅱ．微指令寄存器 Ⅲ．基址寄存器 Ⅳ…"
      }
    ]
  },
  "408_CO_IO_01": {
    "syllabusId": "408_CO_IO_01",
    "totalCount": 32,
    "recent5YearsCount": 10,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "中断隐指令",
      "中断I/O",
      "中断响应条件",
      "外部中断",
      "中断开销"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-21",
        "year": 2026,
        "category": "408",
        "questionNumber": 21,
        "type": "choice",
        "brief": "I/O 子系统中，由驱动程序和中断服务程序直接控制外设与主机之间的输入/输出操作，其中需要…"
      },
      {
        "id": "408-2025-21",
        "year": 2025,
        "category": "408",
        "questionNumber": 21,
        "type": "choice",
        "brief": "下列设备中，适合采用 DMA 输入/输出方式的是 Ⅰ．键盘 Ⅱ．网卡 Ⅲ．固态硬盘 Ⅳ．针…"
      },
      {
        "id": "408-2024-21",
        "year": 2024,
        "category": "408",
        "questionNumber": 21,
        "type": "choice",
        "brief": "下列关于中断 I/O 方式的叙述中，**错误**的是"
      },
      {
        "id": "408-2023-21",
        "year": 2023,
        "category": "408",
        "questionNumber": 21,
        "type": "choice",
        "brief": "下列关于硬件和异常/中断关系的叙述中，错误的是"
      }
    ]
  },
  "408_CO_IO_02": {
    "syllabusId": "408_CO_IO_02",
    "totalCount": 10,
    "recent5YearsCount": 2,
    "years": [
      2025,
      2024,
      2020,
      2019,
      2018,
      2017,
      2016,
      2014,
      2011,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "总线带宽",
      "总线带宽计算",
      "QPI",
      "DDR",
      "突发传输"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-20",
        "year": 2025,
        "category": "408",
        "questionNumber": 20,
        "type": "choice",
        "brief": "某处理器总线采用同步、并行传输方式，每个总线时钟周期传送4次数据（quadpumped 技…"
      },
      {
        "id": "408-2024-20",
        "year": 2024,
        "category": "408",
        "questionNumber": 20,
        "type": "choice",
        "brief": "某存储器总线的时钟频率为420 MHz，总线宽度为64位，每个时钟周期传送2次数据；其总线…"
      },
      {
        "id": "408-2020-21",
        "year": 2020,
        "category": "408",
        "questionNumber": 21,
        "type": "choice",
        "brief": "外部中断包括不可屏蔽中断（NMI）和可屏蔽中断。下列关于外部中断的叙述中，错误的是"
      },
      {
        "id": "408-2019-19",
        "year": 2019,
        "category": "408",
        "questionNumber": 19,
        "type": "choice",
        "brief": "假定一台计算机采用3通道存储器总线，配套的内存条型号为 DDR3-1333，即内存条所接插…"
      }
    ]
  },
  "408_CO_MEM_01": {
    "syllabusId": "408_CO_MEM_01",
    "totalCount": 17,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2016,
      2015,
      2012,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "组相联映射",
      "组号计算",
      "TLB",
      "地址划分",
      "LRU"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-18",
        "year": 2026,
        "category": "408",
        "questionNumber": 18,
        "type": "choice",
        "brief": "某计算机按字节编址，数据 Cache 共有1024行，采用4路组相联映射方式，主存块大小为…"
      },
      {
        "id": "408-2025-43",
        "year": 2025,
        "category": "408",
        "questionNumber": 43,
        "type": "analysis",
        "brief": "（本题12分）现有 C 语言程序 P 的部分代码如题43图所示。假定运行程序 P 的计算机…"
      },
      {
        "id": "408-2024-16",
        "year": 2024,
        "category": "408",
        "questionNumber": 16,
        "type": "choice",
        "brief": "对于页式虚拟存储管理系统，下列关于存储器层次结构的叙述中，**错误**的是"
      },
      {
        "id": "408-2023-43",
        "year": 2023,
        "category": "408",
        "questionNumber": 43,
        "type": "analysis",
        "brief": "（14分）已知计算机 M 字长为32位，按字节编址，采用请求调页策略的虚拟存储管理方式，虚…"
      }
    ]
  },
  "408_CO_MEM_02": {
    "syllabusId": "408_CO_MEM_02",
    "totalCount": 10,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2024,
      2022,
      2021,
      2015,
      2014,
      2013,
      2011,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "TLB",
      "页表",
      "TLB 组相联",
      "标记计算",
      "有效位"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-19",
        "year": 2026,
        "category": "408",
        "questionNumber": 19,
        "type": "choice",
        "brief": "某计算机按字节编址，虚拟地址为16位，页大小为256 B，页表项中包含装入位（P）、页框号…"
      },
      {
        "id": "408-2024-17",
        "year": 2024,
        "category": "408",
        "questionNumber": 17,
        "type": "choice",
        "brief": "某计算机按字节编址，采用页式虚拟存储管理方式，虚拟地址为32位，主存地址为30位，页大小为…"
      },
      {
        "id": "408-2022-15",
        "year": 2022,
        "category": "408",
        "questionNumber": 15,
        "type": "choice",
        "brief": "某计算机主存地址为24位，采用分页虚拟存储管理方式，虚拟地址空间大小为4 GB，页大小为4…"
      },
      {
        "id": "408-2021-44",
        "year": 2021,
        "category": "408",
        "questionNumber": 44,
        "type": "analysis",
        "brief": "（8分）假设计算机 M 的主存地址为24位，按字节编址，采用分页存储管理方式，虚拟地址为3…"
      }
    ]
  },
  "408_CO_MEM_03": {
    "syllabusId": "408_CO_MEM_03",
    "totalCount": 14,
    "recent5YearsCount": 2,
    "years": [
      2026,
      2022,
      2018,
      2017,
      2016,
      2015,
      2014,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "字位扩展",
      "低位交叉编址",
      "刷新",
      "芯片数量计算",
      "芯片选择"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-15",
        "year": 2026,
        "category": "408",
        "questionNumber": 15,
        "type": "choice",
        "brief": "若用8个 64 {M} 8 位的 DRAM 芯片按交叉编址方式构成主存储器，并与一个宽度为…"
      },
      {
        "id": "408-2022-17",
        "year": 2022,
        "category": "408",
        "questionNumber": 17,
        "type": "choice",
        "brief": "某内存条包含8个 8192 8192 8 位的 DRAM 芯片，按字节编址，支持突发（bu…"
      },
      {
        "id": "408-2018-17",
        "year": 2018,
        "category": "408",
        "questionNumber": 17,
        "type": "choice",
        "brief": "假定 DRAM 芯片中存储阵列的行数为 r、列数为 c，对于一个 2 {K} 1 位的 D…"
      },
      {
        "id": "408-2017-13",
        "year": 2017,
        "category": "408",
        "questionNumber": 13,
        "type": "choice",
        "brief": "某计算机主存按字节编址，由4个 64 {M} 8 位的 DRAM 芯片采用交叉编址方式构成…"
      }
    ]
  },
  "408_CO_MEM_04": {
    "syllabusId": "408_CO_MEM_04",
    "totalCount": 2,
    "recent5YearsCount": 0,
    "years": [
      2019,
      2012
    ],
    "heatLevel": "低频轮考",
    "topAngles": [
      "扇区",
      "格式化容量",
      "闪存"
    ],
    "sampleQuestions": [
      {
        "id": "408-2019-20",
        "year": 2019,
        "category": "408",
        "questionNumber": 20,
        "type": "choice",
        "brief": "下列关于磁盘存储器的叙述中，错误的是"
      },
      {
        "id": "408-2012-16",
        "year": 2012,
        "category": "408",
        "questionNumber": 16,
        "type": "choice",
        "brief": "下列关于闪存（Flash Memory）的叙述中，错误的是"
      }
    ]
  },
  "408_CO_SYS_01": {
    "syllabusId": "408_CO_SYS_01",
    "totalCount": 19,
    "recent5YearsCount": 6,
    "years": [
      2026,
      2025,
      2023,
      2022,
      2021,
      2019,
      2018,
      2017,
      2014,
      2013,
      2012,
      2011,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "CPI",
      "CPU执行时间",
      "时钟周期",
      "冯·诺依曼结构",
      "ISA"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-12",
        "year": 2026,
        "category": "408",
        "questionNumber": 12,
        "type": "choice",
        "brief": "下列关于计算机系统层次结构的叙述中，**错误**的是"
      },
      {
        "id": "408-2025-18",
        "year": 2025,
        "category": "408",
        "questionNumber": 18,
        "type": "choice",
        "brief": "下列关于 CPI 和 CPU 时钟周期的叙述中，**错误**的是"
      },
      {
        "id": "408-2023-12",
        "year": 2023,
        "category": "408",
        "questionNumber": 12,
        "type": "choice",
        "brief": "若机器 M 的主频为1.5 GHz，在 M 上执行程序 P 的指令条数为 5 10^5，P…"
      },
      {
        "id": "408-2022-12",
        "year": 2022,
        "category": "408",
        "questionNumber": 12,
        "type": "choice",
        "brief": "某计算机主频为1 GHz，程序 P 运行过程中，共执行了10 000条指令，其中，80%的…"
      }
    ]
  },
  "408_DS_BASE_01": {
    "syllabusId": "408_DS_BASE_01",
    "totalCount": 14,
    "recent5YearsCount": 3,
    "years": [
      2025,
      2022,
      2020,
      2019,
      2018,
      2017,
      2014,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "循环次数分析",
      "握手定理",
      "时间复杂度",
      "嵌套循环频度",
      "后缀最值"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-01",
        "year": 2025,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "下列程序段的时间复杂度是 ```c int count=0, i, j; for(i=1;…"
      },
      {
        "id": "408-2022-01",
        "year": 2022,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "下列程序段的时间复杂度是 ```c int sum = 0; for (int i = 1…"
      },
      {
        "id": "408-2020-41",
        "year": 2020,
        "category": "408",
        "questionNumber": 41,
        "type": "analysis",
        "brief": "（13分）定义三元组 (a,b,c)（a，b，c 均为整数）的距离 D=|a-b|+|b-…"
      },
      {
        "id": "408-2019-01",
        "year": 2019,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "设 n 是描述问题规模的非负整数，下列程序段的时间复杂度是 ```c x = 0; whi…"
      }
    ]
  },
  "408_DS_GRAPH_01": {
    "syllabusId": "408_DS_GRAPH_01",
    "totalCount": 20,
    "recent5YearsCount": 6,
    "years": [
      2026,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2013,
      2012
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "邻接矩阵",
      "邻接表",
      "Kruskal算法",
      "Kruskal",
      "Prim"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-06",
        "year": 2026,
        "category": "408",
        "questionNumber": 6,
        "type": "choice",
        "brief": "若用邻接表保存有向图 G=(V,E)，则计算 G 中某顶点入度的时间复杂度是"
      },
      {
        "id": "408-2024-04",
        "year": 2024,
        "category": "408",
        "questionNumber": 4,
        "type": "choice",
        "brief": "若无向图 G=(V,E) 的邻接多重表如题4图所示，则 G 中顶点 b 与 d 的度分别是…"
      },
      {
        "id": "408-2023-06",
        "year": 2023,
        "category": "408",
        "questionNumber": 6,
        "type": "choice",
        "brief": "已知无向连通图 G 中各边的权值均为1。下列算法中，一定能够求出图 G 中从某顶点到其余各…"
      },
      {
        "id": "408-2022-06",
        "year": 2022,
        "category": "408",
        "questionNumber": 6,
        "type": "choice",
        "brief": "对于无向图 G = (V, E)，下列选项中，正确的是"
      }
    ]
  },
  "408_DS_GRAPH_02": {
    "syllabusId": "408_DS_GRAPH_02",
    "totalCount": 19,
    "recent5YearsCount": 4,
    "years": [
      2025,
      2024,
      2022,
      2021,
      2020,
      2019,
      2018,
      2016,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "关键路径",
      "拓扑排序",
      "AOE网",
      "Dijkstra算法",
      "最短路径"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-06",
        "year": 2025,
        "category": "408",
        "questionNumber": 6,
        "type": "choice",
        "brief": "下列关于图的叙述中，正确的是"
      },
      {
        "id": "408-2024-41",
        "year": 2024,
        "category": "408",
        "questionNumber": 41,
        "type": "analysis",
        "brief": "（本题13分）2023年10月26日，神舟十七号载人飞船发射取得圆满成功，再次彰显了中国航…"
      },
      {
        "id": "408-2022-07",
        "year": 2022,
        "category": "408",
        "questionNumber": 7,
        "type": "choice",
        "brief": "下图是一个有10个活动的 AOE 网，时间余量最大的活动是 【图】AOE 网共 6 个事件…"
      },
      {
        "id": "408-2021-07",
        "year": 2021,
        "category": "408",
        "questionNumber": 7,
        "type": "choice",
        "brief": "给定如下有向图，该图的拓扑有序序列的个数是 【图】有向图共 6 个顶点 A、B、C、D、E…"
      }
    ]
  },
  "408_DS_LIST_01": {
    "syllabusId": "408_DS_LIST_01",
    "totalCount": 15,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2024,
      2023,
      2021,
      2016,
      2015,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "双指针",
      "顺序表插入删除的元素移动",
      "指针操作",
      "空指针判断",
      "单链表结点摘除与头插"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-01",
        "year": 2026,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "线性表 L 含有 n(n 3) 个元素，采用顺序存储方式保存。在 L 中原有元素相对次序保…"
      },
      {
        "id": "408-2024-01",
        "year": 2024,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "已知带头结点的非空单链表 L 的头指针为 h，结点结构为 【data | next】，其中…"
      },
      {
        "id": "408-2023-01",
        "year": 2023,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "下列对顺序存储的有序表（长度为 n）实现给定操作的算法中，平均时间复杂度为 O(1) 的是"
      },
      {
        "id": "408-2021-01",
        "year": 2021,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "已知头指针 h 指向一个带头结点的非空单循环链表，结点结构为 【data | next】，…"
      }
    ]
  },
  "408_DS_LIST_02": {
    "syllabusId": "408_DS_LIST_02",
    "totalCount": 1,
    "recent5YearsCount": 0,
    "years": [
      2019
    ],
    "heatLevel": "低频轮考",
    "topAngles": [
      "快慢指针",
      "链表逆置",
      "链表合并",
      "原地操作"
    ],
    "sampleQuestions": [
      {
        "id": "408-2019-41",
        "year": 2019,
        "category": "408",
        "questionNumber": 41,
        "type": "analysis",
        "brief": "（13分）设线性表 L=(a_1,a_2,a_3, ,a_{n-2},a_{n-1},a_…"
      }
    ]
  },
  "408_DS_SEARCH_01": {
    "syllabusId": "408_DS_SEARCH_01",
    "totalCount": 20,
    "recent5YearsCount": 10,
    "years": [
      2025,
      2024,
      2023,
      2022,
      2021,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2011,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "装填因子",
      "线性探测",
      "平均查找长度",
      "折半查找判定树",
      "分块查找平均查找长度"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-07",
        "year": 2025,
        "category": "408",
        "questionNumber": 7,
        "type": "choice",
        "brief": "已知查找表中有400个元素，查找每个元素的概率相同。采用分块查找法进行查找，且均匀分块。若…"
      },
      {
        "id": "408-2024-05",
        "year": 2024,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "下列数据结构中，**不适合**直接使用折半查找的是 Ⅰ．有序链表 Ⅱ．无序数组 Ⅲ．有序静…"
      },
      {
        "id": "408-2023-07",
        "year": 2023,
        "category": "408",
        "questionNumber": 7,
        "type": "choice",
        "brief": "下列关于非空 B 树的叙述中，正确的是 Ⅰ．插入操作可能增加树的高度 Ⅱ．删除操作一定会导…"
      },
      {
        "id": "408-2022-08",
        "year": 2022,
        "category": "408",
        "questionNumber": 8,
        "type": "choice",
        "brief": "在下图所示的5阶 B 树 T 中，删除关键字260之后需要进行必要的调整，得到新的 B 树…"
      }
    ]
  },
  "408_DS_SEARCH_02": {
    "syllabusId": "408_DS_SEARCH_02",
    "totalCount": 14,
    "recent5YearsCount": 3,
    "years": [
      2026,
      2024,
      2021,
      2020,
      2019,
      2018,
      2015,
      2013,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "BST插入",
      "AVL插入",
      "平衡因子",
      "AVL 树结点数",
      "最少结点平衡树"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-08",
        "year": 2026,
        "category": "408",
        "questionNumber": 8,
        "type": "choice",
        "brief": "高度为4的平衡二叉树中，根结点左、右子树的结点个数相差最多是"
      },
      {
        "id": "408-2024-07",
        "year": 2024,
        "category": "408",
        "questionNumber": 7,
        "type": "choice",
        "brief": "一棵二叉搜索树如题7图所示，k1、k2、k3 分别是对应结点中保存的关键字。子树 T 的任…"
      },
      {
        "id": "408-2021-06",
        "year": 2021,
        "category": "408",
        "questionNumber": 6,
        "type": "choice",
        "brief": "给定平衡二叉树如下图所示，插入关键字23后，根中的关键字是 【图】平衡二叉树：根结点 20…"
      },
      {
        "id": "408-2020-05",
        "year": 2020,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "下列给定的关键字输入序列中，不能生成如下二叉排序树的是 【图】二叉排序树：根为 4；4 的…"
      }
    ]
  },
  "408_DS_SEARCH_03": {
    "syllabusId": "408_DS_SEARCH_03",
    "totalCount": 8,
    "recent5YearsCount": 0,
    "years": [
      2020,
      2018,
      2017,
      2016,
      2014,
      2013,
      2012,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "B树插入",
      "结点分裂",
      "B树高度",
      "最少关键字数",
      "B+树应用"
    ],
    "sampleQuestions": [
      {
        "id": "408-2020-10",
        "year": 2020,
        "category": "408",
        "questionNumber": 10,
        "type": "choice",
        "brief": "依次将关键字5，6，9，13，8，2，12，15插入初始为空的4阶 B 树后，根结点中包含…"
      },
      {
        "id": "408-2018-08",
        "year": 2018,
        "category": "408",
        "questionNumber": 8,
        "type": "choice",
        "brief": "高度为5的3阶 B 树含有的关键字个数至少是"
      },
      {
        "id": "408-2017-09",
        "year": 2017,
        "category": "408",
        "questionNumber": 9,
        "type": "choice",
        "brief": "下列应用中，适合使用 B^+ 树的是"
      },
      {
        "id": "408-2016-10",
        "year": 2016,
        "category": "408",
        "questionNumber": 10,
        "type": "choice",
        "brief": "B^+树不同于B树的特点之一是"
      }
    ]
  },
  "408_DS_SORT_01": {
    "syllabusId": "408_DS_SORT_01",
    "totalCount": 19,
    "recent5YearsCount": 7,
    "years": [
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2012,
      2011,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "枢轴最终位置",
      "划分",
      "划分性质",
      "大根堆删除与调整",
      "二路归并比较次数"
    ],
    "sampleQuestions": [
      {
        "id": "408-2024-08",
        "year": 2024,
        "category": "408",
        "questionNumber": 8,
        "type": "choice",
        "brief": "使用快速排序算法对含 n (n 3) 个元素的数组 M 进行排序，若第一趟排序将 M 中除…"
      },
      {
        "id": "408-2023-10",
        "year": 2023,
        "category": "408",
        "questionNumber": 10,
        "type": "choice",
        "brief": "下列排序算法中，不稳定的是 Ⅰ．希尔排序 Ⅱ．归并排序 Ⅲ．快速排序 Ⅳ．堆排序 Ⅴ．基数…"
      },
      {
        "id": "408-2022-10",
        "year": 2022,
        "category": "408",
        "questionNumber": 10,
        "type": "choice",
        "brief": "使用二路归并排序对含 n 个元素的数组 M 进行排序时，二路归并操作的功能是"
      },
      {
        "id": "408-2021-11",
        "year": 2021,
        "category": "408",
        "questionNumber": 11,
        "type": "choice",
        "brief": "将关键字6，9，1，5，8，4，7依次插入到初始为空的大根堆 H 中，得到的 H 是"
      }
    ]
  },
  "408_DS_SORT_02": {
    "syllabusId": "408_DS_SORT_02",
    "totalCount": 13,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2025,
      2022,
      2020,
      2019,
      2018,
      2017,
      2015,
      2014,
      2012,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "比较次数",
      "希尔排序",
      "直接插入排序",
      "初始有序程度",
      "元素移动次数"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-09",
        "year": 2026,
        "category": "408",
        "questionNumber": 9,
        "type": "choice",
        "brief": "使用直接插入排序算法分别对下列数据进行升序排序，元素之间比较次数最少的是"
      },
      {
        "id": "408-2025-10",
        "year": 2025,
        "category": "408",
        "questionNumber": 10,
        "type": "choice",
        "brief": "下列排序算法中，最坏情况下元素移动次数最少的是"
      },
      {
        "id": "408-2022-11",
        "year": 2022,
        "category": "408",
        "questionNumber": 11,
        "type": "choice",
        "brief": "对数据进行排序时，若采用直接插入排序而不采用快速排序，则可能的原因是 Ⅰ．大部分元素已有序…"
      },
      {
        "id": "408-2020-11",
        "year": 2020,
        "category": "408",
        "questionNumber": 11,
        "type": "choice",
        "brief": "对大部分元素已有序的数组进行排序时，直接插入排序比简单选择排序效率更高，其原因是 Ⅰ．直接…"
      }
    ]
  },
  "408_DS_SORT_03": {
    "syllabusId": "408_DS_SORT_03",
    "totalCount": 10,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2024,
      2023,
      2021,
      2019,
      2016,
      2015,
      2013,
      2012
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "分配与收集",
      "最佳归并树",
      "稳定排序",
      "多关键字排序",
      "多路归并趟数"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-10",
        "year": 2026,
        "category": "408",
        "questionNumber": 10,
        "type": "choice",
        "brief": "某考试考查了课程 C1 和 C2，C1、C2 成绩及总成绩（C1、C2 成绩之和）均保存在…"
      },
      {
        "id": "408-2024-11",
        "year": 2024,
        "category": "408",
        "questionNumber": 11,
        "type": "choice",
        "brief": "在外排序中，利用败者树对初始为升序的归并段进行多路归并，败者树中记录“冠军”的结点保存的是"
      },
      {
        "id": "408-2023-42",
        "year": 2023,
        "category": "408",
        "questionNumber": 42,
        "type": "analysis",
        "brief": "（10分）对含有 n(n>0) 个记录的文件进行外部排序，采用置换-选择排序生成初始归并段…"
      },
      {
        "id": "408-2021-10",
        "year": 2021,
        "category": "408",
        "questionNumber": 10,
        "type": "choice",
        "brief": "设数组 S[] = {93，946，372，9，146，151，301，485，236，3…"
      }
    ]
  },
  "408_DS_STACK_01": {
    "syllabusId": "408_DS_STACK_01",
    "totalCount": 22,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2025,
      2024,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "中缀转后缀",
      "出栈序列",
      "运算符栈",
      "合法出栈序列判定",
      "312 模式"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-42",
        "year": 2026,
        "category": "408",
        "questionNumber": 42,
        "type": "analysis",
        "brief": "（本题10分）一个栈的入栈序列是 1,2, ,n(n 3)。请回答下列问题。 （1）当 n…"
      },
      {
        "id": "408-2025-02",
        "year": 2025,
        "category": "408",
        "questionNumber": 2,
        "type": "choice",
        "brief": "已知算法 A 用于检查字符串中各类括号是否匹配，A 执行过程中使用初始为空的栈保存遇到的括…"
      },
      {
        "id": "408-2024-02",
        "year": 2024,
        "category": "408",
        "questionNumber": 2,
        "type": "choice",
        "brief": "与表达式 x+y*(z-u)/v 等价的后缀表达式是"
      },
      {
        "id": "408-2022-02",
        "year": 2022,
        "category": "408",
        "questionNumber": 2,
        "type": "choice",
        "brief": "给定有限符号集 S，in 和 out 均为 S 中所有元素的任意排列。对于初始为空的栈 S…"
      }
    ]
  },
  "408_DS_STACK_02": {
    "syllabusId": "408_DS_STACK_02",
    "totalCount": 6,
    "recent5YearsCount": 1,
    "years": [
      2023,
      2021,
      2020,
      2018,
      2017,
      2016
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "三元组表",
      "对称矩阵压缩存储",
      "下标计算",
      "行优先地址计算",
      "按列优先"
    ],
    "sampleQuestions": [
      {
        "id": "408-2023-03",
        "year": 2023,
        "category": "408",
        "questionNumber": 3,
        "type": "choice",
        "brief": "若采用三元组表存储结构存储稀疏矩阵 M，则除三元组表外，下列数据中还需要保存的是 Ⅰ．M…"
      },
      {
        "id": "408-2021-03",
        "year": 2021,
        "category": "408",
        "questionNumber": 3,
        "type": "choice",
        "brief": "已知二维数组 A 按行优先方式存储，每个元素占用1个存储单元。若元素 A[0][0] 的存…"
      },
      {
        "id": "408-2020-01",
        "year": 2020,
        "category": "408",
        "questionNumber": 1,
        "type": "choice",
        "brief": "将一个 10 10 对称矩阵 M 的上三角部分的元素 m_{i,j}（1 i j 10）按…"
      },
      {
        "id": "408-2018-03",
        "year": 2018,
        "category": "408",
        "questionNumber": 3,
        "type": "choice",
        "brief": "设有一个 12 12 的对称矩阵 M，将其上三角部分的元素 m_{i,j}（1 i j 1…"
      }
    ]
  },
  "408_DS_STR_01": {
    "syllabusId": "408_DS_STR_01",
    "totalCount": 3,
    "recent5YearsCount": 1,
    "years": [
      2024,
      2019,
      2015
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "next数组",
      "nextval 数组",
      "模式串滑动距离",
      "KMP算法",
      "KMP"
    ],
    "sampleQuestions": [
      {
        "id": "408-2024-06",
        "year": 2024,
        "category": "408",
        "questionNumber": 6,
        "type": "choice",
        "brief": "KMP 算法使用修正后的 next 数组进行模式匹配，模式串 S=“aabaab”，当主串…"
      },
      {
        "id": "408-2019-09",
        "year": 2019,
        "category": "408",
        "questionNumber": 9,
        "type": "choice",
        "brief": "设主串 T = \"abaabaabcabaabc\"，模式串 S = \"abaabc\"，采用…"
      },
      {
        "id": "408-2015-08",
        "year": 2015,
        "category": "408",
        "questionNumber": 8,
        "type": "choice",
        "brief": "已知字符串 s 为“abaabaabacacaabaabcc”，模式串 t 为“abaab…"
      }
    ]
  },
  "408_DS_TREE_01": {
    "syllabusId": "408_DS_TREE_01",
    "totalCount": 28,
    "recent5YearsCount": 8,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2018,
      2017,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "森林与二叉树的转换",
      "先序遍历",
      "中序遍历",
      "前驱与后继",
      "后序线索化"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-03",
        "year": 2026,
        "category": "408",
        "questionNumber": 3,
        "type": "choice",
        "brief": "若二叉树 T 的中序遍历序列是 b,e,d,f,c,a,g，层序遍历序列是 a,b,g,c…"
      },
      {
        "id": "408-2025-03",
        "year": 2025,
        "category": "408",
        "questionNumber": 3,
        "type": "choice",
        "brief": "若二叉树的结点值均为正整数，采用顺序存储方式保存在数组 R 中，用 -1 表示结点不存在，…"
      },
      {
        "id": "408-2024-03",
        "year": 2024,
        "category": "408",
        "questionNumber": 3,
        "type": "choice",
        "brief": "若 p、q 和 v 均为二叉树 T 中的结点，v 有两个孩子结点，T 的中序遍历序列形如“…"
      },
      {
        "id": "408-2023-05",
        "year": 2023,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "已知一棵二叉树的树形如下图所示，若其后序遍历序列为 f，d，b，e，c，a，则其先（前）序…"
      }
    ]
  },
  "408_DS_TREE_02": {
    "syllabusId": "408_DS_TREE_02",
    "totalCount": 13,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2025,
      2023,
      2022,
      2021,
      2019,
      2018,
      2017,
      2015,
      2014,
      2013,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "哈夫曼树构造",
      "带权路径长度",
      "编码长度",
      "前缀编码",
      "哈夫曼树性质"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-05",
        "year": 2026,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "已知二叉树 T 中7个叶结点 a,b,c,d,e,f,g 的权值分别是1，2，4，5，8，…"
      },
      {
        "id": "408-2025-05",
        "year": 2025,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "设字符集 S 包含7个字符，各字符出现的频次分别为2，3，4，6，8，10，11。现为 S…"
      },
      {
        "id": "408-2023-04",
        "year": 2023,
        "category": "408",
        "questionNumber": 4,
        "type": "choice",
        "brief": "在由6个字符组成的字符集 S 中，各字符出现的频次分别为3，4，5，6，8，10，为 S…"
      },
      {
        "id": "408-2022-05",
        "year": 2022,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "对任意给定的含 n (n > 2) 个字符的有限集 S，用二叉树表示 S 的哈夫曼编码集和…"
      }
    ]
  },
  "408_DS_TREE_03": {
    "syllabusId": "408_DS_TREE_03",
    "totalCount": 4,
    "recent5YearsCount": 0,
    "years": [
      2019,
      2016,
      2014,
      2011
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "孩子兄弟表示法",
      "后根遍历",
      "中序遍历",
      "森林结点数与边数",
      "叶结点"
    ],
    "sampleQuestions": [
      {
        "id": "408-2019-02",
        "year": 2019,
        "category": "408",
        "questionNumber": 2,
        "type": "choice",
        "brief": "若将一棵树 T 转化为对应的二叉树 BT，则下列对 BT 的遍历中，其遍历序列与 T 的后…"
      },
      {
        "id": "408-2016-05",
        "year": 2016,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "若森林 F 有15条边、25个结点，则 F 包含树的个数是"
      },
      {
        "id": "408-2014-05",
        "year": 2014,
        "category": "408",
        "questionNumber": 5,
        "type": "choice",
        "brief": "将森林 F 转换为对应的二叉树 T，F 中叶结点的个数等于"
      },
      {
        "id": "408-2011-06",
        "year": 2011,
        "category": "408",
        "questionNumber": 6,
        "type": "choice",
        "brief": "已知一棵有2011个结点的树，其叶结点个数为116，该树对应的二叉树中无右孩子的结点个数是"
      }
    ]
  },
  "408_DS_TREE_04": {
    "syllabusId": "408_DS_TREE_04",
    "totalCount": 2,
    "recent5YearsCount": 0,
    "years": [
      2011,
      2009
    ],
    "heatLevel": "低频轮考",
    "topAngles": [
      "堆的插入",
      "向上调整"
    ],
    "sampleQuestions": [
      {
        "id": "408-2011-11",
        "year": 2011,
        "category": "408",
        "questionNumber": 11,
        "type": "choice",
        "brief": "已知序列25，13，10，12，9是大根堆，在序列尾部插入新元素18，将其再调整为大根堆，…"
      },
      {
        "id": "408-2009-09",
        "year": 2009,
        "category": "408",
        "questionNumber": 9,
        "type": "choice",
        "brief": "已知关键字序列5，8，12，19，28，20，15，22是小根堆（最小堆），插入关键字3，…"
      }
    ]
  },
  "408_OS_FILE_01": {
    "syllabusId": "408_OS_FILE_01",
    "totalCount": 17,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2024,
      2023,
      2021,
      2020,
      2019,
      2017,
      2016,
      2015,
      2013,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "位示图",
      "混合索引",
      "索引分配",
      "随机访问",
      "FAT"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-46",
        "year": 2026,
        "category": "408",
        "questionNumber": 46,
        "type": "analysis",
        "brief": "（本题8分）某基于索引节点（inode）的文件系统的目录项由文件名和索引节点号构成。磁盘中…"
      },
      {
        "id": "408-2024-26",
        "year": 2024,
        "category": "408",
        "questionNumber": 26,
        "type": "choice",
        "brief": "文件系统需占用部分外存空间记录空闲块位置。下列方法中，占用外存空间的大小与当前空闲块数量无…"
      },
      {
        "id": "408-2023-31",
        "year": 2023,
        "category": "408",
        "questionNumber": 31,
        "type": "choice",
        "brief": "若文件 F 仅被进程 P 打开并访问，则当进程 P 关闭 F 时，下列操作中，文件系统需要…"
      },
      {
        "id": "408-2021-26",
        "year": 2021,
        "category": "408",
        "questionNumber": 26,
        "type": "choice",
        "brief": "某系统中磁盘的磁道数为200（0～199），磁头当前在184号磁道上。用户进程提出的磁盘访…"
      }
    ]
  },
  "408_OS_FILE_02": {
    "syllabusId": "408_OS_FILE_02",
    "totalCount": 21,
    "recent5YearsCount": 4,
    "years": [
      2025,
      2022,
      2021,
      2020,
      2018,
      2017,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "最大文件长度",
      "连续分配",
      "索引节点",
      "硬链接",
      "FCB"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-28",
        "year": 2025,
        "category": "408",
        "questionNumber": 28,
        "type": "choice",
        "brief": "下列关于虚拟文件系统（VFS）的叙述中，正确的是"
      },
      {
        "id": "408-2022-45",
        "year": 2022,
        "category": "408",
        "questionNumber": 45,
        "type": "analysis",
        "brief": "（7分）某文件系统的磁盘块大小为4 KB，目录项由文件名和索引节点号构成，每个索引节点占2…"
      },
      {
        "id": "408-2021-30",
        "year": 2021,
        "category": "408",
        "questionNumber": 30,
        "type": "choice",
        "brief": "若目录 dir 下有文件 file1，则为删除该文件内核**不必**完成的工作是"
      },
      {
        "id": "408-2020-23",
        "year": 2020,
        "category": "408",
        "questionNumber": 23,
        "type": "choice",
        "brief": "若多个进程共享同一个文件 F，则下列叙述中，正确的是"
      }
    ]
  },
  "408_OS_IO_01": {
    "syllabusId": "408_OS_IO_01",
    "totalCount": 10,
    "recent5YearsCount": 0,
    "years": [
      2020,
      2017,
      2016,
      2015,
      2013,
      2012,
      2011,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "单缓冲",
      "逻辑设备",
      "设备独立性",
      "DMA",
      "中断"
    ],
    "sampleQuestions": [
      {
        "id": "408-2020-30",
        "year": 2020,
        "category": "408",
        "questionNumber": 30,
        "type": "choice",
        "brief": "对于具备设备独立性的系统，下列叙述中，错误的是"
      },
      {
        "id": "408-2017-32",
        "year": 2017,
        "category": "408",
        "questionNumber": 32,
        "type": "choice",
        "brief": "系统将数据从磁盘读到内存的过程包括以下操作： ① DMA 控制器发出中断请求 ② 初始化…"
      },
      {
        "id": "408-2016-31",
        "year": 2016,
        "category": "408",
        "questionNumber": 31,
        "type": "choice",
        "brief": "下列关于SPOOLing技术的叙述中，**错误**的是"
      },
      {
        "id": "408-2015-28",
        "year": 2015,
        "category": "408",
        "questionNumber": 28,
        "type": "choice",
        "brief": "在系统内存中设置磁盘缓冲区的主要目的是"
      }
    ]
  },
  "408_OS_IO_02": {
    "syllabusId": "408_OS_IO_02",
    "totalCount": 4,
    "recent5YearsCount": 1,
    "years": [
      2025,
      2018,
      2012,
      2009
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "盘块",
      "文件系统功能",
      "磁臂黏着",
      "调度算法",
      "磁盘调度"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-32",
        "year": 2025,
        "category": "408",
        "questionNumber": 32,
        "type": "choice",
        "brief": "下列选项中，文件系统需要为温彻斯特硬盘和固态硬盘都提供的功能是"
      },
      {
        "id": "408-2018-30",
        "year": 2018,
        "category": "408",
        "questionNumber": 30,
        "type": "choice",
        "brief": "系统总是访问磁盘的某个磁道而不响应对其他磁道的访问请求，这种现象称为磁臂黏着。下列磁盘调度…"
      },
      {
        "id": "408-2012-32",
        "year": 2012,
        "category": "408",
        "questionNumber": 32,
        "type": "choice",
        "brief": "下列选项中，不能改善磁盘设备 I/O性能的是"
      },
      {
        "id": "408-2009-29",
        "year": 2009,
        "category": "408",
        "questionNumber": 29,
        "type": "choice",
        "brief": "假设磁头当前位于第105道，正在向磁道序号增加的方向移动。现有一个磁道访问请求序列为35，…"
      }
    ]
  },
  "408_OS_MEM_01": {
    "syllabusId": "408_OS_MEM_01",
    "totalCount": 25,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2025,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "二级页表",
      "TLB",
      "工作集",
      "页缓冲",
      "缺页处理"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-29",
        "year": 2026,
        "category": "408",
        "questionNumber": 29,
        "type": "choice",
        "brief": "下列页式虚拟存储管理系统的技术中，可用于降低系统平均访存时间的是 Ⅰ．TLB Ⅱ．多级页表…"
      },
      {
        "id": "408-2025-26",
        "year": 2025,
        "category": "408",
        "questionNumber": 26,
        "type": "choice",
        "brief": "某页式虚拟存储管理系统采用固定分配局部置换的 LRU 算法。若系统为进程 P 分配了3个页…"
      },
      {
        "id": "408-2023-28",
        "year": 2023,
        "category": "408",
        "questionNumber": 28,
        "type": "choice",
        "brief": "对于采用虚拟内存管理方式的系统，下列关于进程虚拟地址空间的叙述中，错误的是"
      },
      {
        "id": "408-2022-30",
        "year": 2022,
        "category": "408",
        "questionNumber": 30,
        "type": "choice",
        "brief": "下列选项中，**不会**影响系统缺页率的是"
      }
    ]
  },
  "408_OS_MEM_02": {
    "syllabusId": "408_OS_MEM_02",
    "totalCount": 19,
    "recent5YearsCount": 10,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2019,
      2017,
      2016,
      2014,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "共享页",
      "二级页表",
      "最佳适应",
      "MMU",
      "异常处理"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-24",
        "year": 2026,
        "category": "408",
        "questionNumber": 24,
        "type": "choice",
        "brief": "下列是支持虚拟存储管理的系统中指令执行过程的相关叙述，其中正确的是"
      },
      {
        "id": "408-2025-27",
        "year": 2025,
        "category": "408",
        "questionNumber": 27,
        "type": "choice",
        "brief": "在页式虚拟存储管理系统中，确定进程正常运行所需的最少页框数时，下列因素中需要考虑的是"
      },
      {
        "id": "408-2024-27",
        "year": 2024,
        "category": "408",
        "questionNumber": 27,
        "type": "choice",
        "brief": "下列算法中，每次回收分区时仅合并大小相等的空闲分区的是"
      },
      {
        "id": "408-2023-25",
        "year": 2023,
        "category": "408",
        "questionNumber": 25,
        "type": "choice",
        "brief": "某系统采用页式存储管理，用位图管理空闲页框。若页大小为4 KB，物理内存大小为16 GB，…"
      }
    ]
  },
  "408_OS_PROC_01": {
    "syllabusId": "408_OS_PROC_01",
    "totalCount": 24,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "信号量",
      "临界区",
      "让权等待",
      "互斥",
      "信号量值的含义"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-26",
        "year": 2026,
        "category": "408",
        "questionNumber": 26,
        "type": "choice",
        "brief": "某系统中有8个进程均会执行如下图所示的代码片段，其中信号量 S 的初值为5。若某时刻 S…"
      },
      {
        "id": "408-2025-45",
        "year": 2025,
        "category": "408",
        "questionNumber": 45,
        "type": "analysis",
        "brief": "（本题7分）甲、乙、丙三人一起植树，甲负责挖树坑，乙负责将树苗放入树坑中并填土，丙负责为新…"
      },
      {
        "id": "408-2024-46",
        "year": 2024,
        "category": "408",
        "questionNumber": 46,
        "type": "analysis",
        "brief": "（本题8分）计算机系统中的进程之间往往需要相互协作以完成一个任务。在某网络系统中，缓冲区…"
      },
      {
        "id": "408-2023-45",
        "year": 2023,
        "category": "408",
        "questionNumber": 45,
        "type": "analysis",
        "brief": "（7分）现要求学生使用 swap 指令和布尔型变量 lock 实现临界区互斥。lock 为…"
      }
    ]
  },
  "408_OS_PROC_02": {
    "syllabusId": "408_OS_PROC_02",
    "totalCount": 12,
    "recent5YearsCount": 1,
    "years": [
      2022,
      2021,
      2020,
      2019,
      2018,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "银行家算法",
      "安全性算法",
      "安全序列",
      "安全状态",
      "安全序列计数"
    ],
    "sampleQuestions": [
      {
        "id": "408-2022-26",
        "year": 2022,
        "category": "408",
        "questionNumber": 26,
        "type": "choice",
        "brief": "系统中有三个进程 P0、P1、P2 及三类资源 A、B、C。若某时刻系统分配资源的情况如下…"
      },
      {
        "id": "408-2021-31",
        "year": 2021,
        "category": "408",
        "questionNumber": 31,
        "type": "choice",
        "brief": "若系统中有 n（n 2）个进程，每个进程均需要使用某类临界资源2个，则系统不会发生死锁所需…"
      },
      {
        "id": "408-2020-27",
        "year": 2020,
        "category": "408",
        "questionNumber": 27,
        "type": "choice",
        "brief": "某系统中有 A、B 两类资源各6个，t 时刻资源分配及需求情况如下表所示。 | 进程 |…"
      },
      {
        "id": "408-2019-30",
        "year": 2019,
        "category": "408",
        "questionNumber": 30,
        "type": "choice",
        "brief": "下列关于死锁的叙述中，正确的是 Ⅰ．可以通过剥夺进程资源解除死锁 Ⅱ．死锁的预防方法能确保…"
      }
    ]
  },
  "408_OS_PROC_03": {
    "syllabusId": "408_OS_PROC_03",
    "totalCount": 33,
    "recent5YearsCount": 13,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "时间片轮转",
      "用户级线程",
      "内核级线程",
      "时钟中断",
      "线程共享资源"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-25",
        "year": 2026,
        "category": "408",
        "questionNumber": 25,
        "type": "choice",
        "brief": "下列关于线程的叙述中，正确的是"
      },
      {
        "id": "408-2025-23",
        "year": 2025,
        "category": "408",
        "questionNumber": 23,
        "type": "choice",
        "brief": "在采用页式虚拟存储管理方式的系统中，当发生进程上下文切换时，下列寄存器中，操作系统**不需…"
      },
      {
        "id": "408-2024-24",
        "year": 2024,
        "category": "408",
        "questionNumber": 24,
        "type": "choice",
        "brief": "下列选项中，操作系统在终止进程时**不一定**执行的是"
      },
      {
        "id": "408-2023-27",
        "year": 2023,
        "category": "408",
        "questionNumber": 27,
        "type": "choice",
        "brief": "下列由当前线程引起的事件或执行的操作中，可能导致该线程由执行态变为就绪态的是"
      }
    ]
  },
  "408_OS_SYS_01": {
    "syllabusId": "408_OS_SYS_01",
    "totalCount": 24,
    "recent5YearsCount": 9,
    "years": [
      2026,
      2024,
      2023,
      2022,
      2021,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "系统调用",
      "特权指令",
      "用户态与内核态",
      "异常",
      "内核态程序"
    ],
    "sampleQuestions": [
      {
        "id": "408-2026-23",
        "year": 2026,
        "category": "408",
        "questionNumber": 23,
        "type": "choice",
        "brief": "下列程序中，在内核模式执行的是"
      },
      {
        "id": "408-2024-23",
        "year": 2024,
        "category": "408",
        "questionNumber": 23,
        "type": "choice",
        "brief": "下列关于中断、异常和系统调用的叙述中，**错误**的是"
      },
      {
        "id": "408-2023-23",
        "year": 2023,
        "category": "408",
        "questionNumber": 23,
        "type": "choice",
        "brief": "与宏内核操作系统相比，下列特征中，微内核操作系统具有的是 Ⅰ．较好的性能 Ⅱ．较高的可靠性…"
      },
      {
        "id": "408-2022-27",
        "year": 2022,
        "category": "408",
        "questionNumber": 27,
        "type": "choice",
        "brief": "下列关于 CPU 模式的叙述中，正确的是"
      }
    ]
  },
  "408_OS_SYS_02": {
    "syllabusId": "408_OS_SYS_02",
    "totalCount": 3,
    "recent5YearsCount": 2,
    "years": [
      2025,
      2022,
      2013
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "虚拟化",
      "VMM 特权级",
      "中断向量表",
      "格式化与分区的时机",
      "系统引导"
    ],
    "sampleQuestions": [
      {
        "id": "408-2025-24",
        "year": 2025,
        "category": "408",
        "questionNumber": 24,
        "type": "choice",
        "brief": "下列关于虚拟化技术的叙述中，**错误**的是"
      },
      {
        "id": "408-2022-24",
        "year": 2022,
        "category": "408",
        "questionNumber": 24,
        "type": "choice",
        "brief": "下列选项中，需要在操作系统进行初始化过程中创建的是"
      },
      {
        "id": "408-2013-29",
        "year": 2013,
        "category": "408",
        "questionNumber": 29,
        "type": "choice",
        "brief": "计算机开机后，操作系统最终被加载到"
      }
    ]
  },
  "MATH_CALC_DIFF_01": {
    "syllabusId": "MATH_CALC_DIFF_01",
    "totalCount": 34,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2025,
      2024,
      2022,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2010,
      2009,
      2008,
      2007,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "罗尔定理",
      "构造辅助函数",
      "拉格朗日中值定理",
      "微分中值定理",
      "拉格朗日乘数法"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-20",
        "year": 2026,
        "category": "数一",
        "questionNumber": 20,
        "type": "analysis",
        "brief": "设可导函数 f(x) 严格单调递增且满足 _{-1}^{1}f(x)\\, dx=0，记 a…"
      },
      {
        "id": "m2-2025-21",
        "year": 2025,
        "category": "数二",
        "questionNumber": 21,
        "type": "analysis",
        "brief": "设函数 f(x) 在区间 (a,b) 内可导，证明：导函数 f'(x) 在 (a,b) 内…"
      },
      {
        "id": "m1-2024-19",
        "year": 2024,
        "category": "数一",
        "questionNumber": 19,
        "type": "analysis",
        "brief": "设函数 f(x) 具有 2 阶导数，且 f'(0)=f'(1)，|f''(x)| 1. 证…"
      },
      {
        "id": "m2-2022-07",
        "year": 2022,
        "category": "数二",
        "questionNumber": 7,
        "type": "choice",
        "brief": "已知 I_1 = _{0}^{1} {x}{2(1+ x)}\\, {d}x, I_2 =…"
      }
    ]
  },
  "MATH_CALC_DIFF_02": {
    "syllabusId": "MATH_CALC_DIFF_02",
    "totalCount": 47,
    "recent5YearsCount": 12,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "导数定义",
      "参数方程求导",
      "隐函数求导",
      "可微的定义",
      "变限积分求导"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-18",
        "year": 2026,
        "category": "数二",
        "questionNumber": 18,
        "type": "analysis",
        "brief": "已知函数 g(x) 连续，f(x)= _0^{x^2}g(xt)\\, {d}t，求 f'(…"
      },
      {
        "id": "m2-2025-14",
        "year": 2025,
        "category": "数二",
        "questionNumber": 14,
        "type": "blank",
        "brief": "已知函数 y=y(x) 由 {cases}x= (1+2t),\\\\[4pt]2t- _1^…"
      },
      {
        "id": "m2-2024-02",
        "year": 2024,
        "category": "数二",
        "questionNumber": 2,
        "type": "choice",
        "brief": "设函数 y=f(x) 由参数方程 {cases} x=1+t^3, \\\\ y= {e}^{…"
      },
      {
        "id": "m1-2023-03",
        "year": 2023,
        "category": "数一",
        "questionNumber": 3,
        "type": "choice",
        "brief": "设函数 y=f(x) 由 {cases}x=2t+|t|,\\\\ y=|t| t {case…"
      }
    ]
  },
  "MATH_CALC_DIFF_03": {
    "syllabusId": "MATH_CALC_DIFF_03",
    "totalCount": 79,
    "recent5YearsCount": 19,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      2006,
      2005,
      2004,
      2003
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "一元/多元导数与极值",
      "驻点",
      "斜渐近线",
      "函数的单调性、极值与最值",
      "变限积分求导"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-03",
        "year": 2026,
        "category": "数一",
        "questionNumber": 3,
        "type": "choice",
        "brief": "设函数 f(x) 在区间 [-1,1] 上有定义，则（　）"
      },
      {
        "id": "m1-2025-01",
        "year": 2025,
        "category": "数一",
        "questionNumber": 1,
        "type": "choice",
        "brief": "已知函数 f(x)= _0^x {e}^{t^2} t\\, {d}t,\\ g(x)= _0…"
      },
      {
        "id": "m2-2024-12",
        "year": 2024,
        "category": "数二",
        "questionNumber": 12,
        "type": "blank",
        "brief": "函数 f(x,y)=2x^3-9x^2-6y^4+12x+24y 的极值点是_______…"
      },
      {
        "id": "m1-2023-01",
        "year": 2023,
        "category": "数一",
        "questionNumber": 1,
        "type": "choice",
        "brief": "曲线 y=x ( e+ {1}{x-1} ) 的斜渐近线方程为（　）"
      }
    ]
  },
  "MATH_CALC_DIFF_04": {
    "syllabusId": "MATH_CALC_DIFF_04",
    "totalCount": 13,
    "recent5YearsCount": 2,
    "years": [
      2026,
      2024,
      2021,
      2019,
      2018,
      2016,
      2014,
      2012,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "曲率公式",
      "相关变化率",
      "复合函数求导",
      "凹凸性",
      "弧微分"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-13",
        "year": 2026,
        "category": "数二",
        "questionNumber": 13,
        "type": "blank",
        "brief": "曲线 x^2+2 3\\,xy+y^2=1 在点 (0,1) 处的曲率半径为________."
      },
      {
        "id": "m2-2024-11",
        "year": 2024,
        "category": "数二",
        "questionNumber": 11,
        "type": "blank",
        "brief": "曲线 y^2=x 在点 (0,0) 处的曲率圆方程为________."
      },
      {
        "id": "m2-2021-03",
        "year": 2021,
        "category": "数二",
        "questionNumber": 3,
        "type": "choice",
        "brief": "有一圆柱体，底面半径与高随时间变化的速率分别为 2\\ {cm/s}，-3\\ {cm/s}，…"
      },
      {
        "id": "m2-2019-06",
        "year": 2019,
        "category": "数二",
        "questionNumber": 6,
        "type": "choice",
        "brief": "已知 f(x), g(x) 2 阶可导且 2 阶导函数在 x = a 处连续，则 _{x…"
      }
    ]
  },
  "MATH_CALC_INT_01": {
    "syllabusId": "MATH_CALC_INT_01",
    "totalCount": 64,
    "recent5YearsCount": 16,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "变上限积分求导",
      "分部积分",
      "反常积分",
      "定积分的计算",
      "定积分定义"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-06",
        "year": 2026,
        "category": "数二",
        "questionNumber": 6,
        "type": "choice",
        "brief": "已知函数 f(x)= _1^{x^3} { {e}^t}{1+t^2}\\, {d}t，f(…"
      },
      {
        "id": "m2-2025-03",
        "year": 2025,
        "category": "数二",
        "questionNumber": 3,
        "type": "choice",
        "brief": "如果对微分方程 y''-2ay'+(a+2)y=0 的任一解 y(x)，反常积分 _0^{…"
      },
      {
        "id": "m2-2024-07",
        "year": 2024,
        "category": "数二",
        "questionNumber": 7,
        "type": "choice",
        "brief": "设非负函数 f(x) 在 [0,+ ) 上连续，给出以下三个命题： ① 若 _0^{+ }…"
      },
      {
        "id": "m2-2023-06",
        "year": 2023,
        "category": "数二",
        "questionNumber": 6,
        "type": "choice",
        "brief": "若函数 f( ) = _{2}^{+ } {1}{x( x)^{ +1}}\\, {d}x…"
      }
    ]
  },
  "MATH_CALC_INT_02": {
    "syllabusId": "MATH_CALC_INT_02",
    "totalCount": 22,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2025,
      2023,
      2022,
      2019,
      2018,
      2016,
      2015,
      2014,
      2011,
      2010,
      2009,
      2008,
      2007,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "分部积分",
      "有理函数积分",
      "部分分式分解",
      "不定积分的计算",
      "根式换元"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-15",
        "year": 2026,
        "category": "数二",
        "questionNumber": 15,
        "type": "blank",
        "brief": "函数 f(x)= (2+x) 在区间 [0,2] 上的平均值为________."
      },
      {
        "id": "m1-2025-17",
        "year": 2025,
        "category": "数一",
        "questionNumber": 17,
        "type": "analysis",
        "brief": "计算 _0^1 {1}{(x+1)(x^2-2x+2)}\\, {d}x．"
      },
      {
        "id": "m2-2023-02",
        "year": 2023,
        "category": "数二",
        "questionNumber": 2,
        "type": "choice",
        "brief": "函数 f(x) = {cases} {1}{ {1+x^2}}, & x 0 \\\\ (x+…"
      },
      {
        "id": "m2-2022-13",
        "year": 2022,
        "category": "数二",
        "questionNumber": 13,
        "type": "blank",
        "brief": "_{0}^{1} {2x+3}{x^2-x+1}\\, {d}x =______。"
      }
    ]
  },
  "MATH_CALC_INT_03": {
    "syllabusId": "MATH_CALC_INT_03",
    "totalCount": 14,
    "recent5YearsCount": 3,
    "years": [
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2015,
      2013,
      2011,
      2010,
      2009
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "弧长公式",
      "分部积分",
      "旋转体体积",
      "变限积分求导",
      "最值"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2024-19",
        "year": 2024,
        "category": "数二",
        "questionNumber": 19,
        "type": "analysis",
        "brief": "设 t>0，平面有界区域 D 由曲线 y= {x}\\, {e}^{-x} 与直线 x=t，…"
      },
      {
        "id": "m2-2023-12",
        "year": 2023,
        "category": "数二",
        "questionNumber": 12,
        "type": "blank",
        "brief": "曲线 y = _{- {3}}^{x} {3-t^2}\\, {d}t 的弧长为______。"
      },
      {
        "id": "m2-2022-18",
        "year": 2022,
        "category": "数二",
        "questionNumber": 18,
        "type": "analysis",
        "brief": "设函数 y(x) 是微分方程 2xy' - 4y = 2 x - 1 满足条件 y(1)…"
      },
      {
        "id": "m2-2021-19",
        "year": 2021,
        "category": "数二",
        "questionNumber": 19,
        "type": "analysis",
        "brief": "设函数 f(x) 满足 {f(x)}{ {x}}\\, {d}x = {1}{6}x^2 -…"
      }
    ]
  },
  "MATH_CALC_LIMIT_01": {
    "syllabusId": "MATH_CALC_LIMIT_01",
    "totalCount": 82,
    "recent5YearsCount": 20,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      2006,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "泰勒展开",
      "等价无穷小",
      "泰勒公式",
      "单调有界准则",
      "函数极限的计算"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-01",
        "year": 2026,
        "category": "数二",
        "questionNumber": 1,
        "type": "choice",
        "brief": "已知当 x 0 时，ax^2+bx+ x 与 [3]{1+x^2}-1 是等价无穷小，则（…"
      },
      {
        "id": "m1-2025-03",
        "year": 2025,
        "category": "数一",
        "questionNumber": 3,
        "type": "choice",
        "brief": "设函数 f(x) 在区间 [0,+ ) 上可导，则（　）"
      },
      {
        "id": "m2-2024-04",
        "year": 2024,
        "category": "数二",
        "questionNumber": 4,
        "type": "choice",
        "brief": "已知数列 \\{a_n\\}（a_n 0），若 \\{a_n\\} 发散，则（ ）"
      },
      {
        "id": "m2-2023-03",
        "year": 2023,
        "category": "数二",
        "questionNumber": 3,
        "type": "choice",
        "brief": "已知 \\{x_n\\}，\\{y_n\\} 满足：x_1 = y_1 = {1}{2}，x_{n…"
      }
    ]
  },
  "MATH_CALC_LIMIT_02": {
    "syllabusId": "MATH_CALC_LIMIT_02",
    "totalCount": 19,
    "recent5YearsCount": 1,
    "years": [
      2024,
      2021,
      2020,
      2018,
      2017,
      2016,
      2015,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "零点定理",
      "间断点分类",
      "函数的连续性",
      "单侧极限",
      "可去间断点"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2024-01",
        "year": 2024,
        "category": "数二",
        "questionNumber": 1,
        "type": "choice",
        "brief": "函数 f(x)=|x|^{ {1}{(1-x)(x-2)}} 的第一类间断点的个数是（ ）"
      },
      {
        "id": "m2-2021-04",
        "year": 2021,
        "category": "数二",
        "questionNumber": 4,
        "type": "choice",
        "brief": "设函数 f(x) = ax - b x\\ (a > 0) 有两个零点，则 {b}{a} 的…"
      },
      {
        "id": "m2-2020-02",
        "year": 2020,
        "category": "数二",
        "questionNumber": 2,
        "type": "choice",
        "brief": "函数 f(x) = { {e}^{ {1}{x-1}} |1+x|}{( {e}^x -…"
      },
      {
        "id": "m2-2018-03",
        "year": 2018,
        "category": "数二",
        "questionNumber": 3,
        "type": "choice",
        "brief": "设函数 f(x) = {cases} -1, & x < 0 \\\\ 1, & x 0 {c…"
      }
    ]
  },
  "MATH_CALC_MULTI_01": {
    "syllabusId": "MATH_CALC_MULTI_01",
    "totalCount": 47,
    "recent5YearsCount": 12,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      2006,
      2005,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "极坐标",
      "轮换对称性",
      "对称性",
      "极坐标下二重积分",
      "奇偶对称性"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-04",
        "year": 2026,
        "category": "数二",
        "questionNumber": 4,
        "type": "choice",
        "brief": "设线密度为 1 的细直棒的两个端点分别位于点 (-1,0) 和点 (1,0) 处，质量为…"
      },
      {
        "id": "m1-2025-04",
        "year": 2025,
        "category": "数一",
        "questionNumber": 4,
        "type": "choice",
        "brief": "设函数 f(x,y) 连续，则 _{-2}^{2} {d}x _{4-x^2}^{4}f(…"
      },
      {
        "id": "m1-2024-17",
        "year": 2024,
        "category": "数一",
        "questionNumber": 17,
        "type": "analysis",
        "brief": "已知平面区域 D=\\{(x,y) {1-y^2} x 1,\\ -1 y 1\\}，计算 _D…"
      },
      {
        "id": "m2-2023-20",
        "year": 2023,
        "category": "数二",
        "questionNumber": 20,
        "type": "analysis",
        "brief": "设平面有界区域 D 位于第一象限，由曲线 x^2 + y^2 - xy = 1，x^2 +…"
      }
    ]
  },
  "MATH_CALC_MULTI_02": {
    "syllabusId": "MATH_CALC_MULTI_02",
    "totalCount": 38,
    "recent5YearsCount": 6,
    "years": [
      2026,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "链式法则",
      "偏导数的概念与计算",
      "偏导数",
      "隐函数求偏导",
      "全微分"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-14",
        "year": 2026,
        "category": "数二",
        "questionNumber": 14,
        "type": "blank",
        "brief": "已知函数 f(x,y) 可微，且 {d}f(0,0)= \\, {d}x+3\\, {d}y，…"
      },
      {
        "id": "m1-2024-12",
        "year": 2024,
        "category": "数一",
        "questionNumber": 12,
        "type": "blank",
        "brief": "设函数 z=f(u,v) 具有 2 阶连续偏导数，且 df |_{(1,1)}=3\\, d…"
      },
      {
        "id": "m2-2023-13",
        "year": 2023,
        "category": "数二",
        "questionNumber": 13,
        "type": "blank",
        "brief": "设函数 z = z(x,y) 由 {e}^z + xz = 2x - y 确定，则 . {…"
      },
      {
        "id": "m1-2022-02",
        "year": 2022,
        "category": "数一",
        "questionNumber": 2,
        "type": "choice",
        "brief": "设函数 f(u) 可导，z=xyf ( yx ). 若 x { z}{ x}+y { z}…"
      }
    ]
  },
  "MATH_CALC_MULTI_03": {
    "syllabusId": "MATH_CALC_MULTI_03",
    "totalCount": 13,
    "recent5YearsCount": 4,
    "years": [
      2025,
      2024,
      2023,
      2022,
      2019,
      2018,
      2017,
      2015,
      2013,
      2012,
      2011,
      2010,
      2003
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "梯度",
      "方向导数和梯度",
      "方向导数",
      "多元函数微分学的几何应用",
      "切平面"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2025-13",
        "year": 2025,
        "category": "数一",
        "questionNumber": 13,
        "type": "blank",
        "brief": "已知函数 u(x,y,z)=xy^2z^3，向量 n=(2,2,-1)，则 . { u}{…"
      },
      {
        "id": "m1-2024-18",
        "year": 2024,
        "category": "数一",
        "questionNumber": 18,
        "type": "analysis",
        "brief": "设 f(x,y)=x^3+y^3-(x+y)^2+3，曲面 z=f(x,y) 在点 (1,…"
      },
      {
        "id": "m1-2023-12",
        "year": 2023,
        "category": "数一",
        "questionNumber": 12,
        "type": "blank",
        "brief": "曲面 z = x + 2y + (1 + x^2 + y^2) 在点 (0, 0, 0)…"
      },
      {
        "id": "m1-2022-11",
        "year": 2022,
        "category": "数一",
        "questionNumber": 11,
        "type": "blank",
        "brief": "函数 f(x,y)=x^2+2y^2 在点 (0,1) 处的最大方向导数为 ______."
      }
    ]
  },
  "MATH_CALC_MULTI_04": {
    "syllabusId": "MATH_CALC_MULTI_04",
    "totalCount": 2,
    "recent5YearsCount": 0,
    "years": [
      2010,
      2009
    ],
    "heatLevel": "低频轮考",
    "topAngles": [
      "形心公式",
      "截面法",
      "轮换对称性",
      "球坐标"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2010-12",
        "year": 2010,
        "category": "数一",
        "questionNumber": 12,
        "type": "blank",
        "brief": "设 = \\{(x, y, z) x^2 + y^2 z 1\\} , 则 的形心的竖坐标 {…"
      },
      {
        "id": "m1-2009-12",
        "year": 2009,
        "category": "数一",
        "questionNumber": 12,
        "type": "blank",
        "brief": "设 = \\{(x, y, z) x^2 + y^2 + z^2 1\\} , 则 _{ }…"
      }
    ]
  },
  "MATH_CALC_MULTI_05": {
    "syllabusId": "MATH_CALC_MULTI_05",
    "totalCount": 17,
    "recent5YearsCount": 2,
    "years": [
      2026,
      2025,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2010,
      2008,
      2007,
      2004,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "第二类曲线积分",
      "格林公式",
      "补线法",
      "多元函数积分学",
      "格林公式补线"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-19",
        "year": 2026,
        "category": "数一",
        "questionNumber": 19,
        "type": "analysis",
        "brief": "设有向曲线 L 为椭圆 x^2+3y^2=1 上沿逆时针方向从点 A (- 12,- 12…"
      },
      {
        "id": "m1-2025-14",
        "year": 2025,
        "category": "数一",
        "questionNumber": 14,
        "type": "blank",
        "brief": "已知有向曲线 L 是沿抛物线 y=1-x^2 从点 (1,0) 到点 (-1,0) 的一段…"
      },
      {
        "id": "m1-2021-20",
        "year": 2021,
        "category": "数一",
        "questionNumber": 20,
        "type": "analysis",
        "brief": "设 D R^2 是有界单连通闭区域，I(D)= _D(4-x^2-y^2)\\, dx dy…"
      },
      {
        "id": "m1-2020-16",
        "year": 2020,
        "category": "数一",
        "questionNumber": 16,
        "type": "analysis",
        "brief": "计算曲线积分 I = _{L} {4x - y}{4x^2 + y^2} {d}x + {…"
      }
    ]
  },
  "MATH_CALC_MULTI_06": {
    "syllabusId": "MATH_CALC_MULTI_06",
    "totalCount": 21,
    "recent5YearsCount": 5,
    "years": [
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2014,
      2012,
      2011,
      2009,
      2007,
      2004,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "第二类曲面积分",
      "高斯公式",
      "斯托克斯公式",
      "对称性",
      "多元函数积分学"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2025-20",
        "year": 2025,
        "category": "数一",
        "questionNumber": 20,
        "type": "analysis",
        "brief": "设 是由直线 {cases}x=0\\ =0 {cases} 绕直线 {cases}x=t\\…"
      },
      {
        "id": "m1-2024-02",
        "year": 2024,
        "category": "数一",
        "questionNumber": 2,
        "type": "choice",
        "brief": "设 P=P(x,y,z),\\ Q=Q(x,y,z) 均为连续函数， 为曲面 z= {1-x…"
      },
      {
        "id": "m1-2023-19",
        "year": 2023,
        "category": "数一",
        "questionNumber": 19,
        "type": "analysis",
        "brief": "设空间有界区域 由柱面 x^2 + y^2 = 1 与平面 z = 0 和 x + z =…"
      },
      {
        "id": "m1-2022-19",
        "year": 2022,
        "category": "数一",
        "questionNumber": 19,
        "type": "analysis",
        "brief": "已知曲线 L 是曲面 :4x^2+y^2+z^2=1,\\ x 0,y 0,z 0 的边界，…"
      }
    ]
  },
  "MATH_CALC_ODE_01": {
    "syllabusId": "MATH_CALC_ODE_01",
    "totalCount": 64,
    "recent5YearsCount": 11,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      2006,
      2005,
      2004,
      2003,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "一阶线性微分方程",
      "特征方程",
      "可分离变量方程",
      "常微分方程",
      "常系数齐次线性微分方程"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-02",
        "year": 2026,
        "category": "数二",
        "questionNumber": 2,
        "type": "choice",
        "brief": "设 y_1(x),y_2(x) 是某 2 阶非齐次线性微分方程的两个特解，若常数 , 使得…"
      },
      {
        "id": "m2-2025-15",
        "year": 2025,
        "category": "数二",
        "questionNumber": 15,
        "type": "blank",
        "brief": "微分方程 (2y-3x)\\, {d}x+(2x-5y)\\, {d}y=0 满足条件 y(1…"
      },
      {
        "id": "m2-2024-13",
        "year": 2024,
        "category": "数二",
        "questionNumber": 13,
        "type": "blank",
        "brief": "微分方程 y'= {1}{(x+y)^2} 满足条件 y(1)=0 的解为________."
      },
      {
        "id": "m1-2023-02",
        "year": 2023,
        "category": "数一",
        "questionNumber": 2,
        "type": "choice",
        "brief": "若微分方程 y''+ay'+by=0 的解在 (- ,+ ) 上有界，则（　）"
      }
    ]
  },
  "MATH_CALC_ODE_02": {
    "syllabusId": "MATH_CALC_ODE_02",
    "totalCount": 5,
    "recent5YearsCount": 3,
    "years": [
      2026,
      2025,
      2024,
      2021,
      2010
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "欧拉方程",
      "多元复合函数求二阶偏导",
      "变量代换 $u=\\mathrm e^s$",
      "常系数线性微分方程",
      "不显含 $y$ 的可降阶方程"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-21",
        "year": 2026,
        "category": "数二",
        "questionNumber": 21,
        "type": "analysis",
        "brief": "求微分方程 x^2y''-2xy'-(y')^2=0\\ (x>2) 满足条件 y |_{x…"
      },
      {
        "id": "m1-2025-18",
        "year": 2025,
        "category": "数一",
        "questionNumber": 18,
        "type": "analysis",
        "brief": "已知函数 f(u) 在区间 (0,+ ) 内具有 2 阶导数，记 g(x,y)=f ( x…"
      },
      {
        "id": "m2-2024-18",
        "year": 2024,
        "category": "数二",
        "questionNumber": 18,
        "type": "analysis",
        "brief": "设 y(x) 为微分方程 x^2y''+xy'-9y=0 的解，满足条件 y |_{x=1…"
      },
      {
        "id": "m1-2021-13",
        "year": 2021,
        "category": "数一",
        "questionNumber": 13,
        "type": "blank",
        "brief": "欧拉方程 x^2y''+xy'-4y=0 满足条件 y(1)=1,\\ y'(1)=2 的解…"
      }
    ]
  },
  "MATH_CALC_SERIES_01": {
    "syllabusId": "MATH_CALC_SERIES_01",
    "totalCount": 29,
    "recent5YearsCount": 5,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      2006,
      2005,
      2004,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "幂级数的和函数及幂级数展开式",
      "无穷级数收敛域与和函数",
      "无穷级数",
      "常数项级数敛散性的判定",
      "莱布尼茨判别法"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-02",
        "year": 2026,
        "category": "数一",
        "questionNumber": 2,
        "type": "choice",
        "brief": "幂级数 _{n=1}^{ } ( {3+(-1)^n}{4} )^nx^{2n} 的收敛域…"
      },
      {
        "id": "m1-2025-02",
        "year": 2025,
        "category": "数一",
        "questionNumber": 2,
        "type": "choice",
        "brief": "已知级数：① _{n=1}^{ } {n^3 }{n^2+1}；② _{n=1}^{ }(…"
      },
      {
        "id": "m1-2024-03",
        "year": 2024,
        "category": "数一",
        "questionNumber": 3,
        "type": "choice",
        "brief": "已知幂级数 _{n=0}^{ }a_nx^n 的和函数为 (2+x)，则 _{n=0}^{…"
      },
      {
        "id": "m1-2023-04",
        "year": 2023,
        "category": "数一",
        "questionNumber": 4,
        "type": "choice",
        "brief": "已知 a_n<b_n\\ (n=1,2, )，若级数 _{n=1}^{ }a_n 与 _{n…"
      }
    ]
  },
  "MATH_CALC_SERIES_02": {
    "syllabusId": "MATH_CALC_SERIES_02",
    "totalCount": 6,
    "recent5YearsCount": 3,
    "years": [
      2025,
      2024,
      2023,
      2013,
      2008,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "正弦级数与奇延拓",
      "狄利克雷收敛定理",
      "周期性",
      "傅里叶余弦级数",
      "等价无穷小"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2025-12",
        "year": 2025,
        "category": "数一",
        "questionNumber": 12,
        "type": "blank",
        "brief": "已知函数 f(x)= {cases}0,&0 x< 12,\\\\ x^2,& 12 x 1…"
      },
      {
        "id": "m1-2024-13",
        "year": 2024,
        "category": "数一",
        "questionNumber": 13,
        "type": "blank",
        "brief": "设函数 f(x)=x+1，若 f(x)= {a_0}{2}+ _{n=1}^{ }a_n…"
      },
      {
        "id": "m1-2023-13",
        "year": 2023,
        "category": "数一",
        "questionNumber": 13,
        "type": "blank",
        "brief": "设 f(x) 是周期为 2 的周期函数，且 f(x) = 1 - x\\;(x [0, 1]…"
      },
      {
        "id": "m1-2013-03",
        "year": 2013,
        "category": "数一",
        "questionNumber": 3,
        "type": "choice",
        "brief": "设 f(x) = |x - {1}{2} |, b_n = 2 _0^1 f(x) n x…"
      }
    ]
  },
  "MATH_CALC_VEC_01": {
    "syllabusId": "MATH_CALC_VEC_01",
    "totalCount": 2,
    "recent5YearsCount": 1,
    "years": [
      2026,
      1993
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "向量积",
      "散度",
      "空间直线方向向量",
      "向量叉积与线线夹角"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-11",
        "year": 2026,
        "category": "数一",
        "questionNumber": 11,
        "type": "blank",
        "brief": "设向量 v_1=(0,x,z)， v_2=(y,0,1)，令 F(x,y,z)= v_1…"
      },
      {
        "id": "m1-93-08",
        "year": 1993,
        "category": "数一",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设有直线 L_1: {x-1}{1} = {y-5}{-2} = {z+8}{1} 与 L…"
      }
    ]
  },
  "MATH_CALC_VEC_02": {
    "syllabusId": "MATH_CALC_VEC_02",
    "totalCount": 4,
    "recent5YearsCount": 1,
    "years": [
      2026,
      2009,
      2005,
      1993
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "旋转曲面方程",
      "球面坐标",
      "柱面坐标",
      "锥面与球面围成区域",
      "椭圆切线"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-04",
        "year": 2026,
        "category": "数一",
        "questionNumber": 4,
        "type": "choice",
        "brief": "设 是由曲面 z= {4-x^2-y^2} 与 z= {x^2+y^2} 围成的有界区域，…"
      },
      {
        "id": "m1-2009-17",
        "year": 2009,
        "category": "数一",
        "questionNumber": 17,
        "type": "analysis",
        "brief": "椭球面 S_{1} 是椭圆 {x^2}{4} + {y^2}{3} = 1 绕 x 轴旋转…"
      },
      {
        "id": "m1-05-04",
        "year": 2005,
        "category": "数一",
        "questionNumber": 4,
        "type": "choice",
        "brief": "设 是由锥面 z = {x^2 + y^2} 与半球面 z = {R^2 - x^2 -…"
      },
      {
        "id": "m1-93-02",
        "year": 1993,
        "category": "数一",
        "questionNumber": 2,
        "type": "blank",
        "brief": "由曲线 {cases} 3x^2 + 2y^2 = 12, \\\\ z = 0 {cases…"
      }
    ]
  },
  "MATH_LA_DET_01": {
    "syllabusId": "MATH_LA_DET_01",
    "totalCount": 15,
    "recent5YearsCount": 1,
    "years": [
      2022,
      2021,
      2020,
      2019,
      2016,
      2015,
      2014,
      2013,
      2010,
      2008
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "行列式",
      "伴随矩阵",
      "特征值与特征向量",
      "伴随矩阵与可逆矩阵",
      "向量组等价的判定"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2022-10",
        "year": 2022,
        "category": "数二",
        "questionNumber": 10,
        "type": "choice",
        "brief": "设 { }_1 = {pmatrix} \\\\ 1 \\\\ 1 {pmatrix}， { }_…"
      },
      {
        "id": "m1-2021-15",
        "year": 2021,
        "category": "数一",
        "questionNumber": 15,
        "type": "blank",
        "brief": "设 A=(a_{ij}) 为 3 阶矩阵，A_{ij} 为元素 a_{ij} 的代数余子式…"
      },
      {
        "id": "m1-2020-13",
        "year": 2020,
        "category": "数一",
        "questionNumber": 13,
        "type": "blank",
        "brief": "行列式 | {array}{cccc}a & 0 & -1 & 1\\\\ 0 & a & 1…"
      },
      {
        "id": "m2-2019-14",
        "year": 2019,
        "category": "数二",
        "questionNumber": 14,
        "type": "blank",
        "brief": "已知矩阵 {A} = {pmatrix} 1 & -1 & 0 & 0 \\\\ -2 & 1…"
      }
    ]
  },
  "MATH_LA_EIGEN_01": {
    "syllabusId": "MATH_LA_EIGEN_01",
    "totalCount": 57,
    "recent5YearsCount": 11,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      2006,
      2004
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "矩阵的相似与相似对角化",
      "特征值与特征向量",
      "矩阵的特征值与特征向量",
      "实对称矩阵特征向量正交",
      "秩与零特征值"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2026-10",
        "year": 2026,
        "category": "数二",
        "questionNumber": 10,
        "type": "choice",
        "brief": "设 3 阶矩阵 A,B 满足 AB+BA=A^2+B^2，且 A B，则下列结论中错误的是…"
      },
      {
        "id": "m2-2025-22",
        "year": 2025,
        "category": "数二",
        "questionNumber": 22,
        "type": "analysis",
        "brief": "已知矩阵 {A}= {pmatrix}4&1&-2\\\\1&1&1\\\\-2&1&a {pma…"
      },
      {
        "id": "m1-2024-07",
        "year": 2024,
        "category": "数一",
        "questionNumber": 7,
        "type": "choice",
        "brief": "设 A 是秩为 2 的 3 阶矩阵， 是满足 A = 0 的非零向量. 若对满足 ^{ T…"
      },
      {
        "id": "m1-2023-06",
        "year": 2023,
        "category": "数一",
        "questionNumber": 6,
        "type": "choice",
        "brief": "下列矩阵中不能相似于对角矩阵的是（　）"
      }
    ]
  },
  "MATH_LA_EIGEN_02": {
    "syllabusId": "MATH_LA_EIGEN_02",
    "totalCount": 32,
    "recent5YearsCount": 8,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2011,
      2009,
      2008,
      2005,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "二次型",
      "配方法",
      "惯性定理",
      "惯性指数",
      "二次型的矩阵"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-07",
        "year": 2026,
        "category": "数一",
        "questionNumber": 7,
        "type": "choice",
        "brief": "设二次型 f(x_1,x_2,x_3)=a(x_1^2+x_2^2+x_3^2)+4x_1…"
      },
      {
        "id": "m1-2025-05",
        "year": 2025,
        "category": "数一",
        "questionNumber": 5,
        "type": "choice",
        "brief": "二次型 f(x_1,x_2,x_3)=x_1^2+2x_1x_2+2x_1x_3 的正惯性…"
      },
      {
        "id": "m1-2024-15",
        "year": 2024,
        "category": "数一",
        "questionNumber": 15,
        "type": "blank",
        "brief": "设实矩阵 A= {pmatrix}a+1&a\\ &a {pmatrix}，若对任意实向量…"
      },
      {
        "id": "m2-2023-09",
        "year": 2023,
        "category": "数二",
        "questionNumber": 9,
        "type": "choice",
        "brief": "二次型 f(x_1, x_2, x_3) = (x_1 + x_2)^2 + (x_1 +…"
      }
    ]
  },
  "MATH_LA_EQ_01": {
    "syllabusId": "MATH_LA_EQ_01",
    "totalCount": 28,
    "recent5YearsCount": 7,
    "years": [
      2025,
      2024,
      2023,
      2022,
      2020,
      2019,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2005,
      2004,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "线性方程组",
      "非齐次方程组通解",
      "参数讨论",
      "通解结构",
      "范德蒙德行列式"
    ],
    "sampleQuestions": [
      {
        "id": "m2-2025-16",
        "year": 2025,
        "category": "数二",
        "questionNumber": 16,
        "type": "blank",
        "brief": "设矩阵 {A}=( { }_1, { }_2, { }_3, { }_4)，若 { }_1…"
      },
      {
        "id": "m1-2024-05",
        "year": 2024,
        "category": "数一",
        "questionNumber": 5,
        "type": "choice",
        "brief": "在空间直角坐标系 O {-}xyz 中，三张平面 _i:a_ix+b_iy+c_iz=d_…"
      },
      {
        "id": "m2-2023-10",
        "year": 2023,
        "category": "数二",
        "questionNumber": 10,
        "type": "choice",
        "brief": "已知向量 { }_1 = {pmatrix} 1 \\\\ 2 \\\\ 3 {pmatrix}，…"
      },
      {
        "id": "m1-2022-06",
        "year": 2022,
        "category": "数一",
        "questionNumber": 6,
        "type": "choice",
        "brief": "设 A, B 为 n 阶矩阵， E 为单位矩阵. 若方程组 A x= 0 与 B x= 0…"
      }
    ]
  },
  "MATH_LA_MAT_01": {
    "syllabusId": "MATH_LA_MAT_01",
    "totalCount": 41,
    "recent5YearsCount": 11,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      2004,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "矩阵的秩",
      "伴随矩阵与可逆矩阵",
      "矩阵方程",
      "线性方程组",
      "幂零矩阵"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-05",
        "year": 2026,
        "category": "数一",
        "questionNumber": 5,
        "type": "choice",
        "brief": "单位矩阵经过若干次两行互换得到的矩阵为置换矩阵，设 A 为 n 阶置换矩阵，A^* 为 A…"
      },
      {
        "id": "m1-2025-07",
        "year": 2025,
        "category": "数一",
        "questionNumber": 7,
        "type": "choice",
        "brief": "设 n 阶矩阵 A,B,C 满足 r(A)+r(B)+r(C)=r(ABC)+2n，给出下…"
      },
      {
        "id": "m2-2024-08",
        "year": 2024,
        "category": "数二",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设 {A} 为3阶矩阵， {P}= {pmatrix}1&0&0\\\\0&1&0\\\\1&0&…"
      },
      {
        "id": "m1-2023-05",
        "year": 2023,
        "category": "数一",
        "questionNumber": 5,
        "type": "choice",
        "brief": "已知 n 阶矩阵 A, B, C 满足 A B C= O， E 为 n 阶单位矩阵，记矩阵…"
      }
    ]
  },
  "MATH_LA_VEC_01": {
    "syllabusId": "MATH_LA_VEC_01",
    "totalCount": 23,
    "recent5YearsCount": 8,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2015,
      2014,
      2012,
      2011,
      2010,
      2007,
      2006,
      2003,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "极大线性无关组",
      "矩阵的秩",
      "向量组的线性相关性",
      "线性相关的判定",
      "线性表示与秩"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-21",
        "year": 2026,
        "category": "数一",
        "questionNumber": 21,
        "type": "analysis",
        "brief": "已知向量组 _1= {pmatrix}1\\\\0\\\\-1\\\\-1 {pmatrix}， _2…"
      },
      {
        "id": "m1-2025-06",
        "year": 2025,
        "category": "数一",
        "questionNumber": 6,
        "type": "choice",
        "brief": "设 _1, _2, _3, _4 是 n 维向量， _1, _2 线性无关， _1, _2…"
      },
      {
        "id": "m1-2024-06",
        "year": 2024,
        "category": "数一",
        "questionNumber": 6,
        "type": "choice",
        "brief": "设向量 _1= {pmatrix}a\\\\1\\\\-1\\\\1 {pmatrix}, _2= {…"
      },
      {
        "id": "m1-2023-07",
        "year": 2023,
        "category": "数一",
        "questionNumber": 7,
        "type": "choice",
        "brief": "已知向量 _1= {pmatrix}1\\\\2\\\\3 {pmatrix}, _2= {pma…"
      }
    ]
  },
  "MATH_LA_VEC_02": {
    "syllabusId": "MATH_LA_VEC_02",
    "totalCount": 5,
    "recent5YearsCount": 0,
    "years": [
      2020,
      2019,
      2010,
      2009,
      2003
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "向量",
      "向量组之间的线性表示",
      "向量内积与向量正交",
      "生成空间维数等于向量组的秩",
      "初等行变换"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2020-06",
        "year": 2020,
        "category": "数一",
        "questionNumber": 6,
        "type": "choice",
        "brief": "已知直线 L_{1}: {x - a_{2}}{a_{1}} = {y - b_{2}}{…"
      },
      {
        "id": "m1-2019-20",
        "year": 2019,
        "category": "数一",
        "questionNumber": 20,
        "type": "analysis",
        "brief": "设向量组 { }_{1} = (1,2,1)^{ {T}}, { }_{2} = (1,3…"
      },
      {
        "id": "m1-2010-13",
        "year": 2010,
        "category": "数一",
        "questionNumber": 13,
        "type": "blank",
        "brief": "设 { }_{1} = (1,2, - 1,0)^{ {T}}, { }_{2} = (1…"
      },
      {
        "id": "m1-2009-05",
        "year": 2009,
        "category": "数一",
        "questionNumber": 5,
        "type": "choice",
        "brief": "设 _{1}, _{2}, _{3} 是 3 维向量空间 {R}^{3} 的一组基, 则由…"
      }
    ]
  },
  "MATH_LA_VEC_03": {
    "syllabusId": "MATH_LA_VEC_03",
    "totalCount": 2,
    "recent5YearsCount": 1,
    "years": [
      2023,
      2021
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "向量内积",
      "正交向量组",
      "施密特正交化法则",
      "向量内积与正交投影"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2023-15",
        "year": 2023,
        "category": "数一",
        "questionNumber": 15,
        "type": "blank",
        "brief": "已知向量 _1= {pmatrix}1\\\\0\\\\1\\\\1 {pmatrix}, _2= {…"
      },
      {
        "id": "m1-2021-06",
        "year": 2021,
        "category": "数一",
        "questionNumber": 6,
        "type": "choice",
        "brief": "已知 _1= {pmatrix}1\\\\0\\\\1 {pmatrix}, _2= {pmatr…"
      }
    ]
  },
  "MATH_PROB_CHAR_01": {
    "syllabusId": "MATH_PROB_CHAR_01",
    "totalCount": 22,
    "recent5YearsCount": 9,
    "years": [
      2026,
      2025,
      2024,
      2023,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2012,
      2010,
      2008,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "协方差与相关系数",
      "数学期望与方差",
      "协方差",
      "方差的性质",
      "相关系数"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-08",
        "year": 2026,
        "category": "数一",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设随机变量 X N(1,2)，令 f(t)=E [(X+t)^2 ]，则 f(t) 的最小…"
      },
      {
        "id": "m1-2025-08",
        "year": 2025,
        "category": "数一",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设二维随机变量 (X,Y) 服从正态分布 N(0,0;1,1; )，其中 (-1,1)，若…"
      },
      {
        "id": "m1-2024-09",
        "year": 2024,
        "category": "数一",
        "questionNumber": 9,
        "type": "choice",
        "brief": "设随机变量 X 的概率密度为 f(x)= {cases}2(1-x),&0<x<1,\\\\0…"
      },
      {
        "id": "m1-2023-08",
        "year": 2023,
        "category": "数一",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设随机变量 X 服从参数为 1 的泊松分布，则 E(|X-EX|)=（　）"
      }
    ]
  },
  "MATH_PROB_EST_01": {
    "syllabusId": "MATH_PROB_EST_01",
    "totalCount": 18,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2024,
      2023,
      2022,
      2020,
      2019,
      2018,
      2017,
      2016,
      2015,
      2014,
      2013,
      2012,
      2011,
      2009,
      2007,
      2004
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "矩估计和最大似然估计",
      "最大似然估计",
      "无偏估计",
      "参数估计与假设检验",
      "估计量的无偏性"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-22",
        "year": 2026,
        "category": "数一",
        "questionNumber": 22,
        "type": "analysis",
        "brief": "假设某种元件的寿命服从指数分布，其均值 是未知参数．为估计 ，取 n 个这种元件同时做寿命…"
      },
      {
        "id": "m1-2024-22",
        "year": 2024,
        "category": "数一",
        "questionNumber": 22,
        "type": "analysis",
        "brief": "设总体 X 服从 [0, ] 上的均匀分布，其中 (0,+ ) 为未知参数，X_1,X_2…"
      },
      {
        "id": "m1-2023-10",
        "year": 2023,
        "category": "数一",
        "questionNumber": 10,
        "type": "choice",
        "brief": "设 X_1,X_2 为来自总体 N( , ^2) 的简单随机样本，其中 \\ ( >0) 是…"
      },
      {
        "id": "m1-2022-22",
        "year": 2022,
        "category": "数一",
        "questionNumber": 22,
        "type": "analysis",
        "brief": "设 X_1,X_2, ,X_n 为来自均值为 的指数分布总体的简单随机样本，Y_1,Y_2…"
      }
    ]
  },
  "MATH_PROB_EST_02": {
    "syllabusId": "MATH_PROB_EST_02",
    "totalCount": 4,
    "recent5YearsCount": 1,
    "years": [
      2025,
      2021,
      2018,
      2016
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "假设检验",
      "Z 检验",
      "单侧检验拒绝域",
      "第二类错误",
      "正态样本均值分布"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2025-10",
        "year": 2025,
        "category": "数一",
        "questionNumber": 10,
        "type": "choice",
        "brief": "设 X_1,X_2, ,X_n 为来自正态总体 N( ,2) 的简单随机样本，记 X= 1…"
      },
      {
        "id": "m1-2021-10",
        "year": 2021,
        "category": "数一",
        "questionNumber": 10,
        "type": "choice",
        "brief": "设 X_1,X_2, ,X_{16} 是来自总体 N( ,4) 的简单随机样本，考虑假设检…"
      },
      {
        "id": "m1-2018-08",
        "year": 2018,
        "category": "数一",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设总体 X 服从正态分布 N( , ^2) . X_1, X_2, , X_n 是来自总体…"
      },
      {
        "id": "m1-2016-14",
        "year": 2016,
        "category": "数一",
        "questionNumber": 14,
        "type": "blank",
        "brief": "设 X_{1}, X_{2}, , X_{n} 为来自总体 N( , ^{2}) 的简单随…"
      }
    ]
  },
  "MATH_PROB_EVENT_01": {
    "syllabusId": "MATH_PROB_EVENT_01",
    "totalCount": 19,
    "recent5YearsCount": 4,
    "years": [
      2026,
      2025,
      2024,
      2022,
      2021,
      2020,
      2019,
      2018,
      2017,
      2015,
      2014,
      2012,
      2011,
      2010,
      2009,
      2008,
      2007,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "条件概率",
      "随机事件和概率",
      "全概率公式",
      "加法公式",
      "尾概率求和"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2026-10",
        "year": 2026,
        "category": "数一",
        "questionNumber": 10,
        "type": "choice",
        "brief": "设随机变量 X 的概率分布为 P\\{X=k\\}= {1}{2^{k+1}}+ {1}{3^…"
      },
      {
        "id": "m1-2025-16",
        "year": 2025,
        "category": "数一",
        "questionNumber": 16,
        "type": "blank",
        "brief": "设 A,B 为两个随机事件，且 A 与 B 相互独立，已知 P(A)=2P(B)，P(A…"
      },
      {
        "id": "m1-2024-16",
        "year": 2024,
        "category": "数一",
        "questionNumber": 16,
        "type": "blank",
        "brief": "设随机试验每次成功的概率为 p，现进行 3 次独立重复试验，在至少成功 1 次的条件下，3…"
      },
      {
        "id": "m1-2022-16",
        "year": 2022,
        "category": "数一",
        "questionNumber": 16,
        "type": "blank",
        "brief": "设 A,B,C 为随机事件，且 A 与 B 互不相容，A 与 C 互不相容，B 与 C 相…"
      }
    ]
  },
  "MATH_PROB_LIMIT_01": {
    "syllabusId": "MATH_PROB_LIMIT_01",
    "totalCount": 2,
    "recent5YearsCount": 1,
    "years": [
      2022,
      2020
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "切比雪夫不等式",
      "大数定律和中心极限定理"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2022-09",
        "year": 2022,
        "category": "数一",
        "questionNumber": 9,
        "type": "choice",
        "brief": "设随机变量 X_1,X_2, ,X_n 独立同分布，且 X_1 的 4 阶矩存在，E(X_…"
      },
      {
        "id": "m1-2020-08",
        "year": 2020,
        "category": "数一",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设 X_{1}, X_{2}, , X_{100} 为来自总体 X 的简单随机样本，其中…"
      }
    ]
  },
  "MATH_PROB_STAT_01": {
    "syllabusId": "MATH_PROB_STAT_01",
    "totalCount": 2,
    "recent5YearsCount": 1,
    "years": [
      2023,
      2005
    ],
    "heatLevel": "常考重点",
    "topAngles": [
      "F 分布",
      "样本方差的分布",
      "概率论与数理统计真题",
      "二维随机变量与参数估计"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2023-09",
        "year": 2023,
        "category": "数一",
        "questionNumber": 9,
        "type": "choice",
        "brief": "设 X_1,X_2, ,X_n 为来自总体 N( _1, ^2) 的简单随机样本，Y_1,…"
      },
      {
        "id": "m1-05-14",
        "year": 2005,
        "category": "数一",
        "questionNumber": 14,
        "type": "blank",
        "brief": "设 X_{1}, X_{2}, , X_{n} (n 2) 为来自总体 N(0,1) 的简…"
      }
    ]
  },
  "MATH_PROB_VAR_01": {
    "syllabusId": "MATH_PROB_VAR_01",
    "totalCount": 15,
    "recent5YearsCount": 0,
    "years": [
      2018,
      2015,
      2014,
      2012,
      2011,
      2010,
      2008,
      2007,
      2006,
      2005,
      2004,
      2003
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "概率论与数理统计真题",
      "二维随机变量与参数估计",
      "随机变量及其分布",
      "数学期望与方差",
      "边缘分布和条件分布"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2018-07",
        "year": 2018,
        "category": "数一",
        "questionNumber": 7,
        "type": "choice",
        "brief": "设随机变量 X 的概率密度 f(x) 满足 f(1 + x) = f(1 - x) , 且…"
      },
      {
        "id": "m1-2015-22",
        "year": 2015,
        "category": "数一",
        "questionNumber": 22,
        "type": "analysis",
        "brief": "设随机变量 X 的概率密度为 f (x) = \\{ {array}{l l} 2 ^ {-…"
      },
      {
        "id": "m1-2014-22",
        "year": 2014,
        "category": "数一",
        "questionNumber": 22,
        "type": "analysis",
        "brief": "设随机变量 X 的概率分布为 P\\{X = 1\\} = P\\{X = 2\\} = {1}{…"
      },
      {
        "id": "m1-2012-22",
        "year": 2012,
        "category": "数一",
        "questionNumber": 22,
        "type": "analysis",
        "brief": "设二维离散型随机变量 (X,Y) 的概率分布为 <table><tr><td>X </td…"
      }
    ]
  },
  "MATH_PROB_VAR_02": {
    "syllabusId": "MATH_PROB_VAR_02",
    "totalCount": 32,
    "recent5YearsCount": 5,
    "years": [
      2025,
      2024,
      2023,
      2021,
      2020,
      2019,
      2017,
      2016,
      2015,
      2013,
      2012,
      2011,
      2010,
      2009,
      2008,
      2006,
      2003,
      1993
    ],
    "heatLevel": "必考高频",
    "topAngles": [
      "随机变量及其分布",
      "二维随机变量及其分布",
      "二项分布",
      "全概率公式",
      "独立性"
    ],
    "sampleQuestions": [
      {
        "id": "m1-2025-09",
        "year": 2025,
        "category": "数一",
        "questionNumber": 9,
        "type": "choice",
        "brief": "设 X_1,X_2, ,X_{20} 是来自总体 B(1,0.1) 的简单随机样本，令 T…"
      },
      {
        "id": "m1-2024-08",
        "year": 2024,
        "category": "数一",
        "questionNumber": 8,
        "type": "choice",
        "brief": "设随机变量 X 与 Y 相互独立，且 X 服从正态分布 N(0,2)，Y 服从正态分布 N…"
      },
      {
        "id": "m1-2023-16",
        "year": 2023,
        "category": "数一",
        "questionNumber": 16,
        "type": "blank",
        "brief": "设随机变量 X 与 Y 相互独立，且 X B (1, 13 )，Y B (2, 12 )，…"
      },
      {
        "id": "m1-2021-09",
        "year": 2021,
        "category": "数一",
        "questionNumber": 9,
        "type": "choice",
        "brief": "设 (X_1,Y_1),(X_2,Y_2), ,(X_n,Y_n) 为来自总体 N( _1…"
      }
    ]
  }
}

export function getSyllabusRealExamInsight(syllabusId: string): SyllabusRealExamInsight | undefined {
  if (!syllabusId) return undefined
  return REAL_EXAM_INSIGHTS_BY_SYLLABUS[syllabusId]
}
