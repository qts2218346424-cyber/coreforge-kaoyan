import fs from 'fs'
import path from 'path'
import type { Request } from 'express'
import { config, isLocalOpenSourceMode } from '../context.js'
import { getUserVaultDir, ensureUserSandboxSync } from './user-sandbox.js'
import { writeFileAtomic } from '../utils/security.js'
import { buildCs408Flashcards, CS408_FLASHCARD_SEED_VERSION } from '../data/cs408Flashcards.js'
import { buildMathFlashcards, MATH_FLASHCARD_SEED_VERSION } from '../data/mathFlashcards.js'
import { buildPoliticsFlashcards, POLITICS_FLASHCARD_SEED_VERSION } from '../data/politicsFlashcards.js'

export interface FlashcardItem {
  id: string
  title: string
  domain: 'cs_408' | 'math' | 'politics'
  subject: string
  chapter?: string
  front: string
  back: string
  mnemonic?: string
  pitfall?: string
  isForgotten: boolean
  difficulty: 'easy' | 'medium' | 'hard'
  tags: string[]
  repetition: number
  intervalDays: number
  easinessFactor: number
  reviewCount: number
  masteryLevel: number
  lastReviewedAt?: string
  nextReviewAt?: string
  createdAt: string
  updatedAt: string
  sourceNotePath?: string
  sourceLine?: number
  sourceSyntax?: 'qa' | 'cloze'
  inlineKey?: string
}

