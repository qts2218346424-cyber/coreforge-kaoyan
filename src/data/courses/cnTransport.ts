import type { Chapter } from './schema'

/**
 * 计算机网络 · 传输层（4 课时）
 * 对应 408 大纲「传输层」全部 5 个考点（cn.5.1 ~ cn.5.5），不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 * 例题与小测中的校验和、序号/确认号、RTO、拥塞窗口演变均已用脚本模拟核算。
 */

export const CN_TRANSPORT_CHAPTER: Chapter = {
  id: 'transport',
  title: '传输层',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'transport-udp',
      title: '传输层的功能、端口与 UDP',
      minutes: 15,
      goal: '说清传输层为谁服务、端口和套接字的作用，掌握 UDP 首部各字段和 UDP 校验和的计算方法。',
      syllabus: ['cn.5.1', 'cn.5.2'],
      examLink: {
        domain: 'cs_408',
        subject: '计算机网络',
        chapterAny: ['UDP'],
        quizKeyword: 'UDP',
      },
      steps: [
        {
          kind: 'explain',
          id: 'role',
          title: '传输层做什么',
          body: `网络层把分组从**一台主机**送到**另一台主机**；传输层再往前走一步，把数据交给主机里的**某个进程**。所以说：

- 网络层提供**主机到主机**的逻辑通信；
- 传输层提供**进程到进程**（端到端）的逻辑通信。

传输层的主要功能：

- **复用与分用**：发送方多个应用进程共用同一个传输层协议往下交；接收方按端口号把数据交给正确的进程；
- **差错检测**：对首部和数据都做检验（网络层的 IP 首部校验和只管首部）；
- 提供两种服务：**面向连接**的 TCP（可靠、有序）和**无连接**的 UDP（尽最大努力交付）。

路由器只用到网络层及以下，传输层只在**端系统**里运行。`,
          callout: { tone: 'tip', text: '传输层对上层屏蔽了下面网络的细节：底下即使是不可靠的 IP，TCP 也能向应用层提供可靠的字节流。' },
        },
        {
          kind: 'explain',
          id: 'port',
          title: '端口与套接字',
          body: `**端口号**是 16 位的，范围 $0 \\sim 65535$，只在本机有意义，用来标识应用进程。

| 类别 | 范围 | 用途 |
| --- | --- | --- |
| 熟知端口 | $0 \\sim 1023$ | 分配给常用服务器程序 |
| 登记端口 | $1024 \\sim 49151$ | 供未分配熟知端口的服务器程序登记使用 |
| 短暂端口 | $49152 \\sim 65535$ | 客户进程运行时临时选用 |

常考的熟知端口：

| 应用 | FTP 数据 / 控制 | TELNET | SMTP | DNS | TFTP | HTTP | POP3 | SNMP | HTTPS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 端口 | 20 / 21 | 23 | 25 | 53 | 69 | 80 | 110 | 161 | 443 |

**套接字** $=$（IP 地址 : 端口号）。一条 TCP 连接由两端的两个套接字唯一确定。`,
          callout: { tone: 'warn', text: 'DNS、TFTP、SNMP、DHCP 常用 UDP；FTP、TELNET、SMTP、HTTP、POP3 用 TCP。' },
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-port',
          title: '小测 · 端口与协议',
          question: '下列应用层协议与其使用的传输层协议、熟知端口号的对应，**错误**的是',
          options: ['SMTP — TCP — 25', 'DNS — UDP — 53', 'POP3 — TCP — 110', 'HTTP — UDP — 80'],
          answer: 3,
          explanation: 'HTTP 运行在 TCP 之上，熟知端口 80。其余三项都正确。',
        },
        {
          kind: 'explain',
          id: 'udp',
          title: 'UDP 的特点与首部',
          body: `UDP 只在 IP 之上加了端口和差错检测，特点是：

- **无连接**：发送前不建立连接，减少开销和时延；
- **尽最大努力交付**：不保证可靠，没有拥塞控制，网络拥塞时也不降低发送速率，适合实时应用；
- **面向报文**：应用层交下来的报文原样加首部交给 IP，不合并也不拆分，一次交付一个完整报文；
- **首部开销小**：只有 $8$ 字节；
- 支持一对一、一对多、多对一和多对多通信。

UDP 首部 4 个字段，每个 2 字节：**源端口、目的端口、长度、校验和**。其中"长度"是整个 UDP 数据报（首部 + 数据）的字节数，最小为 $8$。不需要回信时源端口可以全 0。`,
        },
        {
          kind: 'figure',
          id: 'udp-header',
          title: 'UDP 数据报结构',
          figure: { type: 'array', cells: ['源端口 16 位', '目的端口 16 位', '长度 16 位', '校验和 16 位', '数据部分'], highlight: [2, 3] },
          caption: '首部固定 8 字节。计算校验和时还要在前面临时加一个 12 字节的伪首部，伪首部既不发送也不计入长度。',
        },
        {
          kind: 'explain',
          id: 'checksum',
          title: 'UDP 校验和怎么算',
          body: `**发送方**：

1. 在 UDP 数据报前面临时加 **12 字节伪首部**：源 IP 地址（4B）、目的 IP 地址（4B）、全 0（1B）、协议号 17（1B）、UDP 长度（2B）；
2. 校验和字段先填 0；数据部分为奇数字节时末尾补一个全 0 字节（补的字节不发送）；
3. 把以上内容按 16 位一组做**反码求和**（最高位的进位要加回最低位），结果**取反**，填入校验和字段。

**接收方**：同样加伪首部，把包括校验和在内的所有 16 位字做反码求和。结果**全为 1** 表示没检测出差错，否则丢弃该数据报。

在 IPv4 中 UDP 校验和是可选的，校验和字段全 0 表示不校验。伪首部带上了 IP 地址，所以还能发现"交错了主机"的数据报。`,
          callout: { tone: 'warn', text: '反码求和：进位回卷到最低位再继续加；最后一步才取反。' },
        },
        {
          kind: 'example',
          id: 'ex-checksum',
          title: '例题 · 反码求和与取反',
          problem: '只考虑三个 16 位字 $\\texttt{6E1F}$、$\\texttt{A03C}$、$\\texttt{4B21}$（十六进制），求它们的反码和与校验和；再说明接收方如何验证。',
          steps: [
            '$\\texttt{6E1F} + \\texttt{A03C} = \\texttt{10E5B}$，最高位进位 $1$ 回卷：$\\texttt{0E5B} + 1 = \\texttt{0E5C}$。',
            '$\\texttt{0E5C} + \\texttt{4B21} = \\texttt{597D}$，无进位，反码和为 $\\texttt{597D}$。',
            '取反：$\\texttt{FFFF} - \\texttt{597D} = \\texttt{A682}$，这就是校验和。',
            '接收方把三个字和校验和一起反码求和：$\\texttt{597D} + \\texttt{A682} = \\texttt{FFFF}$，全 1，说明未检测到差错。',
          ],
          answer: '反码和 $\\texttt{597D}$，校验和 $\\texttt{A682}$。',
        },
        {
          kind: 'example',
          id: 'ex-header',
          title: '例题 · 读懂 UDP 首部',
          problem: '捕获到一个 UDP 首部（十六进制）：$\\texttt{04 3F 00 35 00 1C E2 17}$。求源端口、目的端口、数据部分长度，并判断这个数据报是客户发给服务器的还是服务器发给客户的。',
          steps: [
            '源端口 $\\texttt{043F} = 4\\times256 + 63 = 1087$；目的端口 $\\texttt{0035} = 53$。',
            '长度 $\\texttt{001C} = 28$ 字节，减去首部 $8$ 字节，数据部分 $20$ 字节。',
            '目的端口 53 是 DNS 服务器的熟知端口，源端口 1087 不是熟知端口，所以是**客户发往 DNS 服务器**的请求。',
          ],
          answer: '源端口 $1087$，目的端口 $53$，数据 $20$ 字节，客户 → DNS 服务器。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-checksum',
          title: '小测 · 算校验和',
          question: '只考虑两个 16 位字 $\\texttt{9A3C}$ 与 $\\texttt{8B21}$，它们的 UDP 校验和（十六进制，4 位）是多少？',
          accept: ['DAA1', '0xDAA1', 'daa1', '0xdaa1', 'DAA1H'],
          placeholder: '如 1A2B',
          explanation: '$\\texttt{9A3C} + \\texttt{8B21} = \\texttt{1255D}$，进位回卷得 $\\texttt{255E}$；取反 $\\texttt{FFFF} - \\texttt{255E} = \\texttt{DAA1}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '网络层：主机到主机；传输层：进程到进程，靠端口实现复用与分用。',
            '端口 16 位；熟知端口 $0\\sim1023$；套接字 = IP 地址 + 端口号。',
            'UDP：无连接、尽最大努力交付、面向报文、无拥塞控制，首部 8 字节（源端口、目的端口、长度、校验和）。',
            'UDP 校验和：加 12 字节伪首部（协议号 17），16 位反码求和后取反；接收方求和全 1 为正确。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'transport-tcp-connection',
      title: 'TCP 报文段与连接管理：三次握手、四次挥手',
      minutes: 17,
      goal: '认识 TCP 首部各字段，能写出三次握手与四次挥手中每个报文段的标志位、序号、确认号和双方状态。',
      syllabus: ['cn.5.3'],
      examLink: {
        domain: 'cs_408',
        subject: '计算机网络',
        chapterAny: ['连接管理', '连接建立', '连接释放', 'TCP 首部', 'TCP报文'],
        quizKeyword: 'TCP',
      },
      steps: [
        {
          kind: 'explain',
          id: 'feature',
          title: 'TCP 的特点',
          body: `- **面向连接**：通信前先建立连接，结束后释放连接；
- 每条连接只能是**点对点**的（一对一）；
- 提供**可靠交付**：无差错、不丢失、不重复、按序到达；
- **全双工**：双方都有发送缓存和接收缓存，可以同时发送；
- **面向字节流**：TCP 把应用交下来的数据看成无结构的字节流，自己决定每个报文段装多少字节。

TCP 传送的数据单元叫**报文段**。`,
          callout: { tone: 'warn', text: 'TCP 面向字节流，UDP 面向报文——对比题常考。' },
        },
        {
          kind: 'figure',
          id: 'tcp-header',
          title: 'TCP 首部（固定部分 20 字节）',
          figure: {
            type: 'array',
            cells: ['源端口 16', '目的端口 16', '序号 32', '确认号 32', '数据偏移 4', '保留 6', 'URG ACK PSH RST SYN FIN', '窗口 16', '校验和 16', '紧急指针 16', '选项（可变）'],
            highlight: [2, 3, 6, 7],
          },
          caption: '数据偏移即首部长度，以 4 字节为单位，所以首部长度为 $20 \\sim 60$ 字节。',
        },
        {
          kind: 'explain',
          id: 'fields',
          title: '首部中的关键字段',
          body: `- **序号 seq**：本报文段**数据第一个字节**的编号。TCP 给传送的每个字节都编号；
- **确认号 ack**：期望收到对方**下一个**报文段数据的第一个字节的序号。ack $= N$ 表示 $N-1$ 号及之前的字节都已正确收到（**累计确认**）；
- **数据偏移**：首部长度，单位 4 字节，如值为 $8$ 表示首部 $32$ 字节；
- 6 个控制位：**ACK**（为 1 时确认号才有效，连接建立后所有报文段都置 1）、**SYN**（建立连接）、**FIN**（释放连接）、**RST**（复位，连接出现严重差错时重建）、**PSH**（尽快交付应用进程）、**URG**（紧急数据，配合紧急指针）；
- **窗口**：发送本报文段一方的**接收窗口**，告诉对方"从确认号开始，我还能收多少字节"，用于流量控制；
- **校验和**：校验首部和数据，同样要加伪首部（协议号 6）；
- **选项**：最常见的是**最大报文段长度 MSS**，指数据部分的最大长度，不含首部。`,
        },
        {
          kind: 'explain',
          id: 'handshake',
          title: '三次握手建立连接',
          body: `设客户 A 主动打开，服务器 B 已处于 **LISTEN**（被动打开）。

| 次序 | 方向 | 控制位 | 序号 | 确认号 | 发送后状态 |
| --- | --- | --- | --- | --- | --- |
| ① | A → B | SYN = 1 | seq = $x$ | — | A：SYN-SENT |
| ② | B → A | SYN = 1，ACK = 1 | seq = $y$ | ack = $x+1$ | B：SYN-RCVD |
| ③ | A → B | ACK = 1 | seq = $x+1$ | ack = $y+1$ | A、B：ESTABLISHED |

- SYN 报文段**不能携带数据**，但**要消耗一个序号**；
- 第三次的 ACK 报文段可以携带数据；不携带数据时不消耗序号，A 下一个数据报文段的序号仍是 $x+1$；
- B 在收到第一个 SYN 时就分配了缓存和变量，所以攻击者大量发送 SYN 而不完成握手，会耗尽服务器资源（**SYN 洪泛攻击**）。

为什么要三次？防止已经失效的旧连接请求报文突然又到达 B，B 误以为是新连接而白白等待。`,
        },
        {
          kind: 'explain',
          id: 'teardown',
          title: '四次挥手释放连接',
          body: `设 A 先没有数据要发，主动关闭：

| 次序 | 方向 | 控制位 | 序号 | 确认号 | 发送后状态 |
| --- | --- | --- | --- | --- | --- |
| ① | A → B | FIN = 1，ACK = 1 | seq = $u$ | ack = $v$ | A：FIN-WAIT-1 |
| ② | B → A | ACK = 1 | seq = $v$ | ack = $u+1$ | B：CLOSE-WAIT；A 收到后进入 FIN-WAIT-2 |
| ③ | B → A | FIN = 1，ACK = 1 | seq = $w$ | ack = $u+1$ | B：LAST-ACK |
| ④ | A → B | ACK = 1 | seq = $u+1$ | ack = $w+1$ | A：TIME-WAIT，B 收到后 CLOSED |

- FIN 报文段即使不带数据也**消耗一个序号**；
- ② 之后连接处于**半关闭**：A 不再发数据，但 B 仍可向 A 发数据（所以 $w$ 可能大于 $v$）；
- A 发出最后的 ACK 后要等 **2MSL**（MSL 为报文段最长寿命）才进入 CLOSED。理由：一是保证最后的 ACK 丢失时，B 重传的 FIN 还能被 A 收到并重新确认；二是让本连接中所有旧报文段从网络中消失，不干扰下一个新连接。`,
          callout: { tone: 'tip', text: 'B 收到 A 的最后一个 ACK 就立即关闭，比 A 早；TIME-WAIT 只在主动关闭的一方出现。' },
        },
        {
          kind: 'example',
          id: 'ex-seq',
          title: '例题 · 跟踪一条连接的序号',
          problem: 'A 向 B 建立 TCP 连接，A 的初始序号 $x=1000$，B 的初始序号 $y=5000$。握手后 A 连续发送两个数据报文段，分别携带 $100$ B 和 $200$ B，B 都正确收到。随后 A 主动释放连接。求：① 第二次握手的确认号；② 两个数据报文段的序号；③ B 对第二个数据报文段的确认号；④ A 发出的 FIN 报文段的序号，以及 B 对它的确认号。',
          steps: [
            '① A 的 SYN 消耗序号 1000，B 期望下一个字节是 1001：第二次握手 ack $=1001$。',
            '② 第三次握手的 ACK 不带数据、不消耗序号，所以第一个数据段 seq $=1001$（字节 1001～1100），第二个 seq $=1101$（字节 1101～1300）。',
            '③ 两段都收到，期望下一个字节 1301：ack $=1301$。',
            '④ FIN 的序号接着数据往下编：seq $=1301$；FIN 消耗一个序号，所以 B 确认 ack $=1302$。',
          ],
          answer: '① $1001$；② $1001$、$1101$；③ $1301$；④ FIN 序号 $1301$，确认号 $1302$。',
        },
        {
          kind: 'example',
          id: 'ex-time',
          title: '例题 · 主动关闭方要等多久',
          problem: '主机 A 与 B 之间往返时延为 RTT。A 主动释放连接，B 收到 A 的 FIN 后立即确认，并且没有数据要发，紧接着发出自己的 FIN。问从 A 发出 FIN 到 A 进入 CLOSED 状态，至少经过多长时间？',
          steps: [
            'A 发 FIN，经 RTT/2 到达 B；B 立刻发出 ACK 和 FIN，再经 RTT/2 到达 A。所以 A 收到 B 的 FIN 时，已过去 1 个 RTT。',
            'A 立即发出最后的 ACK 并进入 TIME-WAIT，还要再等 2MSL。',
          ],
          answer: '至少 $\\text{RTT} + 2\\text{MSL}$。（B 进入 CLOSED 只需约 $1.5\\,\\text{RTT}$。）',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-handshake',
          title: '小测 · 握手报文段',
          question: '主机甲向主机乙发起 TCP 连接，第一次握手报文段的 seq $=2026$。乙同意建立连接，乙发回的报文段中，正确的是',
          options: [
            'SYN = 1，ACK = 1，ack = 2026',
            'SYN = 1，ACK = 1，ack = 2027',
            'SYN = 0，ACK = 1，ack = 2027',
            'SYN = 1，ACK = 0，ack = 2027',
          ],
          answer: 1,
          explanation: '第二次握手 SYN 与 ACK 都置 1；甲的 SYN 消耗了序号 2026，所以确认号是 2027。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-offset',
          title: '小测 · 首部长度',
          question: '某 TCP 报文段的"数据偏移"字段值为二进制 $1010$，该报文段首部长度是多少字节？',
          accept: ['40', '40B', '40字节', '40 字节'],
          placeholder: '填一个数',
          explanation: '$1010_2 = 10$，单位 4 字节，首部长度 $10\\times4 = 40$ 字节（其中选项 20 字节）。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            'TCP：面向连接、点对点、可靠、全双工、面向字节流；首部固定 20 字节，最长 60 字节。',
            'seq 是本段第一个数据字节的编号；ack 是期望收到的下一个字节编号（累计确认）。',
            '握手：SYN → SYN+ACK → ACK；SYN、FIN 各消耗一个序号，不带数据的纯 ACK 不消耗。',
            '挥手：FIN → ACK（半关闭）→ FIN → ACK；主动关闭方经 TIME-WAIT 等 2MSL 后关闭。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'transport-tcp-reliable',
      title: 'TCP 可靠传输与流量控制',
      minutes: 16,
      goal: '掌握 TCP 靠序号、累计确认、重传实现可靠传输，会算加权平均往返时间和超时重传时间，会用接收窗口分析流量控制。',
      syllabus: ['cn.5.4'],
      examLink: {
        domain: 'cs_408',
        subject: '计算机网络',
        chapterAll: ['TCP'],
        chapterAny: ['可靠传输', '滑动窗口', '流量'],
        quizKeyword: 'TCP',
      },
      steps: [
        {
          kind: 'explain',
          id: 'mechanism',
          title: 'TCP 怎样做到可靠',
          body: `IP 层只尽最大努力交付，TCP 在其上用这几样东西保证可靠：

- **校验**：检验首部和数据，出错的报文段直接丢弃（等发送方重传）；
- **序号**：按字节编号，接收方据此去掉重复、按序交付；
- **确认**：**累计确认**，只确认按序收到的最后一个字节的下一个。接收方可以**推迟确认**，也可以把确认**捎带**在自己发的数据里；
- **重传**：发送方为已发出、未确认的报文段设定时器，**超时重传**；另外，收到 **3 个冗余 ACK**（对同一序号的重复确认）就立即重传，不必等超时，这叫**快速重传**。

TCP 用**滑动窗口**组织发送：发送窗口内的字节可以连续发送而不必逐个等待确认，收到确认后窗口前沿向前滑动。`,
          callout: { tone: 'tip', text: '收到失序报文段时，接收方仍发出对"期望字节"的确认，这就是冗余 ACK 的来源。失序到达的数据通常先暂存在接收缓存里。' },
        },
        {
          kind: 'example',
          id: 'ex-loss',
          title: '例题 · 丢了中间一个报文段',
          problem: 'A 连续向 B 发送三个报文段：seq $=100$ 带 $50$ B，seq $=150$ 带 $80$ B，seq $=230$ 带 $70$ B。第二个报文段丢失，另两个正确到达，B 暂存失序数据。求 B 收到第一段、第三段后发出的确认号；A 超时重传第二段并被 B 正确收到后，B 的确认号是多少？',
          steps: [
            '第一段字节 100～149，按序到达，B 确认 ack $=150$。',
            '第三段（字节 230～299）失序到达，B 仍期望 150 号字节：确认号还是 $150$（一个冗余 ACK）。',
            '重传的第二段（字节 150～229）到达，与暂存的第三段接上，100～299 全部按序收到：ack $=300$。',
          ],
          answer: '依次为 $150$、$150$、$300$。',
        },
        {
          kind: 'explain',
          id: 'rto',
          title: '超时重传时间怎么定',
          body: `重传时间太短会引起不必要的重传，太长又让网络空闲。TCP 根据测得的往返时间动态计算：

加权平均往返时间：
$$\\text{RTT}_S \\leftarrow (1-\\alpha)\\,\\text{RTT}_S + \\alpha\\cdot\\text{新的 RTT 样本}, \\quad \\alpha = \\tfrac18$$

RTT 的偏差的加权平均：
$$\\text{RTT}_D \\leftarrow (1-\\beta)\\,\\text{RTT}_D + \\beta\\,\\big|\\text{RTT}_S - \\text{新的 RTT 样本}\\big|, \\quad \\beta = \\tfrac14$$

超时重传时间：
$$\\text{RTO} = \\text{RTT}_S + 4\\,\\text{RTT}_D$$

报文段若被重传过，就分不清收到的确认是对哪一次发送的，因此**不用它的往返时间作样本**；每重传一次，把 RTO 增大（通常翻倍）。`,
          callout: { tone: 'warn', text: '更新 $\\text{RTT}_D$ 时用的是**更新前**的 $\\text{RTT}_S$；题目只问 $\\text{RTT}_S$ 时只用第一个式子。' },
        },
        {
          kind: 'example',
          id: 'ex-rto',
          title: '例题 · 计算 RTO',
          problem: '当前 $\\text{RTT}_S = 30\\text{ ms}$，$\\text{RTT}_D = 4\\text{ ms}$。新测得一个往返时间样本 $38\\text{ ms}$（未重传）。按 $\\alpha=1/8$、$\\beta=1/4$ 更新后，$\\text{RTT}_S$、$\\text{RTT}_D$ 和 RTO 各是多少？',
          steps: [
            '$\\text{RTT}_D = \\tfrac34\\times4 + \\tfrac14\\times|30-38| = 3 + 2 = 5\\text{ ms}$。',
            '$\\text{RTT}_S = \\tfrac78\\times30 + \\tfrac18\\times38 = 26.25 + 4.75 = 31\\text{ ms}$。',
            '$\\text{RTO} = 31 + 4\\times5 = 51\\text{ ms}$。',
          ],
          answer: '$\\text{RTT}_S = 31\\text{ ms}$，$\\text{RTT}_D = 5\\text{ ms}$，$\\text{RTO} = 51\\text{ ms}$。',
        },
        {
          kind: 'explain',
          id: 'flow',
          title: '流量控制：别把接收方淹没',
          body: `**流量控制**是让发送方的速率匹配**接收方**的读取速率，靠的是接收方在每个确认里通告的**接收窗口 rwnd**（首部的"窗口"字段）。

- 发送方在收到 ack $=N$、窗口 $=W$ 后，最多还能发送序号 $N \\sim N+W-1$ 的字节（已发未确认的也算在内）；
- 接收缓存满了就通告 **rwnd = 0**，发送方暂停发送；
- 此时发送方启动**持续计时器**，到时就发一个**零窗口探测报文段**（只带 1 字节数据），对方的确认里会给出当前窗口值。这样，即使"窗口变大"的通知丢失，双方也不会互相死等。

实际的发送窗口还要考虑网络拥塞：

$$\\text{发送窗口} = \\min(\\text{rwnd}, \\text{cwnd})$$

cwnd 是下一课的拥塞窗口。`,
        },
        {
          kind: 'example',
          id: 'ex-window',
          title: '例题 · 能发哪些字节',
          problem: 'A 收到 B 的确认报文段：ack $=2001$，窗口字段 $=3000$。此时 A 的拥塞窗口为 $2000$ B，且 2001 号之后的字节都还没发送。A 现在最多能发送哪些字节？如果拥塞窗口变为 $4000$ B 呢？',
          steps: [
            '发送窗口 $= \\min(3000, 2000) = 2000$ B，从确认号 2001 开始：可发 2001～4000 号字节。',
            '拥塞窗口为 4000 B 时，发送窗口 $= \\min(3000, 4000) = 3000$ B：可发 2001～5000 号字节，此时受接收方限制。',
          ],
          answer: '2001～4000；拥塞窗口为 4000 B 时为 2001～5000。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-dupack',
          title: '小测 · 快速重传',
          question: '关于 TCP 的重传机制，下列说法正确的是',
          options: [
            '接收方收到失序报文段时直接丢弃且不发确认',
            '发送方收到 3 个对同一序号的冗余 ACK 后，不等计时器超时就重传相应报文段',
            '被重传过的报文段的往返时间也应计入 $\\text{RTT}_S$',
            '接收窗口为 0 时，发送方要等到连接释放才能继续发送',
          ],
          answer: 1,
          explanation: '这是快速重传。失序报文段会引起冗余确认；重传报文段的 RTT 样本不用；窗口为 0 时靠持续计时器和零窗口探测恢复发送。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-ack',
          title: '小测 · 确认号',
          question: '主机甲发给乙的报文段 seq $=200$，携带 $300$ B 数据。若此前的数据乙都已按序收到，乙正确收到该段后发出的确认号是多少？',
          accept: ['500', 'ack=500'],
          placeholder: '填一个数',
          explanation: '该段数据字节为 200～499，乙期望下一个字节 500，所以 ack $=500$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '可靠传输四件套：校验、序号、累计确认、重传（超时重传 + 3 个冗余 ACK 快速重传）。',
            '$\\text{RTT}_S$ 取 $\\alpha=1/8$ 加权平均，$\\text{RTO}=\\text{RTT}_S+4\\,\\text{RTT}_D$；重传过的报文段不作样本。',
            '流量控制靠接收方通告的 rwnd；rwnd 为 0 时用持续计时器发零窗口探测。',
            '发送窗口 $=\\min(\\text{rwnd}, \\text{cwnd})$，从确认号开始计算可发送的字节范围。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'transport-tcp-congestion',
      title: 'TCP 拥塞控制：慢开始、拥塞避免、快重传、快恢复',
      minutes: 17,
      goal: '掌握四种拥塞控制算法中拥塞窗口和门限的变化规则，能逐个 RTT 推出拥塞窗口的演变。',
      syllabus: ['cn.5.5'],
      examLink: {
        domain: 'cs_408',
        subject: '计算机网络',
        chapterAny: ['拥塞控制'],
        quizKeyword: '拥塞',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '拥塞控制与流量控制',
          body: `**拥塞**：对网络资源的需求超过了可用资源，结果吞吐量反而下降。

| | 流量控制 | 拥塞控制 |
| --- | --- | --- |
| 关注对象 | 某一对发送方与接收方（点对点） | 整个网络的负载（全局） |
| 依据 | 接收方通告的 rwnd | 发送方自己估计的 cwnd |

发送方维护两个变量：

- **拥塞窗口 cwnd**：根据网络拥塞程度动态变化；
- **慢开始门限 ssthresh**：决定 cwnd 用哪种方式增长。

发送窗口 $=\\min(\\text{rwnd}, \\text{cwnd})$。发送方判断网络拥塞的依据是：**超时**（较严重），或收到 **3 个冗余 ACK**（个别报文段丢失，网络未必严重拥塞）。

下面讨论时，cwnd 以最大报文段 MSS 为单位，并假设接收窗口足够大、每轮（一个 RTT）把窗口内的报文段全部发完。`,
        },
        {
          kind: 'explain',
          id: 'ss-ca',
          title: '慢开始与拥塞避免',
          body: `**慢开始**：刚开始 cwnd $=1$。每收到一个对新报文段的确认，cwnd 加 1，于是每经过一个 RTT，cwnd **翻倍**：$1, 2, 4, 8, \\dots$（"慢"是指起点低，增长其实是指数级的）。

**拥塞避免**：当 cwnd 达到 ssthresh 后，每经过一个 RTT，cwnd 只**加 1**，线性增长（加法增大）。

- cwnd $<$ ssthresh：用慢开始；
- cwnd $\\ge$ ssthresh：用拥塞避免。

**出现超时**时：

$$\\text{ssthresh} = \\max\\left(\\frac{\\text{cwnd}}{2},\\ 2\\right), \\qquad \\text{cwnd} = 1$$

然后重新执行慢开始。`,
          callout: { tone: 'warn', text: '慢开始翻倍时若会越过门限，一般让 cwnd 增长到门限值为止，然后改为拥塞避免；具体以题目设定为准。' },
        },
        {
          kind: 'explain',
          id: 'fr',
          title: '快重传与快恢复',
          body: `**快重传**：接收方收到失序报文段后立即发出重复确认；发送方一旦收到 **3 个冗余 ACK**，就立即重传对方尚未收到的报文段，不等重传计时器超时。

**快恢复**：既然还能连续收到确认，说明网络没有严重拥塞，就不必退回慢开始：

$$\\text{ssthresh} = \\frac{\\text{cwnd}}{2}, \\qquad \\text{cwnd} = \\text{ssthresh}$$

然后直接执行**拥塞避免**（每 RTT 加 1）。

这样，拥塞避免阶段 cwnd 线性加 1，快恢复时减半，合称**加法增大、乘法减小（AIMD）**。`,
          callout: { tone: 'tip', text: '口诀：超时 → 门限减半、窗口归 1、慢开始；3 个冗余 ACK → 门限减半、窗口等于新门限、拥塞避免。' },
        },
        {
          kind: 'figure',
          id: 'trace',
          title: 'cwnd 演变示意（初始 ssthresh = 4）',
          figure: { type: 'array', cells: ['1', '2', '4', '5', '6', '7', '8', '1', '2', '4', '5', '6', '7', '8', '4', '5', '6'], highlight: [6, 13, 14], indexBase: 1 },
          caption: '格子下方是第几轮传输，格中是该轮的 cwnd。第 7 轮（cwnd = 8）超时：ssthresh 变为 4，cwnd 回到 1 重新慢开始；第 14 轮（cwnd = 8）收到 3 个冗余 ACK：ssthresh = 4，第 15 轮 cwnd = 4 并进入拥塞避免。',
        },
        {
          kind: 'example',
          id: 'ex-timeout',
          title: '例题 · 超时之后的窗口',
          problem: 'TCP 的 MSS 为 $1\\text{ KB}$，接收窗口足够大。拥塞窗口为 $32\\text{ KB}$ 时发生超时。此后连续 6 个 RTT 内的传输都成功（每轮发出的报文段都及时得到确认），这些报文段均得到确认后，拥塞窗口是多少？',
          steps: [
            '超时：ssthresh $= 32/2 = 16\\text{ KB}$，cwnd $=1\\text{ KB}$，开始慢开始。',
            '慢开始，每个 RTT 翻倍：第 1 轮后 2，第 2 轮后 4，第 3 轮后 8，第 4 轮后 16（达到门限）。',
            '进入拥塞避免，每个 RTT 加 1：第 5 轮后 17，第 6 轮后 18。',
          ],
          answer: '$18\\text{ KB}$。',
        },
        {
          kind: 'example',
          id: 'ex-rwnd',
          title: '例题 · 接收窗口也会卡住',
          problem: 'MSS 为 $1\\text{ KB}$，ssthresh $=16\\text{ KB}$，cwnd 从 $1\\text{ KB}$ 开始慢开始；接收方通告的窗口始终为 $10\\text{ KB}$，不发生拥塞。第几轮传输时 A 第一次能一次发出 $10\\text{ KB}$？',
          steps: [
            '各轮 cwnd：$1, 2, 4, 8, 16, \\dots$（KB）。',
            '发送窗口 $= \\min(\\text{rwnd}, \\text{cwnd})$：$1, 2, 4, 8, 10, \\dots$。',
            '第 5 轮时发送窗口首次达到 10 KB，即经过 4 个 RTT 之后。',
          ],
          answer: '第 5 轮（经过 4 个 RTT 后），此后发送窗口受接收窗口限制，保持 $10\\text{ KB}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-3dup',
          title: '小测 · 收到 3 个冗余 ACK',
          question: '采用快重传和快恢复的 TCP 发送方，cwnd $=20$ 个 MSS 时收到 3 个冗余 ACK。此后 ssthresh 与 cwnd 分别为',
          options: ['10，1', '10，10', '20，10', '10，20'],
          answer: 1,
          explanation: '快恢复：ssthresh $=20/2=10$，cwnd $=$ ssthresh $=10$，然后执行拥塞避免。若是超时，cwnd 才回到 1。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-cwnd',
          title: '小测 · 推算窗口',
          question: '采用快恢复的 TCP，cwnd $=18$ 个 MSS 时收到 3 个冗余 ACK。之后连续 3 个 RTT 的传输全部成功，此时 cwnd 是多少个 MSS？',
          accept: ['12', '12MSS', '12 个 MSS', '12个MSS'],
          placeholder: '填一个数',
          explanation: 'ssthresh $=9$，cwnd $=9$，进入拥塞避免：$9 \\to 10 \\to 11 \\to 12$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '流量控制看 rwnd（接收方），拥塞控制看 cwnd（网络）；发送窗口取两者较小值。',
            '慢开始：cwnd 从 1 起每 RTT 翻倍，到 ssthresh 改为拥塞避免：每 RTT 加 1。',
            '超时：ssthresh $=$ cwnd/2，cwnd $=1$，重新慢开始。',
            '3 个冗余 ACK：快重传立即重发；快恢复令 ssthresh $=$ cwnd/2、cwnd $=$ ssthresh，进入拥塞避免。',
            '推算题逐轮列表：标出每轮 cwnd、当前门限和所处阶段，最不容易出错。',
          ],
        },
      ],
    },
  ],
}
