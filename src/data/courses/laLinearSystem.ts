import type { Chapter } from './schema'

/**
 * 线性代数 · 线性方程组（3 课时）
 * 对应数学大纲线性代数「线性方程组」全部 4 个考点（la.4.1 ~ la.4.4），数一、数二、数三共同内容，不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const LA_LINEAR_SYSTEM_CHAPTER: Chapter = {
  id: 'linear-system',
  title: '线性方程组',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'lsys-cramer-solvability',
      title: '克拉默法则与解的判定',
      minutes: 15,
      goal: '会用克拉默法则解方阵系数的方程组，会用秩判断方程组无解、唯一解、无穷多解。',
      syllabus: ['la.4.1', 'la.4.2'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['克拉默', '有解判定', '解的判定', '有解与行列式', '无解判定', '非零解判定', '有解的条件', '线性表示与方程组有解'],
        quizKeyword: '线性方程组',
      },
      steps: [
        {
          kind: 'explain',
          id: 'forms',
          title: '方程组的三种写法',
          body: `$m$ 个方程、$n$ 个未知量的线性方程组，可以写成：

1. 一般形式：$a_{i1}x_1+a_{i2}x_2+\\cdots+a_{in}x_n=b_i\\ (i=1,\\cdots,m)$；
2. 矩阵形式：$Ax=b$，$A$ 是 $m\\times n$ 系数矩阵，$(A\\mid b)$ 叫增广矩阵；
3. 向量形式：$x_1\\alpha_1+x_2\\alpha_2+\\cdots+x_n\\alpha_n=b$，$\\alpha_j$ 是 $A$ 的第 $j$ 列。

$b=0$ 叫**齐次**方程组，$b\\ne0$ 叫**非齐次**方程组。向量形式说明：$Ax=b$ 有解 $\\iff$ $b$ 可由 $A$ 的列向量组线性表示——这正是上一章的内容。`,
        },
        {
          kind: 'explain',
          id: 'cramer',
          title: '克拉默法则',
          body: `当方程个数等于未知量个数（$A$ 为 $n$ 阶方阵），且 $D=|A|\\ne0$ 时，方程组 $Ax=b$ 有**唯一解**
$$x_j=\\frac{D_j}{D}\\quad(j=1,2,\\cdots,n),$$
其中 $D_j$ 是把 $D$ 的第 $j$ 列换成常数列 $b$ 所得的行列式。

对齐次方程组 $Ax=0$（$A$ 为方阵）：

- $|A|\\ne0$ $\\Rightarrow$ 只有零解；
- 有非零解 $\\iff$ $|A|=0$。`,
          callout: { tone: 'warn', text: '克拉默法则只适用于**方阵且行列式非零**。$|A|=0$ 时它什么也说明不了（可能无解，也可能无穷多解），要改用秩来判断。' },
        },
        {
          kind: 'example',
          id: 'ex-cramer',
          title: '例题 · 用克拉默法则求解',
          problem: '解方程组 $\\begin{cases}x_1+x_2+x_3=6\\\\x_1-x_2+x_3=2\\\\2x_1+x_2-x_3=1\\end{cases}$。',
          steps: [
            '$D=\\begin{vmatrix}1&1&1\\\\1&-1&1\\\\2&1&-1\\end{vmatrix}=1\\cdot(1-1)-1\\cdot(-1-2)+1\\cdot(1+2)=6\\ne0$，可用克拉默法则。',
            '$D_1=\\begin{vmatrix}6&1&1\\\\2&-1&1\\\\1&1&-1\\end{vmatrix}=6\\cdot0-1\\cdot(-3)+1\\cdot3=6$。',
            '$D_2=\\begin{vmatrix}1&6&1\\\\1&2&1\\\\2&1&-1\\end{vmatrix}=1\\cdot(-3)-6\\cdot(-3)+1\\cdot(-3)=12$。',
            '$D_3=\\begin{vmatrix}1&1&6\\\\1&-1&2\\\\2&1&1\\end{vmatrix}=1\\cdot(-3)-1\\cdot(-3)+6\\cdot3=18$。',
            '所以 $x_1=\\dfrac66=1$，$x_2=\\dfrac{12}{6}=2$，$x_3=\\dfrac{18}{6}=3$。代回三个方程验算都成立。',
          ],
          answer: '$x_1=1$，$x_2=2$，$x_3=3$。',
        },
        {
          kind: 'explain',
          id: 'rank-test',
          title: '用秩判断解的情况',
          body: `设 $A$ 为 $m\\times n$ 矩阵（$n$ 是未知量个数）。

**非齐次方程组 $Ax=b$：**

| 条件 | 解的情况 |
| --- | --- |
| $r(A)<r(A\\mid b)$ | 无解 |
| $r(A)=r(A\\mid b)=n$ | 唯一解 |
| $r(A)=r(A\\mid b)<n$ | 无穷多解 |

**齐次方程组 $Ax=0$**（一定有零解）：

- $r(A)=n$ $\\iff$ 只有零解；
- $r(A)<n$ $\\iff$ 有非零解。特别地，方程个数 $m<n$ 时必有非零解。

做法：对增广矩阵做初等行变换化阶梯形，出现 $(0,\\cdots,0\\mid d)$、$d\\ne0$ 这样的行就是无解。`,
          callout: { tone: 'tip', text: '$r(A\\mid b)$ 只可能等于 $r(A)$ 或 $r(A)+1$。所以 $A$ 行满秩（$r(A)=m$）时，$Ax=b$ 对任何 $b$ 都有解。' },
        },
        {
          kind: 'example',
          id: 'ex-judge',
          title: '例题 · 判断有没有解',
          problem: '讨论 $t$ 取何值时，方程组 $\\begin{cases}x_1+2x_2-x_3=1\\\\2x_1+5x_2+x_3=3\\\\x_1+3x_2+2x_3=t\\end{cases}$ 有解。',
          steps: [
            '增广矩阵行变换：$\\begin{pmatrix}1&2&-1&1\\\\2&5&1&3\\\\1&3&2&t\\end{pmatrix}\\to\\begin{pmatrix}1&2&-1&1\\\\0&1&3&1\\\\0&1&3&t-1\\end{pmatrix}\\to\\begin{pmatrix}1&2&-1&1\\\\0&1&3&1\\\\0&0&0&t-2\\end{pmatrix}$。',
            '$r(A)=2$ 不随 $t$ 变化。',
            '$t\\ne2$：$r(A\\mid b)=3>r(A)$，无解。',
            '$t=2$：$r(A)=r(A\\mid b)=2<3$，有无穷多解（通解的写法下一课讲）。',
          ],
          answer: '当且仅当 $t=2$ 时有解，且有无穷多解；$t\\ne2$ 时无解。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-only-zero',
          title: '小测 · 只有零解意味着什么',
          question: '设 $A$ 是 $m\\times n$ 矩阵，齐次方程组 $Ax=0$ 只有零解，则',
          options: [
            '$Ax=b$ 对任意 $b$ 都有唯一解',
            '$A$ 的列向量组线性无关',
            '必有 $m=n$',
            '$A$ 的行向量组线性无关',
          ],
          answer: 1,
          explanation: '只有零解 $\\iff r(A)=n$ $\\iff$ 列向量组线性无关。A：$m>n$ 时 $r(A\\mid b)$ 可能为 $n+1$，$Ax=b$ 可能无解；C：$m\\ge n$ 即可，不必相等；D：$m>n$ 时 $m$ 个行向量（秩为 $n$）必相关。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-nonzero',
          title: '小测 · 有非零解',
          question: '齐次方程组 $\\begin{cases}x_1+x_2+x_3=0\\\\x_1+2x_2+3x_3=0\\\\x_1+4x_2+kx_3=0\\end{cases}$ 有非零解，则 $k=$ ？',
          accept: ['7', '$7$'],
          placeholder: '填一个数',
          explanation: '方阵情形有非零解 $\\iff |A|=0$。$|A|=1\\cdot(2k-12)-1\\cdot(k-3)+1\\cdot(4-2)=k-7$，所以 $k=7$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '克拉默法则：$A$ 为方阵且 $|A|\\ne0$ 时唯一解 $x_j=D_j/D$；$|A|=0$ 时不能用。',
            '方阵齐次方程组：有非零解 $\\iff |A|=0$。',
            '$Ax=b$：$r(A)<r(A\\mid b)$ 无解；$r(A)=r(A\\mid b)=n$ 唯一解；$r(A)=r(A\\mid b)<n$ 无穷多解。',
            '$Ax=0$：$r(A)=n$ 只有零解，$r(A)<n$ 有非零解；$m<n$ 必有非零解。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'lsys-homogeneous',
      title: '齐次方程组的基础解系与通解',
      minutes: 15,
      goal: '理解基础解系，会用行最简形求基础解系与通解，会用「解向量个数 $=n-r$」处理抽象题。',
      syllabus: ['la.4.3'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['基础解系', '伴随矩阵与齐次', '矩阵的秩与齐次', '齐次方程组与矩阵方程', '非零解判定'],
        quizKeyword: '基础解系',
      },
      steps: [
        {
          kind: 'explain',
          id: 'structure',
          title: '解的性质与基础解系',
          body: `齐次方程组 $Ax=0$ 的解有两条性质：

- 若 $\\xi_1,\\xi_2$ 是解，则 $\\xi_1+\\xi_2$ 也是解；
- 若 $\\xi$ 是解，则 $k\\xi$ 也是解。

所以解的任意线性组合仍是解，全部解构成一个向量组（解空间）。它的一个**极大无关组**叫**基础解系**，即满足：

1. $\\xi_1,\\cdots,\\xi_t$ 都是解，且线性无关；
2. 任一解都能由它们线性表示。

**核心定理**：$A$ 为 $m\\times n$ 矩阵，$r(A)=r<n$ 时，基础解系含 $n-r$ 个向量，通解为
$$x=k_1\\xi_1+k_2\\xi_2+\\cdots+k_{n-r}\\xi_{n-r}\\quad(k_i\\ \\text{为任意常数}).$$`,
          callout: { tone: 'tip', text: '$Ax=0$ 的**任意** $n-r$ 个线性无关的解都是基础解系，所以基础解系不唯一。' },
        },
        {
          kind: 'explain',
          id: 'method',
          title: '求基础解系的步骤',
          body: `1. 对系数矩阵 $A$ 做初等行变换，化成**行最简形**，读出 $r$；
2. 每行主元对应的未知量留在左边，其余 $n-r$ 个是**自由未知量**；
3. 自由未知量依次取 $(1,0,\\cdots,0)$、$(0,1,\\cdots,0)$、…、$(0,\\cdots,0,1)$，分别解出主元未知量，得到 $n-r$ 个解，它们就是一个基础解系；
4. 写通解：$x=k_1\\xi_1+\\cdots+k_{n-r}\\xi_{n-r}$。

这样取出的解，在自由未知量的位置上恰好是单位向量，所以一定线性无关。`,
        },
        {
          kind: 'example',
          id: 'ex-basis',
          title: '例题 · 求基础解系',
          problem: '求 $\\begin{cases}x_1+x_2+x_3+x_4=0\\\\x_1+2x_2+3x_3+4x_4=0\\\\2x_1+3x_2+4x_3+5x_4=0\\end{cases}$ 的基础解系与通解。',
          steps: [
            '$A=\\begin{pmatrix}1&1&1&1\\\\1&2&3&4\\\\2&3&4&5\\end{pmatrix}\\to\\begin{pmatrix}1&1&1&1\\\\0&1&2&3\\\\0&1&2&3\\end{pmatrix}\\to\\begin{pmatrix}1&0&-1&-2\\\\0&1&2&3\\\\0&0&0&0\\end{pmatrix}$。',
            '$r(A)=2$，$n=4$，基础解系含 $4-2=2$ 个向量。同解方程组：$x_1=x_3+2x_4$，$x_2=-2x_3-3x_4$，$x_3,x_4$ 自由。',
            '取 $(x_3,x_4)=(1,0)$：$\\xi_1=(1,-2,1,0)^T$；取 $(x_3,x_4)=(0,1)$：$\\xi_2=(2,-3,0,1)^T$。',
            '验算 $\\xi_1$：第一个方程 $1-2+1+0=0$，第二个 $1-4+3+0=0$，第三个 $2-6+4+0=0$。$\\xi_2$ 同理。',
          ],
          answer: '基础解系 $\\xi_1=(1,-2,1,0)^T$，$\\xi_2=(2,-3,0,1)^T$；通解 $x=k_1\\xi_1+k_2\\xi_2$，$k_1,k_2$ 为任意常数。',
        },
        {
          kind: 'explain',
          id: 'abstract',
          title: '抽象题常用的两个结论',
          body: `**结论 1**：若 $AB=O$（$A$ 是 $m\\times n$，$B$ 是 $n\\times s$），则 $B$ 的每一列都是 $Ax=0$ 的解，于是 $r(B)\\le n-r(A)$，即
$$r(A)+r(B)\\le n .$$

**结论 2**：知道 $r(A)$ 和若干个解，就能直接写通解——只要凑够 $n-r(A)$ 个线性无关的解。常见的「找解」线索：

- $A$ 的各行元素之和都为 $0$ $\\Rightarrow$ $A(1,1,\\cdots,1)^T=0$；
- $A$ 的列向量满足某个线性关系，如 $\\alpha_1-2\\alpha_2+\\alpha_3=0$ $\\Rightarrow$ $(1,-2,1)^T$ 是解；
- $AB=O$ 时 $B$ 的非零列是解。`,
        },
        {
          kind: 'example',
          id: 'ex-abstract',
          title: '例题 · 不算矩阵写通解',
          problem: '$A$ 是 3 阶矩阵，$r(A)=2$，且 $A$ 每一行的三个元素之和都等于 $0$。求 $Ax=0$ 的通解。',
          steps: [
            '$n=3$，$r(A)=2$，基础解系只含 $3-2=1$ 个向量。',
            '每行元素之和为 $0$，即 $a_{i1}\\cdot1+a_{i2}\\cdot1+a_{i3}\\cdot1=0$，所以 $A(1,1,1)^T=0$。',
            '$(1,1,1)^T$ 是非零解，单独一个就线性无关，正好构成基础解系。',
          ],
          answer: '通解为 $x=k(1,1,1)^T$，$k$ 为任意常数。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-which-basis',
          title: '小测 · 哪组还是基础解系',
          question: '已知 $\\xi_1,\\xi_2,\\xi_3$ 是 $Ax=0$ 的一个基础解系，下列向量组中**也是**基础解系的是',
          options: [
            '$\\xi_1-\\xi_2,\\ \\xi_2-\\xi_3,\\ \\xi_3-\\xi_1$',
            '$\\xi_1+\\xi_2,\\ \\xi_2+\\xi_3,\\ \\xi_3+\\xi_1$',
            '$\\xi_1,\\ \\xi_1+\\xi_2$',
            '$\\xi_1+\\xi_2,\\ \\xi_2+\\xi_3,\\ \\xi_1-\\xi_3$',
          ],
          answer: 1,
          explanation: '需要 3 个线性无关的解。B 的表示矩阵 $\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix}$ 行列式为 $2\\ne0$，无关。A：三者之和为 $0$，相关；C：只有 2 个，不够；D：$(\\xi_1+\\xi_2)-(\\xi_2+\\xi_3)=\\xi_1-\\xi_3$，相关。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-count',
          title: '小测 · 基础解系的个数',
          question: '$A$ 为 $4\\times5$ 矩阵，$r(A)=3$，则 $Ax=0$ 的基础解系含几个向量？',
          accept: ['2', '$2$', '2个', '两个'],
          placeholder: '填一个数',
          explanation: '个数 $=n-r(A)$，$n$ 是**未知量个数**，即列数 $5$，所以 $5-3=2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '齐次方程组的解对线性组合封闭；基础解系是全部解的一个极大无关组。',
            '基础解系含 $n-r(A)$ 个向量（$n$ 为未知量个数），通解 $x=k_1\\xi_1+\\cdots+k_{n-r}\\xi_{n-r}$。',
            '求法：化行最简形 → 定自由未知量 → 依次取单位向量 → 解出主元未知量。',
            '$AB=O\\Rightarrow r(A)+r(B)\\le n$；任意 $n-r$ 个线性无关的解都是基础解系。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'lsys-nonhomogeneous',
      title: '非齐次方程组的通解；含参讨论、公共解与同解',
      minutes: 18,
      goal: '掌握「特解 + 齐次通解」的结构，会做含参数的方程组讨论，会求两个方程组的公共解，会判断同解。',
      syllabus: ['la.4.4'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['非齐次', '含参', '公共解', '同解', '解的判定与通解', '克拉默法则与通解', '行列式与通解'],
        quizKeyword: '非齐次线性方程组',
      },
      steps: [
        {
          kind: 'explain',
          id: 'structure',
          title: '解的结构：特解 + 齐次通解',
          body: `$Ax=b$ 与它的**导出组** $Ax=0$ 之间有两条关系：

- 若 $\\eta_1,\\eta_2$ 是 $Ax=b$ 的解，则 $\\eta_1-\\eta_2$ 是 $Ax=0$ 的解；
- 若 $\\eta$ 是 $Ax=b$ 的解，$\\xi$ 是 $Ax=0$ 的解，则 $\\eta+\\xi$ 是 $Ax=b$ 的解。

因此，当 $r(A)=r(A\\mid b)=r<n$ 时，$Ax=b$ 的通解为
$$x=\\eta^*+k_1\\xi_1+\\cdots+k_{n-r}\\xi_{n-r},$$
$\\eta^*$ 是任一个特解，$\\xi_1,\\cdots,\\xi_{n-r}$ 是导出组的基础解系。

求特解最省事的取法：在行最简形里让自由未知量全取 $0$，主元未知量就等于最后一列的数。`,
          callout: { tone: 'warn', text: '解的组合要看系数和：$k_1\\eta_1+\\cdots+k_s\\eta_s$ 是 $Ax=b$ 的解 $\\iff k_1+\\cdots+k_s=1$；是 $Ax=0$ 的解 $\\iff k_1+\\cdots+k_s=0$。' },
        },
        {
          kind: 'example',
          id: 'ex-general',
          title: '例题 · 求非齐次通解',
          problem: '求 $\\begin{cases}x_1+x_2+x_3+x_4=1\\\\x_1+2x_2+3x_3+4x_4=3\\\\2x_1+3x_2+4x_3+5x_4=4\\end{cases}$ 的通解（系数矩阵就是上一课例题的 $A$）。',
          steps: [
            '增广矩阵化行最简形：$\\begin{pmatrix}1&1&1&1&1\\\\1&2&3&4&3\\\\2&3&4&5&4\\end{pmatrix}\\to\\begin{pmatrix}1&0&-1&-2&-1\\\\0&1&2&3&2\\\\0&0&0&0&0\\end{pmatrix}$。',
            '$r(A)=r(A\\mid b)=2<4$，有无穷多解。',
            '特解：令 $x_3=x_4=0$，得 $\\eta^*=(-1,2,0,0)^T$。验算：$-1+2=1$，$-1+4=3$，$-2+6=4$。',
            '导出组的基础解系上一课已求出：$\\xi_1=(1,-2,1,0)^T$，$\\xi_2=(2,-3,0,1)^T$。',
          ],
          answer: '$x=(-1,2,0,0)^T+k_1(1,-2,1,0)^T+k_2(2,-3,0,1)^T$，$k_1,k_2$ 为任意常数。',
        },
        {
          kind: 'example',
          id: 'ex-from-solutions',
          title: '例题 · 由已知解写通解',
          problem: '4 元方程组 $Ax=b$ 的系数矩阵秩为 $3$，$\\eta_1,\\eta_2,\\eta_3$ 是它的三个解，且 $\\eta_1=(1,2,3,4)^T$，$\\eta_2+\\eta_3=(0,1,2,3)^T$。求通解。',
          steps: [
            '$n-r=4-3=1$，导出组的基础解系只有一个向量。',
            '$2\\eta_1-(\\eta_2+\\eta_3)$ 的系数和为 $2-1-1=0$，所以它是 $Ax=0$ 的解：$2\\eta_1-(\\eta_2+\\eta_3)=(2,4,6,8)^T-(0,1,2,3)^T=(2,3,4,5)^T$。',
            '它非零，可作基础解系；$\\eta_1$ 作特解。',
          ],
          answer: '$x=(1,2,3,4)^T+k(2,3,4,5)^T$，$k$ 为任意常数。',
        },
        {
          kind: 'explain',
          id: 'param-common',
          title: '含参讨论、公共解与同解',
          body: `**含参数的方程组**：

- 系数矩阵是方阵时，先算 $|A|$：$|A|\\ne0$ 时唯一解（可用克拉默法则）；再把使 $|A|=0$ 的参数值逐个代入增广矩阵，用秩判断无解还是无穷多解。
- 不是方阵时，直接对增广矩阵做行变换，把参数尽量放到最后几行再讨论。

**公共解**：两个方程组 (I)、(II) 同时满足的解。

- 方法一：把两组方程联立成一个方程组求解；
- 方法二：先求出 (I) 的通解，代入 (II)，定出任意常数应满足的关系。

**同解**：$Ax=0$ 与 $Bx=0$（未知量个数相同）解集相同 $\\iff r(A)=r(B)=r\\begin{pmatrix}A\\\\B\\end{pmatrix}$。也就是 $A$ 与 $B$ 的行向量组等价。`,
          callout: { tone: 'warn', text: '行变换时**不要用含参数的式子做除数**，除非已经单独讨论过它等于 $0$ 的情形。' },
        },
        {
          kind: 'example',
          id: 'ex-param',
          title: '例题 · 含参数方程组的讨论',
          problem: '讨论 $a$ 取何值时，方程组 $\\begin{cases}x_1+x_2+ax_3=-2\\\\x_1+ax_2+x_3=1\\\\ax_1+x_2+x_3=1\\end{cases}$ 有唯一解、无解、无穷多解，有无穷多解时求通解。',
          steps: [
            '$|A|=\\begin{vmatrix}1&1&a\\\\1&a&1\\\\a&1&1\\end{vmatrix}=-(a-1)^2(a+2)$。',
            '$a\\ne1$ 且 $a\\ne-2$：唯一解。三式相加得 $(a+2)(x_1+x_2+x_3)=0$，故 $x_1+x_2+x_3=0$；再用第二、三式减去它得 $(a-1)x_2=1$、$(a-1)x_1=1$，解得 $x_1=x_2=\\dfrac{1}{a-1}$，$x_3=-\\dfrac{2}{a-1}$。',
            '$a=1$：三个方程左边都是 $x_1+x_2+x_3$，右边却有 $-2$ 和 $1$，矛盾。此时 $r(A)=1$，$r(A\\mid b)=2$，无解。',
            '$a=-2$：增广矩阵 $\\begin{pmatrix}1&1&-2&-2\\\\1&-2&1&1\\\\-2&1&1&1\\end{pmatrix}\\to\\begin{pmatrix}1&0&-1&-1\\\\0&1&-1&-1\\\\0&0&0&0\\end{pmatrix}$，$r(A)=r(A\\mid b)=2<3$，无穷多解。',
            '由行最简形：$x_1=-1+x_3$，$x_2=-1+x_3$。特解取 $x_3=0$ 得 $(-1,-1,0)^T$，导出组基础解系 $(1,1,1)^T$。',
          ],
          answer: '$a\\ne1$ 且 $a\\ne-2$ 时有唯一解 $\\left(\\dfrac{1}{a-1},\\dfrac{1}{a-1},-\\dfrac{2}{a-1}\\right)^T$；$a=1$ 时无解；$a=-2$ 时有无穷多解，通解 $x=(-1,-1,0)^T+k(1,1,1)^T$。',
        },
        {
          kind: 'example',
          id: 'ex-common',
          title: '例题 · 求公共解',
          problem: '方程组 (I)：$\\begin{cases}x_1+x_2-x_3=0\\\\x_2+x_4=0\\end{cases}$ 与方程组 (II)：$x_1+x_3-x_4=0$。求它们的公共解。',
          steps: [
            '联立三个方程，系数矩阵 $\\begin{pmatrix}1&1&-1&0\\\\0&1&0&1\\\\1&0&1&-1\\end{pmatrix}\\to\\begin{pmatrix}1&1&-1&0\\\\0&1&0&1\\\\0&-1&2&-1\\end{pmatrix}\\to\\begin{pmatrix}1&1&-1&0\\\\0&1&0&1\\\\0&0&2&0\\end{pmatrix}$。',
            '秩为 $3$，$n=4$，基础解系含 $1$ 个向量。由第三行 $x_3=0$，第二行 $x_2=-x_4$，第一行 $x_1=-x_2+x_3=x_4$。',
            '取 $x_4=1$ 得 $(1,-1,0,1)^T$。验算：(I) $1-1-0=0$，$-1+1=0$；(II) $1+0-1=0$。',
          ],
          answer: '公共解为 $x=k(1,-1,0,1)^T$，$k$ 为任意常数。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-structure',
          title: '小测 · 通解的正确写法',
          question: '设 $\\eta_1,\\eta_2$ 是 $Ax=b$（$b\\ne0$）的两个不同的解，$\\xi$ 是导出组 $Ax=0$ 的基础解系（只含一个向量），$k$ 为任意常数。则 $Ax=b$ 的通解可以写成',
          options: [
            '$k\\xi+\\dfrac{\\eta_1+\\eta_2}{2}$',
            '$k\\xi+\\dfrac{\\eta_1-\\eta_2}{2}$',
            '$k(\\eta_1-\\eta_2)+\\eta_1+\\eta_2$',
            '$k\\xi+\\eta_1-\\eta_2$',
          ],
          answer: 0,
          explanation: '$\\dfrac{\\eta_1+\\eta_2}{2}$ 系数和为 $1$，是 $Ax=b$ 的特解，A 正确。B、D 中的特解部分系数和为 $0$，是 $Ax=0$ 的解而不是 $Ax=b$ 的解；C 中 $\\eta_1+\\eta_2$ 满足 $A(\\eta_1+\\eta_2)=2b\\ne b$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-constants',
          title: '小测 · 通解里有几个任意常数',
          question: '$A$ 为 $4\\times6$ 矩阵，$r(A)=r(A\\mid b)=4$，则 $Ax=b$ 的通解中含几个任意常数？',
          accept: ['2', '$2$', '2个', '两个'],
          placeholder: '填一个数',
          explanation: '有解且导出组的基础解系含 $n-r=6-4=2$ 个向量，通解中就有 $2$ 个任意常数。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '非齐次通解 = 一个特解 + 导出组的通解：$x=\\eta^*+k_1\\xi_1+\\cdots+k_{n-r}\\xi_{n-r}$。',
            '解的组合：系数和为 $1$ 仍是 $Ax=b$ 的解，系数和为 $0$ 是 $Ax=0$ 的解。',
            '含参讨论：方阵先看 $|A|$，再把使 $|A|=0$ 的参数代入增广矩阵比较 $r(A)$ 与 $r(A\\mid b)$。',
            '公共解：联立求解，或把一组的通解代入另一组；同解 $\\iff r(A)=r(B)=r\\begin{pmatrix}A\\\\B\\end{pmatrix}$。',
          ],
        },
      ],
    },
  ],
}
