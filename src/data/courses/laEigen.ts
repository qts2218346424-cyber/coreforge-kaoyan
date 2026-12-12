import type { Chapter, ExamLink } from './schema'

/**
 * 线性代数 · 特征值与特征向量（3 课时）
 * 对应数学考试大纲线性代数「矩阵的特征值和特征向量」全部 3 个考点（la.5.1 ~ la.5.3），
 * 数一、数二、数三共同内容，不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文；全部例题、小测答案已用 sympy 验算。
 */

const MATH: ExamLink = { domain: 'math', subject: '线性代数' }

export const LA_EIGEN_CHAPTER: Chapter = {
  id: 'eigen',
  title: '特征值与特征向量',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'eig-concept',
      title: '特征值与特征向量的概念、性质',
      minutes: 15,
      goal: '会用特征方程求特征值和特征向量，记牢迹与行列式公式，会由 $A$ 的特征值推出 $A^{-1}$、$A^*$、$f(A)$ 的特征值。',
      syllabus: ['la.5.1'],
      examLink: {
        ...MATH,
        chapterAny: ['特征值', '特征向量'],
        quizKeyword: '特征值',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '$A\\alpha=\\lambda\\alpha$：只被拉伸、不改方向',
          body: `本章数一、数二、数三都考。

设 $A$ 是 $n$ 阶方阵。如果数 $\\lambda$ 和 **非零** 列向量 $\\alpha$ 满足

$$A\\alpha=\\lambda\\alpha,$$

就称 $\\lambda$ 是 $A$ 的**特征值**，$\\alpha$ 是 $A$ 属于 $\\lambda$ 的**特征向量**。

把式子移项：$(\\lambda E-A)\\alpha=0$。要有非零解，系数行列式必须为零：

$$|\\lambda E-A|=0 .$$

左边是 $\\lambda$ 的 $n$ 次多项式，叫**特征多项式**；这个方程叫**特征方程**，它的根（重根按重数计）就是全部特征值。`,
          callout: { tone: 'warn', text: '特征向量必须非零；零向量永远满足 $A\\cdot 0=\\lambda\\cdot 0$，但它不算特征向量。' },
        },
        {
          kind: 'explain',
          id: 'steps-props',
          title: '求法与基本性质',
          body: `**求法两步走**

1. 解 $|\\lambda E-A|=0$，得全部特征值；
2. 对每个特征值 $\\lambda_i$，求齐次方程组 $(\\lambda_iE-A)x=0$ 的基础解系 $\\xi_1,\\dots,\\xi_s$，属于 $\\lambda_i$ 的全部特征向量是 $k_1\\xi_1+\\dots+k_s\\xi_s$（$k_1,\\dots,k_s$ 不全为零）。

**基本性质**（$\\lambda_1,\\dots,\\lambda_n$ 为 $A$ 的全部特征值）

- $\\lambda_1+\\lambda_2+\\dots+\\lambda_n=a_{11}+a_{22}+\\dots+a_{nn}=\\operatorname{tr}A$；
- $\\lambda_1\\lambda_2\\cdots\\lambda_n=|A|$，所以 $A$ 可逆 $\\Leftrightarrow$ $0$ 不是特征值；
- 属于**不同**特征值的特征向量线性无关；
- $k$ 重特征值对应的线性无关特征向量**至多** $k$ 个，即 $1\\le n-r(\\lambda E-A)\\le k$。`,
          callout: { tone: 'tip', text: '三角矩阵、对角矩阵的特征值就是主对角线元素，不用展开行列式。' },
        },
        {
          kind: 'example',
          id: 'ex-compute',
          title: '例题 · 求特征值和特征向量',
          problem: '求 $A=\\begin{pmatrix}-1&-3&3\\\\-3&-1&3\\\\-3&-3&5\\end{pmatrix}$ 的特征值与特征向量。',
          steps: [
            '$\\lambda E-A=\\begin{pmatrix}\\lambda+1&3&-3\\\\3&\\lambda+1&-3\\\\3&3&\\lambda-5\\end{pmatrix}$，每一行元素之和都是 $\\lambda+1$。把第 2、3 列加到第 1 列，提出公因子 $\\lambda+1$。',
            '再用第 2、3 行分别减第 1 行，得 $|\\lambda E-A|=(\\lambda+1)\\begin{vmatrix}1&3&-3\\\\0&\\lambda-2&0\\\\0&0&\\lambda-2\\end{vmatrix}=(\\lambda+1)(\\lambda-2)^2$。特征值 $\\lambda_1=\\lambda_2=2$，$\\lambda_3=-1$。',
            '$\\lambda=2$：$2E-A$ 三行都是 $(3,3,-3)$，方程化为 $x_1+x_2-x_3=0$，基础解系 $\\xi_1=(-1,1,0)^T$，$\\xi_2=(1,0,1)^T$。',
            '$\\lambda=-1$：$-E-A=\\begin{pmatrix}0&3&-3\\\\3&0&-3\\\\3&3&-6\\end{pmatrix}$，得 $x_1=x_3$，$x_2=x_3$，基础解系 $\\xi_3=(1,1,1)^T$。',
            '自查：特征值之和 $2+2-1=3=\\operatorname{tr}A=-1-1+5$，之积 $-4=|A|$。',
          ],
          answer: '属于 $2$ 的特征向量为 $k_1\\xi_1+k_2\\xi_2$（$k_1,k_2$ 不全为零）；属于 $-1$ 的特征向量为 $k_3\\xi_3$（$k_3\\neq0$）。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-trace',
          title: '小测 · 迹与行列式',
          question: '$A=\\begin{pmatrix}1&2\\\\3&a\\end{pmatrix}$ 的一个特征值是 $-1$，则另一个特征值是',
          options: ['$4$', '$5$', '$-5$', '$3$'],
          answer: 0,
          explanation: '$-1$ 是特征值，所以 $|-E-A|=(-2)(-1-a)-6=2a-4=0$，$a=2$。迹为 $1+2=3$，另一个特征值 $\\mu=3-(-1)=4$。再用行列式核对：$|A|=2-6=-4=(-1)\\cdot4$。',
        },
        {
          kind: 'explain',
          id: 'related',
          title: '相关矩阵的特征值',
          body: `若 $A\\alpha=\\lambda\\alpha$（$\\alpha\\neq0$），反复左乘 $A$ 就得到下表，特征向量都还是 $\\alpha$：

| 矩阵 | $kA$ | $A^m$ | $f(A)$（多项式） | $A^{-1}$（$A$ 可逆） | $A^*$（$A$ 可逆） |
| --- | --- | --- | --- | --- | --- |
| 特征值 | $k\\lambda$ | $\\lambda^m$ | $f(\\lambda)$ | $\\dfrac1\\lambda$ | $\\dfrac{|A|}{\\lambda}$ |

$A^*$ 一栏来自 $A^*=|A|A^{-1}$。

另外 $A^T$ 与 $A$ 的特征多项式相同，所以**特征值相同**，但特征向量一般不同。`,
          callout: { tone: 'tip', text: '求 $|f(A)|$ 这类题：先把 $f(A)$ 的每个特征值算出来，再连乘。' },
        },
        {
          kind: 'example',
          id: 'ex-adj',
          title: '例题 · 求 $|A^*+3A-2E|$',
          problem: '三阶矩阵 $A$ 的特征值为 $1,-1,2$，求 $|A^*+3A-2E|$。',
          steps: [
            '$|A|=1\\cdot(-1)\\cdot2=-2\\neq0$，$A$ 可逆，$A^*$ 的特征值为 $\\dfrac{|A|}{\\lambda}=-\\dfrac{2}{\\lambda}$。',
            '于是 $A^*+3A-2E$ 的特征值为 $g(\\lambda)=-\\dfrac2\\lambda+3\\lambda-2$。',
            '$g(1)=-2+3-2=-1$，$g(-1)=2-3-2=-3$，$g(2)=-1+6-2=3$。',
            '行列式等于特征值之积：$(-1)\\cdot(-3)\\cdot3=9$。',
          ],
          answer: '$|A^*+3A-2E|=9$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-poly',
          title: '小测 · 矩阵多项式的行列式',
          question: '三阶矩阵 $A$ 的特征值为 $1,2,-3$，则 $|A^2-A+E|=$',
          accept: ['39'],
          placeholder: '填一个数',
          explanation: '$f(\\lambda)=\\lambda^2-\\lambda+1$：$f(1)=1$，$f(2)=3$，$f(-3)=13$，乘积 $39$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-concept',
          title: '小测 · 概念辨析',
          question: '设 $\\lambda_1\\neq\\lambda_2$ 是 $A$ 的两个特征值，$\\alpha_1,\\alpha_2$ 分别是对应的特征向量。下列说法正确的是',
          options: [
            '$A$ 与 $A^T$ 有相同的特征向量',
            '$\\alpha_1+\\alpha_2$ 一定不是 $A$ 的特征向量',
            '$A$ 可逆当且仅当 $A$ 有一个特征值为 $0$',
            '属于同一特征值的两个特征向量之和一定还是特征向量',
          ],
          answer: 1,
          explanation: '若 $A(\\alpha_1+\\alpha_2)=\\mu(\\alpha_1+\\alpha_2)$，则 $(\\lambda_1-\\mu)\\alpha_1+(\\lambda_2-\\mu)\\alpha_2=0$；$\\alpha_1,\\alpha_2$ 线性无关，只能 $\\lambda_1=\\mu=\\lambda_2$，矛盾。选项 A 错：只保证特征值相同；选项 C 说反了；选项 D 错：$\\alpha+(-\\alpha)=0$ 不是特征向量。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '特征值：$|\\lambda E-A|=0$ 的根；特征向量：$(\\lambda E-A)x=0$ 的**非零**解。',
            '$\\sum\\lambda_i=\\operatorname{tr}A$，$\\prod\\lambda_i=|A|$；$A$ 可逆 $\\Leftrightarrow$ 没有零特征值。',
            '不同特征值的特征向量线性无关；$k$ 重特征值至多有 $k$ 个线性无关的特征向量。',
            '$kA,\\ A^m,\\ f(A),\\ A^{-1},\\ A^*$ 的特征值分别是 $k\\lambda,\\ \\lambda^m,\\ f(\\lambda),\\ \\frac1\\lambda,\\ \\frac{|A|}{\\lambda}$，特征向量不变。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'eig-similar',
      title: '相似矩阵与相似对角化',
      minutes: 17,
      goal: '掌握相似矩阵的性质，会判断矩阵能否相似对角化，会求可逆矩阵 $P$ 并用它算 $A^n$。',
      syllabus: ['la.5.2'],
      examLink: {
        ...MATH,
        chapterAny: ['相似'],
        quizKeyword: '相似',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '相似：换一组坐标看同一个矩阵',
          body: `设 $A,B$ 都是 $n$ 阶矩阵，若存在**可逆**矩阵 $P$ 使

$$P^{-1}AP=B,$$

就称 $A$ 与 $B$ **相似**，记作 $A\\sim B$。

**相似矩阵的共同点**（都是必要条件）：

- 特征多项式相同 $\\Rightarrow$ 特征值相同；
- $|A|=|B|$，$\\operatorname{tr}A=\\operatorname{tr}B$，$r(A)=r(B)$；
- 更一般地 $r(A-kE)=r(B-kE)$，$A^m\\sim B^m$，$f(A)\\sim f(B)$。

特征向量**不**一定相同：若 $A\\alpha=\\lambda\\alpha$，则 $B(P^{-1}\\alpha)=\\lambda(P^{-1}\\alpha)$。`,
          callout: { tone: 'warn', text: '特征值相同不能推出相似。例如 $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ 与 $E$ 特征值都是 $1,1$，但与 $E$ 相似的只有 $E$ 自己。' },
        },
        {
          kind: 'explain',
          id: 'cond',
          title: '什么时候能相似对角化',
          body: `若 $P^{-1}AP=\\Lambda$（对角矩阵），就说 $A$ **可相似对角化**。把 $P$ 按列写成 $(\\xi_1,\\dots,\\xi_n)$，$AP=P\\Lambda$ 就是 $A\\xi_i=\\lambda_i\\xi_i$，所以：

- **充要条件**：$A$ 有 $n$ 个线性无关的特征向量；
- 等价说法：每个 $k_i$ 重特征值 $\\lambda_i$ 都满足 $n-r(\\lambda_iE-A)=k_i$；
- **充分条件**：$A$ 有 $n$ 个互不相同的特征值。

此时 $\\Lambda$ 的对角元就是特征值，$P$ 的第 $i$ 列是属于第 $i$ 个对角元的特征向量，顺序要一一对应。`,
          callout: { tone: 'tip', text: '判断两个矩阵是否相似：都能对角化且特征值相同 $\\Rightarrow$ 相似；特征值相同但一个能对角化、一个不能 $\\Rightarrow$ 不相似。' },
        },
        {
          kind: 'example',
          id: 'ex-param',
          title: '例题 · 含参数的对角化',
          problem: '$A=\\begin{pmatrix}2&0&0\\\\a&2&0\\\\1&3&-1\\end{pmatrix}$。问 $a$ 取何值时 $A$ 可相似对角化？此时求可逆矩阵 $P$ 与对角矩阵 $\\Lambda$。',
          steps: [
            '$A$ 是下三角矩阵，特征值为 $2,2,-1$。单根 $-1$ 自动给出 1 个特征向量，关键看二重根 $2$。',
            '需要 $3-r(2E-A)=2$，即 $r(2E-A)=1$。$2E-A=\\begin{pmatrix}0&0&0\\\\-a&0&0\\\\-1&-3&3\\end{pmatrix}$：$a\\neq0$ 时后两行线性无关，秩为 $2$；$a=0$ 时秩为 $1$。所以 $a=0$。',
            '$a=0$，$\\lambda=2$：方程 $-x_1-3x_2+3x_3=0$，取 $\\xi_1=(3,0,1)^T$，$\\xi_2=(-3,1,0)^T$。',
            '$\\lambda=-1$：$-E-A=\\begin{pmatrix}-3&0&0\\\\0&-3&0\\\\-1&-3&0\\end{pmatrix}$，得 $x_1=x_2=0$，$\\xi_3=(0,0,1)^T$。',
            '令 $P=(\\xi_1,\\xi_2,\\xi_3)=\\begin{pmatrix}3&-3&0\\\\0&1&0\\\\1&0&1\\end{pmatrix}$，可验证 $P^{-1}AP=\\operatorname{diag}(2,2,-1)$。',
          ],
          answer: '仅当 $a=0$ 时可对角化，$P=\\begin{pmatrix}3&-3&0\\\\0&1&0\\\\1&0&1\\end{pmatrix}$，$\\Lambda=\\operatorname{diag}(2,2,-1)$（$P$ 不唯一）。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-diag',
          title: '小测 · 哪个不能对角化',
          question: '下列矩阵中**不能**相似对角化的是',
          options: [
            '$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$',
            '$\\begin{pmatrix}1&0\\\\0&2\\end{pmatrix}$',
            '$\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}$',
            '$\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$',
          ],
          answer: 0,
          explanation: '第一个特征值为二重根 $1$，而 $r(E-A)=1$，只有 $2-1=1$ 个线性无关特征向量，不够 2 个。第三个特征值 $1,2$ 互异，可以；第四个是实对称矩阵，也可以。',
        },
        {
          kind: 'example',
          id: 'ex-power',
          title: '例题 · 用对角化算 $A^n$',
          problem: '$A=\\begin{pmatrix}3&-2\\\\1&0\\end{pmatrix}$，求 $A^n$。',
          steps: [
            '$|\\lambda E-A|=\\lambda^2-3\\lambda+2=(\\lambda-1)(\\lambda-2)$，特征值 $1,2$ 互异，可对角化。',
            '$\\lambda=1$：$(E-A)x=0$ 得 $\\xi_1=(1,1)^T$；$\\lambda=2$：$(2E-A)x=0$ 得 $\\xi_2=(2,1)^T$。',
            '$P=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}$，$P^{-1}=\\begin{pmatrix}-1&2\\\\1&-1\\end{pmatrix}$，$A=P\\Lambda P^{-1}$。',
            '$A^n=P\\Lambda^nP^{-1}=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&2^n\\end{pmatrix}\\begin{pmatrix}-1&2\\\\1&-1\\end{pmatrix}$。',
            '代 $n=1$ 自查，应得回 $A$。',
          ],
          answer: '$A^n=\\begin{pmatrix}2^{n+1}-1&2-2^{n+1}\\\\2^n-1&2-2^n\\end{pmatrix}$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rank',
          title: '小测 · 相似保秩',
          question: '三阶矩阵 $A$ 与 $\\operatorname{diag}(1,2,2)$ 相似，则 $r(A-2E)=$',
          accept: ['1'],
          placeholder: '填一个数',
          explanation: '$A-2E\\sim\\operatorname{diag}(1,2,2)-2E=\\operatorname{diag}(-1,0,0)$，相似矩阵秩相同，所以秩为 $1$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-invariant',
          title: '小测 · 相似不保什么',
          question: '若 $A\\sim B$，下列结论**不一定**成立的是',
          options: ['$|A|=|B|$', '$r(A)=r(B)$', '$A$ 与 $B$ 有相同的特征向量', '$\\operatorname{tr}A=\\operatorname{tr}B$'],
          answer: 2,
          explanation: '相似保特征值、行列式、迹、秩；特征向量会被 $P^{-1}$ 变换：$A$ 的特征向量 $\\alpha$ 对应 $B$ 的特征向量 $P^{-1}\\alpha$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$A\\sim B$：存在可逆 $P$ 使 $P^{-1}AP=B$；相似 $\\Rightarrow$ 特征值、行列式、迹、秩相同，反之不成立。',
            '可对角化 $\\Leftrightarrow$ 有 $n$ 个线性无关特征向量 $\\Leftrightarrow$ 每个 $k$ 重特征值满足 $n-r(\\lambda E-A)=k$。',
            '$n$ 个互异特征值 $\\Rightarrow$ 一定可对角化；含参题盯住重根。',
            '$P$ 的列与 $\\Lambda$ 的对角元顺序对应；$A^n=P\\Lambda^nP^{-1}$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'eig-symmetric',
      title: '实对称矩阵的相似对角化',
      minutes: 17,
      goal: '记住实对称矩阵特征值、特征向量的三条性质，会求正交矩阵 $Q$ 使 $Q^TAQ$ 为对角矩阵，会由特征信息反求矩阵。',
      syllabus: ['la.5.3'],
      examLink: {
        ...MATH,
        chapterAny: ['实对称', '正交相似'],
        quizKeyword: '实对称矩阵',
      },
      steps: [
        {
          kind: 'explain',
          id: 'props',
          title: '实对称矩阵的三条性质',
          body: `设 $A$ 是 $n$ 阶**实对称**矩阵（$A^T=A$，元素都是实数）：

1. 特征值都是**实数**；
2. 属于**不同**特征值的特征向量**正交**（比线性无关更强）；
3. 一定可以相似对角化，而且存在**正交矩阵** $Q$（$Q^TQ=E$）使

$$Q^{-1}AQ=Q^TAQ=\\Lambda .$$

由 3 可知：$k$ 重特征值一定恰有 $k$ 个线性无关的特征向量，即 $r(\\lambda E-A)=n-k$。`,
          callout: { tone: 'tip', text: '两个同阶实对称矩阵：特征值相同 $\\Leftrightarrow$ 相似（都相似于同一个对角矩阵）。' },
        },
        {
          kind: 'explain',
          id: 'steps',
          title: '求正交矩阵 $Q$ 的步骤',
          body: `1. 解 $|\\lambda E-A|=0$，求出全部特征值；
2. 对每个特征值求 $(\\lambda E-A)x=0$ 的基础解系；
3. **重特征值**的几个特征向量用施密特方法正交化；不同特征值的特征向量本来就正交，不用处理；
4. 把所有向量**单位化**，按列拼成 $Q$。

于是 $Q^TAQ=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)$，对角元顺序与 $Q$ 的列一致。`,
          callout: { tone: 'warn', text: '只对同一特征值内部的向量做正交化；先单位化再正交化也可以，但正交化后要重新单位化。' },
        },
        {
          kind: 'example',
          id: 'ex-orth',
          title: '例题 · 正交相似对角化',
          problem: '$A=\\begin{pmatrix}1&2&2\\\\2&1&2\\\\2&2&1\\end{pmatrix}$，求正交矩阵 $Q$，使 $Q^TAQ$ 为对角矩阵。',
          steps: [
            '每行之和为 $5$，用第 1 课例题的做法得 $|\\lambda E-A|=(\\lambda-5)(\\lambda+1)^2$，特征值 $5,-1,-1$。',
            '$\\lambda=5$：$\\alpha_1=(1,1,1)^T$。$\\lambda=-1$：$-E-A$ 每行都是 $(-2,-2,-2)$，即 $x_1+x_2+x_3=0$，取 $\\alpha_2=(-1,1,0)^T$，$\\alpha_3=(-1,0,1)^T$。',
            '正交化 $\\alpha_2,\\alpha_3$：$\\beta_2=\\alpha_2$，$\\beta_3=\\alpha_3-\\dfrac{(\\alpha_3,\\beta_2)}{(\\beta_2,\\beta_2)}\\beta_2=(-1,0,1)^T-\\dfrac12(-1,1,0)^T=\\left(-\\dfrac12,-\\dfrac12,1\\right)^T$，可取 $\\beta_3=(-1,-1,2)^T$。',
            '单位化：$\\dfrac{1}{\\sqrt3}(1,1,1)^T$，$\\dfrac{1}{\\sqrt2}(-1,1,0)^T$，$\\dfrac{1}{\\sqrt6}(-1,-1,2)^T$。',
          ],
          answer: '$Q=\\begin{pmatrix}\\frac{1}{\\sqrt3}&-\\frac{1}{\\sqrt2}&-\\frac{1}{\\sqrt6}\\\\\\frac{1}{\\sqrt3}&\\frac{1}{\\sqrt2}&-\\frac{1}{\\sqrt6}\\\\\\frac{1}{\\sqrt3}&0&\\frac{2}{\\sqrt6}\\end{pmatrix}$，$Q^TAQ=\\operatorname{diag}(5,-1,-1)$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-props',
          title: '小测 · 性质辨析',
          question: '设 $A$ 为 $n$ 阶实对称矩阵，下列说法正确的是',
          options: [
            '$A$ 一定可逆',
            '$A$ 一定能用正交矩阵相似对角化',
            '$A$ 的任意两个特征向量都正交',
            '能相似对角化的矩阵一定是实对称矩阵',
          ],
          answer: 1,
          explanation: '选项 A 错：零矩阵也是实对称矩阵。选项 C 错：只有属于**不同**特征值的特征向量才一定正交，同一特征值的可以不正交（如上例的 $\\alpha_2,\\alpha_3$）。选项 D 说反了，上一课的例题就不是对称矩阵却能对角化。',
        },
        {
          kind: 'example',
          id: 'ex-reverse',
          title: '例题 · 由特征信息反求 $A$',
          problem: '三阶实对称矩阵 $A$ 的特征值为 $1,1,-2$，$\\alpha=(1,1,1)^T$ 是属于 $-2$ 的特征向量，求 $A$。',
          steps: [
            '属于 $1$ 的特征向量与 $\\alpha$ 正交：满足 $x_1+x_2+x_3=0$，取 $\\xi_1=(-1,1,0)^T$，$\\xi_2=(-1,0,1)^T$。',
            '令 $P=(\\xi_1,\\xi_2,\\alpha)$，则 $A=P\\operatorname{diag}(1,1,-2)P^{-1}$，计算即可。',
            '更快的看法：$A-E$ 的特征值为 $0,0,-3$，且只在 $\\alpha$ 方向非零，于是 $A-E=-3\\cdot\\dfrac{\\alpha\\alpha^T}{\\alpha^T\\alpha}=-\\alpha\\alpha^T$。',
            '所以 $A=E-\\alpha\\alpha^T$。检验：$A\\alpha=\\alpha-3\\alpha=-2\\alpha$。',
          ],
          answer: '$A=\\begin{pmatrix}0&-1&-1\\\\-1&0&-1\\\\-1&-1&0\\end{pmatrix}$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-orth',
          title: '小测 · 用正交性求参数',
          question: '三阶实对称矩阵 $A$ 的特征值为 $1,2,3$，$(1,a,1)^T$ 与 $(2,1,-1)^T$ 分别是属于 $1$ 和 $3$ 的特征向量，则 $a=$',
          accept: ['-1'],
          placeholder: '填一个数',
          explanation: '属于不同特征值的特征向量正交：$2+a-1=0$，$a=-1$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-similar',
          title: '小测 · 判断相似',
          question: '下列矩阵中与 $\\operatorname{diag}(3,0,0)$ 相似的是',
          options: [
            '$\\begin{pmatrix}1&1&1\\\\1&1&1\\\\1&1&1\\end{pmatrix}$',
            '$\\begin{pmatrix}0&1&0\\\\0&0&0\\\\0&0&3\\end{pmatrix}$',
            '$\\begin{pmatrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$',
            '$\\begin{pmatrix}3&0&0\\\\0&0&1\\\\0&0&0\\end{pmatrix}$',
          ],
          answer: 0,
          explanation: '全 $1$ 矩阵是实对称矩阵，秩为 $1$、迹为 $3$，特征值为 $3,0,0$，所以与 $\\operatorname{diag}(3,0,0)$ 相似。选项 B、D 的特征值也是 $3,0,0$，但 $r(0E-A)=2$，二重根 $0$ 只有 $1$ 个线性无关特征向量，不能对角化，所以不相似；选项 C 的特征值是 $1,1,1$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '实对称矩阵：特征值全是实数；不同特征值的特征向量正交；一定能正交相似对角化。',
            '求 $Q$：特征值 → 基础解系 → 重根内部施密特正交化 → 全部单位化 → 拼列。',
            '反求 $A$：利用正交性补全特征向量，$A=Q\\Lambda Q^T$ 或 $A=P\\Lambda P^{-1}$。',
            '同阶实对称矩阵相似 $\\Leftrightarrow$ 特征值相同。',
          ],
        },
      ],
    },
  ],
}