// 408 核心学科预置高频易忘经典闪卡
export const INITIAL_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-cs408-coa-01',
    title: 'Cache 三种映射方式与主存地址切分',
    domain: 'cs_408',
    subject: '计算机组成原理',
    chapter: '存储系统',
    front: '直接映射、全相联映射和组相联映射的主存地址是如何划分的？它们的块冲突率和硬件查找代价如何比较？',
    back: `### 1. 主存地址切分机制
- **直接映射**：\`主存标记 (Tag) + Cache行号 (Index) + 块内地址 (Offset)\`
  - 关系：主存块号 $j$ 映射到 Cache 行号 $i = j \\pmod M$。
- **全相联映射**：\`主存标记 (Tag) + 块内地址 (Offset)\`
  - 关系：可装入 Cache 任意空闲行，查找需要相联存储器按内容并发比对全部 Tag。
- **组相联映射 (r路)**：\`主存标记 (Tag) + 组号 (Set Index) + 块内地址 (Offset)\`
  - 关系：组号 $q = j \\pmod Q$。每组有 $r$ 个 Cache 行。组间直接映射，组内全相联。

### 2. 核心性能对比
- **块冲突率**：直接映射（最高，易抖动） > 组相联映射 > 全相联映射（最低）；
- **硬件成本与查表速度**：全相联（最贵最慢） > 组相联 > 直接映射（最便宜最快）。`,
    mnemonic: '💡 记忆口诀：直接最快最易撞，全相最灵查最忙，组相折中兼二美，组间直接组内全。',
    pitfall: '⚠️ 考研大题计算陷阱：组相联计算时，“组数”等于 Cache 总行数除以每组路数，千万不要把路数当作组数！',
    isForgotten: true,
    difficulty: 'hard',
    tags: ['408高频', 'Cache计算', '计组必背'],
    repetition: 0,
    intervalDays: 1,
    easinessFactor: 2.3,
    reviewCount: 0,
    masteryLevel: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'fc-cs408-os-01',
    title: '死锁的四个必要条件与处理策略',
    domain: 'cs_408',
    subject: '操作系统',
    chapter: '死锁',
    front: '产生死锁的四个必要条件是什么？预防死锁、避免死锁、死锁检测与解除的核心区别是什么？',
    back: `### 1. 死锁产生的四个必要条件
1. **互斥条件**：资源在一段时间内只能为一个进程独占；
2. **不剥夺条件**：进程所获资源在未使用完前不能被强行剥夺；
3. **请求和保持条件**：进程已占有至少一个资源，又提出新资源请求且因等待而保持现有资源不放；
4. **循环等待条件**：存在进程-资源的循环等待链（$P_0$ 等 $P_1$, $P_1$ 等 $P_0$）。

### 2. 解决策略分层
- **死锁预防**：破坏 4 个必要条件之一（如静态预先分配破坏请求保持、顺序资源分配法破坏循环等待）。策略严格，资源利用率低；
- **死锁避免**：在动态分配前进行安全性检测（**银行家算法**），确保系统处于**安全状态**（存在安全序列）；
- **死锁检测与解除**：允许发生死锁，定期用**资源分配图化简法**检测死锁，并通过资源剥夺、撤销进程等手段解除。`,
    mnemonic: '💡 记忆口诀：互斥不剥求保持，循环等待锁必死；预防先破四条件，避免银行保安全。',
    pitfall: '⚠️ 易混淆辨析：系统处于“不安全状态”不一定会发生死锁，但发生死锁时系统一定处于不安全状态！',
    isForgotten: true,
    difficulty: 'medium',
    tags: ['408高频', '操作系统核心', '银行家算法'],
    repetition: 0,
    intervalDays: 1,
    easinessFactor: 2.4,
    reviewCount: 0,
    masteryLevel: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'fc-cs408-ds-01',
    title: '平衡二叉树 (AVL) 四种失衡旋转机制',
    domain: 'cs_408',
    subject: '数据结构',
    chapter: '树与二叉树',
    front: 'AVL 树在插入节点后导致失衡，LL、RR、LR、RL 四种失衡情况分别如何单旋或双旋调整？旋转后各节点的相对顺序有何规律？',
    back: `### 1. 最小不平衡子树四种旋转
- **LL 旋转 (右单旋)**：
  - 失衡根节点 $A$ 的左子节点 $B$ 的左子树插入新节点导致失衡。
  - 调整：$B$ 节点提升为新根，$A$ 变为 $B$ 的右孩子，$B$ 原右子树挂到 $A$ 的左边。
- **RR 旋转 (左单旋)**：
  - 失衡根节点 $A$ 的右子节点 $B$ 的右子树插入导致失衡。
  - 调整：$B$ 提升为新根，$A$ 变为 $B$ 的左孩子，$B$ 原左子树挂到 $A$ 的右边。
- **LR 旋转 (先左后右双旋)**：
  - 在 $A$ 的左孩子 $B$ 的右子树插入导致失衡。
  - 调整：先对 $B$ 进行左旋，再对 $A$ 进行右旋，原孙子节点 $C$ 成为新根。
- **RL 旋转 (先右后左双旋)**：
  - 在 $A$ 的右孩子 $B$ 的左子树插入导致失衡。
  - 调整：先对 $B$ 进行右旋，再对 $A$ 进行左旋，$C$ 成为新根。

### 2. 不变性定理
旋转前后，**中序遍历序列严格保持单调递增**，二叉排序树性质永不改变！`,
    mnemonic: '💡 记忆口诀：左左右旋，右右左旋；左右先左后右，右左先右后左；中间节点拔高做新根！',
    pitfall: '⚠️ 易错点：双旋时，最终做新根的永远是插入路径上“失衡节点的孙子节点”，而不是儿子节点！',
    isForgotten: true,
    difficulty: 'hard',
    tags: ['408必背', 'AVL树', '二叉树旋转'],
    repetition: 0,
    intervalDays: 1,
    easinessFactor: 2.2,
    reviewCount: 0,
    masteryLevel: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'fc-cs408-net-01',
    title: 'TCP 四次挥手状态机与 TIME_WAIT 2MSL',
    domain: 'cs_408',
    subject: '计算机网络',
    chapter: '传输层',
    front: 'TCP 连接释放四次挥手的具体报文标志（FIN/ACK）和状态转移？为什么客户端在最后必须等待 2MSL 时间才进入 CLOSED？',
    back: `### 1. 四次挥手时序
1. 客户端发送 \`FIN=1, seq=u\` $\\to$ 进入 \`FIN-WAIT-1\`；
2. 服务端回复 \`ACK=1, seq=v, ack=u+1\` $\\to$ 服务端进入 \`CLOSE-WAIT\`，客户端收到后进入 \`FIN-WAIT-2\`（半关闭状态）；
3. 服务端数据发送完毕后，发送 \`FIN=1, ACK=1, seq=w, ack=u+1\` $\\to$ 服务端进入 \`LAST-ACK\`；
4. 客户端回复 \`ACK=1, seq=u+1, ack=w+1\` $\\to$ 客户端进入 \`TIME-WAIT\`，等待 2MSL 后转为 \`CLOSED\`；服务端收到 ACK 后立即进入 \`CLOSED\`。

### 2. 必须等待 2MSL (最大报文生存时间) 的两大根因
1. **保证最后的 ACK 能够到达服务端**：若客户端最后一个 ACK 丢失，服务端会重传 FIN。等待 2MSL 可以保证客户端在收到重传的 FIN 时能再次重发 ACK；
2. **防止“已失效连接请求报文段”出现在本连接中**：等待 2MSL 使得本连接持续时间内所产生的所有报文段都从网络中消失，避免干扰下一次新建立的相同端口连接。`,
    mnemonic: '💡 记忆口诀：一发FIN二回ACK，半关之后再发FIN；四次挥手末等2MSL，防丢确认清残余。',
    pitfall: '⚠️ 易错点：只有**主动关闭连接方**才会进入 TIME_WAIT 状态！被动关闭方在收到最后 ACK 后直接 CLOSED。',
    isForgotten: true,
    difficulty: 'medium',
    tags: ['408高频', '网络协议', 'TCP状态机'],
    repetition: 0,
    intervalDays: 1,
    easinessFactor: 2.5,
    reviewCount: 0,
    masteryLevel: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'fc-cs408-os-02',
    title: '虚拟内存地址转换全流程与 TLB / PageTable / Cache',
    domain: 'cs_408',
    subject: '操作系统',
    chapter: '内存管理',
    front: 'CPU 给出逻辑地址后，访问 TLB（快表）、PageTable（页表）、Cache（高速缓存）和主存的完整时序与判断分支是什么？',
    back: `### 1. 查找顺序核心法则
\`CPU 逻辑地址\` $\\to$ \`查 TLB (快表)\` $\\to$ \`查 PageTable (慢表)\` $\\to$ \`物理地址生成\` $\\to$ \`查 Cache\` $\\to$ \`访问主存\`

### 2. 关键判断分支与制约关系
- **TLB 命中 $\\implies$ 页表必定命中**（因为 TLB 是页表在硬件高速缓存中的子集）；
- **页表未命中 $\\implies$ 触发“缺页异常”**，必须由操作系统从外存调页入主存，此时 TLB 必然未命中；
- **TLB 命中与 Cache 命中相互独立**：TLB 缓存的是“虚页号到实页号的映射”，Cache 缓存的是“主存块数据”，TLB 命中不保证 Cache 命中！
- **缺页中断处理完成后**：重新执行刚才引发缺页的那条机器指令！`,
    mnemonic: '💡 记忆口诀：先虚后实，先快后慢；TLB命中页必在，缺页调盘再重执；Cache装数据，TLB装地址。',
    pitfall: '⚠️ 经典陷阱：缺页中断属于“内部异常（故障 Fault）”，处理完后返回当前发生异常的指令重新执行，而不是下一条指令！',
    isForgotten: true,
    difficulty: 'hard',
    tags: ['408大题', '虚拟内存', 'TLB与Cache'],
    repetition: 0,
    intervalDays: 1,
    easinessFactor: 2.1,
    reviewCount: 0,
    masteryLevel: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'fc-cs408-net-02',
    title: 'TCP 拥塞控制四种算法与阈值变化',
    domain: 'cs_408',
    subject: '计算机网络',
    chapter: '传输层',
    front: '慢开始、拥塞避免、快重传、快恢复四个阶段中，拥塞窗口 (cwnd) 和慢开始门限 (ssthresh) 是如何动态调整的？收到 3 个重复 ACK 和超时重传的处理有何区别？',
    back: `### 1. 阶段演化规律
1. **慢开始 (Slow Start)**：$cwnd < ssthresh$，每收到一个对新报文段的确认，$cwnd$ 增加 1 个 MSS（即每经过一个传输轮次 RTT，$cwnd$ 大约翻倍，呈指数级增长）；
2. **拥塞避免 (Congestion Avoidance)**：$cwnd \\ge ssthresh$，每个 RTT 周期内 cwnd 仅增加 1 MSS（加法增大，线性增长）；
3. **网络拥塞 (超时 Timeout)**：
   - $ssthresh = \\max(cwnd / 2, 2)$；
   - $cwnd = 1$；
   - 重新进入慢开始阶段！
4. **快重传与快恢复 (收到 3 个 Duplicate ACK)**：
   - 收到连续 3 个冗余 ACK，立即重传丢失的报文段；
   - $ssthresh = cwnd / 2$；
   - $cwnd = ssthresh$（或 $ssthresh + 3$）；
   - 直接进入**拥塞避免**，而不回退到 1！`,
    mnemonic: '💡 记忆口诀：超时断崖跌到一，门限折半重起步；三冗重传不用慌，门限减半快恢复。',
    pitfall: '⚠️ 考研大题计算陷阱：注意横坐标是“传输轮次（RTT）”还是接收端确认的报文数，超时重传门限折半后向下取整还是向上取整。',
    isForgotten: true,
    difficulty: 'medium',
    tags: ['408统考大题', '拥塞控制', '计网计算'],
    repetition: 0,
    intervalDays: 1,
    easinessFactor: 2.3,
    reviewCount: 0,
    masteryLevel: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
]

