import type { Chapter } from './schema'

/**
 * 数据结构 · 树与二叉树（6 课时）
 * 对应 408 大纲「树与二叉树」全部 11 个考点：
 *   ds.4.1、ds.4.2.1 ~ ds.4.2.4、ds.4.3.1 ~ ds.4.3.3、ds.4.4.1 ~ ds.4.4.3，不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 * 文中的遍历序列、WPL、编号公式、建堆结果均已用脚本模拟验证。
 */

// ─────────────────────────────────────────────── 图示与代码

const TREE_TERMS = `              A            ← 第 1 层（根）
          /   |   \\
         B    C    D       ← 第 2 层
        / \\        |
       E   F       G       ← 第 3 层
           |
           H               ← 第 4 层

结点的度：A=3，B=2，D=1，F=1，其余为 0
树的度 = 3（结点度的最大值）
叶结点：C、E、G、H        分支结点：A、B、D、F
树的高度（深度）= 4`

const COMPLETE_TREE = `                 1
            /         \\
           2           3
         /   \\       /   \\
        4     5     6     7
       / \\   /
      8   9 10

n = 10 的完全二叉树（按层、从左到右编号）
分支结点：1 ~ 5（⌊10/2⌋ = 5）    叶结点：6 ~ 10
结点 5 只有左孩子 10，是唯一的度为 1 的结点`

const BITNODE = `// 二叉链表
typedef struct BiTNode {
    ElemType data;
    struct BiTNode *lchild, *rchild;   // 左、右孩子指针
} BiTNode, *BiTree;

// 顺序存储：按完全二叉树的编号放进数组，T[0] 不用
// 结点 i 的左孩子 T[2i]、右孩子 T[2i+1]、双亲 T[i/2]
// 不存在的结点也要占位（记为空），否则编号关系就乱了
ElemType T[MaxSize];`

const RECUR_TRAVERSE = `void PreOrder(BiTree T) {        // 先序：根 左 右
    if (T == NULL) return;
    visit(T);
    PreOrder(T->lchild);
    PreOrder(T->rchild);
}
void InOrder(BiTree T) {         // 中序：左 根 右
    if (T == NULL) return;
    InOrder(T->lchild);
    visit(T);
    InOrder(T->rchild);
}
void PostOrder(BiTree T) {       // 后序：左 右 根
    if (T == NULL) return;
    PostOrder(T->lchild);
    PostOrder(T->rchild);
    visit(T);
}`

const NONRECUR_TRAVERSE = `void InOrder2(BiTree T) {            // 中序非递归：用栈
    SqStack S; InitStack(S);
    BiTNode *p = T;
    while (p != NULL || !StackEmpty(S)) {
        if (p != NULL) {                 // 一路向左，沿途入栈
            Push(S, p);
            p = p->lchild;
        } else {                         // 左边走到头：出栈、访问、转向右子树
            Pop(S, p);
            visit(p);
            p = p->rchild;
        }
    }
}

void LevelOrder(BiTree T) {          // 层次遍历：用队列
    if (T == NULL) return;
    SqQueue Q; InitQueue(Q);
    BiTNode *p;
    EnQueue(Q, T);
    while (!QueueEmpty(Q)) {
        DeQueue(Q, p);
        visit(p);
        if (p->lchild != NULL) EnQueue(Q, p->lchild);
        if (p->rchild != NULL) EnQueue(Q, p->rchild);
    }
}`

const SAMPLE_TREE = `          A
        /   \\
       B     C
      / \\     \\
     D   E     F
        /
       G`

const THREAD_NODE = `typedef struct ThreadNode {
    ElemType data;
    struct ThreadNode *lchild, *rchild;
    int ltag, rtag;        // 0：指针指向孩子；1：指针是线索
} ThreadNode, *ThreadTree;

ThreadNode *pre = NULL;    // 始终指向刚刚访问过的结点

void InThread(ThreadTree p) {             // 中序遍历的同时加线索
    if (p == NULL) return;
    InThread(p->lchild);                  // 线索化左子树
    if (p->lchild == NULL) {              // 左指针空：指向前驱
        p->lchild = pre;
        p->ltag = 1;
    }
    if (pre != NULL && pre->rchild == NULL) {  // 前驱的右指针空：指向 p
        pre->rchild = p;
        pre->rtag = 1;
    }
    pre = p;
    InThread(p->rchild);                  // 线索化右子树
}

void CreateInThread(ThreadTree T) {
    pre = NULL;
    if (T != NULL) {
        InThread(T);
        pre->rtag = 1;                    // 最后一个结点的右指针（为空）也标为线索
    }
}`

const THREAD_TRAVERSE = `ThreadNode *FirstNode(ThreadNode *p) {   // 子树 p 中序下的第一个结点
    while (p->ltag == 0) p = p->lchild;  // 最左下的结点
    return p;
}
ThreadNode *NextNode(ThreadNode *p) {    // p 的中序后继
    if (p->rtag == 1) return p->rchild;  // 右线索直接给出后继
    return FirstNode(p->rchild);         // 否则是右子树的最左下结点
}
void InOrder(ThreadTree T) {             // 不用栈、不用递归
    for (ThreadNode *p = FirstNode(T); p != NULL; p = NextNode(p))
        visit(p);
}`

const TREE_STORAGE = `// ① 双亲表示法：数组存结点，每个结点记下双亲的下标
typedef struct {
    ElemType data;
    int parent;                 // 根结点的 parent = -1
} PTNode;
typedef struct { PTNode nodes[MAX_TREE_SIZE]; int n; } PTree;

// ② 孩子表示法：数组存结点，每个结点挂一条孩子链表
typedef struct CTNode {
    int child;                  // 孩子在数组中的下标
    struct CTNode *next;
} CTNode;
typedef struct { ElemType data; CTNode *firstchild; } CTBox;
typedef struct { CTBox nodes[MAX_TREE_SIZE]; int n, r; } CTree;  // r：根的下标

// ③ 孩子兄弟表示法（二叉链表）
typedef struct CSNode {
    ElemType data;
    struct CSNode *firstchild, *nextsibling;  // 第一个孩子、右边相邻的兄弟
} CSNode, *CSTree;`

const FOREST_TO_BINARY = `一个森林（三棵树）：

     A          E          G
   / | \\        |         / \\
  B  C  D       F        H   I
                         |
                         J

对应的二叉树（左指针 = 第一个孩子，右指针 = 右边的兄弟）：

            A
          /   \\
         B     E
          \\   / \\
           C F   G
            \\   /
             D H
              / \\
             J   I`

