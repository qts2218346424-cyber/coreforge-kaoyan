import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 参数估计（3 课时）
 * 对应数学大纲概率论与数理统计「参数估计」全部 3 个考点（pr.7.1 ~ pr.7.3）：
 *   pr.7.1 点估计、矩估计法、最大似然估计法（数一、数三）
 *   pr.7.2 估计量的评选标准：无偏性、有效性、一致性（数一、数三）
 *   pr.7.3 区间估计（仅数一）
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

const SUBJECT = '概率论与数理统计'

export const PR_ESTIMATION_CHAPTER: Chapter = {
  id: 'estimation',
  title: '参数估计',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'estimation-point',
      title: '矩估计与最大似然估计（数一、数三）',
      minutes: 17,
      goal: '理解点估计、估计量与估计值，会用矩估计法和最大似然估计法求未知参数的估计量。',
      syllabus: ['pr.7.1'],
      examLink: {
        domain: 'math',
        subject: SUBJECT,
        chapterAny: ['矩估计', '最大似然', '似然估计'],
        quizKeyword: '最大似然',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '点估计：用一个数去猜参数',
          body: `> 适用卷种：**数一、数三都考**（矩估计、最大似然估计是两卷的必考大题来源）；数二不考概率。

总体分布的形式已知，但含有未知参数 $\\theta$，例如 $N(\\mu,\\sigma^2)$ 中的 $\\mu$。从总体抽一个简单随机样本 $X_1,\\dots,X_n$，构造一个统计量
$$\\hat\\theta=\\hat\\theta(X_1,\\dots,X_n)$$
用它的值去估计 $\\theta$，这就是**点估计**。

- $\\hat\\theta(X_1,\\dots,X_n)$ 是随机变量，叫**估计量**；
- 代入样本值得到的数 $\\hat\\theta(x_1,\\dots,x_n)$ 叫**估计值**。

本课讲两种构造方法：**矩估计法**和**最大似然估计法**。`,
          callout: { tone: 'tip', text: '估计量必须是统计量：里面只能有样本，不能含未知参数。' },
        },
        {
          kind: 'explain',
          id: 'moment',
          title: '矩估计法',
          body: `思路：样本矩依概率收敛于总体矩，那就**令样本矩等于总体矩**，解出参数。

步骤（有 $k$ 个未知参数时）：

1. 求总体矩 $E(X)$、$E(X^2)$、…，它们是参数的函数；
2. 令 $E(X)=\\overline X$，$E(X^2)=\\dfrac1n\\sum\\limits_{i=1}^nX_i^2$，……，共列 $k$ 个方程；
3. 解出参数，结果记作 $\\hat\\theta$。

只有一个参数时，通常只需 $E(X)=\\overline X$ 这一条。如果 $E(X)$ 不含参数（例如 $E(X)=0$），就改用二阶矩。

两个参数时，也可以等价地用 $E(X)=\\overline X$、$D(X)=\\dfrac1n\\sum\\limits_{i=1}^n(X_i-\\overline X)^2$ 两个方程。`,
          callout: { tone: 'warn', text: '矩估计里的二阶中心矩用分母 $n$ 的 $B_2$，不是样本方差 $S^2$。例如正态总体 $\\sigma^2$ 的矩估计是 $B_2$。' },
        },
        {
          kind: 'example',
          id: 'ex-moment',
          title: '例题 · 求矩估计量',
          problem: '总体 $X$ 的概率密度为 $f(x;\\theta)=\\theta x^{\\theta-1}$（$0<x<1$），其他为 $0$，其中 $\\theta>0$ 未知。$X_1,\\dots,X_n$ 为样本，求 $\\theta$ 的矩估计量。',
          steps: [
            '求总体一阶矩：$E(X)=\\displaystyle\\int_0^1x\\cdot\\theta x^{\\theta-1}\\,dx=\\frac{\\theta}{\\theta+1}$。',
            '令 $\\dfrac{\\theta}{\\theta+1}=\\overline X$。',
            '解得 $\\theta=\\dfrac{\\overline X}{1-\\overline X}$。',
          ],
          answer: '$\\hat\\theta=\\dfrac{\\overline X}{1-\\overline X}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-uniform-moment',
          title: '小测 · 均匀分布的矩估计',
          question: '设总体 $X\\sim U(0,\\theta)$，$\\theta>0$ 未知，$X_1,\\dots,X_n$ 为样本。$\\theta$ 的矩估计量是',
          options: [
            '$\\overline X$',
            '$2\\overline X$',
            '$\\max\\{X_1,\\dots,X_n\\}$',
            '$\\dfrac{\\overline X}2$',
          ],
          answer: 1,
          explanation: '$E(X)=\\dfrac\\theta2$，令 $\\dfrac\\theta2=\\overline X$，得 $\\hat\\theta=2\\overline X$。$\\max X_i$ 是它的最大似然估计，下一步会讲。',
        },
        {
          kind: 'explain',
          id: 'mle',
          title: '最大似然估计法',
          body: `思路：样本值已经出现了，就选让"出现这组样本值"的可能性**最大**的那个参数。

1. 写**似然函数**（样本的联合概率或联合密度，看成 $\\theta$ 的函数）：
$$L(\\theta)=\\prod_{i=1}^nf(x_i;\\theta)\\quad\\text{或}\\quad L(\\theta)=\\prod_{i=1}^nP\\{X=x_i\\}$$
2. 取对数 $\\ln L(\\theta)$，把连乘变成求和；
3. 令 $\\dfrac{d\\ln L}{d\\theta}=0$，解出 $\\hat\\theta$（多个参数就对每个求偏导）。

**特殊情形**：如果 $L(\\theta)$ 关于 $\\theta$ 单调、导数等于 $0$ 无解，就回到定义，看参数的取值范围，在边界上取最大值。这类题的答案常是 $\\max X_i$ 或 $\\min X_i$。

**不变性**：若 $\\hat\\theta$ 是 $\\theta$ 的最大似然估计，$g(\\theta)$ 是单调函数，则 $g(\\hat\\theta)$ 就是 $g(\\theta)$ 的最大似然估计。`,
          callout: { tone: 'warn', text: '写似然函数时别忘了 $x$ 的取值范围：它常常决定了参数的范围，是"单调型"题目的关键。' },
        },
        {
          kind: 'example',
          id: 'ex-mle',
          title: '例题 · 求最大似然估计量',
          problem: '总体密度同前例：$f(x;\\theta)=\\theta x^{\\theta-1}$（$0<x<1$），$\\theta>0$。求 $\\theta$ 的最大似然估计量。',
          steps: [
            '似然函数：$L(\\theta)=\\theta^n\\prod\\limits_{i=1}^nx_i^{\\theta-1}$（$0<x_i<1$）。',
            '取对数：$\\ln L=n\\ln\\theta+(\\theta-1)\\sum\\limits_{i=1}^n\\ln x_i$。',
            '求导令为 $0$：$\\dfrac n\\theta+\\sum\\limits_{i=1}^n\\ln x_i=0$，得 $\\theta=-\\dfrac{n}{\\sum\\ln x_i}$。',
            '因 $0<x_i<1$，$\\sum\\ln x_i<0$，所得 $\\theta>0$，符合要求。',
          ],
          answer: '$\\hat\\theta=-\\dfrac{n}{\\sum\\limits_{i=1}^n\\ln X_i}$。同一个总体，矩估计与最大似然估计可以不同。',
        },
        {
          kind: 'example',
          id: 'ex-mle-boundary',
          title: '例题 · 似然函数单调的情形',
          problem: '设 $X\\sim U(0,\\theta)$，$\\theta>0$ 未知。求 $\\theta$ 的最大似然估计量。',
          steps: [
            '密度 $f(x;\\theta)=\\dfrac1\\theta$（$0<x<\\theta$）。似然函数 $L(\\theta)=\\dfrac1{\\theta^n}$，要求所有 $0<x_i<\\theta$，即 $\\theta>\\max x_i$（取等号不影响结论）。',
            '$\\dfrac{d\\ln L}{d\\theta}=-\\dfrac n\\theta<0$，没有驻点，$L$ 单调递减。',
            '所以 $\\theta$ 取允许范围里最小的值，即 $\\theta=\\max\\{x_1,\\dots,x_n\\}$。',
          ],
          answer: '$\\hat\\theta=\\max\\{X_1,\\dots,X_n\\}$（矩估计则是 $2\\overline X$）。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-discrete',
          title: '小测 · 离散总体',
          question: '总体 $X$ 的分布律为 $P\\{X=1\\}=\\theta^2$，$P\\{X=2\\}=2\\theta(1-\\theta)$，$P\\{X=3\\}=(1-\\theta)^2$，$0<\\theta<1$。观测到样本值 $1,2,1$，则 $\\theta$ 的最大似然估计值为 ____（填分数）。',
          accept: ['5/6', '\\frac{5}{6}', '\\dfrac{5}{6}', '0.833', '0.8333'],
          placeholder: '如 1/2',
          explanation: '$L(\\theta)=\\theta^2\\cdot2\\theta(1-\\theta)\\cdot\\theta^2=2\\theta^5(1-\\theta)$，$\\dfrac{d\\ln L}{d\\theta}=\\dfrac5\\theta-\\dfrac1{1-\\theta}=0$，得 $\\hat\\theta=\\dfrac56$。（顺便：$E(X)=3-2\\theta$，$\\bar x=\\dfrac43$，矩估计值也是 $\\dfrac56$。）',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '估计量是统计量（随机变量），估计值是代入样本值后的数。',
            '矩估计：令 $E(X)=\\overline X$（不够再用二阶矩），解出参数。',
            '最大似然：写 $L(\\theta)$ → 取对数 → 求导令 $0$ → 解出 $\\hat\\theta$。',
            '$L$ 单调时在参数范围的边界取最大，结果常为 $\\max X_i$ 或 $\\min X_i$。',
            '同一参数，两种方法的结果可能不同，如 $U(0,\\theta)$：$2\\overline X$ 与 $\\max X_i$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'estimation-criteria',
      title: '估计量的评选标准（数一、数三）',
      minutes: 15,
      goal: '掌握无偏性、有效性、一致性的定义，会验证无偏性、比较两个无偏估计的有效性。',
      syllabus: ['pr.7.2'],
      examLink: {
        domain: 'math',
        subject: SUBJECT,
        chapterAny: ['无偏'],
        quizKeyword: '无偏',
      },
      steps: [
        {
          kind: 'explain',
          id: 'unbiased',
          title: '无偏性',
          body: `> 适用卷种：**数一、数三**（以本站大纲考点表为准）。

同一个参数可以有好几个估计量，用什么标准挑？第一条：**平均来看不偏**。

若 $E(\\hat\\theta)=\\theta$，称 $\\hat\\theta$ 是 $\\theta$ 的**无偏估计量**；否则称为有偏的。

已知的例子（任意总体，$EX=\\mu$，$DX=\\sigma^2$）：

- $E\\overline X=\\mu$：$\\overline X$ 是 $\\mu$ 的无偏估计；
- $E(S^2)=\\sigma^2$：$S^2$ 是 $\\sigma^2$ 的无偏估计；
- $E(B_2)=\\dfrac{n-1}n\\sigma^2$：$B_2$ 是有偏的。

验证无偏性就是**算期望**，题目常问"常数 $c$ 取何值时 $c\\cdot T$ 是无偏估计"。`,
          callout: { tone: 'warn', text: '无偏性经非线性变换一般不保留：$S^2$ 是 $\\sigma^2$ 的无偏估计，但 $S$ 不是 $\\sigma$ 的无偏估计，$\\overline X^2$ 也不是 $\\mu^2$ 的无偏估计。' },
        },
        {
          kind: 'example',
          id: 'ex-unbiased-c',
          title: '例题 · 凑常数使之无偏',
          problem: '设 $X_1,\\dots,X_n$ 是来自 $N(\\mu,\\sigma^2)$ 的样本（$n\\ge2$）。求常数 $c$，使 $T=c\\sum\\limits_{i=1}^{n-1}(X_{i+1}-X_i)^2$ 为 $\\sigma^2$ 的无偏估计。',
          steps: [
            '$X_{i+1}-X_i$ 的期望为 $0$，方差为 $\\sigma^2+\\sigma^2=2\\sigma^2$（两者独立）。',
            '所以 $E(X_{i+1}-X_i)^2=D(X_{i+1}-X_i)+0^2=2\\sigma^2$。',
            '$E(T)=c\\cdot(n-1)\\cdot2\\sigma^2$，令其等于 $\\sigma^2$。',
          ],
          answer: '$c=\\dfrac{1}{2(n-1)}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-known-mu',
          title: '小测 · μ 已知时估计 σ²',
          question: '设 $X_1,\\dots,X_n$ 来自 $N(\\mu,\\sigma^2)$，$\\mu$ **已知**。下列是 $\\sigma^2$ 的无偏估计量的是',
          options: [
            '$\\dfrac1{n-1}\\sum\\limits_{i=1}^n(X_i-\\mu)^2$',
            '$\\dfrac1n\\sum\\limits_{i=1}^n(X_i-\\overline X)^2$',
            '$\\dfrac1n\\sum\\limits_{i=1}^n(X_i-\\mu)^2$',
            '$\\dfrac1{n+1}\\sum\\limits_{i=1}^n(X_i-\\mu)^2$',
          ],
          answer: 2,
          explanation: '每一项 $E(X_i-\\mu)^2=\\sigma^2$，$n$ 项之和期望为 $n\\sigma^2$，除以 $n$ 正好无偏。B 是 $B_2$，期望 $\\dfrac{n-1}n\\sigma^2$，有偏。',
        },
        {
          kind: 'explain',
          id: 'efficient-consistent',
          title: '有效性与一致性',
          body: `**有效性**：$\\hat\\theta_1,\\hat\\theta_2$ 都是 $\\theta$ 的无偏估计，若
$$D(\\hat\\theta_1)\\le D(\\hat\\theta_2)$$
（对一切 $\\theta$ 成立，且至少某个 $\\theta$ 处严格小于），称 $\\hat\\theta_1$ 比 $\\hat\\theta_2$ **有效**。前提是两者都无偏，比较才有意义。

**一致性（相合性）**：若对任意 $\\varepsilon>0$，
$$\\lim_{n\\to\\infty}P\\{|\\hat\\theta_n-\\theta|<\\varepsilon\\}=1$$
即 $\\hat\\theta_n\\xrightarrow{P}\\theta$，称 $\\hat\\theta_n$ 是 $\\theta$ 的**一致估计量**。

常用判断：
- 由辛钦大数定律，样本 $k$ 阶原点矩是总体 $k$ 阶原点矩的一致估计，如 $\\overline X\\xrightarrow{P}\\mu$；
- 若 $E\\hat\\theta_n=\\theta$ 且 $D\\hat\\theta_n\\to0$，由切比雪夫不等式可得 $\\hat\\theta_n$ 是一致估计。`,
          callout: { tone: 'tip', text: '三个标准分别回答：平均准不准（无偏）、波动大不大（有效）、样本越多是否越准（一致）。' },
        },
        {
          kind: 'example',
          id: 'ex-efficient',
          title: '例题 · 比较两个无偏估计',
          problem: '$X\\sim U(0,\\theta)$，$n\\ge2$。已知 $M=\\max\\{X_1,\\dots,X_n\\}$ 的密度为 $\\dfrac{nx^{n-1}}{\\theta^n}$（$0<x<\\theta$）。比较 $\\hat\\theta_1=2\\overline X$ 与 $\\hat\\theta_2=\\dfrac{n+1}nM$。',
          steps: [
            '$E\\hat\\theta_1=2\\cdot\\dfrac\\theta2=\\theta$，无偏；$D\\hat\\theta_1=4\\cdot\\dfrac{\\theta^2/12}{n}=\\dfrac{\\theta^2}{3n}$。',
            '$EM=\\displaystyle\\int_0^\\theta x\\cdot\\frac{nx^{n-1}}{\\theta^n}dx=\\frac{n}{n+1}\\theta$，所以 $M$ 有偏，而 $E\\hat\\theta_2=\\theta$，无偏。',
            '$E(M^2)=\\dfrac{n}{n+2}\\theta^2$，$DM=\\dfrac{n\\theta^2}{(n+1)^2(n+2)}$，故 $D\\hat\\theta_2=\\dfrac{(n+1)^2}{n^2}DM=\\dfrac{\\theta^2}{n(n+2)}$。',
            '$\\dfrac{\\theta^2}{3n}-\\dfrac{\\theta^2}{n(n+2)}=\\dfrac{(n-1)\\theta^2}{3n(n+2)}>0$（$n\\ge2$）。',
          ],
          answer: '两者都无偏，$n\\ge2$ 时 $D\\hat\\theta_2<D\\hat\\theta_1$，$\\dfrac{n+1}n\\max X_i$ 更有效。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-coef',
          title: '小测 · 线性无偏估计',
          question: '设 $X_1,X_2,X_3$ 是来自总体 $X$ 的样本，$EX=\\mu$。若 $T=aX_1+2aX_2+3aX_3$ 是 $\\mu$ 的无偏估计，则 $a=$ ____（填分数）。',
          accept: ['1/6', '\\frac{1}{6}', '\\dfrac{1}{6}'],
          placeholder: '如 1/3',
          explanation: '$E(T)=(a+2a+3a)\\mu=6a\\mu$，令其等于 $\\mu$，得 $a=\\dfrac16$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-consistent',
          title: '小测 · 一致性',
          question: '设 $\\hat\\theta_n$ 满足 $E\\hat\\theta_n=\\theta$，$D\\hat\\theta_n=\\dfrac{\\theta^2}{n}$。下列说法正确的是',
          options: [
            '$\\hat\\theta_n$ 是 $\\theta$ 的无偏估计，但不是一致估计',
            '$\\hat\\theta_n$ 是 $\\theta$ 的一致估计',
            '$\\hat\\theta_n^2$ 是 $\\theta^2$ 的无偏估计',
            '无法判断一致性',
          ],
          answer: 1,
          explanation: '无偏且方差 $\\to0$，由切比雪夫不等式 $P\\{|\\hat\\theta_n-\\theta|\\ge\\varepsilon\\}\\le\\dfrac{\\theta^2}{n\\varepsilon^2}\\to0$，是一致估计。C 错：$E(\\hat\\theta_n^2)=\\theta^2+\\dfrac{\\theta^2}n\\ne\\theta^2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '无偏：$E\\hat\\theta=\\theta$；验证就是算期望，常考"求常数 $c$ 使之无偏"。',
            '$\\overline X$、$S^2$ 无偏；$B_2$、$S$（对 $\\sigma$）、$\\overline X^2$（对 $\\mu^2$）有偏。',
            '有效：都无偏时方差小的更有效。',
            '一致：$\\hat\\theta_n\\xrightarrow{P}\\theta$；无偏（或渐近无偏）且方差趋于 $0$ 即可。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'estimation-interval',
      title: '区间估计（仅数一）',
      minutes: 17,
      goal: '理解置信区间的含义，会求单个正态总体均值、方差以及两个正态总体均值差、方差比的置信区间。',
      syllabus: ['pr.7.3'],
      examLink: {
        domain: 'math',
        subject: SUBJECT,
        // 真题库中直接标"区间估计"的题很少，补上枢轴量所依赖的抽样分布题
        chapterAny: ['区间估计', '置信区间', '正态总体的常用抽样分布'],
        quizKeyword: '置信区间',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '置信区间是什么',
          body: `> 适用卷种：**仅数一**。数三不考区间估计，可跳过本课。

点估计给一个数，但不知道它离真值多远。区间估计给一个**随机区间** $(\\hat\\theta_1,\\hat\\theta_2)$，并说明它套住真值的概率。

若对给定的 $\\alpha$（$0<\\alpha<1$），
$$P\\{\\hat\\theta_1<\\theta<\\hat\\theta_2\\}=1-\\alpha$$
称 $(\\hat\\theta_1,\\hat\\theta_2)$ 为 $\\theta$ 的置信水平为 $1-\\alpha$ 的**置信区间**。

**求法（枢轴量法）**：
1. 找一个含 $\\theta$、但分布完全已知的样本函数 $G$（如 $\\dfrac{\\overline X-\\mu}{\\sigma/\\sqrt n}\\sim N(0,1)$）；
2. 用分位数卡住它：$P\\{a<G<b\\}=1-\\alpha$；
3. 把不等式解成 $\\theta$ 的范围。

本课分位数一律用**上 $\\alpha$ 分位数**：$u_\\alpha$、$t_\\alpha(n)$、$\\chi^2_\\alpha(n)$、$F_\\alpha(n_1,n_2)$。`,
          callout: { tone: 'warn', text: '$\\theta$ 是固定的数，区间才是随机的。"置信水平 95%"指：反复抽样构造很多区间，约 95% 会包含 $\\theta$。' },
        },
        {
          kind: 'explain',
          id: 'one-pop',
          title: '单个正态总体 N(μ, σ²)',
          body: `置信水平 $1-\\alpha$，样本容量 $n$：

| 估计对象 | 条件 | 枢轴量 | 置信区间 |
| --- | --- | --- | --- |
| $\\mu$ | $\\sigma^2$ 已知 | $\\dfrac{\\overline X-\\mu}{\\sigma/\\sqrt n}\\sim N(0,1)$ | $\\overline X\\pm u_{\\alpha/2}\\dfrac{\\sigma}{\\sqrt n}$ |
| $\\mu$ | $\\sigma^2$ 未知 | $\\dfrac{\\overline X-\\mu}{S/\\sqrt n}\\sim t(n-1)$ | $\\overline X\\pm t_{\\alpha/2}(n-1)\\dfrac{S}{\\sqrt n}$ |
| $\\sigma^2$ | $\\mu$ 未知 | $\\dfrac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$ | $\\left(\\dfrac{(n-1)S^2}{\\chi^2_{\\alpha/2}(n-1)},\\ \\dfrac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}(n-1)}\\right)$ |

均值区间以 $\\overline X$ 为中心对称；方差区间不对称，注意大分位数在**左端点的分母**。`,
          callout: { tone: 'tip', text: '均值区间长度：$\\sigma$ 已知时为 $2u_{\\alpha/2}\\sigma/\\sqrt n$。$n$ 越大越短；置信水平越高越长。' },
        },
        {
          kind: 'example',
          id: 'ex-known',
          title: '例题 · σ 已知求 μ 的区间',
          problem: '某零件长度 $X\\sim N(\\mu,0.8^2)$。抽 $16$ 件，得 $\\bar x=5.2$。求 $\\mu$ 的置信水平为 $0.95$ 的置信区间（$u_{0.025}=1.96$）。',
          steps: [
            '$\\sigma$ 已知，用 $\\bar x\\pm u_{0.025}\\dfrac{\\sigma}{\\sqrt n}$。',
            '$\\dfrac{\\sigma}{\\sqrt n}=\\dfrac{0.8}{4}=0.2$，$1.96\\times0.2=0.392$。',
            '$5.2\\pm0.392$。',
          ],
          answer: '$(4.808,\\ 5.592)$。',
        },
        {
          kind: 'example',
          id: 'ex-unknown',
          title: '例题 · σ 未知求 μ 的区间',
          problem: '正态总体抽 $9$ 个样本，得 $\\bar x=20$，$s=3$。求 $\\mu$ 的置信水平为 $0.95$ 的置信区间（$t_{0.025}(8)=2.306$）。',
          steps: [
            '$\\sigma$ 未知，用 $t$ 分布，自由度 $n-1=8$。',
            '$\\dfrac{s}{\\sqrt n}=\\dfrac33=1$，半径 $2.306\\times1=2.306$。',
            '$20\\pm2.306$。',
          ],
          answer: '$(17.694,\\ 22.306)$。',
        },
        {
          kind: 'example',
          id: 'ex-var',
          title: '例题 · 方差的区间',
          problem: '正态总体，$\\mu$ 未知。抽 $10$ 个样本，得 $s^2=4$。求 $\\sigma^2$ 的置信水平为 $0.95$ 的置信区间（$\\chi^2_{0.025}(9)=19.023$，$\\chi^2_{0.975}(9)=2.700$）。',
          steps: [
            '$(n-1)s^2=9\\times4=36$。',
            '左端点 $\\dfrac{36}{\\chi^2_{0.025}(9)}=\\dfrac{36}{19.023}\\approx1.892$。',
            '右端点 $\\dfrac{36}{\\chi^2_{0.975}(9)}=\\dfrac{36}{2.700}\\approx13.33$。',
          ],
          answer: '约 $(1.892,\\ 13.33)$。',
        },
        {
          kind: 'explain',
          id: 'two-pop',
          title: '两个正态总体',
          body: `$X\\sim N(\\mu_1,\\sigma_1^2)$ 取样本容量 $n_1$，$Y\\sim N(\\mu_2,\\sigma_2^2)$ 取样本容量 $n_2$，两样本独立，样本方差 $S_1^2,S_2^2$。置信水平 $1-\\alpha$：

**均值差 $\\mu_1-\\mu_2$**
- $\\sigma_1^2,\\sigma_2^2$ 已知：$\\overline X-\\overline Y\\pm u_{\\alpha/2}\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}$；
- $\\sigma_1^2=\\sigma_2^2$ 但未知：$\\overline X-\\overline Y\\pm t_{\\alpha/2}(n_1+n_2-2)\\,S_w\\sqrt{\\dfrac1{n_1}+\\dfrac1{n_2}}$，其中 $S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$。

**方差比 $\\sigma_1^2/\\sigma_2^2$**（$\\mu_1,\\mu_2$ 未知）：由 $\\dfrac{S_1^2/S_2^2}{\\sigma_1^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$ 得
$$\\left(\\frac{S_1^2}{S_2^2}\\cdot\\frac1{F_{\\alpha/2}(n_1-1,n_2-1)},\\ \\frac{S_1^2}{S_2^2}\\cdot\\frac1{F_{1-\\alpha/2}(n_1-1,n_2-1)}\\right)$$`,
          callout: { tone: 'tip', text: '均值差区间若包含 $0$，说明在该置信水平下看不出两均值有差异；方差比区间若包含 $1$ 同理。' },
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-length',
          title: '小测 · 区间长度',
          question: '正态总体 $\\sigma^2$ 已知，求 $\\mu$ 的置信区间。其他条件不变，若把置信水平从 $0.95$ 提高到 $0.99$，区间长度会',
          options: ['变短', '变长', '不变', '无法确定'],
          answer: 1,
          explanation: '长度 $2u_{\\alpha/2}\\sigma/\\sqrt n$。置信水平升高，$\\alpha$ 变小，$u_{\\alpha/2}$ 变大（$1.96\\to2.576$），区间变长：要更有把握，只能放宽范围。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-len-value',
          title: '小测 · 算区间长度',
          question: '正态总体 $N(\\mu,4)$，样本容量 $n=25$，则 $\\mu$ 的置信水平为 $0.95$ 的置信区间长度为 ____（$u_{0.025}=1.96$，写小数）。',
          accept: ['1.568'],
          placeholder: '如 0.98',
          explanation: '$\\sigma=2$，长度 $=2\\times1.96\\times\\dfrac{2}{\\sqrt{25}}=2\\times1.96\\times0.4=1.568$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '置信区间：$P\\{\\hat\\theta_1<\\theta<\\hat\\theta_2\\}=1-\\alpha$；区间随机、参数固定。',
            '枢轴量法：找分布已知的 $G$ → 分位数卡住 → 解出 $\\theta$。',
            '$\\mu$：$\\sigma$ 已知用 $u_{\\alpha/2}$，未知用 $t_{\\alpha/2}(n-1)$ 并把 $\\sigma$ 换成 $S$。',
            '$\\sigma^2$：$\\left(\\dfrac{(n-1)S^2}{\\chi^2_{\\alpha/2}},\\dfrac{(n-1)S^2}{\\chi^2_{1-\\alpha/2}}\\right)$，自由度 $n-1$。',
            '两总体：均值差用 $u$ 或合并方差 $S_w$ 的 $t(n_1+n_2-2)$；方差比用 $F(n_1-1,n_2-1)$。',
          ],
        },
      ],
    },
  ],
}
