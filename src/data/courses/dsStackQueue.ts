import type { Chapter } from './schema'

/**
 * 数据结构 · 栈、队列和数组（4 课时）
 * 对应 408 大纲「栈、队列和数组」全部 6 个考点（ds.3.1 ~ ds.3.6），不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

const SQSTACK = `#define MaxSize 50
typedef struct {
    ElemType data[MaxSize];
    int top;                 // 栈顶指针：指向栈顶元素的下标
} SqStack;

void InitStack(SqStack &S) { S.top = -1; }            // 空栈 top = -1
bool StackEmpty(SqStack S) { return S.top == -1; }

bool Push(SqStack &S, ElemType x) {
    if (S.top == MaxSize - 1) return false;           // 栈满
    S.data[++S.top] = x;                              // 先加 1，再放元素
    return true;
}
bool Pop(SqStack &S, ElemType &x) {
    if (S.top == -1) return false;                    // 栈空
    x = S.data[S.top--];                              // 先取元素，再减 1
    return true;
}`

const CIRC_QUEUE = `#define MaxSize 50
typedef struct {
    ElemType data[MaxSize];
    int front, rear;         // front 指向队头元素，rear 指向队尾元素的下一个位置
} SqQueue;

void InitQueue(SqQueue &Q) { Q.front = Q.rear = 0; }
bool QueueEmpty(SqQueue Q) { return Q.front == Q.rear; }

bool EnQueue(SqQueue &Q, ElemType x) {
    if ((Q.rear + 1) % MaxSize == Q.front) return false;  // 队满（牺牲一个单元）
    Q.data[Q.rear] = x;
    Q.rear = (Q.rear + 1) % MaxSize;
    return true;
}
bool DeQueue(SqQueue &Q, ElemType &x) {
    if (Q.front == Q.rear) return false;                   // 队空
    x = Q.data[Q.front];
    Q.front = (Q.front + 1) % MaxSize;
    return true;
}`

const BRACKET = `// 检查字符串 str 中的 ( ) [ ] { } 是否匹配
bool BracketCheck(char str[], int n) {
    SqStack S; InitStack(S);
    for (int i = 0; i < n; i++) {
        char c = str[i];
        if (c == '(' || c == '[' || c == '{') {
            Push(S, c);                                  // 左括号：入栈等待配对
        } else if (c == ')' || c == ']' || c == '}') {
            char top;
            if (!Pop(S, top)) return false;              // 右括号多了
            if ((c == ')' && top != '(') ||
                (c == ']' && top != '[') ||
                (c == '}' && top != '{')) return false;  // 类型不配对
        }
    }
    return StackEmpty(S);                                // 左括号多了也不行
}`

export const DS_STACK_QUEUE_CHAPTER: Chapter = {
  id: 'stack-queue',
  title: '栈、队列和数组',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'stack',
      title: '栈：顺序栈、共享栈与出栈序列',
      minutes: 15,
      goal: '掌握栈的后进先出特性，写对顺序栈的判空判满与进出栈，会判断合法出栈序列。',
      syllabus: ['ds.3.1', 'ds.3.2', 'ds.3.3'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['栈'], quizKeyword: '栈' },
      steps: [
        {
          kind: 'explain',
          id: 'what',
          title: '只在一端进出的线性表',
          body: `**栈**是只允许在一端进行插入和删除的线性表。

- 允许操作的一端叫**栈顶**，另一端叫**栈底**；
- 插入叫**进栈**（Push），删除叫**出栈**（Pop）；
- 最后进去的元素最先出来：**后进先出**（LIFO）。

它仍然是线性表，只是把操作限制在了一端。`,
          callout: { tone: 'tip', text: '常考基本操作：InitStack、StackEmpty、Push、Pop、GetTop，时间复杂度都是 $O(1)$。' },
        },
        {
          kind: 'figure',
          id: 'sqstack',
          title: '顺序栈',
          figure: { type: 'code', lang: 'c', code: SQSTACK },
          caption: '这里 `top` 初值为 $-1$，指向**栈顶元素本身**：进栈 `++top`，出栈 `top--`；栈满条件 `top == MaxSize-1`。',
          body: '如果题目约定 `top` 初值为 $0$（指向栈顶元素的**下一个**位置），就要改成进栈 `data[top++] = x`、出栈 `x = data[--top]`，栈满 `top == MaxSize`。做题先看清约定。',
        },
        {
          kind: 'explain',
          id: 'shared-linked',
          title: '共享栈与链栈',
          body: `**共享栈**：两个栈共用一个数组，栈底分别在两端，向中间生长。

- 0 号栈 \`top0\` 初值 $-1$，1 号栈 \`top1\` 初值 \`MaxSize\`；
- 栈满：\`top1 - top0 == 1\`（两个栈顶相邻）。

好处是两个栈谁用得多谁就多占空间，只有整个数组都用完才会上溢。

**链栈**：用单链表实现，规定所有操作都在**表头**进行，通常不设头结点。优点是不存在栈满上溢，便于多个栈共享存储空间。`,
        },
        {
          kind: 'example',
          id: 'ex-sequence',
          title: '例题 · 这个出栈序列可能吗',
          problem: '进栈序列为 $1,2,3,4$（进栈过程中可以随时出栈）。判断出栈序列 $3,2,4,1$ 和 $4,1,2,3$ 是否可能。',
          steps: [
            '$3,2,4,1$：$1,2,3$ 进栈，$3$ 出；栈中剩 $1,2$，$2$ 在栈顶，$2$ 出；$4$ 进栈后出；最后 $1$ 出。可以。',
            '$4,1,2,3$：$4$ 第一个出，说明 $1,2,3$ 都已进栈且还在栈里，此时栈顶是 $3$。',
            '下一个出栈的只能是 $3$，不可能是 $1$。',
            '通用判断：某元素出栈后，比它先进栈、还留在栈里的元素必须按**逆序**出栈。',
          ],
          answer: '$3,2,4,1$ 可能；$4,1,2,3$ 不可能。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-impossible',
          title: '小测 · 找出不可能的序列',
          question: '进栈序列为 $a,b,c,d,e$，下列**不可能**的出栈序列是',
          options: ['$e,d,c,b,a$', '$a,b,c,d,e$', '$d,c,e,a,b$', '$c,d,b,e,a$'],
          answer: 2,
          explanation: '$d$ 先出，说明 $a,b,c$ 还在栈中，$c$ 出、$e$ 进出后，栈中剩 $a,b$，栈顶是 $b$，只能先出 $b$ 再出 $a$，不能先出 $a$。',
        },
        {
          kind: 'example',
          id: 'ex-catalan',
          title: '例题 · 一共有多少种出栈序列',
          problem: '$n$ 个不同元素依次进栈，能得到多少种不同的出栈序列？求 $n=3$ 时的值。',
          steps: [
            '结论：不同出栈序列的个数为 $\\dfrac{1}{n+1}\\mathrm{C}_{2n}^{n}$。',
            '$n=3$：$\\dfrac{1}{4}\\mathrm{C}_{6}^{3} = \\dfrac{20}{4} = 5$。',
            '验证：$123, 132, 213, 231, 321$ 共 5 种；唯独 $312$ 不可能（$3$ 先出时栈顶是 $2$）。',
          ],
          answer: '$n=3$ 时共 $5$ 种。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-count4',
          title: '小测 · 算一算',
          question: '$4$ 个不同元素依次进栈，不同的出栈序列共有多少种？',
          accept: ['14'],
          placeholder: '填一个数',
          explanation: '$\\dfrac{1}{5}\\mathrm{C}_{8}^{4} = \\dfrac{70}{5} = 14$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-shared',
          title: '小测 · 共享栈判满',
          question: '两个栈共享数组 `S[0..MaxSize-1]`，`top0` 初值 $-1$，`top1` 初值 `MaxSize`。栈满的条件是',
          options: ['`top0 == top1`', '`top0 + top1 == MaxSize`', '`top1 - top0 == 1`', '`top0 == MaxSize - 1`'],
          answer: 2,
          explanation: '两个栈顶指针都指向各自的栈顶元素，相邻时数组已无空位，即 `top1 - top0 == 1`。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '栈：只在栈顶插删，后进先出。',
            '`top` 初值 $-1$：进栈 `data[++top]`，出栈 `data[top--]`，满 `top == MaxSize-1`；初值不同则全部改写。',
            '共享栈满：`top1 - top0 == 1`；链栈在表头操作，不会上溢。',
            '判断出栈序列：某元素出栈时，先进栈且还在栈里的元素须逆序出栈；$n$ 个元素共 $\\frac{1}{n+1}\\mathrm{C}_{2n}^{n}$ 种。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'queue',
      title: '队列：循环队列、链队列与双端队列',
      minutes: 15,
      goal: '记牢循环队列的队空、队满和元素个数公式，理解链队列与受限双端队列。',
      syllabus: ['ds.3.1', 'ds.3.2', 'ds.3.3'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['队列'], quizKeyword: '队列' },
      steps: [
        {
          kind: 'explain',
          id: 'what',
          title: '一端进，另一端出',
          body: `**队列**也是操作受限的线性表：只允许在一端插入（**队尾**），在另一端删除（**队头**）。

先进去的先出来：**先进先出**（FIFO），就像排队买饭。`,
        },
        {
          kind: 'explain',
          id: 'false-overflow',
          title: '为什么要做成循环的',
          body: `用数组存队列，入队 \`rear\` 后移，出队 \`front\` 也后移。用一段时间后，\`rear\` 到了数组末尾，而前面出队留下的空位用不上，这叫**假溢出**。

解决办法：把数组看成首尾相接的环，下标用**取余**前进：

$$\\text{rear} = (\\text{rear} + 1) \\bmod \\text{MaxSize}$$`,
          callout: { tone: 'warn', text: '循环后，队空和队满都可能出现 `front == rear`，必须额外区分。' },
        },
        {
          kind: 'figure',
          id: 'circ',
          title: '循环队列（牺牲一个单元）',
          figure: { type: 'code', lang: 'c', code: CIRC_QUEUE },
          body: `最常用的约定：\`rear\` 指向队尾元素的下一个位置，**少用一个存储单元**。

- 队空：\`front == rear\`
- 队满：\`(rear + 1) % MaxSize == front\`
- 元素个数：\`(rear - front + MaxSize) % MaxSize\`

另外两种区分办法：增设 \`size\` 计数，或增设 \`tag\` 标记最近一次是入队还是出队。`,
        },
        {
          kind: 'example',
          id: 'ex-count',
          title: '例题 · 队里有几个元素',
          problem: '循环队列存于数组 `A[0..5]`，`front` 指向队头元素，`rear` 指向队尾元素的下一个位置。当前 `front = 3`，`rear = 0`。求队中元素个数；再入队 2 个元素后 `rear` 是多少？',
          steps: [
            '个数 $= (0 - 3 + 6) \\bmod 6 = 3$，即 `A[3]`、`A[4]`、`A[5]`。',
            '入队一个：$\\text{rear} = (0+1) \\bmod 6 = 1$；再入队一个：$\\text{rear} = 2$。',
            '检查是否溢出：此时 $(2+1) \\bmod 6 = 3 = \\text{front}$，队列刚好满了（5 个元素，牺牲 1 个单元）。',
          ],
          answer: '元素 $3$ 个；入队 2 个后 `rear = 2`，队列已满。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-count',
          title: '小测 · 元素个数',
          question: '循环队列 `MaxSize = 10`，`front = 8`，`rear = 3`（约定同上）。队中有几个元素？',
          accept: ['5'],
          placeholder: '填一个数',
          explanation: '$(3 - 8 + 10) \\bmod 10 = 5$，即下标 $8, 9, 0, 1, 2$。',
        },
        {
          kind: 'explain',
          id: 'linked',
          title: '链队列',
          body: `**链队列**是同时带队头指针和队尾指针的单链表，通常带头结点：

- 入队：在 \`rear\` 后插入新结点，\`rear\` 指向它；
- 出队：删除头结点后的第一个结点；若删的是最后一个结点，要把 \`rear\` 改回指向头结点；
- 队空：\`front == rear\`（都指向头结点）。

链队列不存在队满问题，适合数据元素个数变动较大的场合。`,
        },
        {
          kind: 'example',
          id: 'ex-deque',
          title: '例题 · 受限双端队列',
          problem: '**双端队列**两端都能插入和删除。**输入受限**的双端队列只允许一端插入、两端删除。输入序列 $1,2,3,4$，问 $4,1,3,2$ 能否由栈得到？能否由输入受限的双端队列得到？',
          steps: [
            '栈：$4$ 先出时栈顶是 $3$，下一个只能是 $3$，得不到 $4,1,3,2$。',
            '输入受限双端队列（从右端插入）：$1,2,3,4$ 全部插入，队列为 $[1,2,3,4]$。',
            '右端删 $4$；左端删 $1$；剩 $[2,3]$，右端删 $3$，再删 $2$，得到 $4,1,3,2$。',
          ],
          answer: '栈不能；输入受限的双端队列能。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-full',
          title: '小测 · 队满条件',
          question: '循环队列存于 `Q[0..m-1]`，`front` 指向队头元素，`rear` 指向队尾元素的下一个位置，少用一个单元。队满的条件是',
          options: ['`Q.rear == Q.front`', '`(Q.rear + 1) % m == Q.front`', '`(Q.front + 1) % m == Q.rear`', '`Q.rear - Q.front == m`'],
          answer: 1,
          explanation: '再放一个 `rear` 就会追上 `front`，此时认为队满。`rear == front` 是队空。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '队列：队尾进、队头出，先进先出。',
            '循环队列（少用一单元）：空 `front == rear`，满 `(rear+1)%M == front`，个数 `(rear-front+M)%M`。',
            '链队列带队头、队尾指针，删到最后一个结点要修改 `rear`，不会队满。',
            '双端队列两端可插删；输入受限 / 输出受限的题目，按规则逐步模拟。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'applications',
      title: '栈和队列的应用：括号匹配、表达式与递归',
      minutes: 16,
      goal: '会用栈做括号匹配、中缀转后缀和后缀求值，知道递归与层次遍历分别靠栈和队列。',
      syllabus: ['ds.3.6'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['应用', '表达式', '括号', '递归'], quizKeyword: '栈' },
      steps: [
        {
          kind: 'figure',
          id: 'bracket',
          title: '括号匹配',
          figure: { type: 'code', lang: 'c', code: BRACKET },
          caption: '最晚出现的左括号最先被配对，正好是后进先出，所以用栈。',
          body: '三种失败：右括号来了栈却空（右括号多）；栈顶类型不配对；扫描完栈不空（左括号多）。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-bracket',
          title: '小测 · 在哪里失配',
          question: '用上面的算法检查 `([)]`，扫描到第几个字符时发现不匹配？',
          accept: ['3', '第3个', '第三个'],
          placeholder: '填一个数',
          explanation: '`(`、`[` 依次入栈；第 3 个字符 `)` 到来时栈顶是 `[`，类型不配对。',
        },
        {
          kind: 'explain',
          id: 'postfix',
          title: '后缀表达式求值',
          body: `后缀表达式把运算符写在两个操作数之后，不需要括号，例如中缀 $(3+4)\\times 2$ 的后缀是 \`3 4 + 2 *\`。

求值规则（栈里放**操作数**）：从左往右扫描

1. 遇到操作数，入栈；
2. 遇到运算符，连续弹出两个操作数，**先弹出的是右操作数**，计算后把结果入栈；
3. 扫描完，栈中唯一的数就是结果。`,
          callout: { tone: 'warn', text: '减法和除法要注意顺序：后弹出的是左操作数，算「左 − 右」「左 ÷ 右」。' },
        },
        {
          kind: 'example',
          id: 'ex-infix',
          title: '例题 · 中缀转后缀',
          problem: '把中缀表达式 $a+b*(c-d)/e$ 转成后缀表达式。',
          steps: [
            '规则（栈里放**运算符**）：操作数直接输出；`(` 入栈；`)` 则依次弹出输出直到 `(`；运算符则先弹出栈中优先级**不低于**它的运算符（遇 `(` 停），再入栈。',
            '`a` 输出；`+` 入栈；`b` 输出；`*` 优先级高于 `+`，入栈；`(` 入栈；`c` 输出；`-` 入栈（栈顶是 `(`）；`d` 输出。此时输出 `a b c d`。',
            '`)`：弹出 `-` 输出，丢掉 `(`。输出 `a b c d -`，栈中 `+ *`。',
            '`/`：栈顶 `*` 与它同级，弹出输出；`+` 级别低，停；`/` 入栈。`e` 输出。',
            '扫描完，依次弹出 `/`、`+`。',
          ],
          answer: '`a b c d - * e / +`',
        },
        {
          kind: 'example',
          id: 'ex-eval',
          title: '例题 · 后缀求值',
          problem: '计算后缀表达式 `6 2 / 3 1 - *` 的值，并写出处理到 `-` 之后栈中的内容（栈底在左）。',
          steps: [
            '`6`、`2` 入栈；遇 `/`：弹出 $2$（右）、$6$（左），$6 \\div 2 = 3$ 入栈。栈：$3$。',
            '`3`、`1` 入栈。栈：$3, 3, 1$。',
            '遇 `-`：弹出 $1$（右）、$3$（左），$3 - 1 = 2$ 入栈。栈：$3, 2$。',
            '遇 `*`：$3 \\times 2 = 6$。',
          ],
          answer: '处理完 `-` 后栈中为 $3, 2$；表达式的值为 $6$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-which-stack',
          title: '小测 · 栈里放的是什么',
          question: '关于用栈处理表达式，下列说法正确的是',
          options: [
            '中缀转后缀时，栈中存放操作数',
            '后缀表达式求值时，栈中存放运算符',
            '中缀转后缀时，栈中存放运算符和左括号',
            '后缀表达式求值必须借助两个栈',
          ],
          answer: 2,
          explanation: '转换时操作数直接输出，栈里只有运算符和 `(`；求值时栈里只有操作数，一个栈就够。',
        },
        {
          kind: 'explain',
          id: 'recursion-queue',
          title: '递归靠栈，层次靠队列',
          body: `**栈与递归**：每次函数调用，系统把返回地址、实参、局部变量压入**调用栈**；返回时出栈。所以递归可以改写成用栈的非递归算法；递归层数太深会导致栈溢出。

**队列的应用**：

- 树的**层次遍历**、图的**广度优先搜索**：先访问的结点，其孩子 / 邻接点也先处理；
- 计算机系统中的**缓冲区**（如主机与打印机速度不匹配）、多个进程排队等待 CPU 等资源。`,
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '括号匹配：左括号入栈，右括号与栈顶配对；三种失败情况都要判断。',
            '中缀转后缀：栈放运算符，弹出优先级不低于当前运算符的，`(` 处停止。',
            '后缀求值：栈放操作数，先弹出的是右操作数。',
            '递归依靠调用栈；层次遍历、BFS、缓冲区依靠队列。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'array-matrix',
      title: '多维数组与特殊矩阵的压缩存储',
      minutes: 16,
      goal: '会按行优先 / 列优先算地址，会推对称矩阵、三角矩阵、三对角矩阵压缩后的下标。',
      syllabus: ['ds.3.4', 'ds.3.5'],
      examLink: { domain: 'cs_408', subject: '数据结构', chapterAny: ['数组', '特殊矩阵', '稀疏矩阵'], quizKeyword: '矩阵' },
      steps: [
        {
          kind: 'explain',
          id: 'multi',
          title: '二维数组怎么放进一维内存',
          body: `内存是一维的，二维数组 $A[0..m-1][0..n-1]$ 有两种映射方式（每个元素占 $L$ 个单元）：

**行优先**：先存第 0 行，再存第 1 行……

$$\\mathrm{LOC}(a_{i,j}) = \\mathrm{LOC}(a_{0,0}) + (i \\times n + j) \\times L$$

**列优先**：先存第 0 列，再存第 1 列……

$$\\mathrm{LOC}(a_{i,j}) = \\mathrm{LOC}(a_{0,0}) + (j \\times m + i) \\times L$$`,
          callout: { tone: 'warn', text: '公式的本质是「前面有多少个元素」。下标从 1 开始时先把 $i, j$ 各减 1 再套用，不要死记。' },
        },
        {
          kind: 'example',
          id: 'ex-address',
          title: '例题 · 行优先与列优先',
          problem: '二维数组 `int A[6][8]`（下标从 0 开始），每个元素占 $4$ 个字节，`A[0][0]` 的地址为 $1000$。分别按行优先和列优先求 `A[3][5]` 的地址。',
          steps: [
            '行优先：前面有 $3$ 整行共 $3 \\times 8 = 24$ 个，再加本行前 $5$ 个，共 $29$ 个。地址 $1000 + 29 \\times 4 = 1116$。',
            '列优先：前面有 $5$ 整列共 $5 \\times 6 = 30$ 个，再加本列前 $3$ 个，共 $33$ 个。地址 $1000 + 33 \\times 4 = 1132$。',
          ],
          answer: '行优先 $1116$，列优先 $1132$。',
        },
        {
          kind: 'explain',
          id: 'symmetric',
          title: '对称矩阵与三角矩阵',
          body: `**压缩存储**：值相同的元素只存一份，零元素不存。

**对称矩阵**（$a_{i,j} = a_{j,i}$）只存下三角（含对角线）共 $\\frac{n(n+1)}{2}$ 个元素，按行优先放进一维数组 $B[0..\\frac{n(n+1)}{2}-1]$。矩阵下标从 1 开始时：

$$k = \\frac{i(i-1)}{2} + j - 1 \\quad (i \\ge j)$$

前 $i-1$ 行共 $1+2+\\cdots+(i-1)$ 个元素，再加本行前 $j-1$ 个。若 $i < j$，交换 $i, j$ 再算。

**下三角矩阵**（上三角全是同一常数 $c$）：同样存下三角，最后多一个位置存 $c$。上三角矩阵同理，按行存上三角。`,
        },
        {
          kind: 'example',
          id: 'ex-symmetric',
          title: '例题 · 对称矩阵求下标',
          problem: '$10$ 阶对称矩阵 $A$（下标从 1 开始）按行优先压缩存储其下三角到 $B[0..54]$。求 $a_{7,5}$ 和 $a_{5,7}$ 在 $B$ 中的下标。',
          steps: [
            '$a_{7,5}$ 在下三角（$i \\ge j$）：前 $6$ 行共 $\\frac{6 \\times 7}{2} = 21$ 个元素。',
            '本行在它之前有 $a_{7,1} \\sim a_{7,4}$ 共 $4$ 个，所以 $k = 21 + 4 = 25$。',
            '$a_{5,7}$ 在上三角，没有单独存放，等于 $a_{7,5}$，下标相同。',
          ],
          answer: '都是 $B[25]$。',
        },
        {
          kind: 'explain',
          id: 'tridiagonal-sparse',
          title: '三对角矩阵与稀疏矩阵',
          body: `**三对角矩阵**：非零元素只在主对角线及其上下相邻两条对角线上（$|i-j| \\le 1$），共 $3n-2$ 个。按行优先存入 $B[0..3n-3]$，下标从 1 开始时

$$k = 2i + j - 3$$

可以这样推：前 $i-1$ 行共 $3(i-1)-1$ 个元素，本行前面还有 $j-i+1$ 个，相加得 $2i+j-3$。

**稀疏矩阵**：非零元素很少且分布没有规律，只存非零元素的**三元组**（行，列，值），还要记录矩阵的行数、列数。也可用**十字链表**存储。用三元组存储后就失去了随机存取特性。`,
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-tridiagonal',
          title: '小测 · 三对角下标',
          question: '$100$ 阶三对角矩阵（下标从 1 开始）按行优先压缩存储到 $B[0..297]$，元素 $a_{30,30}$ 在 $B$ 中的下标是多少？',
          accept: ['87'],
          placeholder: '填一个数',
          explanation: '$k = 2 \\times 30 + 30 - 3 = 87$。验证：前 29 行共 $3 \\times 29 - 1 = 86$ 个，本行前面还有 $a_{30,29}$ 一个，所以是第 88 个，下标 $87$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-sparse',
          title: '小测 · 稀疏矩阵',
          question: '稀疏矩阵采用三元组表压缩存储后，下列说法正确的是',
          options: [
            '仍可按下标随机存取任一元素',
            '只需存储非零元素的值',
            '需存储非零元素的行号、列号和值，并失去随机存取特性',
            '三元组表只能用十字链表实现',
          ],
          answer: 2,
          explanation: '只存值无法确定位置，所以要存（行，列，值）；查某个元素需要查找三元组表，不能直接按下标算地址。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '多维数组：行优先 $(i \\times n + j)L$，列优先 $(j \\times m + i)L$；本质是数前面有几个元素。',
            '对称矩阵（下标从 1）：$k = \\frac{i(i-1)}{2} + j - 1$，$i < j$ 时交换。',
            '三角矩阵多存一个常数；三对角矩阵 $k = 2i + j - 3$。',
            '稀疏矩阵存三元组或十字链表，失去随机存取。',
          ],
          body: '做压缩存储题，先确认三件事：矩阵下标从 0 还是 1 开始、数组下标从 0 还是 1 开始、按行还是按列存。',
        },
      ],
    },
  ],
}