const HUFFMAN_TREE = `              26
            /    \\
          11      15
         /  \\    /  \\
        5   c6  d7  e8
       / \\
     a2   b3

左分支记 0，右分支记 1：
a = 000   b = 001   c = 01   d = 10   e = 11`

const UFS = `#define SIZE 100
int S[SIZE];                  // S[x]：x 的双亲；根结点的 S 值为负数

void Initial(int S[]) {       // 初始：每个元素自成一个集合
    for (int i = 0; i < SIZE; i++) S[i] = -1;
}
int Find(int S[], int x) {    // 查：返回 x 所在集合的根
    while (S[x] >= 0) x = S[x];
    return x;
}
void Union(int S[], int root1, int root2) {   // 并：参数是两个根
    if (root1 == root2) return;
    S[root2] = root1;         // 把 root2 挂到 root1 下面
}

// 优化 1：小树并入大树（根的 S 值存「-结点个数」）
void Union2(int S[], int root1, int root2) {
    if (root1 == root2) return;
    if (S[root1] <= S[root2]) {          // root1 的结点更多（或一样多）
        S[root1] += S[root2];
        S[root2] = root1;
    } else {
        S[root2] += S[root1];
        S[root1] = root2;
    }
}

// 优化 2：路径压缩，查找时把路径上的结点都直接挂到根下
int Find2(int S[], int x) {
    int root = x;
    while (S[root] >= 0) root = S[root];
    while (x != root) {
        int t = S[x];
        S[x] = root;
        x = t;
    }
    return root;
}`

// ─────────────────────────────────────────────── 章节

