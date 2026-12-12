import type { Chapter } from './schema'

/**
 * 试点章节：数据结构 · 线性表（4 课时）
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 * 文本支持 Markdown + KaTeX；在模板字符串中 LaTeX 反斜杠需写成 \\，行内代码的反引号写成 \`。
 */

const SQLIST_DEF = `#define MaxSize 50          // 静态分配的最大长度

typedef struct {
    ElemType data[MaxSize];  // 存放元素的数组
    int length;              // 当前长度
} SqList;

/* 动态分配：容量可在运行时扩充 */
typedef struct {
    ElemType *data;          // 指向动态分配的数组
    int maxSize, length;
} SeqList;
// 初始化：L.data = (ElemType *)malloc(sizeof(ElemType) * InitSize);`

const SQLIST_INSERT = `// 在顺序表 L 的第 i 个位置（位序，1 ≤ i ≤ length+1）插入 e
bool ListInsert(SqList &L, int i, ElemType e) {
    if (i < 1 || i > L.length + 1) return false;  // 位置不合法
    if (L.length >= MaxSize) return false;         // 表已满
    for (int j = L.length; j >= i; j--)            // 从表尾开始，第 i 个及之后的元素后移一格
        L.data[j] = L.data[j - 1];
    L.data[i - 1] = e;                             // 位序 i 对应下标 i-1
    L.length++;
    return true;
}`

const LNODE_DEF = `typedef struct LNode {
    ElemType data;           // 数据域
    struct LNode *next;      // 指针域：指向后继结点
} LNode, *LinkList;          // LinkList 强调「一个链表」，LNode * 强调「一个结点」`

const HEAD_INSERT = `// 头插法建立带头结点的单链表：每个新结点都插在头结点之后
LinkList HeadInsert(LinkList &L, ElemType a[], int n) {
    L = (LNode *)malloc(sizeof(LNode));
    L->next = NULL;                     // 空表
    for (int k = 0; k < n; k++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[k];
        s->next = L->next;              // ① 新结点指向原来的第一个结点
        L->next = s;                    // ② 头结点指向新结点
    }
    return L;
}`

const KTH_FROM_END = `// 返回带头结点单链表中倒数第 k 个结点，不存在时返回 NULL
LNode *KthFromEnd(LinkList L, int k) {
    LNode *fast = L->next, *slow = L->next;
    for (int c = 0; c < k; c++) {       // fast 先走 k 步
        if (fast == NULL) return NULL;  // 表长不足 k
        fast = fast->next;
    }
    while (fast != NULL) {              // 两指针同步前进
        fast = fast->next;
        slow = slow->next;
    }
    return slow;
}`

const DNODE_INSERT = `typedef struct DNode {
    ElemType data;
    struct DNode *prior, *next;   // 前驱指针、后继指针
} DNode, *DLinkList;

// 在 p 所指结点之后插入 s 所指结点
s->next = p->next;                    // ① s 的后继 = p 原来的后继
if (p->next != NULL)
    p->next->prior = s;               // ② 原后继的前驱改为 s（p 为尾结点时跳过）
s->prior = p;                         // ③ s 的前驱 = p
p->next = s;                          // ④ 最后才改 p->next`

