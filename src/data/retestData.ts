export interface EnglishIntroTemplate {
  id: string
  title: string
  audience: string
  durationTip: string
  script: string
}

export interface RetestInterviewQuestion {
  id: string
  subject: '数据结构' | '操作系统' | '计算机组成' | '计算机网络' | '数据库与工程' | '英语口语'
  question: string
  englishPrompt?: string
  keyPoints: string[]
  followUpScripts: string[]
  pitfall: string
}

export const ENGLISH_INTRO_TEMPLATES: EnglishIntroTemplate[] = [
  {
    id: 'intro-academic',
    title: '学硕科研向（突出论文/竞赛/数理基础）',
    audience: '适合报考学硕、有课程设计或科研竞赛经历的考生',
    durationTip: '约 180 词 · 正常语速 90–110 秒',
    script: `Good morning/afternoon, dear professors. My name is [你的姓名], and I graduated from [本科院校] majoring in [本科专业]. It is a great honor to attend this interview.

During my undergraduate study, I built a solid foundation in mathematics and core computer science courses such as Data Structures, Operating Systems, and Computer Networks. Beyond coursework, I actively participated in [项目或竞赛名称], where I was responsible for [你的核心工作]. This experience trained my ability to locate bottlenecks, read English literature, and verify ideas with rigorous experiments.

I am deeply attracted to the strong research atmosphere at [目标院校], especially in [感兴趣方向]. If given the opportunity, I hope to devote myself to systematic research under your guidance. Thank you for your time.`,
  },
  {
    id: 'intro-engineering',
    title: '专硕工程实践向（突出项目落地/代码能力）',
    audience: '适合报考电子信息/计算机专硕、有开发或实习经验的考生',
    durationTip: '约 170 词 · 正常语速 90 秒',
    script: `Good morning, professors. I am [你的姓名] from [本科院校], majoring in [本科专业]. Thank you for giving me this opportunity to introduce myself.

In the past four years, I have focused heavily on combining theory with hands-on software engineering. In my recent project [项目或竞赛名称], I implemented [你的核心工作] and solved practical issues in performance and reliability. Through debugging real systems, I realized how vital Operating Systems and Computer Architecture are to writing high-quality code.

[目标院校] has an outstanding reputation for industry-oriented innovation in [感兴趣方向]. I look forward to sharpening my engineering skills and contributing to your lab's projects. Thank you very much.`,
  },
  {
    id: 'intro-cross',
    title: '跨考逆袭向（突出自学能力/自驱力/交叉优势）',
    audience: '适合跨专业考研、需要正面回应专业基础问题的考生',
    durationTip: '约 175 词 · 正常语速 95 秒',
    script: `Good morning, respected professors. My name is [你的姓名]. I earned my bachelor's degree in [本科专业] at [本科院校]. Although my undergraduate major was not Computer Science, my passion for computing drove me to systematically master all 408 core subjects during the past year.

To bridge theory and practice, I completed [项目或竞赛名称], where I independently handled [你的核心工作]. My previous background also equips me with [感兴趣方向] perspectives and strong self-learning resilience when facing unfamiliar problems.

I sincerely admire the academic excellence of [目标院校]. I am ready to work twice as hard to catch up and contribute to the research team. Thank you.`,
  },
]