export const DS_TREE_CHAPTER: Chapter = {
  id: 'tree',
  title: '树与二叉树',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'tree-basic',
      title: '树的基本概念与性质',
      minutes: 14,
      goal: '分清结点的度、树的度、层次、高度等术语，会用「结点数 = 总度数 + 1」和 m 叉树的结点数公式解题。',
      syllabus: ['ds.4.1'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['树的性质'], quizKeyword: '树' },
      steps: [
        {
          kind: 'explain',
          id: 'what',
          title: '树是一种分层的结构',
          body: `**树**是 $n\\ (n \\ge 0)$ 个结点的有限集，$n = 0$ 时叫空树。非空树满足：

- 有且只有一个**根**结点，它没有前驱；
- 其余结点分成若干棵互不相交的子树，每棵子树又是一棵树。

所以树是**递归**定义的。除根以外，每个结点**有且只有一个**前驱（双亲），但可以有多个后继（孩子）。$n$ 个结点的树恰好有 $n - 1$ 条边。`,
        },
        {
          kind: 'figure',
          id: 'terms',
          title: '基本术语',
          figure: { type: 'code', lang: 'text', code: TREE_TERMS },
          body: `- **结点的度**：该结点的孩子个数；**树的度**：所有结点度的最大值。
- **叶结点**（终端结点）：度为 0；**分支结点**（非终端结点）：度大于 0。
- **层次**：根为第 1 层，往下逐层加 1。结点的**深度**从根往下数，**高度**从叶往上数；**树的高度（深度）**是最大层数。
- **有序树**：各子树从左到右有次序、不能互换；否则是无序树。
- **路径长度**：路径上经过的**边数**。两个结点之间的路径只能自上而下。
- **森林**：$m\\ (m \\ge 0)$ 棵互不相交的树的集合。把树的根去掉，子树们就构成森林。`,
        },
        {
          kind: 'explain',
          id: 'props',
          title: '几条必背的性质',
          body: `1. **结点数 = 所有结点的度之和 + 1**（每条边对应一个孩子，再加上根）。
2. 度为 $m$ 的树（或 $m$ 叉树）第 $i$ 层至多有 $m^{i-1}$ 个结点。
3. 高度为 $h$ 的 $m$ 叉树至多有 $\\dfrac{m^h - 1}{m - 1}$ 个结点（每层都排满）。
4. $n$ 个结点的 $m$ 叉树，最小高度为 $\\left\\lceil \\log_m\\big(n(m-1) + 1\\big) \\right\\rceil$。

由性质 1 可推出叶结点个数：设度为 $i$ 的结点有 $n_i$ 个，则

$$n_0 = 1 + n_2 + 2n_3 + \\cdots + (m-1)n_m$$`,
          callout: {
            tone: 'warn',
            text: '「度为 $m$ 的树」至少有一个结点的度是 $m$，所以至少有 $m+1$ 个结点；「$m$ 叉树」只要求每个结点度不超过 $m$，可以一个度为 $m$ 的结点都没有，也可以是空树。',
          },
        },
        {
          kind: 'example',
          id: 'ex-leaves',
          title: '例题 · 数叶子',
          problem: '一棵度为 $4$ 的树中，度为 $4$、$3$、$2$、$1$ 的结点分别有 $20$、$10$、$1$、$10$ 个。求叶结点个数。',
          steps: [
            '总度数 $= 4 \\times 20 + 3 \\times 10 + 2 \\times 1 + 1 \\times 10 = 122$。',
            '结点总数 $n = 122 + 1 = 123$。',
            '分支结点有 $20 + 10 + 1 + 10 = 41$ 个，所以叶结点 $n_0 = 123 - 41 = 82$。',
            '用公式核对：$n_0 = 1 + 1 \\times 1 + 2 \\times 10 + 3 \\times 20 = 82$。',
          ],
          answer: '叶结点有 $82$ 个。',
        },
        {
          kind: 'example',
          id: 'ex-height',
          title: '例题 · 最矮能有多矮',
          problem: '有 $100$ 个结点的 $3$ 叉树，最小高度是多少？',
          steps: [
            '要矮就让每层尽量排满。高度为 $h$ 的 3 叉树至多 $\\dfrac{3^h - 1}{2}$ 个结点。',
            '$h = 4$：至多 $\\dfrac{81 - 1}{2} = 40 < 100$，放不下。',
            '$h = 5$：至多 $\\dfrac{243 - 1}{2} = 121 \\ge 100$，放得下。',
            '套公式：$\\lceil \\log_3(100 \\times 2 + 1) \\rceil = \\lceil \\log_3 201 \\rceil = 5$（$3^4 = 81 < 201 \\le 243 = 3^5$）。',
          ],
          answer: '最小高度为 $5$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-degree',
          title: '小测 · 度为 3 的树与 3 叉树',
          question: '下列说法正确的是',
          options: [
            '度为 $3$ 的树和 $3$ 叉树是同一个概念',
            '度为 $3$ 的树至少有 $4$ 个结点，而 $3$ 叉树可以是空树',
            '$3$ 叉树中至少有一个结点的度为 $3$',
            '度为 $3$ 的树中，各结点的子树可以任意交换次序',
          ],
          answer: 1,
          explanation: '度为 3 的树必有一个结点有 3 个孩子，加上这个结点至少 4 个结点；3 叉树只限制「最多 3 个孩子」，可以为空。树是否有序与「度为 3」无关。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-leaves',
          title: '小测 · 叶结点个数',
          question: '一棵树中有 $2$ 个度为 $3$ 的结点、$1$ 个度为 $2$ 的结点、$2$ 个度为 $1$ 的结点，其余都是叶结点。叶结点有几个？',
          accept: ['6'],
          placeholder: '填一个数',
          explanation: '$n = 3 \\times 2 + 2 \\times 1 + 1 \\times 2 + 1 = 11$，分支结点 $5$ 个，叶结点 $11 - 5 = 6$。公式：$1 + 1 \\times 1 + 2 \\times 2 = 6$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '树递归定义；除根外每个结点只有一个双亲；$n$ 个结点有 $n-1$ 条边。',
            '结点的度 = 孩子数，树的度 = 最大的结点度；层次从 1 开始，树高 = 最大层数。',
            '结点数 = 总度数 + 1，进而 $n_0 = 1 + \\sum (i-1) n_i$。',
            '$m$ 叉树第 $i$ 层至多 $m^{i-1}$ 个，高 $h$ 至多 $\\frac{m^h-1}{m-1}$ 个，最小高度 $\\lceil \\log_m(n(m-1)+1) \\rceil$。',
            '度为 $m$ 的树 ≠ $m$ 叉树：前者至少 $m+1$ 个结点，后者可空。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'tree-binary-basic',
      title: '二叉树的定义、性质与存储',
      minutes: 17,
      goal: '掌握 $n_0 = n_2 + 1$、完全二叉树的高度与编号关系，会选顺序或链式存储并算空指针个数。',
      syllabus: ['ds.4.2.1', 'ds.4.2.2'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['二叉树的性质', '二叉树的存储', '顺序存储'], quizKeyword: '二叉树' },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '二叉树：每个结点最多两棵子树，且分左右',
          body: `**二叉树**是 $n\\ (n \\ge 0)$ 个结点的有限集：或者为空，或者由一个根和两棵互不相交的**左子树**、**右子树**组成，左右子树本身也是二叉树。

它有 5 种基本形态：空树、只有根、只有左子树、只有右子树、左右子树都有。`,
          callout: {
            tone: 'warn',
            text: '二叉树不等于「度为 2 的有序树」：二叉树可以为空；而且即使某结点只有一个孩子，也必须说清是左孩子还是右孩子。度为 2 的有序树至少 3 个结点，只有一个孩子时无所谓左右。',
          },
        },
        {
          kind: 'explain',
          id: 'special',
          title: '满二叉树与完全二叉树',
          body: `**满二叉树**：高度为 $h$ 且有 $2^h - 1$ 个结点，每一层都排满。从根开始按层、从左到右编号 $1, 2, \\dots$。

**完全二叉树**：$n$ 个结点的编号与同高度满二叉树中编号 $1 \\sim n$ 的结点**一一对应**。直观地说：除最后一层外都排满，最后一层的结点都靠左连续排列。

满二叉树一定是完全二叉树，反过来不一定。`,
        },
        {
          kind: 'explain',
          id: 'props',
          title: '二叉树的性质',
          body: `**一般二叉树**

1. $n_0 = n_2 + 1$：叶结点比度为 2 的结点多一个。（由 $n = n_0 + n_1 + n_2$ 和 $n = n_1 + 2n_2 + 1$ 两式相减得到）
2. 第 $i$ 层至多 $2^{i-1}$ 个结点；高度为 $h$ 至多 $2^h - 1$ 个结点。

**完全二叉树**（$n$ 个结点，编号从 1 开始）

3. 高度 $h = \\lfloor \\log_2 n \\rfloor + 1 = \\lceil \\log_2 (n+1) \\rceil$。
4. 结点 $i$：双亲是 $\\lfloor i/2 \\rfloor$（$i > 1$）；若 $2i \\le n$，左孩子是 $2i$；若 $2i + 1 \\le n$，右孩子是 $2i + 1$。
5. $i \\le \\lfloor n/2 \\rfloor$ 是分支结点，其余是叶结点；叶结点只出现在最下面两层。
6. 度为 1 的结点最多 1 个：$n$ 为偶数时 $n_1 = 1$，$n$ 为奇数时 $n_1 = 0$。`,
          callout: { tone: 'tip', text: '完全二叉树叶结点数 $= \\lceil n/2 \\rceil$：$n$ 偶数时 $n/2$，奇数时 $(n+1)/2$。' },
        },
        {
          kind: 'figure',
          id: 'complete',
          title: '完全二叉树的编号',
          figure: { type: 'code', lang: 'text', code: COMPLETE_TREE },
          caption: '编号关系只对**完全二叉树**（及满二叉树）成立，这正是它能用数组存储的原因。',
        },
        {
          kind: 'example',
          id: 'ex-number',
          title: '例题 · 用编号关系定位',
          problem: '对上图 $n = 10$ 的完全二叉树：(1) 结点 $4$ 的双亲和孩子是谁？(2) 结点 $5$ 的孩子？(3) 树高、叶结点数、度为 2 的结点数各是多少？',
          steps: [
            '(1) 双亲 $\\lfloor 4/2 \\rfloor = 2$；左孩子 $8$，右孩子 $9$（$9 \\le 10$）。',
            '(2) 左孩子 $2 \\times 5 = 10 \\le 10$ 存在；右孩子 $11 > 10$ 不存在，所以结点 5 度为 1。',
            '(3) 树高 $\\lfloor \\log_2 10 \\rfloor + 1 = 3 + 1 = 4$；分支结点 $1 \\sim 5$，叶结点 $6 \\sim 10$ 共 $5$ 个。',
            '$n_1 = 1$，由 $n_0 = n_2 + 1$ 得 $n_2 = 4$；核对：$5 + 1 + 4 = 10$。',
          ],
          answer: '(1) 双亲 2，孩子 8、9；(2) 只有左孩子 10；(3) 高 4，叶 5 个，度为 2 的结点 4 个。',
        },
        {
          kind: 'example',
          id: 'ex-max',
          title: '例题 · 结点最多有多少',
          problem: '一棵完全二叉树的第 $6$ 层有 $8$ 个叶结点，该树最多有多少个结点？',
          steps: [
            '「最多」就要让树尽量高：叶结点只在最下面两层，所以第 6 层可以是倒数第二层，还有第 7 层。',
            '前 6 层排满：$2^6 - 1 = 63$ 个结点；第 6 层共 $2^5 = 32$ 个结点。',
            '第 6 层左边 $32 - 8 = 24$ 个是分支结点，各有 2 个孩子，第 7 层有 $48$ 个结点（右边 8 个是叶子）。',
            '共 $63 + 48 = 111$。',
          ],
          answer: '最多 $111$ 个结点（最少则是第 6 层为最后一层：$31 + 8 = 39$ 个）。',
        },
        {
          kind: 'figure',
          id: 'storage',
          title: '顺序存储与链式存储',
          figure: { type: 'code', lang: 'c', code: BITNODE },
          body: `**顺序存储**按完全二叉树的编号放元素，靠编号关系找双亲和孩子。适合完全二叉树和满二叉树；一般二叉树要补上大量空结点，最坏情况高为 $h$ 只有 $h$ 个结点（单支树）也要占 $2^h - 1$ 个单元。

**链式存储**（二叉链表）每个结点有 \`data\`、\`lchild\`、\`rchild\` 三个域。$n$ 个结点共 $2n$ 个指针域，除根外每个结点被一个指针指向，用掉 $n - 1$ 个，所以有 **$n + 1$ 个空指针**。需要经常找双亲时，可以再加一个 \`parent\` 域，成为三叉链表。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-leaves',
          title: '小测 · 完全二叉树的叶子',
          question: '一棵有 $1001$ 个结点的完全二叉树，叶结点个数为',
          options: ['$500$', '$501$', '$250$', '$1000$'],
          answer: 1,
          explanation: '$n$ 为奇数，所以 $n_1 = 0$；$n_0 + n_2 = 1001$ 且 $n_0 = n_2 + 1$，得 $n_0 = 501$。也可直接用 $\\lceil 1001/2 \\rceil = 501$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-null',
          title: '小测 · 空指针',
          question: '一棵有 $50$ 个结点的二叉树用二叉链表存储，空指针域有多少个？',
          accept: ['51'],
          placeholder: '填一个数',
          explanation: '共 $2 \\times 50 = 100$ 个指针域，非空的有 $50 - 1 = 49$ 个，空指针 $100 - 49 = 51 = n + 1$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '二叉树分左右、可为空，不同于度为 2 的有序树。',
            '$n_0 = n_2 + 1$；第 $i$ 层至多 $2^{i-1}$，高 $h$ 至多 $2^h - 1$。',
            '完全二叉树：高 $\\lfloor \\log_2 n \\rfloor + 1$；双亲 $\\lfloor i/2 \\rfloor$、孩子 $2i$ 与 $2i+1$；$i \\le \\lfloor n/2 \\rfloor$ 为分支；$n_1$ 为 0 或 1。',
            '顺序存储适合完全二叉树；二叉链表 $n$ 个结点有 $n+1$ 个空指针。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'tree-traversal',
      title: '二叉树的遍历',
      minutes: 17,
      goal: '熟练写出先序、中序、后序、层次序列，理解非递归遍历中栈和队列的作用，会由两种序列还原二叉树。',
      syllabus: ['ds.4.2.3'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAll: ['二叉树'], chapterAny: ['遍历'], quizKeyword: '遍历' },
      steps: [
        {
          kind: 'explain',
          id: 'what',
          title: '按某种次序把每个结点访问一次',
          body: `二叉树由「根、左子树、右子树」三部分组成。规定先左后右，按**根被访问的时机**分三种遍历：

| 遍历 | 次序 | 记法 |
| --- | --- | --- |
| 先序 | 根 → 左子树 → 右子树 | NLR |
| 中序 | 左子树 → 根 → 右子树 | LNR |
| 后序 | 左子树 → 右子树 → 根 | LRN |

另外还有**层次遍历**：从上到下、每层从左到右。

每个结点恰好访问一次，时间复杂度都是 $O(n)$；递归遍历的栈深度等于树高，空间复杂度 $O(h)$，最坏 $O(n)$。`,
        },
        {
          kind: 'figure',
          id: 'recur',
          title: '递归写法',
          figure: { type: 'code', lang: 'c', code: RECUR_TRAVERSE },
          caption: '三段代码结构完全一样，只是 `visit` 的位置不同。',
        },
        {
          kind: 'example',
          id: 'ex-four',
          title: '例题 · 写出四种序列',
          problem: `写出下面这棵二叉树的先序、中序、后序和层次遍历序列。

\`\`\`text
${SAMPLE_TREE}
\`\`\``,
          steps: [
            '先序：先根 A，再整个左子树（B D E G），再右子树（C F）：$ABDEGCF$。',
            '中序：A 的左子树中序是 D B G E（E 的左孩子 G 在 E 之前），然后 A，再右子树 C F：$DBGEACF$。',
            '后序：左子树 D G E B，右子树 F C，最后根 A：$DGEBFCA$。',
            '层次：第 1 层 A，第 2 层 B C，第 3 层 D E F，第 4 层 G：$ABCDEFG$。',
          ],
          answer: '先序 $ABDEGCF$，中序 $DBGEACF$，后序 $DGEBFCA$，层次 $ABCDEFG$。',
        },
        {
          kind: 'figure',
          id: 'nonrecur',
          title: '非递归：中序靠栈，层次靠队列',
          figure: { type: 'code', lang: 'c', code: NONRECUR_TRAVERSE },
          body: `- **中序非递归**：沿左链一路入栈；走到空就出栈访问，再转向它的右子树。
- **先序非递归**：同样的框架，把 \`visit\` 放到**入栈时**。
- **后序非递归**：结点要等左右子树都访问完才能出栈访问，需要再用一个指针记录最近访问的结点，判断右子树是否已经访问过。
- **层次遍历**：根入队；每出队一个结点就访问它，并把它的左、右孩子依次入队。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-stack',
          title: '小测 · 栈里有什么',
          question: '用上面的 `InOrder2` 遍历例题中的树，**刚访问完结点 G 时**，栈中的内容（栈底 → 栈顶）是',
          options: ['$A, E$', '$A, B, E$', '$A, B$', '$E$'],
          answer: 0,
          explanation: 'A、B、D 依次入栈；D 出栈访问，B 出栈访问并转向右孩子 E；E、G 入栈，G 出栈访问。此时栈中为 A、E。',
        },
        {
          kind: 'explain',
          id: 'rebuild',
          title: '由两种序列确定二叉树',
          body: `**中序序列 + 先序 / 后序 / 层次序列** 中的任一种，都能唯一确定一棵二叉树：

1. 由先序的第一个（或后序的最后一个、层次的第一个）找到**根**；
2. 在中序序列中找到根，左边是左子树的中序，右边是右子树的中序；
3. 对左右子树递归处理。

**先序 + 后序**不能唯一确定：例如先序 $AB$、后序 $BA$，B 既可以是 A 的左孩子，也可以是右孩子。`,
          callout: { tone: 'tip', text: '关键是中序能把左右子树「切开」，没有中序就分不清左右。' },
        },
        {
          kind: 'example',
          id: 'ex-rebuild',
          title: '例题 · 先序 + 中序求后序',
          problem: '二叉树的先序序列为 $ABCDEFGH$，中序序列为 $CBEDAGFH$，求后序序列。',
          steps: [
            '先序第一个 A 是根。在中序 $CBED\\,A\\,GFH$ 中，A 左边的 $CBED$ 是左子树，右边的 $GFH$ 是右子树。',
            '左子树：先序 $BCDE$，中序 $CBED$。根 B，左子树 $C$，右子树中序 $ED$、先序 $DE$：根 D，E 是 D 的左孩子。',
            '右子树：先序 $FGH$，中序 $GFH$。根 F，左孩子 G，右孩子 H。',
            '后序：左子树 $C\\,E\\,D\\,B$，右子树 $G\\,H\\,F$，最后根 $A$。',
          ],
          answer: `后序序列为 $CEDBGHFA$。树的形状：

\`\`\`text
          A
        /   \\
       B     F
      / \\   / \\
     C   D G   H
        /
       E
\`\`\``,
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-pre',
          title: '小测 · 后序 + 中序求先序',
          question: '二叉树的后序序列为 $DBEFCA$，中序序列为 $BDAECF$，它的先序序列是什么？（直接写字母，如 ABC）',
          accept: ['ABDCEF', 'A B D C E F', 'A,B,D,C,E,F', 'A、B、D、C、E、F'],
          placeholder: '如 ABCDEF',
          explanation: '后序最后的 A 是根；中序 $BD$ 为左子树、$ECF$ 为右子树。左子树后序 $DB$：根 B，D 是右孩子（中序 B 在 D 前）。右子树后序 $EFC$：根 C，左 E 右 F。先序 $A\\,B\\,D\\,C\\,E\\,F$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '先序 NLR、中序 LNR、后序 LRN，三种递归代码只差 `visit` 的位置；时间 $O(n)$。',
            '非递归先序 / 中序 / 后序借助栈，层次遍历借助队列。',
            '中序 + 先序 / 后序 / 层次可唯一确定二叉树；先序 + 后序不能。',
            '还原方法：用另一种序列找根，用中序切分左右子树，递归。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'tree-threaded',
      title: '线索二叉树',
      minutes: 15,
      goal: '理解线索的含义与 ltag / rtag，会画中序、后序线索，会在中序线索树中找后继。',
      syllabus: ['ds.4.2.4'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['线索'], quizKeyword: '线索' },
      steps: [
        {
          kind: 'explain',
          id: 'why',
          title: '把空指针利用起来',
          body: `$n$ 个结点的二叉链表有 $n + 1$ 个空指针。另一方面，想找某结点在遍历序列中的前驱、后继，普通二叉链表只能重新遍历一遍。

**线索化**就是把空指针改为指向前驱或后继：

- 结点**没有左孩子**：\`lchild\` 指向它在序列中的**前驱**，\`ltag = 1\`；
- 结点**没有右孩子**：\`rchild\` 指向它在序列中的**后继**，\`rtag = 1\`；
- 有孩子时照常指向孩子，标志为 0。

这些指向前驱、后继的指针叫**线索**，加了线索的二叉树叫**线索二叉树**。按哪种遍历序列加线索，就是先序 / 中序 / 后序线索二叉树。`,
          callout: { tone: 'tip', text: '线索化是在遍历过程中修改空指针，所以线索二叉树是一种**物理结构**（存储结构）。' },
        },
        {
          kind: 'figure',
          id: 'code',
          title: '中序线索化',
          figure: { type: 'code', lang: 'c', code: THREAD_NODE },
          caption: '用全局指针 `pre` 记住刚访问的结点：当前结点的左线索指向 `pre`，`pre` 的右线索指向当前结点。新建结点时 `ltag`、`rtag` 都要初始化为 0。',
        },
        {
          kind: 'example',
          id: 'ex-inthread',
          title: '例题 · 画出中序线索',
          problem: `对下面的二叉树进行中序线索化，写出所有线索。

\`\`\`text
${SAMPLE_TREE}
\`\`\``,
          steps: [
            '先写中序序列：$D\\ B\\ G\\ E\\ A\\ C\\ F$。',
            '叶结点左右都是线索：D 左 → NULL（无前驱），D 右 → B；G 左 → B，G 右 → E；F 左 → C，F 右 → NULL（无后继）。',
            'E 有左孩子无右孩子：E 右 → A。C 有右孩子无左孩子：C 左 → A。',
            '共 $6 + 1 + 1 = 8$ 条线索，正好等于 $n + 1 = 8$ 个空指针；其中第一个结点的左线索和最后一个结点的右线索为 NULL。',
          ],
          answer: 'D(NULL, B)，G(B, E)，E 右 → A，C 左 → A，F(C, NULL)。',
        },
        {
          kind: 'figure',
          id: 'traverse',
          title: '在中序线索树中找后继',
          figure: { type: 'code', lang: 'c', code: THREAD_TRAVERSE },
          body: `中序线索树中结点 $p$ 的**后继**：

- \`rtag == 1\`：右线索就是后继；
- \`rtag == 0\`：后继是**右子树中最左下**的结点。

对称地，**前驱**：\`ltag == 1\` 看左线索，否则是**左子树中最右下**的结点。这样遍历整棵树既不用栈也不用递归。`,
        },
        {
          kind: 'explain',
          id: 'pre-post',
          title: '先序、后序线索树',
          body: `先序、后序线索化的方法一样，只是按先序、后序序列确定前驱和后继。

在二叉链表上找前驱 / 后继时，它们各有一个「难点」：

- **先序线索树找前驱**：结点的前驱可能是它的双亲或双亲左子树中的某个结点，但左指针已指向孩子时没法往上走；
- **后序线索树找后继**：结点的后继可能是它的双亲，右指针指向孩子时同样无法往上走。

这两种情况需要知道双亲（例如用带 \`parent\` 域的三叉链表）。中序线索树找前驱、后继都很方便。`,
          callout: { tone: 'warn', text: '先序线索化时要注意：访问完根并给它的左指针加了线索后，`ltag == 1` 的结点不能再沿 `lchild` 递归下去，否则会绕回前驱结点。' },
        },
        {
          kind: 'example',
          id: 'ex-postthread',
          title: '例题 · 后序线索',
          problem: '对同一棵树进行后序线索化（后序序列为 $DGEBFCA$），写出结点 E 和结点 C 的线索。',
          steps: [
            'E 有左孩子 G、无右孩子，只有右线索：E 在后序中的后继是 B，所以 E 右 → B。',
            'C 有右孩子 F、无左孩子，只有左线索：C 在后序中的前驱是 F，所以 C 左 → F。',
            '顺带检查：D 是后序第一个，D 左 → NULL；其他线索都指向实际结点，后序线索树只有这 1 个 NULL。',
          ],
          answer: 'E 的右线索指向 B；C 的左线索指向 F。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-next',
          title: '小测 · 中序后继',
          question: '在中序线索二叉树中，若结点 `p` 的 `rtag == 0`，则 `p` 的中序后继是',
          options: [
            '`p` 的右孩子',
            '`p` 的右子树中最左下的结点',
            '`p` 的右子树中最右下的结点',
            '`p` 的双亲',
          ],
          answer: 1,
          explanation: '`rtag == 0` 说明 `p` 有右子树，中序下紧跟在 `p` 后面的是右子树中第一个被访问的结点，即右子树最左下的结点。只有右孩子没有左孩子时，它才恰好是右孩子本身。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-thread',
          title: '小测 · 左线索指向谁',
          question: '在例题这棵树的**中序**线索二叉树中，结点 G 的左线索指向哪个结点？',
          accept: ['B', 'b', '结点B'],
          placeholder: '填一个字母',
          explanation: '中序序列 $D\\,B\\,G\\,E\\,A\\,C\\,F$ 中 G 的前驱是 B，G 没有左孩子，所以左线索指向 B。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '无左孩子：`lchild` 指前驱，`ltag = 1`；无右孩子：`rchild` 指后继，`rtag = 1`。',
            '$n$ 个结点有 $n+1$ 条线索；中序线索树中首结点左线索、尾结点右线索为 NULL。',
            '中序后继：`rtag == 1` 看右线索，否则取右子树最左下结点；前驱对称。',
            '先序线索树找前驱、后序线索树找后继需要双亲信息。',
            '画线索的步骤：先写对应的遍历序列，再给每个空指针连上前驱 / 后继。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'tree-forest',
      title: '树的存储、森林与二叉树的转换',
      minutes: 16,
      goal: '掌握树的三种存储结构，会把树、森林与二叉树互相转换，记住树和森林的遍历与二叉树遍历的对应关系。',
      syllabus: ['ds.4.3.1', 'ds.4.3.2', 'ds.4.3.3'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['森林', '树与二叉树的转换'], quizKeyword: '森林' },
      steps: [
        {
          kind: 'explain',
          id: 'storage',
          title: '树的三种存储结构',
          body: `树的结点孩子数不固定，常用三种存储：

- **双亲表示法**：一个数组，每个结点记录双亲的下标（根记 $-1$）。找双亲 $O(1)$，找孩子要扫描整个数组。
- **孩子表示法**：一个数组存结点，每个结点把它的孩子串成一条单链表。找孩子方便，找双亲要遍历所有孩子链表。
- **孩子兄弟表示法**：每个结点有两个指针，分别指向**第一个孩子**和**右边相邻的兄弟**。它其实就是一个二叉链表，是树与二叉树转换的基础；缺点是找双亲麻烦。`,
        },
        {
          kind: 'figure',
          id: 'storage-code',
          title: '三种存储结构的定义',
          figure: { type: 'code', lang: 'c', code: TREE_STORAGE },
          caption: '双亲表示法与并查集用的是同一种思路：每个元素只记它的双亲。',
        },
        {
          kind: 'explain',
          id: 'convert',
          title: '转换规则：左孩子，右兄弟',
          body: `**树 → 二叉树**：每个结点的**第一个孩子**作为它的左孩子，**右边相邻的兄弟**作为它的右孩子。根没有兄弟，所以转换出的二叉树**根没有右子树**。

**森林 → 二叉树**：先把每棵树转成二叉树，再把第 2 棵树的根作为第 1 棵树根的右孩子，第 3 棵树的根作为第 2 棵树根的右孩子……

**二叉树 → 森林**：反过来，根及其右链上的结点是各棵树的根；每个结点的左孩子是它的第一个孩子，左孩子沿右链走到的结点是它的其他孩子。

这种转换是**唯一**的。`,
          callout: { tone: 'tip', text: '口诀「左孩子右兄弟」。转换后二叉树的右指针连的都是**兄弟**，左指针连的都是**第一个孩子**。' },
        },
        {
          kind: 'figure',
          id: 'forest-fig',
          title: '一个森林及其对应的二叉树',
          figure: { type: 'code', lang: 'text', code: FOREST_TO_BINARY },
          caption: 'A、E、G 三个根在二叉树中连成一条右链；B、C、D 是兄弟，也连成一条右链。',
        },
        {
          kind: 'example',
          id: 'ex-convert',
          title: '例题 · 读懂转换后的二叉树',
          problem: '对上图的森林和二叉树回答：(1) 二叉树根 A 的右子树有几个结点？(2) 二叉树中左指针为空的结点有哪些，它们与森林有什么关系？',
          steps: [
            '(1) A 的右子树就是由后两棵树 $\\{E, F\\}$、$\\{G, H, I, J\\}$ 转成的，共 $2 + 4 = 6$ 个结点。一般地，根的右子树结点数 = 森林中除第一棵树外其余树的结点总数。',
            '(2) 左指针表示「第一个孩子」，左指针为空就是没有孩子。二叉树中左指针为空的是 B、C、D、F、J、I，共 6 个。',
            '它们恰好是森林中的全部叶结点。',
          ],
          answer: '(1) $6$ 个；(2) B、C、D、F、J、I，左指针为空的结点数 = 森林的叶结点数。',
        },
        {
          kind: 'explain',
          id: 'traverse',
          title: '树和森林的遍历',
          body: `**树的遍历**

- **先根遍历**：先访问根，再依次先根遍历各棵子树；
- **后根遍历**：先依次后根遍历各棵子树，再访问根；
- **层次遍历**：按层从上到下、从左到右。

**森林的遍历**

- **先序遍历**：访问第一棵树的根 → 先序遍历第一棵树根的子树森林 → 先序遍历其余的树；
- **中序遍历**（也有教材叫后序遍历）：中序遍历第一棵树根的子树森林 → 访问第一棵树的根 → 中序遍历其余的树。

| 树 | 森林 | 对应的二叉树 |
| --- | --- | --- |
| 先根遍历 | 先序遍历 | 先序遍历 |
| 后根遍历 | 中序遍历 | 中序遍历 |`,
          callout: { tone: 'warn', text: '树的**后根**对应二叉树的**中序**，不是后序。因为转换后孩子都在左边、兄弟都在右边：「先子树、再根、再兄弟」正是「左、根、右」。' },
        },
        {
          kind: 'example',
          id: 'ex-traverse',
          title: '例题 · 森林的遍历序列',
          problem: '写出上图森林的先序和中序遍历序列，并用二叉树验证。',
          steps: [
            '先序：A B C D，然后 E F，然后 G H J I：$ABCDEFGHJI$。',
            '中序（每棵树按后根）：B C D A，然后 F E，然后 J H I G：$BCDAFEJHIG$。',
            '验证：对应二叉树的先序是 $ABCDEFGHJI$，中序是 $BCDAFEJHIG$，完全一致。',
          ],
          answer: '先序 $ABCDEFGHJI$，中序 $BCDAFEJHIG$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-order',
          title: '小测 · 遍历对应关系',
          question: '将一棵树 $T$ 转换为二叉树 $B$，则 $T$ 的后根遍历序列等于 $B$ 的',
          options: ['先序遍历序列', '中序遍历序列', '后序遍历序列', '层次遍历序列'],
          answer: 1,
          explanation: '树的先根对应二叉树先序，树的后根对应二叉树中序。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-trees',
          title: '小测 · 森林里有几棵树',
          question: '一个森林共有 $15$ 个结点、$11$ 条边，它包含几棵树？',
          accept: ['4'],
          placeholder: '填一个数',
          explanation: '每棵树的边数 = 结点数 − 1，所以森林边数 = 结点数 − 树的棵数，棵数 $= 15 - 11 = 4$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '树的存储：双亲表示法（找双亲快）、孩子表示法（找孩子快）、孩子兄弟表示法（二叉链表）。',
            '转换口诀「左孩子右兄弟」；树转出的二叉树根无右子树；森林各根连成右链。',
            '树先根 = 森林先序 = 二叉树先序；树后根 = 森林中序 = 二叉树中序。',
            '常用结论：二叉树左指针为空的结点数 = 森林叶结点数；森林棵数 = 结点数 − 边数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 6 课
    {
      id: 'tree-huffman-ufs-heap',
      title: '哈夫曼树与编码、并查集、堆',
      minutes: 18,
      goal: '会构造哈夫曼树并计算 WPL、写出前缀编码；会用并查集的查与并；会建堆、插入和删除堆顶。',
      syllabus: ['ds.4.4.1', 'ds.4.4.2', 'ds.4.4.3'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['哈夫曼', '并查集', '堆'], quizKeyword: '哈夫曼' },
      steps: [
        {
          kind: 'explain',
          id: 'huffman',
          title: '哈夫曼树：带权路径长度最小',
          body: `给叶结点赋一个**权**。结点的**带权路径长度** = 根到该结点的路径长度 × 权；树的**带权路径长度**是所有叶结点的和：

$$\\mathrm{WPL} = \\sum_{i=1}^{n} w_i l_i$$

$n$ 个带权叶结点构成的二叉树中，WPL 最小的叫**哈夫曼树**（最优二叉树）。

**构造方法**：把 $n$ 个权值看成 $n$ 棵只有根的树；每次选根权值**最小的两棵**合并成一棵新树，新根的权为两者之和；重复 $n - 1$ 次，直到只剩一棵。

**特点**：

- 共合并 $n-1$ 次，新增 $n-1$ 个结点，总结点数 $2n - 1$；
- 没有度为 1 的结点；
- 权值越大的叶结点离根越近；
- 哈夫曼树不唯一（左右可交换、权值相同时选法不同），但 WPL 一定相同。`,
          callout: { tone: 'tip', text: '算 WPL 的捷径：WPL 等于所有**非叶结点**（合并出来的结点）权值之和。' },
        },
        {
          kind: 'example',
          id: 'ex-huffman',
          title: '例题 · 哈夫曼编码',
          problem: '字符 $a, b, c, d, e$ 出现的次数分别为 $2, 3, 6, 7, 8$。构造哈夫曼树，写出哈夫曼编码，求 WPL，并与定长编码比较。',
          steps: [
            '合并过程：$2 + 3 = 5$；$5 + 6 = 11$；$7 + 8 = 15$；$11 + 15 = 26$。',
            `得到的哈夫曼树（左 0 右 1）：

\`\`\`text
${HUFFMAN_TREE}
\`\`\``,
            '$\\mathrm{WPL} = (2 + 3) \\times 3 + (6 + 7 + 8) \\times 2 = 15 + 42 = 57$；也等于非叶结点之和 $5 + 11 + 15 + 26 = 57$。',
            '5 个字符用定长编码每个需 3 位，共 $26 \\times 3 = 78$ 位；哈夫曼编码只需 $57$ 位。',
            '每个字符都是叶结点，所以任何一个编码都不是另一个编码的前缀，这叫**前缀编码**，译码时不会产生歧义。',
          ],
          answer: '$a{=}000,\\ b{=}001,\\ c{=}01,\\ d{=}10,\\ e{=}11$；$\\mathrm{WPL} = 57$，比定长编码少 21 位。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-wpl',
          title: '小测 · 算 WPL',
          question: '以 $1, 2, 3, 4, 5, 6$ 为叶结点权值构造哈夫曼树，WPL 是多少？',
          accept: ['51'],
          placeholder: '填一个数',
          explanation: '合并：$1+2=3$，$3+3=6$，$4+5=9$，$6+6=12$，$9+12=21$。WPL $= 3 + 6 + 9 + 12 + 21 = 51$。',
        },
        {
          kind: 'explain',
          id: 'ufs',
          title: '并查集：管理一组不相交的集合',
          body: `**并查集**处理「元素分成若干个互不相交的集合」，支持两个操作：

- **查**（Find）：x 属于哪个集合——返回集合的代表（根）；
- **并**（Union）：把两个集合合成一个。

存储用的就是树的**双亲表示法**：每个集合是一棵树，所有树组成森林，放在数组 \`S\` 中，\`S[x]\` 记录 x 的双亲，根的 \`S\` 值为负数。

**典型应用**：判断两个元素是否在同一集合（同根即同集合）、图的连通分量、Kruskal 算法中判断加入一条边是否会形成回路。`,
        },
        {
          kind: 'figure',
          id: 'ufs-code',
          title: '并查集的实现与优化',
          figure: { type: 'code', lang: 'c', code: UFS },
          body: `- 朴素实现：Union 为 $O(1)$，但树可能退化成一条链，Find 最坏 $O(n)$。
- **小树并入大树**（按集合大小或高度合并，即按秩合并）：根中存 $-$结点数，合并时让小树的根指向大树的根。这样树高不超过 $\\lfloor \\log_2 n \\rfloor + 1$，Find 为 $O(\\log_2 n)$。
- **路径压缩**：Find 时把查找路径上的结点都直接挂到根下，之后再查这些结点只需一步。两种优化一起用时，每次操作的平均代价增长极慢，可近似看成常数。`,
        },
        {
          kind: 'example',
          id: 'ex-ufs',
          title: '例题 · 模拟并查集',
          problem: '元素 $0 \\sim 7$ 初始各成一个集合（`S[i] = -1`）。依次执行 `Union2(S, Find(S,a), Find(S,b))`，$(a,b)$ 为 $(0,1)$、$(2,3)$、$(0,2)$、$(4,5)$、$(6,4)$，写出最终的 `S` 数组和集合划分。',
          steps: [
            '$(0,1)$：两树一样大，1 挂到 0 下，`S[0] = -2`，`S[1] = 0`。$(2,3)$ 同理：`S[2] = -2`，`S[3] = 2`。',
            '$(0,2)$：根 0 和根 2 都是 2 个结点，2 挂到 0 下：`S[0] = -4`，`S[2] = 0`。',
            '$(4,5)$：5 挂到 4 下，`S[4] = -2`，`S[5] = 4`。',
            '$(6,4)$：根 6 只有 1 个结点，根 4 有 2 个，小树并入大树：6 挂到 4 下，`S[4] = -3`，`S[6] = 4`。',
            '此时 `Find(S, 3)`：$3 \\to 2 \\to 0$，根是 0。',
          ],
          answer: '`S = [-4, 0, 0, 2, -3, 4, 4, -1]`；集合为 $\\{0,1,2,3\\}$、$\\{4,5,6\\}$、$\\{7\\}$。',
        },
        {
          kind: 'explain',
          id: 'heap',
          title: '堆：用数组存的完全二叉树',
          body: `$n$ 个关键字的序列 $L[1..n]$，若对所有 $i$ 满足 $L(i) \\ge L(2i)$ 且 $L(i) \\ge L(2i+1)$（孩子存在时），叫**大根堆**；都满足 $\\le$ 则叫**小根堆**。把它看成完全二叉树：大根堆中每个结点不小于它的孩子，堆顶是最大值。

- **建堆**：从最后一个分支结点 $\\lfloor n/2 \\rfloor$ 开始，往前依次对每个结点做**向下调整**（与较大的孩子比较，比孩子小就交换，一直往下）。建堆时间 $O(n)$。
- **插入**：新元素放到末尾，**向上调整**（比双亲大就交换），$O(\\log_2 n)$。
- **删除堆顶**：用最后一个元素替换堆顶，再从根**向下调整**，$O(\\log_2 n)$。

应用：**优先队列**（每次取出优先级最高的元素）、从大量数据中选出最大或最小的 $k$ 个。用堆排序的完整过程放在「排序」一章讲。`,
          callout: { tone: 'warn', text: '堆只保证双亲和孩子之间的大小关系，兄弟之间、不同子树之间没有大小关系，所以堆不是有序序列。' },
        },
        {
          kind: 'example',
          id: 'ex-heap',
          title: '例题 · 建大根堆',
          problem: '将序列 $53, 17, 78, 9, 45, 65, 87, 32$ 建成大根堆，写出结果；再删除堆顶，写出调整后的堆。',
          steps: [
            '$n = 8$，从 $\\lfloor 8/2 \\rfloor = 4$ 号开始。4 号 $9$ 的孩子是 $32$，交换：$53, 17, 78, 32, 45, 65, 87, 9$。',
            '3 号 $78$ 的孩子 $65, 87$，与 87 交换：$53, 17, 87, 32, 45, 65, 78, 9$。',
            '2 号 $17$ 的孩子 $32, 45$，与 45 交换：$53, 45, 87, 32, 17, 65, 78, 9$。',
            '1 号 $53$ 的孩子 $45, 87$，与 87 交换；53 到 3 号，孩子 $65, 78$，再与 78 交换：$87, 45, 78, 32, 17, 65, 53, 9$。',
            '删除堆顶 87：末尾的 9 放到堆顶，与较大孩子 78 交换，再与较大孩子 65 交换：$78, 45, 65, 32, 17, 9, 53$。',
          ],
          answer: '大根堆为 $87, 45, 78, 32, 17, 65, 53, 9$；删除堆顶后为 $78, 45, 65, 32, 17, 9, 53$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-heap',
          title: '小测 · 堆的插入',
          question: '小根堆为 $5, 8, 12, 15, 10, 20, 30$，插入关键字 $3$ 并调整后，得到的小根堆是',
          options: [
            '$3, 5, 12, 8, 10, 20, 30, 15$',
            '$3, 5, 8, 12, 10, 20, 30, 15$',
            '$3, 8, 5, 15, 10, 20, 30, 12$',
            '$5, 8, 12, 15, 10, 20, 30, 3$',
          ],
          answer: 0,
          explanation: '3 放在 8 号位置，双亲是 4 号 15，交换；到 4 号后双亲是 2 号 8，交换；到 2 号后双亲是 1 号 5，交换。结果 $3, 5, 12, 8, 10, 20, 30, 15$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '哈夫曼树：每次合并权值最小的两棵；$n$ 个叶子共 $2n-1$ 个结点、无度为 1 的结点；WPL = 非叶结点权值之和。',
            '哈夫曼编码是前缀编码，左 0 右 1 读出路径即编码。',
            '并查集用双亲表示法：Find 找根，Union 把一个根挂到另一个根下；小树并大树使 Find 为 $O(\\log_2 n)$，再加路径压缩更快。',
            '堆是满足父子大小关系的完全二叉树：建堆从 $\\lfloor n/2 \\rfloor$ 往前向下调整 $O(n)$；插入向上调整、删堆顶向下调整都是 $O(\\log_2 n)$。',
          ],
        },
      ],
    },
  ],
}