export const DS_LINEAR_LIST_CHAPTER: Chapter = {
  id: 'linear-list',
  title: '线性表',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'definition',
      title: '线性表的定义与基本操作',
      minutes: 12,
      goal: '分清「逻辑结构」和「存储结构」，掌握线性表的基本操作与合法位置。',
      syllabus: ['ds.2.1'],
      examLink: {
        domain: 'cs_408',
        subject: '数据结构',
        chapterAll: ['线性表'],
        quizKeyword: '线性表',
      },
      steps: [
        {
          kind: 'explain',
          id: 'what',
          title: '什么是线性表',
          body: `**线性表**是由 $n\\,(n\\ge 0)$ 个**相同类型**的数据元素组成的**有限序列**，记作

$$L = (a_1, a_2, \\dots, a_i, \\dots, a_n)$$

- $n$ 叫做表长；$n = 0$ 时是**空表**。
- $a_1$ 是表头元素，$a_n$ 是表尾元素。
- 除 $a_1$ 外，每个元素有且仅有一个**直接前驱**；除 $a_n$ 外，每个元素有且仅有一个**直接后继**。`,
          callout: {
            tone: 'warn',
            text: '位序 $i$ 从 1 开始数，而 C 语言数组下标从 0 开始。写代码时「第 $i$ 个元素」对应 \`data[i-1]\`，这是最常见的差一错误。',
          },
        },
        {
          kind: 'figure',
          id: 'picture',
          title: '一前一后，首尾例外',
          figure: { type: 'array', cells: ['a₁', 'a₂', 'a₃', '…', 'aₙ'], highlight: [2], indexBase: 1 },
          caption: '以 $a_3$ 为例：它的直接前驱是 $a_2$，直接后继是 $a_4$。$a_1$ 没有前驱，$a_n$ 没有后继。',
        },
        {
          kind: 'explain',
          id: 'logic-vs-storage',
          title: '逻辑结构 ≠ 存储结构',
          body: `线性表描述的是元素之间「一个接一个」的**逻辑关系**，它本身不规定数据怎么放进内存。

把它落到内存里有两种基本做法：

| 存储方式 | 实现 | 相邻元素在内存中 |
| --- | --- | --- |
| 顺序存储 | 顺序表（数组） | 物理位置也相邻 |
| 链式存储 | 链表（结点 + 指针） | 不要求相邻，靠指针连接 |

所以「顺序表」「链表」是**存储结构**，而「线性表」是**逻辑结构**。选择题常在这里设坑。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-concept',
          title: '小测 · 概念辨析',
          question: '下列关于线性表的叙述中，正确的是',
          options: [
            '线性表中每个元素都有一个直接前驱和一个直接后继',
            '线性表可以是空表',
            '线性表中的元素必须按值递增排列',
            '顺序表和链表是线性表的两种不同逻辑结构',
          ],
          answer: 1,
          explanation: '$n=0$ 时就是空表，B 正确。A 忽略了表头无前驱、表尾无后继；C 混淆了线性表与「有序表」；D 中顺序表和链表是两种**存储结构**，逻辑结构都是线性结构。',
        },
        {
          kind: 'figure',
          id: 'adt',
          title: '基本操作一览',
          figure: {
            type: 'code',
            lang: 'c',
            code: `InitList(&L);            // 构造空表
Length(L);               // 返回表长
LocateElem(L, e);        // 按值查找：返回第一个等于 e 的元素的位序
GetElem(L, i);           // 按位查找：返回第 i 个元素
ListInsert(&L, i, e);    // 在第 i 个位置插入 e
ListDelete(&L, i, &e);   // 删除第 i 个元素，用 e 带回其值
Empty(L);  PrintList(L);  DestroyList(&L);`,
          },
          caption: '参数前的 \`&\` 表示 C++ 引用：函数会修改 $L$ 或 $e$ 本身。考试代码题允许使用这种写法。',
        },
        {
          kind: 'example',
          id: 'ex-trace',
          title: '例题 · 跟踪操作结果',
          problem: '设 $L = (3, 8, 5, 9)$，依次执行 `ListInsert(L, 2, 7)`、`ListDelete(L, 4, e)`、`GetElem(L, 3)`。求最终的 $L$、$e$ 以及 GetElem 的返回值。',
          steps: [
            '在第 2 个位置插入 7：原第 2 个及之后的元素都后移一位，$L = (3, 7, 8, 5, 9)$。',
            '删除第 4 个元素：当前第 4 个是 5，删除后 $L = (3, 7, 8, 9)$，$e = 5$。',
            '取第 3 个元素：按位序数，$(3, 7, \\mathbf{8}, 9)$，返回 8。',
          ],
          answer: '$L = (3, 7, 8, 9)$，$e = 5$，GetElem 返回 $8$。注意每一步都基于**上一步之后**的表。',
        },
        {
          kind: 'example',
          id: 'ex-range',
          title: '例题 · 合法位置有几个',
          problem: '表长为 $n$ 的线性表，`ListInsert(L, i, e)` 与 `ListDelete(L, i, e)` 中 $i$ 的合法取值范围分别是什么？',
          steps: [
            '插入：新元素可以放在第 1 个元素之前，也可以放在第 $n$ 个元素之后（追加到表尾），共有 $n+1$ 个「空隙」。',
            '因此插入时 $1 \\le i \\le n+1$。',
            '删除：只能删除已经存在的元素，所以 $1 \\le i \\le n$。',
          ],
          answer: '插入 $1 \\le i \\le n+1$（$n+1$ 个位置）；删除 $1 \\le i \\le n$（$n$ 个位置）。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-count',
          title: '小测 · 数一数',
          question: '表长为 5 的线性表执行插入操作时，位置 $i$ 共有多少个合法取值？（填一个整数）',
          accept: ['6', '6个'],
          placeholder: '例如 4',
          explanation: '插入位置范围是 $1 \\le i \\le n+1$，$n = 5$ 时共 $6$ 个。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '线性表 = 相同类型元素的**有限序列**，可以为空。',
            '首元素无前驱、尾元素无后继，其余元素前驱后继各一个。',
            '线性表是逻辑结构；顺序表、链表是它的两种存储结构。',
            '插入位置 $1 \\le i \\le n+1$，删除位置 $1 \\le i \\le n$；位序从 1 开始。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'sequential',
      title: '顺序表：随机存取与插删代价',
      minutes: 15,
      goal: '会用地址公式，能写出顺序表插入，并推出平均移动次数。',
      syllabus: ['ds.2.2.1'],
      examLink: {
        domain: 'cs_408',
        subject: '数据结构',
        chapterAll: ['线性表'],
        chapterAny: ['顺序', '数组'],
        quizKeyword: '顺序表',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '顺序表：逻辑相邻 = 物理相邻',
          body: `用一段**地址连续**的存储单元依次存放线性表的元素，就得到顺序表。

若每个元素占 $d$ 个存储单元，第 1 个元素的地址为 $\\mathrm{LOC}(a_1)$，则

$$\\mathrm{LOC}(a_i) = \\mathrm{LOC}(a_1) + (i-1)\\cdot d$$

给出 $i$ 就能直接算出地址，所以访问第 $i$ 个元素只需 $O(1)$，这叫**随机存取**。`,
        },
        {
          kind: 'figure',
          id: 'struct',
          title: '类型定义',
          figure: { type: 'code', lang: 'c', code: SQLIST_DEF },
          caption: '静态分配时数组大小固定；动态分配时数组空间满了可以申请更大的空间再整体复制过去，但它**仍然是顺序存储**，依旧随机存取。',
        },
        {
          kind: 'example',
          id: 'ex-address',
          title: '例题 · 地址计算',
          problem: '顺序表中第 1 个元素的存储地址为 $1000$，每个元素占 $4$ 个字节。求第 $10$ 个元素的地址；若改用下标从 0 开始的 `data[]` 表示，它是哪个下标？',
          steps: [
            '套公式：$\\mathrm{LOC}(a_{10}) = 1000 + (10-1)\\times 4$。',
            '计算得 $1000 + 36 = 1036$。',
            '位序 10 对应下标 $10 - 1 = 9$，即 `data[9]`。',
          ],
          answer: '地址为 $1036$，对应 `data[9]`。',
        },
        {
          kind: 'figure',
          id: 'insert-pic',
          title: '插入时发生了什么',
          figure: { type: 'array', cells: ['a₁', 'a₂', 'x', 'a₃', 'a₄', 'a₅', 'a₆'], highlight: [2], indexBase: 1 },
          caption: '在第 3 个位置插入 $x$：原来的 $a_3 \\sim a_6$ 必须各向后挪一格，把位置腾出来。',
        },
        {
          kind: 'figure',
          id: 'insert-code',
          title: '插入的实现',
          figure: { type: 'code', lang: 'c', code: SQLIST_INSERT },
          body: '后移必须**从表尾往前**做；如果从前往后挪，前面的元素会把后面的覆盖掉。删除则相反：把第 $i+1$ 个及之后的元素**从前往后**依次前移。',
        },
        {
          kind: 'example',
          id: 'ex-average',
          title: '例题 · 平均移动次数',
          problem: '表长为 $n$ 的顺序表，在每个合法位置插入的概率相等。求插入一个元素平均需要移动多少个元素；删除呢？',
          steps: [
            '在第 $i$ 个位置插入，需要移动第 $i \\sim n$ 个元素，共 $n - i + 1$ 个。合法位置有 $n+1$ 个，每个概率 $\\dfrac{1}{n+1}$。',
            '$E_{\\text{ins}} = \\dfrac{1}{n+1}\\sum_{i=1}^{n+1}(n-i+1) = \\dfrac{1}{n+1}\\cdot\\dfrac{n(n+1)}{2} = \\dfrac{n}{2}$。',
            '删除第 $i$ 个元素，需要移动第 $i+1 \\sim n$ 个，共 $n - i$ 个；合法位置 $n$ 个，概率各 $\\dfrac{1}{n}$。',
            '$E_{\\text{del}} = \\dfrac{1}{n}\\sum_{i=1}^{n}(n-i) = \\dfrac{1}{n}\\cdot\\dfrac{(n-1)n}{2} = \\dfrac{n-1}{2}$。',
          ],
          answer: '插入平均移动 $\\dfrac{n}{2}$ 个，删除平均移动 $\\dfrac{n-1}{2}$ 个，时间复杂度都是 $O(n)$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-move',
          title: '小测 · 移动几个',
          question: '在表长为 $n$ 的顺序表的第 $i$ 个位置（$1 \\le i \\le n+1$）插入一个新元素，需要向后移动的元素个数为',
          options: ['$n - i$', '$n - i + 1$', '$n - i - 1$', '$i$'],
          answer: 1,
          explanation: '第 $i$ 到第 $n$ 个元素都要后移，共 $n - i + 1$ 个。可以用边界验证：$i = n+1$（追加到表尾）时移动 0 个，代入 B 正好为 0。',
        },
        {
          kind: 'explain',
          id: 'pros-cons',
          title: '按值查找与优缺点',
          body: `**按值查找** \`LocateElem\` 只能从头逐个比较。若查找成功且每个元素被查概率相等，平均比较 $\\dfrac{n+1}{2}$ 次，时间复杂度 $O(n)$。

| 优点 | 缺点 |
| --- | --- |
| 随机存取，按位访问 $O(1)$ | 插入、删除平均要移动约一半元素 |
| 不需要额外指针，存储密度为 1 | 需要预先分配连续空间，扩容代价大 |`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-o1',
          title: '小测 · 哪个是常数时间',
          question: '对表长为 $n$ 的顺序表，下列操作中时间复杂度为 $O(1)$ 的是',
          options: ['查找值为 $x$ 的元素', '访问第 $i$ 个元素', '在第 1 个位置插入元素', '删除第 1 个元素'],
          answer: 1,
          explanation: '按位访问可以直接用地址公式定位，$O(1)$。按值查找要逐个比较；在表头插入或删除要移动其余全部元素，都是 $O(n)$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$\\mathrm{LOC}(a_i) = \\mathrm{LOC}(a_1) + (i-1)d$，按位访问 $O(1)$（随机存取）。',
            '插入移动 $n-i+1$ 个，平均 $\\dfrac{n}{2}$；删除移动 $n-i$ 个，平均 $\\dfrac{n-1}{2}$。',
            '插入时从后往前挪，删除时从前往后挪。',
            '优点是存取快、存储密度高；缺点是插删慢、空间要预分配。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'singly-linked',
      title: '单链表：头结点、插删与建表',
      minutes: 18,
      goal: '理解头结点的作用，写对插入/删除的指针顺序，会用双指针解题。',
      syllabus: ['ds.2.2.2', 'ds.2.3'],
      examLink: {
        domain: 'cs_408',
        subject: '数据结构',
        chapterAll: ['线性表'],
        chapterAny: ['单链表', '-链表', '（链表）', '链式存储', '链表算法'],
        quizKeyword: '单链表',
      },
      steps: [
        {
          kind: 'explain',
          id: 'node',
          title: '结点 = 数据 + 指针',
          body: `链表不要求元素在内存中相邻，每个**结点**除了存数据，还用一个指针记住后继在哪里。

代价是：想找第 $i$ 个元素，只能从头顺着指针走 $i$ 步，**不能随机存取**，按位查找是 $O(n)$。`,
        },
        {
          kind: 'figure',
          id: 'def',
          title: '类型定义',
          figure: { type: 'code', lang: 'c', code: LNODE_DEF },
        },
        {
          kind: 'figure',
          id: 'head',
          title: '头指针与头结点',
          figure: { type: 'linked', nodes: ['头', 'a₁', 'a₂', 'a₃'], headNode: true, pointers: { 0: 'L' } },
          body: `- **头指针** $L$：指向链表的第一个结点，链表总用它来标识。
- **头结点**：在 $a_1$ 前面额外放的一个结点，数据域可以不存东西。

有了头结点，在第 1 个位置插入、删除和在其他位置写法完全一样；空表与非空表的处理也统一。带头结点的单链表判空条件是 \`L->next == NULL\`。`,
        },
        {
          kind: 'explain',
          id: 'insert',
          title: '插入：先连后断',
          body: `要在第 $i$ 个位置插入结点 $s$：先从头走到第 $i-1$ 个结点 $p$，再执行

\`\`\`c
s->next = p->next;   // ① s 先接上 p 原来的后继
p->next = s;         // ② 再让 p 指向 s
\`\`\`

两句**不能交换**：若先执行 ②，$p$ 原来的后继地址就丢了。找 $p$ 要 $O(n)$；如果已经拿到 $p$，插入本身只要 $O(1)$。`,
          callout: {
            tone: 'tip',
            text: '要在 $p$ **之前**插入 $s$ 却不知道前驱？可以先把 $s$ 插到 $p$ 之后，再交换两者的数据域，效果等同前插，仍是 $O(1)$。',
          },
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-order',
          title: '小测 · 指针顺序',
          question: '在单链表中 $p$ 所指结点之后插入 $s$ 所指结点，正确的语句序列是',
          options: [
            '`p->next = s; s->next = p->next;`',
            '`s->next = p->next; p->next = s;`',
            '`p->next = s->next; s->next = p;`',
            '`s->next = p; p->next = s;`',
          ],
          answer: 1,
          explanation: 'B 先让 $s$ 接住 $p$ 的原后继，再让 $p$ 指向 $s$。A 先改了 `p->next`，第二句里 `p->next` 已经是 $s$ 自己，结果 $s$ 指向自身，原后继丢失。',
        },
        {
          kind: 'explain',
          id: 'delete',
          title: '删除：绕过去再释放',
          body: `删除第 $i$ 个结点，同样先找到它的前驱 $p$：

\`\`\`c
LNode *q = p->next;  // q 是要删的结点
p->next = q->next;   // 让 p 绕过 q
free(q);             // 释放空间
\`\`\`

如果只给了要删除的结点 $p$ 本身（且它不是尾结点），可以把后继的值复制到 $p$，再删掉后继，也是 $O(1)$。`,
        },
        {
          kind: 'example',
          id: 'ex-build',
          title: '例题 · 头插法与尾插法',
          problem: '依次读入 $1, 2, 3, 4$，分别用头插法和尾插法建立带头结点的单链表，从 $a_1$ 开始输出各是什么序列？',
          steps: [
            '头插法：每个新结点都插在头结点之后、原第一个结点之前。读入 1 后为 (1)，读入 2 后为 (2, 1)，读入 3 后为 (3, 2, 1)……',
            '所以头插法得到 $(4, 3, 2, 1)$，与输入**相反**。这一特性常用于「链表逆置」。\n\n```c\n' + HEAD_INSERT + '\n```',
            '尾插法：用一个尾指针 $r$ 始终指向表尾，新结点接在 $r$ 之后，再让 $r$ 后移。读入顺序就是链表顺序。',
            '尾插法得到 $(1, 2, 3, 4)$。最后别忘了 `r->next = NULL`。',
          ],
          answer: '头插法 $(4,3,2,1)$，逆序；尾插法 $(1,2,3,4)$，同序。两者建表都是 $O(n)$。',
        },
        {
          kind: 'example',
          id: 'ex-kth',
          title: '例题 · 倒数第 k 个结点',
          problem: '给定带头结点的单链表 $L$ 和正整数 $k$，只扫描链表一趟，找出倒数第 $k$ 个结点。要求说明思路并给出代码。',
          steps: [
            '设两个指针 fast、slow，都从第一个数据结点出发。',
            '让 fast 先走 $k$ 步。若中途 fast 变为空，说明表长不足 $k$，查找失败。',
            '之后 fast、slow 同步前进，两者始终相距 $k$ 个结点。当 fast 走到空时，slow 恰好落在倒数第 $k$ 个结点上。',
            '```c\n' + KTH_FROM_END + '\n```',
          ],
          answer: '「快慢指针、保持间距 $k$」，一趟扫描，时间 $O(n)$，空间 $O(1)$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-empty',
          title: '小测 · 判空条件',
          question: '带头结点的单链表 $L$ 为空的判定条件是什么？请写出 C 表达式。',
          accept: ['L->next==NULL', 'L->next==null', 'NULL==L->next', '!L->next', 'L->next==0'],
          placeholder: '如 L->xxx == ...',
          explanation: '空表时只剩头结点，它没有后继：`L->next == NULL`。不带头结点时判空条件才是 `L == NULL`。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '单链表不能随机存取，按位、按值查找都是 $O(n)$。',
            '头结点让首位置插删与空表处理统一；带头结点判空：`L->next == NULL`。',
            '插入「先连后断」：`s->next = p->next; p->next = s;`',
            '头插法逆序、尾插法同序；双指针可一趟找到倒数第 $k$ 个结点。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'variants',
      title: '双链表、循环链表与选型',
      minutes: 16,
      goal: '写对双链表插删，记住各种链表的判空条件，会按操作需求选择存储结构。',
      syllabus: ['ds.2.2.2', 'ds.2.3'],
      examLink: {
        domain: 'cs_408',
        subject: '数据结构',
        chapterAll: ['线性表'],
        chapterAny: ['双向链表', '循环链表'],
        quizKeyword: '双链表',
      },
      steps: [
        {
          kind: 'explain',
          id: 'why',
          title: '为什么需要双链表',
          body: `单链表只能往后走：拿到结点 $p$，想找它的前驱就得从头再扫一遍，$O(n)$。

**双链表**的每个结点多一个 \`prior\` 指针指向前驱，用一点额外空间换来「能往回走」。`,
        },
        {
          kind: 'figure',
          id: 'dlist',
          title: '双链表示意',
          figure: { type: 'linked', nodes: ['头', 'a₁', 'a₂', 'a₃'], headNode: true, doubly: true, highlight: [2], pointers: { 2: 'p' } },
          caption: '每个结点都能直接到达前驱和后继。',
        },
        {
          kind: 'figure',
          id: 'dinsert',
          title: '双链表的插入',
          figure: { type: 'code', lang: 'c', code: DNODE_INSERT },
          body: '原则与单链表一样：在 `p->next` 被改写之前，先把所有用到「原后继」的指针改好。删除 $p$ 的后继 $q$：`p->next = q->next; if (q->next) q->next->prior = p; free(q);`',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-last',
          title: '小测 · 哪一步必须最后做',
          question: '在双链表中 $p$ 所指结点（非尾结点）之后插入 $s$，下列语句中**必须放在最后**执行的是',
          options: ['`s->next = p->next;`', '`p->next->prior = s;`', '`s->prior = p;`', '`p->next = s;`'],
          answer: 3,
          explanation: 'A、B 都要通过 `p->next` 找到原后继。一旦先执行 D，`p->next` 就变成了 $s$，原后继再也找不到。',
        },
        {
          kind: 'explain',
          id: 'circular',
          title: '循环链表',
          body: `把尾结点的指针改为指回头结点，就得到**循环链表**。

- 循环单链表判空：\`L->next == L\`。
- 若只设**尾指针** $r$：表头是 \`r->next->next\`（\`r->next\` 为头结点），在表头或表尾插入都只要 $O(1)$。
- 循环双链表判空：\`L->next == L\` 且 \`L->prior == L\`；尾结点可由 \`L->prior\` 直接拿到。

**静态链表**则是用数组模拟链表：每个元素存数据和「下一个元素的下标」（游标），以 $-1$ 表示结束。插删不必移动元素，但仍要预先分配空间，也不能随机存取。`,
        },
        {
          kind: 'figure',
          id: 'clist',
          title: '循环单链表示意',
          figure: { type: 'linked', nodes: ['头', 'a₁', 'a₂', 'a₃'], headNode: true, circular: true, pointers: { 3: 'r' } },
          caption: '尾结点 $a_3$ 指回头结点；只保存尾指针 $r$ 时，头尾都能 $O(1)$ 到达。',
        },
        {
          kind: 'example',
          id: 'ex-choose',
          title: '例题 · 选哪种存储结构',
          problem: '某线性表最常用的操作是「在最后一个元素之后插入一个元素」和「删除第一个元素」。下列存储方式中最节省时间的是：① 只有头指针的单链表；② 只有头指针的循环单链表；③ 只有尾指针的循环单链表；④ 顺序表。',
          steps: [
            '① 删除第一个元素 $O(1)$，但要在表尾插入，必须从头走到尾，$O(n)$。',
            '② 循环并没有帮上忙：只有头指针时，找尾结点同样要 $O(n)$。',
            '③ 尾指针 $r$ 直接给出表尾，插入 $O(1)$；不带头结点时 `r->next` 就是第一个元素（带头结点时是 `r->next->next`），删除第一个元素也 $O(1)$。',
            '④ 表尾插入 $O(1)$，但删除第一个元素要把其余元素全部前移，$O(n)$。',
          ],
          answer: '选 ③：只有尾指针的循环单链表，两种操作都是 $O(1)$。',
        },
        {
          kind: 'example',
          id: 'ex-delete-self',
          title: '例题 · 删除结点自身',
          problem: '$p$ 指向双链表中的某个结点（既不是第一个也不是最后一个数据结点）。写出删除 $p$ 自身的语句。',
          steps: [
            '让 $p$ 的前驱跳过 $p$：`p->prior->next = p->next;`',
            '让 $p$ 的后继往回指向 $p$ 的前驱：`p->next->prior = p->prior;`',
            '两条链都绕开 $p$ 之后再释放：`free(p);`',
          ],
          answer: '`p->prior->next = p->next; p->next->prior = p->prior; free(p);` 前两句顺序可以互换，因为都没有改写 $p$ 自己的指针。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-circular-empty',
          title: '小测 · 循环链表判空',
          question: '带头结点的循环单链表 $L$ 为空的条件是',
          options: ['`L == NULL`', '`L->next == NULL`', '`L->next == L`', '`L->prior == L`'],
          answer: 2,
          explanation: '循环链表中没有指针为 NULL 的结点；空表时头结点的 next 指回它自己。D 是循环**双**链表的条件之一，单链表没有 prior 指针。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本章小结：顺序表 vs 链表',
          points: [
            '双链表插入：改 `p->next` 放最后；删除时注意尾结点的空指针判断。',
            '判空：单链表 `L->next == NULL`，循环单链表 `L->next == L`。',
            '只有尾指针的循环单链表，头尾操作都是 $O(1)$。',
            '按位访问多、插删少用顺序表；插删频繁、长度难估计用链表。',
          ],
          body: `| | 顺序表 | 链表 |
| --- | --- | --- |
| 存取方式 | 随机存取 | 顺序存取 |
| 按位查找 | $O(1)$ | $O(n)$ |
| 插入 / 删除 | 平均移动约 $n/2$ 个元素 | 找到位置后改指针 $O(1)$ |
| 存储密度 | 1 | 小于 1（要存指针） |
| 空间分配 | 需预分配连续空间 | 按需申请 |`,
        },
      ],
    },
  ],
}