function cloneInitialFlashcards(): FlashcardItem[] {
  return INITIAL_FLASHCARDS.map(card => ({ ...card, tags: [...card.tags] }))
}

/**
 * 解析当前请求所属的独立闪卡存储根目录（与公共讲义完全解耦）：
 * - 单机免登模式或主管理员 (admin / local-master) 使用主库路径 (config.vaultPath)
 * - 其余每位已登录用户均强制映射到各自独立的个人沙箱目录，绝不与其他用户或公共讲义冲突
 */
export function resolveFlashcardVaultDir(req?: Request): string {
  if (!req) {
    return config.vaultPath
  }
  if (isLocalOpenSourceMode() && !req.user) {
    return config.vaultPath
  }
  if (req.user?.role === 'admin' && (req.user.username === 'admin' || req.user.id === 'local-master')) {
    return config.vaultPath
  }
  if (req.user?.id) {
    const userVault = getUserVaultDir(req.user.id)
    if (!fs.existsSync(userVault)) {
      ensureUserSandboxSync(req.user.id, req.user.username || '研学者')
    }
    return userVault
  }
  const guestVault = getUserVaultDir('guest')
  if (!fs.existsSync(guestVault)) {
    ensureUserSandboxSync('guest', '访客同学')
  }
  return guestVault
}

