import type { Chapter } from './schema'

/**
 * 线性代数 · 矩阵（4 课时）
 * 对应数学大纲线性代数「矩阵」全部 5 个考点（la.2.1 ~ la.2.5），数一、数二、数三共同内容，不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const LA_MATRIX_CHAPTER: Chapter = {
  id: 'matrix',
  title: '矩阵',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'mat-concept-ops',
      title: '矩阵的概念与运算',
      minutes: 16,
      goal: '认识常见特殊矩阵，掌握线性运算、乘法、方阵的幂、转置和方阵乘积的行列式，避开乘法不可交换带来的坑。',
      syllabus: ['la.2.1', 'la.2.2'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['矩阵及其运算', '矩阵乘法', '矩阵转置', '方阵的幂', '矩阵的运算与变换', '矩阵运算与特征向量'],
        quizKeyword: '矩阵运算',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '矩阵与常见特殊矩阵',
          body: `$m\\times n$ 个数排成 $m$ 行 $n$ 列的数表叫 $m\\times n$ **矩阵**；$m=n$ 时叫 $n$ 阶方阵。行数、列数分别相同叫**同型**；同型且对应元素都相等才叫相等。本章数一、数二、数三都考。

| 名称 | 特征 |
| --- | --- |
| 单位矩阵 $E$ | 主对角线全是 $1$，其余为 $0$ |
| 数量矩阵 | $kE$ |
| 对角矩阵 | 主对角线以外全是 $0$ |
| 上（下）三角矩阵 | 主对角线下方（上方）全是 $0$ |
| 对称矩阵 | $A^{\\mathrm T}=A$，即 $a_{ij}=a_{ji}$ |
| 反对称矩阵 | $A^{\\mathrm T}=-A$，主对角线元素必为 $0$ |
| 正交矩阵 | $A^{\\mathrm T}A=E$（等价地 $AA^{\\mathrm T}=E$） |`,
          callout: { tone: 'warn', text: '矩阵是数表，行列式是一个数。$A$ 与 $\\lvert A\\rvert$ 不要混；只有方阵才有行列式。' },
        },
        {
          kind: 'explain',
          id: 'mult',
          title: '线性运算与乘法',
          body: `**线性运算**：同型矩阵对应元素相加；数 $k$ 乘矩阵是每个元素都乘 $k$。

**乘法**：$A$ 为 $m\\times s$，$B$ 为 $s\\times n$（左矩阵的列数 $=$ 右矩阵的行数），$C=AB$ 是 $m\\times n$ 矩阵，
$$c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\\cdots+a_{is}b_{sj}$$
即「$A$ 的第 $i$ 行」点乘「$B$ 的第 $j$ 列」。

乘法满足结合律、分配律，但要牢记三条「不成立」：
- 一般 $AB\\ne BA$（甚至一边能乘另一边不能乘）；
- $AB=O$ 推不出 $A=O$ 或 $B=O$；
- $AB=AC$ 且 $A\\ne O$ 推不出 $B=C$。`,
          callout: { tone: 'warn', text: '$(A+B)^2=A^2+AB+BA+B^2$，只有 $AB=BA$ 时才等于 $A^2+2AB+B^2$。平方差、完全平方公式都一样。' },
        },
        {
          kind: 'example',
          id: 'ex-mult',
          title: '例题 · 乘法不可交换',
          problem: '设 $A=\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$，$B=\\begin{pmatrix}2&-4\\\\-1&2\\end{pmatrix}$，求 $AB$ 与 $BA$。',
          steps: [
            '$AB$ 的 $(1,1)$ 元：第 1 行 $(1,2)$ 点乘第 1 列 $(2,-1)$，得 $2-2=0$；同理 $(1,2)$ 元 $-4+4=0$，$(2,1)$ 元 $4-4=0$，$(2,2)$ 元 $-8+8=0$。',
            '所以 $AB=O$，但 $A,B$ 都不是零矩阵。',
            '$BA$：$(1,1)$ 元 $2-8=-6$，$(1,2)$ 元 $4-16=-12$，$(2,1)$ 元 $-1+4=3$，$(2,2)$ 元 $-2+8=6$。',
          ],
          answer: '$AB=O$，$BA=\\begin{pmatrix}-6&-12\\\\3&6\\end{pmatrix}\\ne O$。一个例子同时说明了「不可交换」和「$AB=O$ 不能推出 $A=O$ 或 $B=O$」。',
        },
        {
          kind: 'explain',
          id: 'power-transpose',
          title: '方阵的幂、转置、方阵乘积的行列式',
          body: `**方阵的幂**：$A^k=\\underbrace{A\\cdots A}_{k}$，$A^kA^l=A^{k+l}$，$(A^k)^l=A^{kl}$；但一般 $(AB)^k\\ne A^kB^k$。

**转置**：$(A^{\\mathrm T})^{\\mathrm T}=A$，$(A+B)^{\\mathrm T}=A^{\\mathrm T}+B^{\\mathrm T}$，$(kA)^{\\mathrm T}=kA^{\\mathrm T}$，
$$(AB)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}\\quad(\\text{顺序要反过来})$$

**行列式**（$A,B$ 为 $n$ 阶方阵）：
$$\\lvert AB\\rvert=\\lvert A\\rvert\\lvert B\\rvert,\\qquad \\lvert kA\\rvert=k^n\\lvert A\\rvert,\\qquad \\lvert A^{\\mathrm T}\\rvert=\\lvert A\\rvert$$

推论：虽然 $AB\\ne BA$，但 $\\lvert AB\\rvert=\\lvert BA\\rvert$；正交矩阵满足 $\\lvert A\\rvert^2=1$，即 $\\lvert A\\rvert=\\pm1$。`,
          callout: { tone: 'warn', text: '$\\lvert A+B\\rvert\\ne\\lvert A\\rvert+\\lvert B\\rvert$，行列式对矩阵加法没有这样的拆分。' },
        },
        {
          kind: 'example',
          id: 'ex-power',
          title: '例题 · 秩一矩阵的幂',
          problem: '设 $\\alpha=(1,-1,2)^{\\mathrm T}$，$\\beta=(2,1,1)^{\\mathrm T}$，$A=\\alpha\\beta^{\\mathrm T}$，求 $A^n$。',
          steps: [
            '$A=\\alpha\\beta^{\\mathrm T}=\\begin{pmatrix}2&1&1\\\\-2&-1&-1\\\\4&2&2\\end{pmatrix}$，是 $3\\times3$ 矩阵；而 $\\beta^{\\mathrm T}\\alpha=2-1+2=3$ 是一个数。',
            '用结合律：$A^2=\\alpha(\\beta^{\\mathrm T}\\alpha)\\beta^{\\mathrm T}=3\\alpha\\beta^{\\mathrm T}=3A$。',
            '一般地 $A^n=\\alpha(\\beta^{\\mathrm T}\\alpha)^{n-1}\\beta^{\\mathrm T}=3^{n-1}A$。',
          ],
          answer: '$A^n=3^{n-1}\\begin{pmatrix}2&1&1\\\\-2&-1&-1\\\\4&2&2\\end{pmatrix}$。关键是把中间的 $\\beta^{\\mathrm T}\\alpha$ 先算成数。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-sym',
          title: '小测 · 哪个一定对称',
          question: '设 $A,B$ 都是 $n$ 阶对称矩阵，下列矩阵中**一定**是对称矩阵的是',
          options: ['$AB$', '$AB-BA$', '$AB+BA$', '$A^2B$'],
          answer: 2,
          explanation: '$(AB+BA)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}+A^{\\mathrm T}B^{\\mathrm T}=BA+AB$，对称。$(AB)^{\\mathrm T}=BA$，一般不等于 $AB$；$AB-BA$ 转置后变成它的相反数，是反对称矩阵；$(A^2B)^{\\mathrm T}=BA^2$，一般也不相等。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-det',
          title: '小测 · 数乘的行列式',
          question: '设 $A$ 为 3 阶矩阵，$\\lvert A\\rvert=2$，则 $\\lvert -2A^{\\mathrm T}\\rvert=$？',
          accept: ['-16', '$-16$'],
          placeholder: '填一个整数',
          explanation: '$\\lvert -2A^{\\mathrm T}\\rvert=(-2)^3\\lvert A^{\\mathrm T}\\rvert=-8\\times2=-16$。别漏了 $k$ 的 $n$ 次方。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '特殊矩阵：单位、数量、对角、三角、对称（$A^{\\mathrm T}=A$）、反对称（$A^{\\mathrm T}=-A$）、正交（$A^{\\mathrm T}A=E$）。',
            '乘法：左行乘右列；不满足交换律和消去律，$AB=O$ 推不出某一个为 $O$。',
            '$(AB)^{\\mathrm T}=B^{\\mathrm T}A^{\\mathrm T}$；$\\lvert AB\\rvert=\\lvert A\\rvert\\lvert B\\rvert$，$\\lvert kA\\rvert=k^n\\lvert A\\rvert$。',
            '形如 $\\alpha\\beta^{\\mathrm T}$ 的矩阵求幂，先把 $\\beta^{\\mathrm T}\\alpha$ 算成数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'mat-inverse-adjoint',
      title: '逆矩阵与伴随矩阵',
      minutes: 16,
      goal: '掌握可逆的判定、伴随矩阵的定义与 $AA^*=\\lvert A\\rvert E$，会用伴随矩阵求逆，会处理抽象矩阵的求逆与行列式计算。',
      syllabus: ['la.2.3'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['逆矩阵', '矩阵的逆', '伴随矩阵与可逆', '用伴随矩阵求逆', '伴随矩阵与行列式', '行列式与逆矩阵'],
        quizKeyword: '逆矩阵',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '逆矩阵的定义与判定',
          body: `对 $n$ 阶方阵 $A$，若存在 $n$ 阶方阵 $B$ 使
$$AB=BA=E,$$
就称 $A$ **可逆**，$B$ 是 $A$ 的逆矩阵，记 $A^{-1}$。逆矩阵若存在则唯一。

- **判定**：$A$ 可逆 $\\iff \\lvert A\\rvert\\ne0$。$\\lvert A\\rvert=0$ 的方阵叫奇异矩阵。
- **简化**：对方阵，只要验证 $AB=E$（或 $BA=E$）一边成立，就有 $B=A^{-1}$。`,
          callout: { tone: 'tip', text: '抽象题里证明「$A$ 可逆并求 $A^{-1}$」，通常就是想办法凑出 $A\\cdot(\\text{某个式子})=E$。' },
        },
        {
          kind: 'explain',
          id: 'adjoint',
          title: '伴随矩阵：$AA^*=A^*A=\\lvert A\\rvert E$',
          body: `把 $A$ 的每个元素换成它的代数余子式，**再转置**，得到伴随矩阵：
$$A^*=\\begin{pmatrix}A_{11}&A_{21}&\\cdots&A_{n1}\\\\A_{12}&A_{22}&\\cdots&A_{n2}\\\\\\vdots&\\vdots&&\\vdots\\\\A_{1n}&A_{2n}&\\cdots&A_{nn}\\end{pmatrix}$$
注意：第 $i$ 行第 $j$ 列放的是 $A_{ji}$。

由展开定理和异乘变零，$AA^*=A^*A=\\lvert A\\rvert E$。所以当 $\\lvert A\\rvert\\ne0$ 时
$$A^{-1}=\\frac{1}{\\lvert A\\rvert}A^*$$

二阶口诀：$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^*=\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$，主对角线互换，副对角线变号。`,
          callout: { tone: 'warn', text: '最常见的错误是忘了转置：第 1 行的代数余子式 $A_{11},A_{12},A_{13}$ 要放进 $A^*$ 的第 1 **列**。' },
        },
        {
          kind: 'example',
          id: 'ex-inv3',
          title: '例题 · 用伴随矩阵求逆',
          problem: '求 $A=\\begin{pmatrix}1&0&1\\\\2&1&0\\\\-3&2&-5\\end{pmatrix}$ 的逆矩阵。',
          steps: [
            '先算行列式（按第 1 行展开）：$\\lvert A\\rvert=1\\cdot(-5-0)-0+1\\cdot(4+3)=2\\ne0$，可逆。',
            '第 1 行元素的代数余子式：$A_{11}=\\begin{vmatrix}1&0\\\\2&-5\\end{vmatrix}=-5$，$A_{12}=-\\begin{vmatrix}2&0\\\\-3&-5\\end{vmatrix}=10$，$A_{13}=\\begin{vmatrix}2&1\\\\-3&2\\end{vmatrix}=7$。',
            '第 2 行：$A_{21}=-\\begin{vmatrix}0&1\\\\2&-5\\end{vmatrix}=2$，$A_{22}=\\begin{vmatrix}1&1\\\\-3&-5\\end{vmatrix}=-2$，$A_{23}=-\\begin{vmatrix}1&0\\\\-3&2\\end{vmatrix}=-2$。\n\n第 3 行：$A_{31}=\\begin{vmatrix}0&1\\\\1&0\\end{vmatrix}=-1$，$A_{32}=-\\begin{vmatrix}1&1\\\\2&0\\end{vmatrix}=2$，$A_{33}=\\begin{vmatrix}1&0\\\\2&1\\end{vmatrix}=1$。',
            '按列放入：$A^*=\\begin{pmatrix}-5&2&-1\\\\10&-2&2\\\\7&-2&1\\end{pmatrix}$。可以验算 $AA^*=2E$。',
          ],
          answer: '$A^{-1}=\\dfrac12A^*=\\begin{pmatrix}-\\frac52&1&-\\frac12\\\\5&-1&1\\\\\\frac72&-1&\\frac12\\end{pmatrix}$。',
        },
        {
          kind: 'explain',
          id: 'props',
          title: '逆矩阵与伴随矩阵的运算性质',
          body: `设 $A,B$ 为 $n$ 阶可逆矩阵，$k\\ne0$：

| 逆矩阵 | 伴随矩阵 |
| --- | --- |
| $(A^{-1})^{-1}=A$ | $A^*=\\lvert A\\rvert A^{-1}$ |
| $(kA)^{-1}=\\frac1kA^{-1}$ | $(kA)^*=k^{n-1}A^*$ |
| $(AB)^{-1}=B^{-1}A^{-1}$ | $(AB)^*=B^*A^*$ |
| $(A^{\\mathrm T})^{-1}=(A^{-1})^{\\mathrm T}$ | $(A^*)^{-1}=\\dfrac{A}{\\lvert A\\rvert}$ |
| $\\lvert A^{-1}\\rvert=\\dfrac{1}{\\lvert A\\rvert}$ | $\\lvert A^*\\rvert=\\lvert A\\rvert^{n-1}$ |

其中 $\\lvert A^*\\rvert=\\lvert A\\rvert^{n-1}$ 对不可逆的 $A$ 也成立（$n\\ge2$）。

做抽象计算的通用办法：**把 $A^*$ 换成 $\\lvert A\\rvert A^{-1}$**，所有项统一成 $A^{-1}$ 再合并。`,
          callout: { tone: 'warn', text: '$(A+B)^{-1}\\ne A^{-1}+B^{-1}$，且 $A,B$ 可逆不能推出 $A+B$ 可逆。' },
        },
        {
          kind: 'example',
          id: 'ex-abstract',
          title: '例题 · 由矩阵方程求逆',
          problem: '设方阵 $A$ 满足 $A^2-A-2E=O$。证明 $A$ 与 $A+2E$ 都可逆，并求它们的逆。',
          steps: [
            '由 $A^2-A=2E$ 得 $A(A-E)=2E$，即 $A\\cdot\\dfrac{A-E}{2}=E$。所以 $A$ 可逆，$A^{-1}=\\dfrac12(A-E)$。',
            '对 $A+2E$，试着乘一个 $A+cE$：$(A+2E)(A-3E)=A^2-A-6E$。',
            '把 $A^2-A=2E$ 代入：$(A+2E)(A-3E)=2E-6E=-4E$。',
            '两边除以 $-4$：$(A+2E)\\cdot\\dfrac{3E-A}{4}=E$。',
          ],
          answer: '$A^{-1}=\\dfrac12(A-E)$，$(A+2E)^{-1}=\\dfrac14(3E-A)$。思路：用已知等式凑出「目标矩阵 $\\times$ 某矩阵 $=$ 常数倍的 $E$」。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-det-mix',
          title: '小测 · 统一成 $A^{-1}$',
          question: '设 $A$ 为 3 阶矩阵，$\\lvert A\\rvert=2$，则 $\\lvert (2A)^{-1}-A^*\\rvert=$？（填分数）',
          accept: ['-27/16', '-1.6875', '$-\\frac{27}{16}$', '-\\frac{27}{16}'],
          placeholder: '如 -1/2',
          explanation: '$A^*=\\lvert A\\rvert A^{-1}=2A^{-1}$，$(2A)^{-1}=\\frac12A^{-1}$，差为 $-\\frac32A^{-1}$。所以行列式 $=\\left(-\\frac32\\right)^3\\cdot\\frac{1}{\\lvert A\\rvert}=-\\frac{27}{8}\\cdot\\frac12=-\\frac{27}{16}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-adj-inv',
          title: '小测 · 伴随矩阵的逆',
          question: '设 $A$ 为 $n$ 阶可逆矩阵，则 $(A^*)^{-1}=$',
          options: ['$\\lvert A\\rvert A$', '$\\dfrac{1}{\\lvert A\\rvert}A$', '$\\dfrac{1}{\\lvert A\\rvert}A^{-1}$', '$\\lvert A\\rvert^{n-1}A$'],
          answer: 1,
          explanation: '由 $A^*=\\lvert A\\rvert A^{-1}$，取逆得 $(A^*)^{-1}=\\dfrac{1}{\\lvert A\\rvert}(A^{-1})^{-1}=\\dfrac{A}{\\lvert A\\rvert}$。也可直接由 $A^*\\cdot\\dfrac{A}{\\lvert A\\rvert}=\\dfrac{\\lvert A\\rvert E}{\\lvert A\\rvert}=E$ 看出。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-inv2',
          title: '小测 · 二阶求逆',
          question: '设 $A=\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$，则 $A^{-1}$ 第 1 行第 2 列的元素是多少？',
          accept: ['-1', '$-1$'],
          placeholder: '填一个整数',
          explanation: '$\\lvert A\\rvert=6-5=1$，$A^*=\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}$，所以 $A^{-1}=A^*$，$(1,2)$ 元为 $-1$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$A$ 可逆 $\\iff\\lvert A\\rvert\\ne0$；方阵只需验证 $AB=E$ 一边。',
            '$A^*$ 的 $(i,j)$ 元是 $A_{ji}$（别忘转置）；$AA^*=A^*A=\\lvert A\\rvert E$，$A^{-1}=A^*/\\lvert A\\rvert$。',
            '$(AB)^{-1}=B^{-1}A^{-1}$，$\\lvert A^{-1}\\rvert=1/\\lvert A\\rvert$，$\\lvert A^*\\rvert=\\lvert A\\rvert^{n-1}$，$(kA)^*=k^{n-1}A^*$。',
            '抽象计算：把 $A^*$ 换成 $\\lvert A\\rvert A^{-1}$；由矩阵方程求逆就凑「目标 $\\times$ 某式 $=cE$」。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'mat-elementary-rank',
      title: '初等变换、初等矩阵、秩与等价',
      minutes: 18,
      goal: '把初等变换和初等矩阵对应起来（左行右列），会用行变换求逆，会求矩阵的秩并掌握秩的常用性质与矩阵等价。',
      syllabus: ['la.2.4'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['初等变换', '初等矩阵', '初等行变换', '矩阵的秩', '矩阵的等价', '伴随矩阵的秩', '用初等变换求逆'],
        quizKeyword: '矩阵的秩',
      },
      steps: [
        {
          kind: 'explain',
          id: 'ops',
          title: '三种初等变换与初等矩阵',
          body: `**初等行变换**有三种（列变换同理）：
1. 交换两行；
2. 某行乘非零数 $k$；
3. 把某行的 $k$ 倍加到另一行。

对单位矩阵 $E$ 做**一次**初等变换得到的矩阵叫**初等矩阵**，对应记作 $E(i,j)$、$E(i(k))$、$E(ij(k))$（$E(ij(k))$：第 $j$ 行的 $k$ 倍加到第 $i$ 行）。

| 初等矩阵 | 行列式 | 逆矩阵 |
| --- | --- | --- |
| $E(i,j)$ | $-1$ | $E(i,j)$ |
| $E(i(k))$ | $k$ | $E(i(\\frac1k))$ |
| $E(ij(k))$ | $1$ | $E(ij(-k))$ |

**左行右列**：$PA$ 相当于对 $A$ 做 $P$ 所代表的**行**变换；$AP$ 相当于做**列**变换。`,
          callout: { tone: 'warn', text: '$E(ij(k))$ 作为行变换是「第 $j$ 行 $k$ 倍加到第 $i$ 行」，右乘时它代表「第 $i$ 列 $k$ 倍加到第 $j$ 列」，方向相反，做题时直接看矩阵里那个 $k$ 在哪。' },
        },
        {
          kind: 'example',
          id: 'ex-elem',
          title: '例题 · 用初等矩阵还原矩阵',
          problem: '设 $A$ 为 3 阶矩阵。把 $A$ 的第 2 行加到第 1 行得 $B$，再交换 $B$ 的第 2、3 列得单位矩阵 $E$。求 $A$。',
          steps: [
            '行变换写成左乘：$B=P_1A$，$P_1=\\begin{pmatrix}1&1&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$。',
            '列变换写成右乘：$E=BQ$，$Q=\\begin{pmatrix}1&0&0\\\\0&0&1\\\\0&1&0\\end{pmatrix}$。于是 $P_1AQ=E$。',
            '$A=P_1^{-1}Q^{-1}$。初等矩阵的逆：$P_1^{-1}=\\begin{pmatrix}1&-1&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$，$Q^{-1}=Q$。',
            '$P_1^{-1}Q$ 就是把 $P_1^{-1}$ 的第 2、3 列交换：$\\begin{pmatrix}1&0&-1\\\\0&0&1\\\\0&1&0\\end{pmatrix}$。',
          ],
          answer: '$A=\\begin{pmatrix}1&0&-1\\\\0&0&1\\\\0&1&0\\end{pmatrix}$。可以验算：$A$ 第 2 行加到第 1 行得 $\\begin{pmatrix}1&0&0\\\\0&0&1\\\\0&1&0\\end{pmatrix}$，再换第 2、3 列就是 $E$。',
        },
        {
          kind: 'explain',
          id: 'inv-by-row',
          title: '可逆矩阵与「行变换求逆」',
          body: `- $A$ 可逆 $\\iff$ $A$ 能写成若干初等矩阵的乘积 $\\iff$ $A$ 只用初等行变换就能化成 $E$。
- **求逆**：对 $(A\\mid E)$ 只做初等行变换，左边化成 $E$ 时，右边就是 $A^{-1}$：
$$(A\\mid E)\\xrightarrow{\\text{行变换}}(E\\mid A^{-1})$$
- **解矩阵方程** $AX=B$（$A$ 可逆）：$(A\\mid B)\\xrightarrow{\\text{行变换}}(E\\mid A^{-1}B)$。

原理：一串行变换相当于左乘一个可逆矩阵 $P$，$PA=E$ 说明 $P=A^{-1}$，同时右边变成 $PE=A^{-1}$。`,
          callout: { tone: 'warn', text: '求逆时行、列变换不能混用。若改用列变换，要写成上下排列 $\\begin{pmatrix}A\\\\E\\end{pmatrix}$ 并全程只做列变换。' },
        },
        {
          kind: 'explain',
          id: 'rank',
          title: '矩阵的秩及其性质',
          body: `在 $A$ 中任取 $k$ 行 $k$ 列，交叉处元素组成的行列式叫 $k$ 阶子式。**秩** $r(A)$ 是 $A$ 中不为零的子式的最高阶数（零矩阵秩为 $0$）。

**求法**：初等变换不改变秩。用行变换化成行阶梯形，**非零行的行数**就是秩。

常用性质（$A$ 为 $m\\times n$）：
- $0\\le r(A)\\le\\min(m,n)$；$r(A^{\\mathrm T})=r(A)$；$k\\ne0$ 时 $r(kA)=r(A)$。
- $P,Q$ 可逆时 $r(PAQ)=r(A)$（乘可逆矩阵不改变秩）。
- $r(A+B)\\le r(A)+r(B)$；$r(AB)\\le\\min\\{r(A),r(B)\\}$。
- $A$ 为 $m\\times n$、$B$ 为 $n\\times s$，若 $AB=O$，则 $r(A)+r(B)\\le n$。
- $n$ 阶方阵：$r(A)=n\\iff\\lvert A\\rvert\\ne0$。

**伴随矩阵的秩**（$n\\ge2$）：$r(A)=n$ 时 $r(A^*)=n$；$r(A)=n-1$ 时 $r(A^*)=1$；$r(A)<n-1$ 时 $A^*=O$，$r(A^*)=0$。`,
        },
        {
          kind: 'explain',
          id: 'equiv',
          title: '矩阵等价与等价标准形',
          body: `若 $A$ 经过有限次初等变换（行、列都可以）变成 $B$，称 $A$ 与 $B$ **等价**。等价的三种说法：
$$A\\text{ 与 }B\\text{ 等价}\\iff\\text{存在可逆 }P,Q\\text{ 使 }PAQ=B\\iff A,B\\text{ 同型且 }r(A)=r(B)$$

任何秩为 $r$ 的矩阵都与**等价标准形** $\\begin{pmatrix}E_r&O\\\\O&O\\end{pmatrix}$ 等价。所以判断两个矩阵是否等价，只需比较是否同型、秩是否相同。`,
          callout: { tone: 'tip', text: '只用行变换得到的矩阵叫「行等价」：$B=PA$。它比等价更强，后面解线性方程组时用的就是行变换。' },
        },
        {
          kind: 'example',
          id: 'ex-rank',
          title: '例题 · 含参数矩阵的秩',
          problem: '设 $A=\\begin{pmatrix}1&1&a\\\\1&a&1\\\\a&1&1\\end{pmatrix}$，讨论 $r(A)$。',
          steps: [
            '方阵先看行列式。行和都是 $a+2$，各列加到第 1 列并提出 $a+2$，再化三角，得 $\\lvert A\\rvert=-(a-1)^2(a+2)$。',
            '$a\\ne1$ 且 $a\\ne-2$ 时，$\\lvert A\\rvert\\ne0$，$r(A)=3$。',
            '$a=1$ 时，三行都是 $(1,1,1)$，$r(A)=1$。',
            '$a=-2$ 时，$\\lvert A\\rvert=0$，故 $r(A)\\le2$；而左上角二阶子式 $\\begin{vmatrix}1&1\\\\1&-2\\end{vmatrix}=-3\\ne0$，所以 $r(A)=2$。',
          ],
          answer: '$a\\ne1,-2$ 时 $r(A)=3$；$a=1$ 时 $r(A)=1$；$a=-2$ 时 $r(A)=2$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-leftright',
          title: '小测 · 左行右列',
          question: '把 3 阶矩阵 $A$ 的第 1 行的 2 倍加到第 3 行得到 $B$，则',
          options: [
            '$B=PA$，$P=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\2&0&1\\end{pmatrix}$',
            '$B=AP$，$P=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\2&0&1\\end{pmatrix}$',
            '$B=PA$，$P=\\begin{pmatrix}1&0&2\\\\0&1&0\\\\0&0&1\\end{pmatrix}$',
            '$B=AP$，$P=\\begin{pmatrix}1&0&2\\\\0&1&0\\\\0&0&1\\end{pmatrix}$',
          ],
          answer: 0,
          explanation: '行变换要左乘；对 $E$ 做同样的行变换（第 1 行 2 倍加到第 3 行），得到的初等矩阵 $(3,1)$ 位置是 $2$。选项 D 的 $AP$ 表示「第 1 列的 2 倍加到第 3 列」，是列变换。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rank',
          title: '小测 · 求秩',
          question: '矩阵 $\\begin{pmatrix}1&2&3\\\\2&4&6\\\\1&0&1\\end{pmatrix}$ 的秩是多少？',
          accept: ['2', '$2$'],
          placeholder: '填一个整数',
          explanation: '第 2 行是第 1 行的 2 倍，消成零行；第 3 行减第 1 行得 $(0,-2,-2)$，与第 1 行不成比例。行阶梯形有 2 个非零行，秩为 $2$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-adj-rank',
          title: '小测 · 伴随矩阵的秩',
          question: '设 $A$ 为 4 阶矩阵，$r(A)=3$，则 $r(A^*)=$',
          options: ['$0$', '$1$', '$3$', '$4$'],
          answer: 1,
          explanation: '$r(A)=n-1=3$，说明 $\\lvert A\\rvert=0$ 但有非零的 3 阶子式，即某个代数余子式不为 $0$，$A^*\\ne O$；又 $AA^*=\\lvert A\\rvert E=O$，得 $r(A)+r(A^*)\\le4$，$r(A^*)\\le1$。所以 $r(A^*)=1$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '初等矩阵与三种初等变换一一对应，都可逆；左乘做行变换，右乘做列变换。',
            '$(A\\mid E)\\to(E\\mid A^{-1})$ 只用行变换；$(A\\mid B)\\to(E\\mid A^{-1}B)$ 解 $AX=B$。',
            '秩 = 非零子式的最高阶数 = 行阶梯形的非零行数；乘可逆矩阵不变秩，$r(AB)\\le\\min\\{r(A),r(B)\\}$，$AB=O\\Rightarrow r(A)+r(B)\\le n$。',
            '$r(A^*)$ 取 $n,1,0$ 三种值，分别对应 $r(A)=n$、$n-1$、$<n-1$。',
            '等价 $\\iff$ $PAQ=B$ $\\iff$ 同型且同秩；标准形是 $\\begin{pmatrix}E_r&O\\\\O&O\\end{pmatrix}$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'mat-block',
      title: '分块矩阵及其运算',
      minutes: 14,
      goal: '会把矩阵按块运算，掌握按列分块的写法，记住分块对角、分块三角的行列式与逆矩阵。',
      syllabus: ['la.2.5'],
      examLink: {
        domain: 'math',
        subject: '线性代数',
        chapterAny: ['分块矩阵'],
        quizKeyword: '分块矩阵',
      },
      steps: [
        {
          kind: 'explain',
          id: 'partition',
          title: '分块与按块运算',
          body: `用横线、竖线把矩阵切成若干小矩阵（子块），把每个子块当成一个「元素」来运算，就是分块矩阵。

- **加法、数乘**：两矩阵分块方式相同，对应块相加；数乘每块都乘。
- **乘法**：$A$ 的**列**分法要与 $B$ 的**行**分法一致，使每一对 $A_{ik}B_{kj}$ 都能乘，然后像普通矩阵乘法一样算：$C_{ij}=\\sum_k A_{ik}B_{kj}$（块的顺序不能交换）。
- **转置**：块的位置转置，**每个块自己也要转置**：$\\begin{pmatrix}A_1&A_2\\\\A_3&A_4\\end{pmatrix}^{\\mathrm T}=\\begin{pmatrix}A_1^{\\mathrm T}&A_3^{\\mathrm T}\\\\A_2^{\\mathrm T}&A_4^{\\mathrm T}\\end{pmatrix}$。`,
          callout: { tone: 'warn', text: '块乘法里 $A_{ik}B_{kj}$ 的左右顺序必须保持，因为子块之间的乘法一般不可交换。' },
        },
        {
          kind: 'explain',
          id: 'by-column',
          title: '最常用的分块：按列分',
          body: `把 $A$ 按列写成 $A=(\\alpha_1,\\alpha_2,\\dots,\\alpha_n)$，把 $B$ 按列写成 $B=(b_1,\\dots,b_s)$，则
$$AB=(Ab_1,Ab_2,\\dots,Ab_s)$$
即 $AB$ 的第 $j$ 列等于 $A$ 乘 $B$ 的第 $j$ 列。

再看 $Ab_j$：若 $b_j=(k_1,\\dots,k_n)^{\\mathrm T}$，则 $Ab_j=k_1\\alpha_1+\\cdots+k_n\\alpha_n$。也就是说，**$AB$ 的每一列都是 $A$ 的各列按 $B$ 那一列的系数组合出来的**。

例如 $(\\alpha_1,\\alpha_2,\\alpha_3)\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix}=(\\alpha_1+\\alpha_2,\\ \\alpha_2+\\alpha_3,\\ \\alpha_1+\\alpha_3)$。这个写法在后面的向量组、特征向量题里天天用。`,
        },
        {
          kind: 'explain',
          id: 'special-blocks',
          title: '分块对角与分块三角',
          body: `设 $A$ 为 $m$ 阶、$B$ 为 $n$ 阶方阵。

**行列式**：
$$\\begin{vmatrix}A&O\\\\C&B\\end{vmatrix}=\\begin{vmatrix}A&D\\\\O&B\\end{vmatrix}=\\lvert A\\rvert\\lvert B\\rvert,\\qquad\\begin{vmatrix}O&A\\\\B&O\\end{vmatrix}=(-1)^{mn}\\lvert A\\rvert\\lvert B\\rvert$$

**逆矩阵**（$A,B$ 可逆）：
$$\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&O\\\\O&B^{-1}\\end{pmatrix},\\qquad\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}^{-1}=\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}$$

分块对角矩阵的幂也按块算：$\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}^k=\\begin{pmatrix}A^k&O\\\\O&B^k\\end{pmatrix}$。`,
          callout: { tone: 'warn', text: '副对角分块求逆时，$A^{-1}$ 和 $B^{-1}$ 要**交换位置**；可以用「乘起来等于 $E$」当场验证。' },
        },
        {
          kind: 'example',
          id: 'ex-block-inv',
          title: '例题 · 分块对角矩阵求逆',
          problem: '求 $M=\\begin{pmatrix}3&1&0&0\\\\5&2&0&0\\\\0&0&2&0\\\\0&0&1&3\\end{pmatrix}$ 的逆矩阵。',
          steps: [
            '分块：$M=\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}$，$A=\\begin{pmatrix}3&1\\\\5&2\\end{pmatrix}$，$B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$。',
            '$\\lvert A\\rvert=6-5=1$，用二阶口诀：$A^{-1}=\\begin{pmatrix}2&-1\\\\-5&3\\end{pmatrix}$。',
            '$\\lvert B\\rvert=6$，$B^{-1}=\\dfrac16\\begin{pmatrix}3&0\\\\-1&2\\end{pmatrix}=\\begin{pmatrix}\\frac12&0\\\\-\\frac16&\\frac13\\end{pmatrix}$。',
          ],
          answer: '$M^{-1}=\\begin{pmatrix}2&-1&0&0\\\\-5&3&0&0\\\\0&0&\\frac12&0\\\\0&0&-\\frac16&\\frac13\\end{pmatrix}$。四阶问题拆成两个二阶问题。',
        },
        {
          kind: 'example',
          id: 'ex-block-tri',
          title: '例题 · 分块下三角矩阵的逆',
          problem: '设 $A$（$m$ 阶）、$B$（$n$ 阶）可逆，$C$ 为 $n\\times m$ 矩阵，求 $M=\\begin{pmatrix}A&O\\\\C&B\\end{pmatrix}$ 的逆矩阵。',
          steps: [
            '$\\lvert M\\rvert=\\lvert A\\rvert\\lvert B\\rvert\\ne0$，$M$ 可逆。设 $M^{-1}=\\begin{pmatrix}X_1&X_2\\\\X_3&X_4\\end{pmatrix}$，分法与 $M$ 一致。',
            '按块相乘令 $MM^{-1}=E$：$AX_1=E_m$，$AX_2=O$，$CX_1+BX_3=O$，$CX_2+BX_4=E_n$。',
            '由前两式：$X_1=A^{-1}$，$X_2=O$。代入第四式：$BX_4=E_n$，$X_4=B^{-1}$。',
            '代入第三式：$BX_3=-CA^{-1}$，$X_3=-B^{-1}CA^{-1}$。',
          ],
          answer: '$M^{-1}=\\begin{pmatrix}A^{-1}&O\\\\-B^{-1}CA^{-1}&B^{-1}\\end{pmatrix}$。待定子块、按块相乘、逐个解出，是分块求逆的通用方法。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-block-det',
          title: '小测 · 副对角分块的行列式',
          question: '设 $A,B$ 都是 3 阶矩阵，$\\lvert A\\rvert=2$，$\\lvert B\\rvert=3$，则 $\\begin{vmatrix}O&A\\\\B&O\\end{vmatrix}=$',
          options: ['$6$', '$-6$', '$9$', '$-9$'],
          answer: 1,
          explanation: '$(-1)^{mn}\\lvert A\\rvert\\lvert B\\rvert=(-1)^{3\\times3}\\times2\\times3=-6$。符号来自把后 3 列逐列换到前面所需的 $3\\times3=9$ 次列交换。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-block-kdet',
          title: '小测 · 分块对角的行列式',
          question: '设 $M=\\begin{pmatrix}A_1&O\\\\O&A_2\\end{pmatrix}$，$A_1,A_2$ 都是 2 阶矩阵，$\\lvert A_1\\rvert=2$，$\\lvert A_2\\rvert=-3$，则 $\\lvert 2M\\rvert=$？',
          accept: ['-96', '$-96$'],
          placeholder: '填一个整数',
          explanation: '$M$ 是 4 阶矩阵，$\\lvert M\\rvert=\\lvert A_1\\rvert\\lvert A_2\\rvert=-6$，$\\lvert 2M\\rvert=2^4\\times(-6)=-96$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '按块运算像普通矩阵一样，但乘法要求分法匹配、块的顺序不变；转置时每块也要转置。',
            '按列分块：$AB=(Ab_1,\\dots,Ab_s)$，$AB$ 的每列是 $A$ 各列的线性组合。',
            '$\\begin{vmatrix}A&O\\\\C&B\\end{vmatrix}=\\lvert A\\rvert\\lvert B\\rvert$，$\\begin{vmatrix}O&A\\\\B&O\\end{vmatrix}=(-1)^{mn}\\lvert A\\rvert\\lvert B\\rvert$。',
            '分块对角求逆各块分别求逆；副对角分块求逆要交换位置；一般情形用待定子块法。',
          ],
        },
      ],
    },
  ],
}