export const RETEST_QUESTIONS: RetestInterviewQuestion[] = [
  {
    id: 'rt-ds-1',
    subject: '数据结构',
    question: '请对比红黑树与 AVL 树（平衡二叉树）的区别，工程中为什么常用红黑树？',
    keyPoints: [
      'AVL 要求任意节点左右子树高度差不超过 1，追求绝对平衡',
      '红黑树满足黑高平衡（最长路径不超过最短路径 2 倍），弱平衡',
      '插入删除时 AVL 旋转次数可能达 O(logn)，红黑树最多 2~3 次旋转',
      '读多写少用 AVL，频繁增删（如 Linux epoll/STL map）用红黑树',
    ],
    followUpScripts: [
      '那如果一个场景 99% 都是查询、极少插入，你还选红黑树吗？为什么？',
      'B+ 树和红黑树在内存查找与磁盘索引上各自有什么不可替代性？',
    ],
    pitfall: '不要只背红黑树 5 条性质，导师最想听“旋转代价与读写场景权衡”。',
  },
  {
    id: 'rt-ds-2',
    subject: '数据结构',
    question: '哈希表发生冲突有哪些解决方法？拉链法和开放定址法各适合什么场景？',
    keyPoints: [
      '开放定址法（线性探测/平方探测/再散列）与拉链法（链地址法）',
      '线性探测容易产生“二次聚集”，删除节点需要逻辑删除标记',
      '拉链法对装填因子容忍度高，支持动态扩容，Java HashMap 超过阈值转红黑树',
      'CPU 缓存局部性方面开放定址法连续内存更友好',
    ],
    followUpScripts: [
      'Java HashMap 为什么在链表长度超过 8 时转成红黑树，而不是一开始就用红黑树？',
      '当哈希表负载因子过高需要 rehash 时，如果表里有千万级数据导致卡顿怎么办？',
    ],
    pitfall: '回答删除操作时容易忽略开放定址法“不能直接置空，必须留删除标记”。',
  },
  {
    id: 'rt-os-1',
    subject: '操作系统',
    question: '进程和线程的本质区别是什么？为什么多线程上下文切换比多进程快？',
    keyPoints: [
      '进程是资源分配的基本单位，线程是 CPU 调度的基本单位',
      '同一进程内的线程共享虚拟地址空间（页表）、文件描述符和堆空间',
      '线程私有寄存器上下文和独立栈空间',
      '进程切换需要切换页表（CR3）并导致 TLB 快表失效，开销远大于线程切换',
    ],
    followUpScripts: [
      '既然线程切换快，为什么 Nginx 或 Chrome 浏览器仍然采用多进程架构？',
      '用户级线程和内核级线程有什么区别？Go 语言的协程属于哪一种？',
    ],
    pitfall: '必须点出“页表切换导致 TLB 失效/Cache 颠簸”这个底层硬核原因。',
  },
  {
    id: 'rt-os-2',
    subject: '操作系统',
    question: '什么是虚拟内存？缺页中断发生时操作系统具体做了哪几步？',
    keyPoints: [
      '基于局部性原理，允许作业部分装入内存即可运行，逻辑地址空间可大于物理内存',
      'CPU 访问页表发现有效位为 0 时触发缺页异常（内中断/故障，可恢复）',
      '保存现场 → 检查地址合法性 → 若无空闲帧则按 LRU/Clock 置换（脏页写回磁盘）',
      '从外存调入目标页 → 更新页表有效位和帧号 → 重新执行引起缺页的那条指令',
    ],
    followUpScripts: [
      '缺页中断和普通外设中断（如键盘中断）在返回指令地址上有什么区别？',
      '什么是“抖动（颠簸）”现象？工作集模型如何缓解抖动？',
    ],
    pitfall: '切记缺页中断返回后是“重新执行原指令”，而不是“执行下一条指令”。',
  },
  {
    id: 'rt-co-1',
    subject: '计算机组成',
    question: 'Cache 为什么能提高访存速度？组相联映射下主存地址是如何拆分的？',
    keyPoints: [
      '基于时间局部性和空间局部性，SRAM 速度远高于主存 DRAM',
      '主存地址拆分为：Tag（主存字块标记） + Index（Cache 组号） + Offset（块内偏移）',
      '直接映射冲突率高但硬件简单；全相联冲突最低但相联比较器成本高；组相联折中',
      'Cache 写策略：写直达（Write-Through）与写回法（Write-Back，需 Dirty 位）',
    ],
    followUpScripts: [
      '在多核 CPU 中，每个核都有私有 L1 Cache，如果同时修改同一地址会发生什么？如何保证一致？',
      '为什么增加 Cache 块大小一开始能降低缺失率，但块太大反而会让缺失率上升？',
    ],
    pitfall: '不要把“主存块大小”和“Cache 总容量”混为一谈，Offset 位数只由块大小决定。',
  },
  {
    id: 'rt-co-2',
    subject: '计算机组成',
    question: 'CPU 五级流水线有哪三种冒险？数据冒险（RAW）怎么用硬件和软件解决？',
    keyPoints: [
      '结构冒险（硬件资源冲突）、数据冒险（RAW 写后读等）、控制冒险（分支跳转）',
      '软件方案：编译器插入 NOP 空指令或指令重排调度',
      '硬件方案：Stall 气泡阻塞 + Forwarding 数据旁路（将 EX/MEM 结果直接转发给 ALU）',
      '注意 Load-Use 冒险即使有旁路仍至少需要 1 个时钟周期的停顿',
    ],
    followUpScripts: [
      '控制冒险中的分支预测失败会造成什么代价？现代 CPU 如何提高分支预测准确率？',
      '流水线级数是不是越深越好？为什么 Pentium 4 之后主流架构不无限加深流水线？',
    ],
    pitfall: '忘记“Load-Use 冒险即便开了旁路也躲不开 1 拍停顿”是复试高频追问点。',
  },
  {
    id: 'rt-cn-1',
    subject: '计算机网络',
    question: 'TCP 为什么需要三次握手而不是两次？四次挥手中 TIME_WAIT 为什么要等 2MSL？',
    keyPoints: [
      '三次握手防止已失效的旧连接请求报文突然到达服务器导致资源空耗（双方确认收发能力）',
      '两次握手无法让服务端确认“客户端的接收能力”和序号同步',
      'TIME_WAIT 等 2MSL：1）确保最后一个 ACK 能到达对端（若丢失对方会重传 FIN）；2）让本连接残留报文在网络中消逝',
    ],
    followUpScripts: [
      '如果服务端出现大量 CLOSE_WAIT 状态，通常是什么代码 Bug 导致的？',
      'SYN Flood 攻击利用了三次握手的什么弱点？操作系统怎么防御？',
    ],
    pitfall: '把 TIME_WAIT（主动关闭方）和 CLOSE_WAIT（被动关闭方）搞混。',
  },
  {
    id: 'rt-cn-2',
    subject: '计算机网络',
    question: '在浏览器输入一个 URL 到页面完全展示，全过程经过了哪些网络协议？',
    keyPoints: [
      'DNS 域名解析（本地缓存 → 递归/迭代查询 → UDP 53 端口）',
      'TCP 三次握手建立连接（若 HTTPS 则叠加 TLS 握手密钥协商）',
      '发送 HTTP/HTTPS GET 请求报文（经过 IP 路由、ARP 解析 MAC 地址、以太网帧封装）',
      '服务端返回响应状态码与 HTML → 浏览器解析渲染 → 四次挥手释放或 Keep-Alive 复用',
    ],
    followUpScripts: [
      '同一局域网内通过 IP 找 MAC 用的是什么协议？跨网段时目标 MAC 地址填谁的？',
      'HTTP/2 相比 HTTP/1.1 解决了什么核心性能问题？HTTP/3 为什么改用 QUIC（基于 UDP）？',
    ],
    pitfall: '跨网段转发时，IP 报文头中的源/目的 IP 不变，但每经过一跳路由器，帧头 MAC 地址都会变。',
  },
  {
    id: 'rt-db-1',
    subject: '数据库与工程',
    question: 'MySQL InnoDB 为什么默认使用 B+ 树而不是 B 树或哈希索引？',
    keyPoints: [
      'B+ 树非叶子节点不存完整记录只存索引键，单页扇出更大、树高更矮（3~4 层存千万数据）',
      '所有数据都在叶子节点，且叶子节点用双向链表相连，范围查询（BETWEEN / ORDER BY）极快',
      '哈希索引无法支持范围查询和最左前缀匹配',
    ],
    followUpScripts: [
      '什么是“回表”？如何利用覆盖索引避免回表？',
      '事务的四个隔离级别分别解决了哪些并发问题（脏读、不可重复读、幻读）？',
    ],
    pitfall: '一定要提“磁盘 I/O 次数与叶子节点双向链表范围扫描”这两大核心优势。',
  },
  {
    id: 'rt-en-1',
    subject: '英语口语',
    question: 'Why did you choose our university, and what is your plan for postgraduate study?',
    englishPrompt: 'Please answer in English (around 60–90 seconds).',
    keyPoints: [
      '肯定目标院校的学科实力、实验平台与导师研究方向',
      '第一年夯实科研文献阅读与工程底层，第二年聚焦论文实验/核心项目，第三年完善成果与毕业论文',
      '表达真诚、语速平稳、句式清晰胜过生僻大词',
    ],
    followUpScripts: [
      'Can you briefly introduce the most challenging project you did in college?',
      'What will you do if you encounter a failure in your research experiments?',
    ],
    pitfall: '避免只说“because your school is famous”，要结合具体专业方向和研究计划。',
  },
]