export function getFlashcardsFilePath(vaultDir: string): string {
  const quizDir = path.resolve(vaultDir, '做题记录')
  if (!fs.existsSync(quizDir)) {
    fs.mkdirSync(quizDir, { recursive: true })
  }
  return path.join(quizDir, 'flashcards.json')
}

export function saveFlashcardsForVault(vaultDir: string, cards: FlashcardItem[]): void {
  const p = getFlashcardsFilePath(vaultDir)
  writeFileAtomic(p, JSON.stringify(cards, null, 2))
}

function loadBaseFlashcards(vaultDir: string): FlashcardItem[] {
  try {
    const p = getFlashcardsFilePath(vaultDir)
    if (!fs.existsSync(p)) {
      const initial = cloneInitialFlashcards()
      saveFlashcardsForVault(vaultDir, initial)
      return initial
    }
    const raw = fs.readFileSync(p, 'utf8')
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      // 若文件存在但为非空数组则直接返回；若为空数组且已有删除记录则保留空数组，否则初始化
      if (parsed.length > 0) return parsed
      const seedPath = path.join(path.dirname(p), 'flashcards-seeded.json')
      if (fs.existsSync(seedPath)) return []
    }
    const initial = cloneInitialFlashcards()
    saveFlashcardsForVault(vaultDir, initial)
    return initial
  } catch {
    return cloneInitialFlashcards()
  }
}

const SEED_CONTENT_REVISION = 1
const SEED_CONTENT_FIX_IDS: string[] = [
  'fc-cs408-net-02',
  'fc-math-handout-03',
  'fc-math-handout-06',
  'fc-math-handout-11',
]

