import type { Chapter } from './schema'

/**
 * 线性代数 · 向量（4 课时）
 * 对应数学大纲线性代数「向量」全部 5 个考点（la.3.1 ~ la.3.5）。
 * 其中 la.3.4（向量空间、基变换与坐标变换、过渡矩阵）仅数一要求，已在第 4 课标题与正文中标出；其余为数一、数二、数三共同内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const LA_VECTOR_CHAPTER: Chapter = {
  id: 'vector-group',
  title: '向量',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'vec-linear-combination',
      title: '线性组合与线性表示',
      minutes: 14,
      goal: '理解向量的线性组合，会把「能否线性表示」转化为「方程组是否有解」，用秩来判断。',
      syllabus: ['la.3.1'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['线性表示', '向量组与线性方程组'],
        quizKeyword: '线性表示',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '向量与线性组合',
          body: `$n$ 个数排成一列 $\\alpha=(a_1,a_2,\\cdots,a_n)^T$，叫 $n$ 维列向量（排成一行就是行向量）。考研里默认写成列向量。

给定向量组 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_s$ 和一组数 $k_1,k_2,\\cdots,k_s$，向量
$$k_1\\alpha_1+k_2\\alpha_2+\\cdots+k_s\\alpha_s$$
叫做这个向量组的一个**线性组合**。

如果某个向量 $\\beta$ 恰好等于某个线性组合，就说 **$\\beta$ 可由 $\\alpha_1,\\cdots,\\alpha_s$ 线性表示**，$k_1,\\cdots,k_s$ 叫表示系数。`,
          callout: { tone: 'tip', text: '零向量可由任何向量组线性表示（系数全取 $0$）；$\\mathbb{R}^n$ 中任一向量都可由单位向量 $e_1,\\cdots,e_n$ 线性表示，系数就是它的各个分量。' },
        },
        {
          kind: 'explain',
          id: 'to-system',
          title: '线性表示 ⇔ 方程组有解',
          body: `把 $\\alpha_1,\\cdots,\\alpha_s$ 并排成矩阵 $A=(\\alpha_1,\\alpha_2,\\cdots,\\alpha_s)$，系数排成 $x=(x_1,\\cdots,x_s)^T$，则
$$x_1\\alpha_1+\\cdots+x_s\\alpha_s=\\beta \\iff Ax=\\beta .$$

所以：

| $\\beta$ 与 $\\alpha_1,\\cdots,\\alpha_s$ 的关系 | 方程组 $Ax=\\beta$ | 秩的条件 |
| --- | --- | --- |
| 不能线性表示 | 无解 | $r(A)<r(A,\\beta)$ |
| 能表示，且表示法唯一 | 唯一解 | $r(A)=r(A,\\beta)=s$ |
| 能表示，表示法不唯一 | 无穷多解 | $r(A)=r(A,\\beta)<s$ |

做题就是一件事：把增广矩阵 $(A\\mid\\beta)$ 做**初等行变换**化成阶梯形，看秩、再回代求系数。`,
          callout: { tone: 'warn', text: '把向量**按列**排进矩阵再做行变换；如果题目给的是行向量，先转置成列。' },
        },
        {
          kind: 'explain',
          id: 'group',
          title: '一个向量组由另一个向量组表示',
          body: `若向量组 $\\beta_1,\\cdots,\\beta_t$ 中**每一个**都能由 $\\alpha_1,\\cdots,\\alpha_s$ 线性表示，就说向量组 $B=(\\beta_1,\\cdots,\\beta_t)$ 可由向量组 $A=(\\alpha_1,\\cdots,\\alpha_s)$ 线性表示。写成矩阵就是存在 $s\\times t$ 矩阵 $K$，使
$$B=AK .$$

判定方法和单个向量一样：$B$ 可由 $A$ 线性表示 $\\iff$ 矩阵方程 $AX=B$ 有解 $\\iff r(A)=r(A,B)$。

反过来看矩阵乘法：$C=AB$ 的每一列都是 $A$ 的列向量的线性组合，组合系数就是 $B$ 对应列的元素。`,
        },
        {
          kind: 'example',
          id: 'ex-basic',
          title: '例题 · 求表示系数',
          problem: '设 $\\alpha_1=(1,2,0)^T$，$\\alpha_2=(0,1,1)^T$，$\\beta=(2,7,3)^T$。$\\beta$ 能否由 $\\alpha_1,\\alpha_2$ 线性表示？能的话写出表示式。',
          steps: [
            '设 $x_1\\alpha_1+x_2\\alpha_2=\\beta$，即 $\\begin{cases}x_1=2\\\\2x_1+x_2=7\\\\x_2=3\\end{cases}$。',
            '对增广矩阵做行变换：$\\begin{pmatrix}1&0&2\\\\2&1&7\\\\0&1&3\\end{pmatrix}\\to\\begin{pmatrix}1&0&2\\\\0&1&3\\\\0&1&3\\end{pmatrix}\\to\\begin{pmatrix}1&0&2\\\\0&1&3\\\\0&0&0\\end{pmatrix}$。',
            '$r(A)=r(A,\\beta)=2$，等于向量个数，表示法唯一：$x_1=2$，$x_2=3$。',
            '验算：$2(1,2,0)^T+3(0,1,1)^T=(2,7,3)^T$。',
          ],
          answer: '能，且唯一：$\\beta=2\\alpha_1+3\\alpha_2$。',
        },
        {
          kind: 'example',
          id: 'ex-param',
          title: '例题 · 含参数的线性表示',
          problem: '设 $\\alpha_1=(1,1,1)^T$，$\\alpha_2=(1,2,3)^T$，$\\alpha_3=(1,3,a)^T$，$\\beta=(1,2,b)^T$。问 $a,b$ 取何值时：(1) $\\beta$ 不能由 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性表示；(2) 能唯一表示；(3) 能表示但不唯一。',
          steps: [
            '对 $(A\\mid\\beta)$ 做行变换：$\\begin{pmatrix}1&1&1&1\\\\1&2&3&2\\\\1&3&a&b\\end{pmatrix}\\to\\begin{pmatrix}1&1&1&1\\\\0&1&2&1\\\\0&2&a-1&b-1\\end{pmatrix}\\to\\begin{pmatrix}1&1&1&1\\\\0&1&2&1\\\\0&0&a-5&b-3\\end{pmatrix}$。',
            '$a\\ne5$：$r(A)=r(A,\\beta)=3$，唯一表示（也可直接看 $|A|=a-5\\ne0$）。',
            '$a=5$，$b\\ne3$：最后一行变成 $(0,0,0\\mid b-3)$，$r(A)=2<r(A,\\beta)=3$，不能表示。',
            '$a=5$，$b=3$：$r(A)=r(A,\\beta)=2<3$，表示法有无穷多种。比如 $\\beta=\\alpha_2$ 就是其中一种（$\\beta$ 此时正好等于 $\\alpha_2$）。',
          ],
          answer: '(1) $a=5$ 且 $b\\ne3$；(2) $a\\ne5$（$b$ 任意）；(3) $a=5$ 且 $b=3$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-criterion',
          title: '小测 · 判定条件',
          question: '设 $A=(\\alpha_1,\\cdots,\\alpha_s)$。$\\beta$ 可由 $\\alpha_1,\\cdots,\\alpha_s$ 线性表示的**充要**条件是',
          options: [
            '$\\alpha_1,\\cdots,\\alpha_s$ 中有非零向量',
            '$r(A)=s$',
            '$r(A)=r(A,\\beta)$',
            '$s$ 不小于向量的维数 $n$',
          ],
          answer: 2,
          explanation: '能线性表示 $\\iff Ax=\\beta$ 有解 $\\iff r(A)=r(A,\\beta)$。$r(A)=s$ 只说明若能表示则表示法唯一，并不保证能表示；其余两项与能否表示无必然关系。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-coef',
          title: '小测 · 算一个系数',
          question: '设 $\\alpha_1=(1,1)^T$，$\\alpha_2=(1,2)^T$，$\\beta=(3,5)^T=x\\alpha_1+y\\alpha_2$，则 $y=$ ？',
          accept: ['2', '$2$'],
          placeholder: '填一个数',
          explanation: '$\\begin{cases}x+y=3\\\\x+2y=5\\end{cases}$，两式相减得 $y=2$，进而 $x=1$。验算：$(1,1)^T+2(1,2)^T=(3,5)^T$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$\\beta$ 可由 $\\alpha_1,\\cdots,\\alpha_s$ 线性表示 $\\iff Ax=\\beta$ 有解 $\\iff r(A)=r(A,\\beta)$。',
            '表示法唯一 $\\iff r(A)=r(A,\\beta)=s$；不唯一 $\\iff r(A)=r(A,\\beta)<s$。',
            '向量组 $B$ 可由 $A$ 线性表示 $\\iff$ 存在 $K$ 使 $B=AK$ $\\iff r(A)=r(A,B)$。',
            '方法固定：向量按列排、增广矩阵做初等行变换、看秩、回代求系数；含参数时按「最后一行」分情况。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'vec-dependence',
      title: '线性相关与线性无关',
      minutes: 16,
      goal: '掌握线性相关、线性无关的定义和判定方法，记牢几条常用结论。',
      syllabus: ['la.3.2'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['线性相关', '线性无关'],
        quizKeyword: '线性相关',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '定义：有没有「非平凡」的零组合',
          body: `对向量组 $\\alpha_1,\\cdots,\\alpha_s$，如果存在**不全为零**的数 $k_1,\\cdots,k_s$，使
$$k_1\\alpha_1+k_2\\alpha_2+\\cdots+k_s\\alpha_s=0,$$
就说这个向量组**线性相关**；否则（只有系数全为零时组合才等于 $0$）叫**线性无关**。

换成方程组：令 $A=(\\alpha_1,\\cdots,\\alpha_s)$，

- 线性相关 $\\iff Ax=0$ 有非零解 $\\iff r(A)<s$；
- 线性无关 $\\iff Ax=0$ 只有零解 $\\iff r(A)=s$。

特殊情形：

- 一个向量：相关 $\\iff$ 它是零向量；
- 两个向量：相关 $\\iff$ 对应分量成比例；
- $s$ 个 $n$ 维向量，$s=n$ 时：相关 $\\iff |A|=0$。`,
          callout: { tone: 'warn', text: '「线性相关」等价于「**至少有一个**向量可由其余向量线性表示」，不是「每一个」都能被其余表示。' },
        },
        {
          kind: 'explain',
          id: 'theorems',
          title: '常用结论',
          body: `1. **部分与整体**：部分组相关 $\\Rightarrow$ 整体相关；整体无关 $\\Rightarrow$ 任一部分组无关。含零向量的向量组一定相关。
2. **加长与截短**：一组无关的向量，每个都在相同位置添上分量（加长），仍无关；一组相关的向量，去掉相同位置的分量（截短），仍相关。
3. **个数超过维数**：$n+1$ 个（或更多）$n$ 维向量一定相关。
4. **唯一表示**：若 $\\alpha_1,\\cdots,\\alpha_s$ 无关，而 $\\alpha_1,\\cdots,\\alpha_s,\\beta$ 相关，则 $\\beta$ 可由 $\\alpha_1,\\cdots,\\alpha_s$ 线性表示，且表示法唯一。
5. **以少表多**：若 $\\beta_1,\\cdots,\\beta_t$ 可由 $\\alpha_1,\\cdots,\\alpha_s$ 线性表示，且 $t>s$，则 $\\beta_1,\\cdots,\\beta_t$ 线性相关。等价说法：无关组不能被个数更少的向量组表示。`,
          callout: { tone: 'tip', text: '抽象向量组的题，常用「设 $k_1\\beta_1+\\cdots=0$ → 化成 $\\alpha$ 的组合 → 用 $\\alpha$ 无关得系数方程组」，或写成 $(\\beta_1,\\cdots,\\beta_s)=(\\alpha_1,\\cdots,\\alpha_s)K$ 看 $K$ 的秩。' },
        },
        {
          kind: 'example',
          id: 'ex-concrete',
          title: '例题 · 具体向量组',
          problem: '设 $\\alpha_1=(1,0,1)^T$，$\\alpha_2=(2,1,3)^T$，$\\alpha_3=(0,1,t)^T$。$t$ 为何值时向量组线性相关？此时把 $\\alpha_3$ 用 $\\alpha_1,\\alpha_2$ 表示出来。',
          steps: [
            '三个三维向量，看行列式：$|\\alpha_1,\\alpha_2,\\alpha_3|=\\begin{vmatrix}1&2&0\\\\0&1&1\\\\1&3&t\\end{vmatrix}$。',
            '按第一列展开：$1\\cdot(t-3)+1\\cdot(2\\cdot1-0\\cdot1)=t-3+2=t-1$。',
            '所以 $t=1$ 时 $|A|=0$，向量组线性相关；$t\\ne1$ 时线性无关。',
            '$t=1$ 时 $\\alpha_3=(0,1,1)^T$。观察 $\\alpha_2-2\\alpha_1=(2,1,3)^T-(2,0,2)^T=(0,1,1)^T$。',
          ],
          answer: '$t=1$ 时线性相关，且 $\\alpha_3=-2\\alpha_1+\\alpha_2$。',
        },
        {
          kind: 'example',
          id: 'ex-abstract',
          title: '例题 · 抽象向量组',
          problem: '已知 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关。判断：(1) $\\alpha_1+\\alpha_2,\\ \\alpha_2+\\alpha_3,\\ \\alpha_3+\\alpha_1$；(2) $\\alpha_1+\\alpha_2,\\ \\alpha_2+\\alpha_3,\\ \\alpha_3-\\alpha_1$ 是否线性无关。',
          steps: [
            '(1) 写成 $(\\beta_1,\\beta_2,\\beta_3)=(\\alpha_1,\\alpha_2,\\alpha_3)K$，$K=\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix}$。',
            '$|K|=1\\cdot(1-0)-0+1\\cdot(1-0)=2\\ne0$，$K$ 可逆，于是 $r(\\beta_1,\\beta_2,\\beta_3)=r(\\alpha_1,\\alpha_2,\\alpha_3)=3$，线性无关。',
            '(2) 此时 $K=\\begin{pmatrix}1&0&-1\\\\1&1&0\\\\0&1&1\\end{pmatrix}$，$|K|=1\\cdot1-0+(-1)\\cdot1=0$。',
            '直接找出关系：$(\\alpha_1+\\alpha_2)-(\\alpha_2+\\alpha_3)+(\\alpha_3-\\alpha_1)=0$，系数 $1,-1,1$ 不全为零。',
          ],
          answer: '(1) 线性无关；(2) 线性相关。结论：$\\alpha$ 组无关时，$\\beta$ 组无关 $\\iff$ 表示矩阵 $K$（方阵）可逆。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-statement',
          title: '小测 · 哪个说法对',
          question: '下列说法中**正确**的是',
          options: [
            '若 $\\alpha_1,\\cdots,\\alpha_s$ 线性相关，则 $\\alpha_1$ 一定可由 $\\alpha_2,\\cdots,\\alpha_s$ 线性表示',
            '若 $\\alpha_1,\\cdots,\\alpha_s$ 中任意两个向量都不成比例，则它们线性无关',
            '若 $\\alpha_1,\\cdots,\\alpha_s$ 线性无关，则其中任意一部分向量也线性无关',
            '若存在全为零的 $k_1,\\cdots,k_s$ 使 $\\sum k_i\\alpha_i=0$，则 $\\alpha_1,\\cdots,\\alpha_s$ 线性无关',
          ],
          answer: 2,
          explanation: '整体无关则部分无关，C 正确。A：相关只保证**某一个**能被其余表示，未必是 $\\alpha_1$（例如 $\\alpha_1=e_1$，$\\alpha_2=0$）。B：$(1,0)^T,(0,1)^T,(1,1)^T$ 两两不成比例，但三个二维向量必相关。D：系数全为零时组合总是 $0$，说明不了任何事。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-two',
          title: '小测 · 两个向量',
          question: '向量 $\\alpha_1=(1,2)^T$ 与 $\\alpha_2=(2,a)^T$ 线性相关，则 $a=$ ？',
          accept: ['4', '$4$'],
          placeholder: '填一个数',
          explanation: '两个向量相关 $\\iff$ 分量成比例：$\\dfrac{2}{1}=\\dfrac{a}{2}$，得 $a=4$。也可看行列式 $\\begin{vmatrix}1&2\\\\2&a\\end{vmatrix}=a-4=0$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '相关 $\\iff$ 有不全为零的系数使组合为 $0$ $\\iff Ax=0$ 有非零解 $\\iff r(A)<s$；方阵情形 $\\iff |A|=0$。',
            '部分相关则整体相关，整体无关则部分无关；无关组加长仍无关，相关组截短仍相关。',
            '$n+1$ 个 $n$ 维向量必相关；「以少表多，多必相关」。',
            '$\\alpha$ 无关、加上 $\\beta$ 后相关 $\\Rightarrow$ $\\beta$ 可由 $\\alpha$ 唯一表示。',
            '抽象向量组：写成 $B=AK$，$\\alpha$ 组无关时 $r(B)=r(K)$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'vec-rank',
      title: '极大无关组、等价向量组与秩',
      minutes: 16,
      goal: '会求向量组的秩和极大无关组并用它表示其余向量，理解等价向量组和「三秩相等」。',
      syllabus: ['la.3.3'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['极大线性无关组', '极大无关组', '向量组的秩', '向量组的等价', '线性表示与秩'],
        quizKeyword: '极大无关组',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '极大无关组与向量组的秩',
          body: `从向量组 $T$ 里挑出 $r$ 个向量 $\\alpha_{i_1},\\cdots,\\alpha_{i_r}$，如果

1. 它们线性无关；
2. $T$ 中任一向量都可由它们线性表示（等价说法：再添进任何一个向量就相关），

就叫它是 $T$ 的一个**极大线性无关组**，简称极大无关组。它所含向量的个数 $r$ 叫**向量组的秩**。

- 极大无关组一般不唯一，但个数都一样，所以秩是确定的。
- 向量组线性无关 $\\iff$ 秩等于向量个数。
- 只含零向量的向量组秩为 $0$。`,
        },
        {
          kind: 'explain',
          id: 'three-rank',
          title: '三秩相等与求法',
          body: `**三秩相等**：矩阵 $A$ 的秩 $=$ $A$ 的列向量组的秩 $=$ $A$ 的行向量组的秩。

**关键事实**：对矩阵做**初等行变换**，不改变列向量之间的线性关系。也就是说，若 $A=(\\alpha_1,\\cdots,\\alpha_s)$ 经行变换化为 $B=(\\beta_1,\\cdots,\\beta_s)$，那么 $\\alpha$ 之间满足的线性关系，$\\beta$ 之间也满足，反之亦然。

所以求极大无关组的步骤是：

1. 向量按列排成 $A$；
2. 只做初等行变换，化成**行最简形**；
3. 非零行数就是秩；各非零行首个非零元（主元）所在的列，对应的原向量就是一个极大无关组；
4. 其余列在行最简形里的元素，就是用极大无关组表示它时的系数。`,
          callout: { tone: 'warn', text: '求极大无关组时**不能做列变换**，列变换会打乱列向量之间的关系。' },
        },
        {
          kind: 'example',
          id: 'ex-max',
          title: '例题 · 求秩与极大无关组',
          problem: '设 $\\alpha_1=(1,-1,2,4)^T$，$\\alpha_2=(0,3,1,2)^T$，$\\alpha_3=(3,0,7,14)^T$，$\\alpha_4=(1,-2,2,0)^T$。求向量组的秩和一个极大无关组，并把其余向量用它表示。',
          steps: [
            '按列排成 $A$ 并做行变换：$A=\\begin{pmatrix}1&0&3&1\\\\-1&3&0&-2\\\\2&1&7&2\\\\4&2&14&0\\end{pmatrix}\\to\\begin{pmatrix}1&0&3&1\\\\0&3&3&-1\\\\0&1&1&0\\\\0&2&2&-4\\end{pmatrix}$。',
            '交换第二、三行，再消元：$\\to\\begin{pmatrix}1&0&3&1\\\\0&1&1&0\\\\0&0&0&-1\\\\0&0&0&-4\\end{pmatrix}\\to\\begin{pmatrix}1&0&3&0\\\\0&1&1&0\\\\0&0&0&1\\\\0&0&0&0\\end{pmatrix}$。',
            '三个非零行，秩为 $3$；主元在第 $1,2,4$ 列，所以 $\\alpha_1,\\alpha_2,\\alpha_4$ 是一个极大无关组。',
            '第 3 列是 $(3,1,0,0)^T$，表示 $\\alpha_3=3\\alpha_1+\\alpha_2$。验算：$3(1,-1,2,4)^T+(0,3,1,2)^T=(3,0,7,14)^T$。',
          ],
          answer: '秩为 $3$，$\\alpha_1,\\alpha_2,\\alpha_4$ 是一个极大无关组，$\\alpha_3=3\\alpha_1+\\alpha_2$。（$\\alpha_2,\\alpha_3,\\alpha_4$ 也是极大无关组，极大无关组不唯一。）',
        },
        {
          kind: 'explain',
          id: 'equiv',
          title: '等价向量组与秩的不等式',
          body: `两个向量组如果**能互相线性表示**，就叫**等价向量组**。

- 若向量组 $B$ 可由 $A$ 线性表示，则 $r(B)\\le r(A)$。
- $A$ 与 $B$ 等价 $\\iff r(A)=r(B)=r(A,B)$。
- 向量组和它的任一极大无关组等价；同一向量组的两个极大无关组也等价。

由此马上得到矩阵秩的常用不等式：$AB$ 的列可由 $A$ 的列表示，所以 $r(AB)\\le r(A)$；同理看行得 $r(AB)\\le r(B)$。`,
          callout: { tone: 'warn', text: '秩相等**不一定**等价：$(1,0)^T$ 与 $(0,1)^T$ 秩都是 $1$，但不能互相表示。必须再加上 $r(A,B)$ 也相等。' },
        },
        {
          kind: 'example',
          id: 'ex-param-rank',
          title: '例题 · 含参数的秩',
          problem: '设 $\\alpha_1=(1,2,3)^T$，$\\alpha_2=(2,4,a)^T$，$\\alpha_3=(3,6,9)^T$，求向量组的秩。',
          steps: [
            '先看已知关系：$\\alpha_3=3\\alpha_1$，所以 $\\alpha_3$ 不增加秩，秩 $=r(\\alpha_1,\\alpha_2)$。',
            '$\\alpha_2-2\\alpha_1=(0,0,a-6)^T$。',
            '$a\\ne6$ 时 $\\alpha_1$ 与 $\\alpha_2$ 不成比例，$r=2$，$\\alpha_1,\\alpha_2$ 是极大无关组。',
            '$a=6$ 时 $\\alpha_2=2\\alpha_1$，三个向量都是 $\\alpha_1$ 的倍数，$r=1$。',
          ],
          answer: '$a\\ne6$ 时秩为 $2$；$a=6$ 时秩为 $1$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-equiv',
          title: '小测 · 线性表示与秩',
          question: '若向量组 (I) 可由向量组 (II) 线性表示，则一定有',
          options: [
            '(I) 所含向量个数不超过 (II) 所含向量个数',
            '$r(\\text{I})\\le r(\\text{II})$',
            '(I) 与 (II) 等价',
            '若 (II) 线性无关，则 (I) 也线性无关',
          ],
          answer: 1,
          explanation: '被表示的一方秩不超过表示它的一方：$r(\\text{I})\\le r(\\text{II})$。A：(I) 可以由许多重复向量组成，个数可以更多；C：反方向不一定能表示；D：(I) 可以含零向量，仍能被无关组表示。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rank',
          title: '小测 · 求秩',
          question: '向量组 $\\alpha_1=(1,0,1)^T$，$\\alpha_2=(0,1,1)^T$，$\\alpha_3=(1,1,2)^T$，$\\alpha_4=(2,1,3)^T$ 的秩是多少？',
          accept: ['2', '$2$'],
          placeholder: '填一个数',
          explanation: '$\\alpha_1,\\alpha_2$ 不成比例，无关；又 $\\alpha_3=\\alpha_1+\\alpha_2$，$\\alpha_4=2\\alpha_1+\\alpha_2$，所以秩为 $2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '极大无关组：自身无关，且能表示整组；它的个数就是向量组的秩。',
            '三秩相等：矩阵的秩 = 列秩 = 行秩。',
            '求法：按列排、只做行变换化行最简形，主元列对应原向量是极大无关组，非主元列的元素就是表示系数。',
            '$B$ 可由 $A$ 表示 $\\Rightarrow r(B)\\le r(A)$；$A,B$ 等价 $\\iff r(A)=r(B)=r(A,B)$；$r(AB)\\le\\min\\{r(A),r(B)\\}$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'vec-inner-product-space',
      title: '内积与正交矩阵；向量空间与过渡矩阵（数一）',
      minutes: 18,
      goal: '会算内积、长度，会用施密特方法正交化，掌握正交矩阵性质；数一考生还要会求过渡矩阵和坐标变换。',
      syllabus: ['la.3.5', 'la.3.4'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['内积', '正交规范化', '规范正交基', '向量空间', '过渡矩阵', '基下坐标'],
        quizKeyword: '正交',
      },
      steps: [
        {
          kind: 'explain',
          id: 'inner',
          title: '内积、长度与正交',
          body: `本课前半部分（内积、施密特正交化、正交矩阵）数一、数二、数三都考；后半部分（向量空间、过渡矩阵）**只考数一**。

两个 $n$ 维列向量 $\\alpha=(a_1,\\cdots,a_n)^T$，$\\beta=(b_1,\\cdots,b_n)^T$ 的**内积**
$$(\\alpha,\\beta)=a_1b_1+a_2b_2+\\cdots+a_nb_n=\\alpha^T\\beta .$$

- 内积对称、对每个变量线性，且 $(\\alpha,\\alpha)\\ge0$，等号仅当 $\\alpha=0$。
- **长度**（范数）$\\lVert\\alpha\\rVert=\\sqrt{(\\alpha,\\alpha)}$；长度为 $1$ 的叫单位向量，$\\dfrac{\\alpha}{\\lVert\\alpha\\rVert}$ 叫把 $\\alpha$ **单位化**。
- $(\\alpha,\\beta)=0$ 时称 $\\alpha$ 与 $\\beta$ **正交**。零向量与任何向量正交。
- 两两正交的**非零**向量组一定线性无关。两两正交的单位向量组叫规范正交（标准正交）向量组。`,
        },
        {
          kind: 'explain',
          id: 'schmidt',
          title: '施密特正交化',
          body: `给定线性无关的 $\\alpha_1,\\alpha_2,\\alpha_3$，按下面的顺序得到两两正交的 $\\beta_1,\\beta_2,\\beta_3$（每一步减去在已得方向上的「投影」）：
$$\\beta_1=\\alpha_1,$$
$$\\beta_2=\\alpha_2-\\frac{(\\alpha_2,\\beta_1)}{(\\beta_1,\\beta_1)}\\beta_1,$$
$$\\beta_3=\\alpha_3-\\frac{(\\alpha_3,\\beta_1)}{(\\beta_1,\\beta_1)}\\beta_1-\\frac{(\\alpha_3,\\beta_2)}{(\\beta_2,\\beta_2)}\\beta_2 .$$

再把每个 $\\beta_i$ 单位化，就得到**规范正交**向量组 $e_1,e_2,e_3$，它与原向量组等价。若原向量组是 $\\mathbb{R}^3$ 的一组基，结果就是一组规范正交基。`,
          callout: { tone: 'tip', text: '中途得到的 $\\beta_i$ 可以乘一个非零常数去掉分母，不影响正交性，后面算起来更省事。' },
        },
        {
          kind: 'example',
          id: 'ex-schmidt',
          title: '例题 · 正交规范化',
          problem: '把 $\\alpha_1=(1,1,0)^T$，$\\alpha_2=(1,0,1)^T$，$\\alpha_3=(0,1,1)^T$ 正交规范化。',
          steps: [
            '$\\beta_1=\\alpha_1=(1,1,0)^T$，$(\\beta_1,\\beta_1)=2$。',
            '$(\\alpha_2,\\beta_1)=1$，$\\beta_2=\\alpha_2-\\dfrac12\\beta_1=\\left(\\dfrac12,-\\dfrac12,1\\right)^T$，乘 $2$ 取 $\\beta_2=(1,-1,2)^T$，$(\\beta_2,\\beta_2)=6$。',
            '$(\\alpha_3,\\beta_1)=1$，$(\\alpha_3,\\beta_2)=-1+2=1$，$\\beta_3=\\alpha_3-\\dfrac12\\beta_1-\\dfrac16\\beta_2=\\left(-\\dfrac23,\\dfrac23,\\dfrac23\\right)^T$，乘 $\\dfrac32$ 取 $\\beta_3=(-1,1,1)^T$。',
            '检查：$(\\beta_1,\\beta_2)=1-1+0=0$，$(\\beta_1,\\beta_3)=-1+1+0=0$，$(\\beta_2,\\beta_3)=-1-1+2=0$。再单位化。',
          ],
          answer: '$e_1=\\dfrac{1}{\\sqrt2}(1,1,0)^T$，$e_2=\\dfrac{1}{\\sqrt6}(1,-1,2)^T$，$e_3=\\dfrac{1}{\\sqrt3}(-1,1,1)^T$。',
        },
        {
          kind: 'explain',
          id: 'orth-matrix',
          title: '正交矩阵',
          body: `$n$ 阶方阵 $Q$ 满足 $Q^TQ=E$（等价地 $QQ^T=E$），叫**正交矩阵**。

- $Q$ 是正交矩阵 $\\iff$ $Q$ 的列向量组是规范正交组 $\\iff$ 行向量组是规范正交组。
- $Q^{-1}=Q^T$，且 $Q^T$（即 $Q^{-1}$）也是正交矩阵。
- $|Q|=\\pm1$（由 $|Q^T||Q|=|E|=1$ 得 $|Q|^2=1$）。
- 两个同阶正交矩阵的乘积仍是正交矩阵。
- 正交矩阵保持内积和长度：$(Qx,Qy)=x^TQ^TQy=(x,y)$，$\\lVert Qx\\rVert=\\lVert x\\rVert$。

上一题的 $e_1,e_2,e_3$ 按列排起来，就是一个正交矩阵。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-orth',
          title: '小测 · 正交矩阵的性质',
          question: '设 $Q$ 是 $n$ 阶正交矩阵，下列结论中**不一定**成立的是',
          options: [
            '$|Q|=1$ 或 $|Q|=-1$',
            '$Q^T$ 是正交矩阵',
            '$Q^{-1}=Q^T$',
            '$Q^2=E$',
          ],
          answer: 3,
          explanation: '前三条都是正交矩阵的基本性质。$Q^2=E$ 需要 $Q=Q^T$ 才行，一般不成立。例如 $Q=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ 是正交矩阵，但 $Q^2=-E$。',
        },
        {
          kind: 'explain',
          id: 'space',
          title: '向量空间、基与过渡矩阵（数一）',
          body: `**以下内容仅数一要求。**

- **向量空间**：$\\mathbb{R}^n$ 的非空子集 $V$，对加法和数乘封闭。例如齐次方程组 $Ax=0$ 的全部解构成向量空间（解空间）。
- **基与维数**：$V$ 中一个线性无关、且能表示 $V$ 中所有向量的向量组叫 $V$ 的一组基，基中向量个数叫 $V$ 的**维数**。
- **坐标**：取定基 $\\alpha_1,\\cdots,\\alpha_n$，若 $\\xi=x_1\\alpha_1+\\cdots+x_n\\alpha_n$，则 $(x_1,\\cdots,x_n)^T$ 叫 $\\xi$ 在这组基下的坐标，它是唯一的。
- **过渡矩阵**：两组基满足 $(\\beta_1,\\cdots,\\beta_n)=(\\alpha_1,\\cdots,\\alpha_n)P$，$P$ 叫由基 $\\alpha$ 到基 $\\beta$ 的过渡矩阵，$P$ 一定可逆。在 $\\mathbb{R}^n$ 中记 $A=(\\alpha_1,\\cdots,\\alpha_n)$，$B=(\\beta_1,\\cdots,\\beta_n)$，则 $P=A^{-1}B$。
- **坐标变换**：$\\xi$ 在基 $\\alpha$ 下坐标为 $x$，在基 $\\beta$ 下坐标为 $y$，则由 $\\xi=Ax=By=APy$ 得
$$x=Py,\\qquad y=P^{-1}x .$$`,
          callout: { tone: 'warn', text: '方向别弄反：「由 $\\alpha$ 到 $\\beta$」的过渡矩阵 $P$ 写在右边，$B=AP$；而坐标关系是**旧坐标** $x=P\\cdot$**新坐标** $y$。' },
        },
        {
          kind: 'example',
          id: 'ex-transition',
          title: '例题 · 过渡矩阵与坐标（数一）',
          problem: '在 $\\mathbb{R}^3$ 中取基 $\\alpha_1=(1,0,0)^T$，$\\alpha_2=(1,1,0)^T$，$\\alpha_3=(1,1,1)^T$ 和基 $\\beta_1=(1,2,1)^T$，$\\beta_2=(0,1,2)^T$，$\\beta_3=(1,1,1)^T$。(1) 求由基 $\\alpha$ 到基 $\\beta$ 的过渡矩阵 $P$；(2) 向量 $\\xi$ 在基 $\\beta$ 下的坐标是 $(1,1,1)^T$，求它在基 $\\alpha$ 下的坐标。',
          steps: [
            '$A=\\begin{pmatrix}1&1&1\\\\0&1&1\\\\0&0&1\\end{pmatrix}$，求逆得 $A^{-1}=\\begin{pmatrix}1&-1&0\\\\0&1&-1\\\\0&0&1\\end{pmatrix}$。',
            '$P=A^{-1}B=\\begin{pmatrix}1&-1&0\\\\0&1&-1\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}1&0&1\\\\2&1&1\\\\1&2&1\\end{pmatrix}=\\begin{pmatrix}-1&-1&0\\\\1&-1&0\\\\1&2&1\\end{pmatrix}$。',
            '(2) 由 $x=Py$，$y=(1,1,1)^T$：$x=\\begin{pmatrix}-1-1+0\\\\1-1+0\\\\1+2+1\\end{pmatrix}=(-2,0,4)^T$。',
            '验算：$\\xi=\\beta_1+\\beta_2+\\beta_3=(2,4,4)^T$；而 $-2\\alpha_1+0\\alpha_2+4\\alpha_3=(-2+4,4,4)^T=(2,4,4)^T$，一致。',
          ],
          answer: '(1) $P=\\begin{pmatrix}-1&-1&0\\\\1&-1&0\\\\1&2&1\\end{pmatrix}$；(2) 在基 $\\alpha$ 下的坐标为 $(-2,0,4)^T$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-orthogonal',
          title: '小测 · 让两个向量正交',
          question: '$\\alpha=(1,2,-1)^T$ 与 $\\beta=(3,a,1)^T$ 正交，则 $a=$ ？',
          accept: ['-1', '$-1$', '－1'],
          placeholder: '填一个数',
          explanation: '$(\\alpha,\\beta)=3+2a-1=2a+2=0$，得 $a=-1$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '内积 $(\\alpha,\\beta)=\\alpha^T\\beta$，长度 $\\lVert\\alpha\\rVert=\\sqrt{(\\alpha,\\alpha)}$；两两正交的非零向量组线性无关。',
            '施密特正交化：逐个减去在已得 $\\beta$ 方向上的投影，再单位化。',
            '正交矩阵 $Q^TQ=E$ $\\iff$ 列（行）向量规范正交；$Q^{-1}=Q^T$，$|Q|=\\pm1$，乘积仍正交，保持内积与长度。',
            '（数一）基、维数、坐标；由基 $\\alpha$ 到基 $\\beta$ 的过渡矩阵满足 $B=AP$，$P=A^{-1}B$；坐标变换 $x=Py$。',
          ],
        },
      ],
    },
  ],
}
