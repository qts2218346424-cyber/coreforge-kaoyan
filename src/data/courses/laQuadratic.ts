import type { Chapter, ExamLink } from './schema'

/**
 * 线性代数 · 二次型（3 课时）
 * 对应数学考试大纲线性代数「二次型」全部 3 个考点（la.6.1 ~ la.6.3），
 * 数一、数二、数三共同内容，不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文；全部例题、小测答案已用 sympy 验算。
 */

const MATH: ExamLink = { domain: 'math', subject: '线性代数' }

export const LA_QUADRATIC_CHAPTER: Chapter = {
  id: 'quadratic',
  title: '二次型',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'quad-concept',
      title: '二次型、合同与惯性定理',
      minutes: 16,
      goal: '会写二次型的矩阵和秩，理解可逆变换下的合同关系，掌握标准形、规范形与惯性定理。',
      syllabus: ['la.6.1'],
      examLink: {
        ...MATH,
        chapterAny: ['惯性', '规范形', '合同', '二次型的秩', '二次型的矩阵'],
        quizKeyword: '二次型',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '二次型就是 $x^TAx$',
          body: `本章数一、数二、数三都考。

$n$ 个变量的**二次齐次多项式**叫二次型，例如 $f=x_1^2-3x_2^2+4x_1x_2$。它总能写成

$$f(x)=x^TAx,\\qquad A^T=A .$$

**写矩阵的规则**：

- 平方项 $x_i^2$ 的系数放在对角元 $a_{ii}$；
- 交叉项 $x_ix_j$ 的系数**劈成两半**，分别放在 $a_{ij}$ 和 $a_{ji}$。

这样得到的对称矩阵 $A$ 是唯一的，叫二次型的矩阵；$r(A)$ 叫**二次型的秩**。`,
          callout: { tone: 'warn', text: '交叉项系数不要整个放进一个位置：$4x_1x_2$ 对应 $a_{12}=a_{21}=2$。' },
        },
        {
          kind: 'example',
          id: 'ex-matrix',
          title: '例题 · 写矩阵、求秩',
          problem: '写出 $f=x_1^2+2x_2^2-x_3^2+4x_1x_2-2x_1x_3+6x_2x_3$ 的矩阵，并求它的秩。',
          steps: [
            '对角元依次为平方项系数 $1,2,-1$。',
            '交叉项减半：$4x_1x_2\\to a_{12}=a_{21}=2$；$-2x_1x_3\\to a_{13}=a_{31}=-1$；$6x_2x_3\\to a_{23}=a_{32}=3$。',
            '$A=\\begin{pmatrix}1&2&-1\\\\2&2&3\\\\-1&3&-1\\end{pmatrix}$。',
            '按第一行展开：$|A|=1\\cdot(-2-9)-2\\cdot(-2+3)+(-1)\\cdot(6+2)=-11-2-8=-21\\neq0$。',
          ],
          answer: '$A=\\begin{pmatrix}1&2&-1\\\\2&2&3\\\\-1&3&-1\\end{pmatrix}$，$|A|=-21$，二次型的秩为 $3$。',
        },
        {
          kind: 'explain',
          id: 'congruent',
          title: '可逆变换与合同',
          body: `作可逆变换 $x=Cy$（$C$ 可逆），代入得

$$f=(Cy)^TA(Cy)=y^T(C^TAC)y .$$

新二次型的矩阵是 $B=C^TAC$。称 $A$ 与 $B$ **合同**：存在可逆矩阵 $C$ 使 $C^TAC=B$。

- 合同保持**对称性**和**秩**；
- 只含平方项的形式 $d_1y_1^2+\\dots+d_ny_n^2$ 叫**标准形**，它的矩阵是对角矩阵；
- 系数只取 $1,-1,0$ 的标准形 $y_1^2+\\dots+y_p^2-y_{p+1}^2-\\dots-y_r^2$ 叫**规范形**。`,
          callout: { tone: 'tip', text: '合同看 $C^TAC$，相似看 $P^{-1}AP$。若 $C$ 是正交矩阵，$C^T=C^{-1}$，二者就同时成立。' },
        },
        {
          kind: 'explain',
          id: 'inertia',
          title: '惯性定理',
          body: `一个二次型的标准形不唯一，但其中**正系数的个数 $p$** 和**负系数的个数 $q$** 是确定的，这就是**惯性定理**。

- $p$ 叫正惯性指数，$q$ 叫负惯性指数，$p+q=r$（二次型的秩）；
- 规范形由 $p$ 和 $r$ 唯一决定；
- 用特征值来数最方便：$p$ = $A$ 的正特征值个数，$q$ = 负特征值个数（重根按重数计）。

**两个实对称矩阵合同 $\\Leftrightarrow$ 正、负惯性指数分别相同**（等价地：正惯性指数和秩都相同）。`,
          callout: { tone: 'tip', text: '实对称矩阵之间：相似 $\\Rightarrow$ 合同（特征值相同则正负个数相同），反之不成立。' },
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-congruent',
          title: '小测 · 谁与它合同',
          question: '下列矩阵中与 $\\operatorname{diag}(1,1,-1)$ 合同的是',
          options: [
            '$\\operatorname{diag}(1,-1,-1)$',
            '$\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}$',
            '$\\operatorname{diag}(1,1,0)$',
            '$\\operatorname{diag}(1,1,1)$',
          ],
          answer: 1,
          explanation: '目标 $p=2$，$q=1$。选项 B 的特征值为 $1,-1,1$，$p=2$，$q=1$，合同。选项 A 是 $p=1,q=2$；选项 C 秩为 $2$；选项 D 是 $p=3$。',
        },
        {
          kind: 'example',
          id: 'ex-normal',
          title: '例题 · 求规范形',
          problem: '求 $f=2x_1x_2+2x_1x_3+2x_2x_3$ 的正、负惯性指数和规范形。',
          steps: [
            '矩阵 $A=\\begin{pmatrix}0&1&1\\\\1&0&1\\\\1&1&0\\end{pmatrix}$，每行之和为 $2$。',
            '$|\\lambda E-A|=(\\lambda-2)(\\lambda+1)^2$，特征值 $2,-1,-1$。',
            '一个正特征值、两个负特征值：$p=1$，$q=2$，秩为 $3$。',
          ],
          answer: '$p=1$，$q=2$，规范形为 $y_1^2-y_2^2-y_3^2$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-index',
          title: '小测 · 小心“假变换”',
          question: '$f=(x_1+x_2)^2+(x_2-x_3)^2+(x_1+x_3)^2$ 的正惯性指数是',
          accept: ['2'],
          placeholder: '填一个数',
          explanation: '若令 $y_1=x_1+x_2$，$y_2=x_2-x_3$，$y_3=x_1+x_3$，系数矩阵的行列式为 $0$（第一行 $=$ 第二行 $+$ 第三行），这不是可逆变换，不能直接说 $p=3$。写出矩阵 $\\begin{pmatrix}2&1&1\\\\1&2&-1\\\\1&-1&2\\end{pmatrix}$，特征值为 $3,3,0$，所以 $p=2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$f=x^TAx$，$A$ 对称：平方项系数放对角，交叉项系数减半放两边；$r(A)$ 是二次型的秩。',
            '可逆变换 $x=Cy$ 把矩阵变成 $C^TAC$，$A$ 与 $C^TAC$ 合同，秩不变。',
            '惯性定理：标准形不唯一，但 $p,q$ 不变，$p+q=r$；$p,q$ 等于正、负特征值个数。',
            '实对称矩阵合同 $\\Leftrightarrow$ $p,q$ 都相同；配方时先确认变换可逆。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'quad-standard',
      title: '用正交变换和配方法化标准形',
      minutes: 18,
      goal: '会用正交变换把二次型化为标准形并写出变换矩阵，会用配方法化标准形，并分清两种方法所得系数的含义。',
      syllabus: ['la.6.2'],
      examLink: {
        ...MATH,
        chapterAny: ['正交变换', '标准形', '配方'],
        quizKeyword: '正交变换',
      },
      steps: [
        {
          kind: 'explain',
          id: 'orth',
          title: '正交变换法',
          body: `$A$ 是实对称矩阵，上一章已知存在正交矩阵 $Q$ 使 $Q^TAQ=\\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)$。作**正交变换** $x=Qy$：

$$f=x^TAx=y^T(Q^TAQ)y=\\lambda_1y_1^2+\\lambda_2y_2^2+\\dots+\\lambda_ny_n^2 .$$

步骤与实对称矩阵正交对角化完全相同：特征值 → 特征向量 → 重根内部正交化 → 单位化 → 拼成 $Q$。

正交变换保持向量长度：$\\|x\\|^2=y^TQ^TQy=\\|y\\|^2$，所以它不改变图形的形状。`,
          callout: { tone: 'tip', text: '正交变换得到的标准形系数**就是特征值**；答题时要写出变换 $x=Qy$ 和标准形两样。' },
        },
        {
          kind: 'example',
          id: 'ex-orth',
          title: '例题 · 正交变换化标准形',
          problem: '用正交变换化 $f=x_1^2+x_2^2+x_3^2+4x_1x_2+4x_1x_3+4x_2x_3$ 为标准形。',
          steps: [
            '矩阵 $A=\\begin{pmatrix}1&2&2\\\\2&1&2\\\\2&2&1\\end{pmatrix}$，特征值 $5,-1,-1$（上一章已求过）。',
            '对应单位正交特征向量：$q_1=\\dfrac1{\\sqrt3}(1,1,1)^T$，$q_2=\\dfrac1{\\sqrt2}(-1,1,0)^T$，$q_3=\\dfrac1{\\sqrt6}(-1,-1,2)^T$。',
            '令 $Q=(q_1,q_2,q_3)$，作正交变换 $x=Qy$。',
          ],
          answer: '$f=5y_1^2-y_2^2-y_3^2$，变换为 $x=Qy$，$Q=\\begin{pmatrix}\\frac{1}{\\sqrt3}&-\\frac{1}{\\sqrt2}&-\\frac{1}{\\sqrt6}\\\\\\frac{1}{\\sqrt3}&\\frac{1}{\\sqrt2}&-\\frac{1}{\\sqrt6}\\\\\\frac{1}{\\sqrt3}&0&\\frac{2}{\\sqrt6}\\end{pmatrix}$。',
        },
        {
          kind: 'explain',
          id: 'square',
          title: '配方法',
          body: `**有平方项**：取一个含平方项的变量（如 $x_1$），把所有含 $x_1$ 的项凑成一个完全平方，剩下的项不再含 $x_1$；再对 $x_2$ 重复，直到只剩平方项。

**没有平方项**：例如含 $x_1x_2$，先作可逆变换

$$x_1=y_1+y_2,\\quad x_2=y_1-y_2,\\quad x_3=y_3,$$

$2x_1x_2$ 就变成 $2y_1^2-2y_2^2$，出现了平方项，再按上面的方法配方。

最后把“新变量 = 旧变量的组合”反解成 $x=Cy$，并检查 $C$ 可逆。`,
          callout: { tone: 'warn', text: '配方法得到的系数**一般不是特征值**，只有正负个数（$p$、$q$）与正交变换法一致。' },
        },
        {
          kind: 'example',
          id: 'ex-square',
          title: '例题 · 配方法化标准形',
          problem: '用配方法化 $f=x_1^2+2x_2^2+5x_3^2+2x_1x_2+2x_1x_3+6x_2x_3$ 为标准形，并写出所用的可逆变换。',
          steps: [
            '先收集含 $x_1$ 的项：$x_1^2+2x_1x_2+2x_1x_3=(x_1+x_2+x_3)^2-x_2^2-x_3^2-2x_2x_3$。',
            '于是 $f=(x_1+x_2+x_3)^2+x_2^2+4x_3^2+4x_2x_3=(x_1+x_2+x_3)^2+(x_2+2x_3)^2$。',
            '令 $y_1=x_1+x_2+x_3$，$y_2=x_2+2x_3$，$y_3=x_3$，系数矩阵是上三角且对角元为 $1$，可逆。',
            '反解：$x_3=y_3$，$x_2=y_2-2y_3$，$x_1=y_1-y_2+y_3$，即 $x=Cy$，$C=\\begin{pmatrix}1&-1&1\\\\0&1&-2\\\\0&0&1\\end{pmatrix}$。',
          ],
          answer: '$f=y_1^2+y_2^2$（秩为 $2$，$p=2$，$q=0$），变换 $x=Cy$，$C=\\begin{pmatrix}1&-1&1\\\\0&1&-2\\\\0&0&1\\end{pmatrix}$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-eigen',
          title: '小测 · 正交变换的系数',
          question: '$f=3x_1^2+3x_2^2+2x_1x_2$ 经正交变换化为 $\\lambda_1y_1^2+\\lambda_2y_2^2$，其中 $\\lambda_1>\\lambda_2$，则 $\\lambda_1=$',
          accept: ['4'],
          placeholder: '填一个数',
          explanation: '矩阵 $\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$，$|\\lambda E-A|=(\\lambda-3)^2-1=(\\lambda-4)(\\lambda-2)$，特征值 $4,2$，所以 $\\lambda_1=4$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-max',
          title: '小测 · 单位向量上的最大值',
          question: '二次型 $f=x^TAx$ 经正交变换 $x=Qy$ 化为 $y_1^2+2y_2^2-y_3^2$。当 $x^Tx=1$ 时，$f$ 的最大值是',
          options: ['$1$', '$2$', '$3$', '$4$'],
          answer: 1,
          explanation: '正交变换保长度，$y^Ty=x^Tx=1$。于是 $f=y_1^2+2y_2^2-y_3^2\\le2(y_1^2+y_2^2+y_3^2)=2$，取 $y=(0,1,0)^T$ 时等号成立。最大值就是最大特征值 $2$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-noSquare',
          title: '小测 · 没有平方项',
          question: '$f=2x_1x_2+2x_2x_3$ 的规范形是',
          options: ['$y_1^2+y_2^2$', '$y_1^2-y_2^2$', '$y_1^2-y_2^2-y_3^2$', '$y_1^2$'],
          answer: 1,
          explanation: '矩阵 $\\begin{pmatrix}0&1&0\\\\1&0&1\\\\0&1&0\\end{pmatrix}$，$|\\lambda E-A|=\\lambda(\\lambda^2-2)$，特征值 $\\sqrt2,-\\sqrt2,0$，$p=1$，$q=1$，规范形 $y_1^2-y_2^2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '正交变换 $x=Qy$：标准形系数就是特征值，$Q$ 的列是单位正交特征向量，顺序对应。',
            '配方法：逐个变量凑平方；没有平方项先用 $x_1=y_1+y_2,\\ x_2=y_1-y_2$ 造平方项。',
            '配方法的系数一般不是特征值，但 $p$、$q$ 与正交变换法相同。',
            '正交变换保长度：$x^Tx=1$ 时 $f$ 的最大（小）值是最大（小）特征值。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'quad-positive',
      title: '正定二次型与正定矩阵',
      minutes: 16,
      goal: '掌握正定的定义与几个等价条件，会用顺序主子式和特征值判断正定，会求使二次型正定的参数范围。',
      syllabus: ['la.6.3'],
      examLink: {
        ...MATH,
        chapterAny: ['正定'],
        quizKeyword: '正定',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '正定：除零向量外都大于零',
          body: `实二次型 $f=x^TAx$，如果对**任意** $x\\neq0$ 都有 $f(x)>0$，就称 $f$ **正定**，它的矩阵 $A$ 叫**正定矩阵**。

$n$ 阶实对称矩阵 $A$ 正定的**等价条件**：

1. 正惯性指数 $p=n$（规范形为 $y_1^2+\\dots+y_n^2$）；
2. 特征值**全部**大于 $0$；
3. $A$ 与 $E$ 合同，即存在可逆矩阵 $C$ 使 $A=C^TC$；
4. 顺序主子式**全部**大于 $0$：$a_{11}>0$，$\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix}>0$，…，$|A|>0$。

**必要条件**（用来快速排除）：对角元 $a_{ii}>0$；$|A|>0$。`,
          callout: { tone: 'warn', text: '只有 $|A|>0$ 不够：$\\operatorname{diag}(-1,-1,1)$ 的行列式为 $1$，却不正定。' },
        },
        {
          kind: 'explain',
          id: 'props',
          title: '正定矩阵的常用结论',
          body: `设 $A$ 正定，特征值 $\\lambda_i>0$：

- $A^{-1}$ 的特征值 $\\dfrac1{\\lambda_i}>0$，$A^*$ 的特征值 $\\dfrac{|A|}{\\lambda_i}>0$，所以 $A^{-1}$、$A^*$ 也正定；
- $kA$（$k>0$）、$A^m$ 正定；
- $A$、$B$ 都正定 $\\Rightarrow$ $A+B$ 正定（$x^T(A+B)x=x^TAx+x^TBx>0$）。

**抽象矩阵**的题一般走特征值：先由条件求出特征值，再看是否全正。`,
          callout: { tone: 'tip', text: '具体矩阵含参数：用顺序主子式；抽象矩阵：用特征值。' },
        },
        {
          kind: 'example',
          id: 'ex-param',
          title: '例题 · 求正定的参数范围',
          problem: '$f=x_1^2+4x_2^2+2x_3^2+2tx_1x_2+4x_2x_3$ 正定，求 $t$ 的取值范围。',
          steps: [
            '矩阵 $A=\\begin{pmatrix}1&t&0\\\\t&4&2\\\\0&2&2\\end{pmatrix}$。',
            '一阶：$1>0$。二阶：$\\begin{vmatrix}1&t\\\\t&4\\end{vmatrix}=4-t^2>0$，得 $-2<t<2$。',
            '三阶：按第一行展开，$|A|=1\\cdot(8-4)-t\\cdot(2t-0)=4-2t^2>0$，得 $-\\sqrt2<t<\\sqrt2$。',
            '三个条件同时成立，取交集。',
          ],
          answer: '$-\\sqrt2<t<\\sqrt2$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-which',
          title: '小测 · 哪个正定',
          question: '下列矩阵中正定的是',
          options: [
            '$\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$',
            '$\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}$',
            '$\\operatorname{diag}(1,0,2)$',
            '$\\begin{pmatrix}-1&0\\\\0&-2\\end{pmatrix}$',
          ],
          answer: 1,
          explanation: '选项 B：$2>0$，$4-1=3>0$，正定。选项 A 行列式为 $-3$；选项 C 有特征值 $0$；选项 D 对角元为负。',
        },
        {
          kind: 'example',
          id: 'ex-abstract',
          title: '例题 · 抽象矩阵的正定',
          problem: '三阶实对称矩阵 $A$ 满足 $A^2-3A+2E=O$，且 $r(A-E)=1$。问 $k$ 取何值时 $A+kE$ 正定？',
          steps: [
            '设 $A\\alpha=\\lambda\\alpha$，则 $(\\lambda^2-3\\lambda+2)\\alpha=0$，$\\alpha\\neq0$，所以 $\\lambda=1$ 或 $2$。',
            '$A$ 实对称，可对角化：特征值 $1$ 的重数 $=3-r(A-E)=2$，于是特征值为 $1,1,2$。',
            '$A+kE$ 的特征值为 $1+k,1+k,2+k$，全大于 $0$ 当且仅当 $k>-1$。',
          ],
          answer: '$k>-1$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-range',
          title: '小测 · 二阶的参数',
          question: '$A=\\begin{pmatrix}2&1\\\\1&a\\end{pmatrix}$ 正定，则 $a$ 的取值范围是 $a>$',
          accept: ['1/2', '0.5', '\\frac12', '\\frac{1}{2}', '½'],
          placeholder: '如 1/2',
          explanation: '$2>0$，且 $|A|=2a-1>0$，得 $a>\\dfrac12$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-iff',
          title: '小测 · 充要条件',
          question: '$A$ 为 $n$ 阶实对称矩阵，$A$ 正定的**充要**条件是',
          options: [
            '$|A|>0$',
            '$A$ 的对角元全大于 $0$',
            '存在可逆矩阵 $C$，使 $A=C^TC$',
            '$A$ 的负惯性指数为 $0$',
          ],
          answer: 2,
          explanation: '$A=C^TC$ 即 $A$ 与 $E$ 合同，与正定等价：$x\\neq0$ 时 $Cx\\neq0$，$x^TAx=\\|Cx\\|^2>0$。选项 A、B 只是必要条件；选项 D 允许有零特征值（如零矩阵），不够。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '正定：$x\\neq0$ 时 $x^TAx>0$。',
            '等价条件：$p=n$；特征值全正；$A=C^TC$（与 $E$ 合同）；顺序主子式全正。',
            '必要条件：对角元全正、$|A|>0$，只能用来排除。',
            '含参具体矩阵用顺序主子式并取交集；抽象矩阵先求特征值。',
          ],
        },
      ],
    },
  ],
}