/**
 * 增量播种全科（408 / 考研数学 / 考研政治与马原）预置闪卡到指定用户空间：
 * 只要官方种子卡尚未进入该用户卡库且未被该用户主动删除，则自动补充注入；
 * 当 SEED_CONTENT_REVISION 递增时，同步刷新 SEED_CONTENT_FIX_IDS 中已修正卡片的内容字段，
 * 已有卡片的学习进度和复习状态（SM-2 艾宾浩斯）完整保留，绝不覆盖。
 */
export function loadFlashcardsForVault(vaultDir: string): FlashcardItem[] {
  const cards = loadBaseFlashcards(vaultDir)
  try {
    const seedPath = path.join(path.dirname(getFlashcardsFilePath(vaultDir)), 'flashcards-seeded.json')
    let deletedIds: string[] = []
    let prevRevision = 0
    if (fs.existsSync(seedPath)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(seedPath, 'utf8'))
        if (Array.isArray(parsed?.deletedIds)) deletedIds = parsed.deletedIds
        if (typeof parsed?.contentRevision === 'number') prevRevision = parsed.contentRevision
      } catch {}
    }
    const deletedSet = new Set(deletedIds)
    const existing = new Set(cards.map(c => c?.id).filter(Boolean))
    const allSeedCards: FlashcardItem[] = [
      ...cloneInitialFlashcards(),
      ...buildCs408Flashcards(),
      ...buildMathFlashcards(),
      ...buildPoliticsFlashcards(),
    ].filter((c): c is FlashcardItem => Boolean(c && typeof c === 'object' && typeof c.id === 'string' && c.id.trim()))

    const needRevisionFix = prevRevision < SEED_CONTENT_REVISION
    const missing = allSeedCards.filter(c => c && c.id && !existing.has(c.id) && !deletedSet.has(c.id))
    if (missing.length === 0 && !needRevisionFix) return cards

    let updatedCards = cards
    if (needRevisionFix) {
      const fixSet = new Set(SEED_CONTENT_FIX_IDS)
      const seedMap = new Map(allSeedCards.map(c => [c.id, c]))
      const nowIso = new Date().toISOString()
      updatedCards = cards.map(c => {
        if (!c?.id || !fixSet.has(c.id)) return c
        const seed = seedMap.get(c.id)
        if (!seed) return c
        return {
          ...c,
          title: seed.title,
          front: seed.front,
          back: seed.back,
          mnemonic: seed.mnemonic,
          pitfall: seed.pitfall,
          chapter: seed.chapter,
          tags: [...seed.tags],
          difficulty: seed.difficulty,
          updatedAt: nowIso,
        }
      })
    }

    const merged = [...updatedCards, ...missing]
    saveFlashcardsForVault(vaultDir, merged)
    writeFileAtomic(
      seedPath,
      JSON.stringify(
        {
          version: {
            cs408: CS408_FLASHCARD_SEED_VERSION,
            math: MATH_FLASHCARD_SEED_VERSION,
            politics: POLITICS_FLASHCARD_SEED_VERSION,
          },
          contentRevision: SEED_CONTENT_REVISION,
          totalCount: merged.length,
          deletedIds: [...deletedSet],
          updatedAt: new Date().toISOString(),
        },
        null,
        2
      )
    )
    return merged
  } catch (err) {
    console.error('Failed to seed flashcards:', err)
    return cards
  }
}

export function markFlashcardDeleted(vaultDir: string, id: string): void {
  try {
    const seedPath = path.join(path.dirname(getFlashcardsFilePath(vaultDir)), 'flashcards-seeded.json')
    let parsed: any = { deletedIds: [] }
    if (fs.existsSync(seedPath)) {
      try {
        parsed = JSON.parse(fs.readFileSync(seedPath, 'utf8')) || { deletedIds: [] }
      } catch {}
    }
    const delList: string[] = Array.isArray(parsed?.deletedIds) ? parsed.deletedIds : []
    if (!delList.includes(id)) {
      delList.push(id)
      parsed.deletedIds = delList
      parsed.updatedAt = new Date().toISOString()
      writeFileAtomic(seedPath, JSON.stringify(parsed, null, 2))
    }
  } catch {}
}
