import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 随机变量及其分布（4 课时）
 * 对应数学大纲概率论与数理统计「随机变量及其分布」全部 4 个考点（pr.2.1 ~ pr.2.4），数一、数三考，数二不考。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const PR_RANDOM_VAR_CHAPTER: Chapter = {
  id: 'random-var',
  title: '随机变量及其分布',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'rv-cdf',
      title: '随机变量与分布函数（数一、数三）',
      minutes: 14,
      goal: '理解随机变量与分布函数，掌握分布函数的三条性质，会用分布函数计算各种概率。',
      syllabus: ['pr.2.1'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['分布函数概念', '随机变量及其分布·分布函数', '一维随机变量及其分布', '随机变量相关事件概率'],
        quizKeyword: '分布函数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'rv',
          title: '随机变量：把试验结果变成数',
          body: `> 适用卷种：本章数一、数三考，数二不考。

**随机变量** $X$ 是定义在样本空间上的实值函数：每个试验结果 $\\omega$ 对应一个实数 $X(\\omega)$。

例如掷两枚硬币，令 $X$ = 正面个数，则 $X$ 可取 $0,1,2$；灯泡的寿命 $T$ 可取 $[0,+\\infty)$ 中任何值。

有了随机变量，事件就能写成关于数的式子，如 $\\{X=1\\}$、$\\{T>1000\\}$，从而可以用微积分的工具来研究概率。`,
        },
        {
          kind: 'explain',
          id: 'cdf',
          title: '分布函数及其性质',
          body: `对任意实数 $x$，称

$$F(x)=P\\{X\\le x\\},\\quad -\\infty<x<+\\infty$$

为 $X$ 的**分布函数**。它对一切随机变量都有定义，完整刻画了 $X$ 的统计规律。

$F(x)$ 是分布函数的**充要条件**是同时满足：

1. 单调不减：$x_1<x_2\\Rightarrow F(x_1)\\le F(x_2)$；
2. $F(-\\infty)=\\lim\\limits_{x\\to-\\infty}F(x)=0$，$F(+\\infty)=\\lim\\limits_{x\\to+\\infty}F(x)=1$；
3. 右连续：$F(x+0)=F(x)$。

由此 $0\\le F(x)\\le1$。`,
          callout: { tone: 'warn', text: '分布函数一定右连续，但不一定左连续；左极限与函数值之差 $F(a)-F(a-0)$ 就是 $X$ 取 $a$ 这一点的概率。' },
        },
        {
          kind: 'explain',
          id: 'calc',
          title: '用分布函数算概率',
          body: `| 概率 | 用 $F$ 表示 |
| --- | --- |
| $P\\{X\\le a\\}$ | $F(a)$ |
| $P\\{X<a\\}$ | $F(a-0)$ |
| $P\\{X=a\\}$ | $F(a)-F(a-0)$ |
| $P\\{X>a\\}$ | $1-F(a)$ |
| $P\\{X\\ge a\\}$ | $1-F(a-0)$ |
| $P\\{a<X\\le b\\}$ | $F(b)-F(a)$ |

记忆方法：$F$ 管的是"$\\le$"，遇到"$<$"就换成左极限。`,
        },
        {
          kind: 'example',
          id: 'ex-jump',
          title: '例题 · 带跳跃的分布函数',
          problem: '设 $F(x)=\\begin{cases}0,&x<0\\\\ \\dfrac x2,&0\\le x<1\\\\ \\dfrac34,&1\\le x<2\\\\ 1,&x\\ge2\\end{cases}$ 是 $X$ 的分布函数。求 $P\\{X=1\\}$，$P\\{X<1\\}$，$P\\left\\{\\dfrac12<X\\le2\\right\\}$，$P\\{X>1\\}$。',
          steps: [
            '先找跳跃点：$x=1$ 处 $F(1-0)=\\dfrac12$，$F(1)=\\dfrac34$；$x=2$ 处 $F(2-0)=\\dfrac34$，$F(2)=1$。',
            '$P\\{X=1\\}=F(1)-F(1-0)=\\dfrac34-\\dfrac12=\\dfrac14$；$P\\{X<1\\}=F(1-0)=\\dfrac12$。',
            '$P\\left\\{\\dfrac12<X\\le2\\right\\}=F(2)-F\\left(\\dfrac12\\right)=1-\\dfrac14=\\dfrac34$。',
            '$P\\{X>1\\}=1-F(1)=\\dfrac14$。',
          ],
          answer: '$\\dfrac14,\\ \\dfrac12,\\ \\dfrac34,\\ \\dfrac14$。这个 $X$ 既不是离散型也不是连续型，但分布函数照样能算。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-valid',
          title: '小测 · 哪个是分布函数',
          question: '下列函数中可以作为某随机变量分布函数的是',
          options: [
            '$F(x)=\\dfrac{1}{1+x^2}$，$-\\infty<x<+\\infty$',
            '$F(x)=\\begin{cases}0,&x<0\\\\1-e^{-x},&x\\ge0\\end{cases}$',
            '$F(x)=\\begin{cases}0,&x\\le0\\\\1,&x>0\\end{cases}$',
            '$F(x)=\\begin{cases}0,&x<0\\\\x,&0\\le x<2\\\\1,&x\\ge2\\end{cases}$',
          ],
          answer: 1,
          explanation: 'B 单调不减、两端极限 $0$ 和 $1$、处处连续，满足三条。A 在 $x>0$ 时递减且 $F(+\\infty)=0$；C 在 $x=0$ 处 $F(0)=0\\ne F(0+0)=1$，不右连续；D 在 $[1,2)$ 上取值超过 $1$，且在 $x=2$ 处往下掉，不单调。',
        },
        {
          kind: 'example',
          id: 'ex-const',
          title: '例题 · 由性质定常数',
          problem: '设 $X$ 的分布函数为 $F(x)=A+B\\arctan x$，$-\\infty<x<+\\infty$。求 $A,B$ 及 $P\\{-1<X\\le1\\}$。',
          steps: [
            '由 $F(-\\infty)=0$：$A-\\dfrac{\\pi}{2}B=0$；由 $F(+\\infty)=1$：$A+\\dfrac{\\pi}{2}B=1$。',
            '解得 $A=\\dfrac12$，$B=\\dfrac1\\pi$。',
            '$P\\{-1<X\\le1\\}=F(1)-F(-1)=\\dfrac1\\pi\\left(\\dfrac\\pi4+\\dfrac\\pi4\\right)=\\dfrac12$。',
          ],
          answer: '$A=\\dfrac12$，$B=\\dfrac1\\pi$，$P\\{-1<X\\le1\\}=\\dfrac12$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-ge',
          title: '小测 · 大于等于',
          question: '仍用例题 1 中的 $F(x)$，求 $P\\{X\\ge1\\}$。',
          accept: ['1/2', '0.5', '\\frac{1}{2}'],
          placeholder: '分数',
          explanation: '$P\\{X\\ge1\\}=1-P\\{X<1\\}=1-F(1-0)=1-\\dfrac12=\\dfrac12$。注意不是 $1-F(1)=\\dfrac14$，那是 $P\\{X>1\\}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '随机变量是样本空间上的实值函数；分布函数 $F(x)=P\\{X\\le x\\}$ 对任何随机变量都有定义。',
            '分布函数的充要条件：单调不减、$F(-\\infty)=0$、$F(+\\infty)=1$、右连续。',
            '$P\\{X=a\\}=F(a)-F(a-0)$，$P\\{X<a\\}=F(a-0)$，$P\\{a<X\\le b\\}=F(b)-F(a)$。',
            '含待定常数的分布函数，用两端极限和（必要时）右连续列方程求常数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'rv-discrete-continuous',
      title: '离散型的分布律与连续型的概率密度',
      minutes: 16,
      goal: '会写离散型随机变量的分布律，掌握概率密度的性质，会在分布律、密度与分布函数之间互相转换。',
      syllabus: ['pr.2.2'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['随机变量及其分布·概率密度', '一维随机变量及其分布', '随机变量相关事件概率', '常见离散分布'],
        quizKeyword: '概率密度',
      },
      steps: [
        {
          kind: 'explain',
          id: 'discrete',
          title: '离散型：分布律',
          body: `$X$ 只取有限个或可列个值 $x_1,x_2,\\dots$，称为**离散型**随机变量。它的**分布律**（概率分布）是

$$P\\{X=x_k\\}=p_k,\\quad k=1,2,\\dots$$

$\\{p_k\\}$ 能作为分布律的充要条件：$p_k\\ge0$，且 $\\sum\\limits_k p_k=1$。

分布函数 $F(x)=\\sum\\limits_{x_k\\le x}p_k$ 是**阶梯函数**：在每个 $x_k$ 处向上跳 $p_k$，其余地方是平的。

任意区间的概率：$P\\{X\\in I\\}=\\sum\\limits_{x_k\\in I}p_k$。`,
        },
        {
          kind: 'example',
          id: 'ex-ball',
          title: '例题 · 写分布律与分布函数',
          problem: '袋中有 2 个白球、3 个黑球，不放回地任取 2 个，$X$ 为取到的白球数。求 $X$ 的分布律和分布函数。',
          steps: [
            '$X$ 可取 $0,1,2$，总取法 $C_5^2=10$。',
            '$P\\{X=0\\}=\\dfrac{C_3^2}{10}=\\dfrac3{10}$，$P\\{X=1\\}=\\dfrac{C_2^1C_3^1}{10}=\\dfrac6{10}$，$P\\{X=2\\}=\\dfrac{C_2^2}{10}=\\dfrac1{10}$，三者之和为 $1$。',
            '累加得分布函数：$F(x)=\\begin{cases}0,&x<0\\\\0.3,&0\\le x<1\\\\0.9,&1\\le x<2\\\\1,&x\\ge2\\end{cases}$',
          ],
          answer: '分布律 $P\\{X=0\\}=0.3,\\ P\\{X=1\\}=0.6,\\ P\\{X=2\\}=0.1$；分布函数如上，是在 $0,1,2$ 处跳跃的阶梯函数，每段左闭右开。',
        },
        {
          kind: 'explain',
          id: 'continuous',
          title: '连续型：概率密度',
          body: `若存在非负可积函数 $f(x)$，使对一切 $x$

$$F(x)=\\int_{-\\infty}^{x}f(t)\\,\\mathrm dt$$

就称 $X$ 为**连续型**随机变量，$f(x)$ 为它的**概率密度**。

- $f(x)$ 能作为概率密度的充要条件：$f(x)\\ge0$，$\\displaystyle\\int_{-\\infty}^{+\\infty}f(x)\\,\\mathrm dx=1$；
- $F(x)$ 处处连续，在 $f$ 的连续点处 $F'(x)=f(x)$；
- 对任意常数 $a$，$P\\{X=a\\}=0$，所以区间端点开闭不影响概率：$P\\{a<X\\le b\\}=P\\{a\\le X\\le b\\}=\\displaystyle\\int_a^bf(x)\\,\\mathrm dx$。`,
          callout: { tone: 'warn', text: '密度值不是概率，$f(x)$ 可以大于 $1$；$P\\{X=a\\}=0$ 也不代表 $\\{X=a\\}$ 是不可能事件。' },
        },
        {
          kind: 'example',
          id: 'ex-density',
          title: '例题 · 由密度求常数与分布函数',
          problem: '设 $X$ 的概率密度为 $f(x)=\\begin{cases}Ax,&0<x<2\\\\0,&\\text{其他}\\end{cases}$。求 $A$、$F(x)$ 及 $P\\{1<X<3\\}$。',
          steps: [
            '归一：$\\displaystyle\\int_0^2Ax\\,\\mathrm dx=2A=1$，得 $A=\\dfrac12$。',
            '分段积分：$x<0$ 时 $F(x)=0$；$0\\le x<2$ 时 $F(x)=\\displaystyle\\int_0^x\\dfrac t2\\,\\mathrm dt=\\dfrac{x^2}4$；$x\\ge2$ 时 $F(x)=1$。',
            '$P\\{1<X<3\\}=F(3)-F(1)=1-\\dfrac14=\\dfrac34$（也可直接算 $\\displaystyle\\int_1^2\\dfrac x2\\,\\mathrm dx=\\dfrac34$）。',
          ],
          answer: '$A=\\dfrac12$，$F(x)=\\begin{cases}0,&x<0\\\\ \\dfrac{x^2}4,&0\\le x<2\\\\1,&x\\ge2\\end{cases}$，$P\\{1<X<3\\}=\\dfrac34$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-cont',
          title: '小测 · 连续型的性质',
          question: '设 $X$ 是连续型随机变量，$f(x)$ 为其概率密度，$F(x)$ 为分布函数，$a<b$。下列说法**正确**的是',
          options: [
            '$0\\le f(x)\\le1$',
            '$P\\{X=a\\}=0$，所以 $\\{X=a\\}$ 是不可能事件',
            '$P\\{a<X<b\\}=P\\{a\\le X\\le b\\}$',
            '$F(x)$ 处处可导',
          ],
          answer: 2,
          explanation: '连续型随机变量取单点的概率为 $0$，端点开闭不影响，C 正确。A：密度可大于 $1$，如 $(0,\\tfrac12)$ 上的均匀分布密度为 $2$；B：概率为 $0$ 的事件不一定是不可能事件；D：$F$ 处处连续，但在 $f$ 的间断点处可能不可导。',
        },
        {
          kind: 'example',
          id: 'ex-sym',
          title: '例题 · 对称密度',
          problem: '设 $X$ 的概率密度 $f(x)$ 是偶函数，且 $P\\{0<X<1\\}=0.3$。求 $P\\{X<-1\\}$ 与 $P\\{|X|<1\\}$。',
          steps: [
            '$f$ 是偶函数，图像关于 $y$ 轴对称，所以 $P\\{X<0\\}=P\\{X>0\\}=0.5$，且 $P\\{-1<X<0\\}=P\\{0<X<1\\}=0.3$。',
            '$P\\{X<-1\\}=P\\{X<0\\}-P\\{-1\\le X<0\\}=0.5-0.3=0.2$。',
            '$P\\{|X|<1\\}=0.3+0.3=0.6$。',
          ],
          answer: '$P\\{X<-1\\}=0.2$，$P\\{|X|<1\\}=0.6$。密度有对称性时，画图看面积最快。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-c',
          title: '小测 · 归一定常数',
          question: '设 $f(x)=c\\,e^{-|x|}$（$-\\infty<x<+\\infty$）是概率密度，则 $c=$ ？',
          accept: ['1/2', '0.5', '\\frac{1}{2}'],
          placeholder: '分数',
          explanation: '偶函数：$\\displaystyle\\int_{-\\infty}^{+\\infty}ce^{-|x|}\\,\\mathrm dx=2c\\int_0^{+\\infty}e^{-x}\\,\\mathrm dx=2c=1$，所以 $c=\\dfrac12$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '离散型看分布律：$p_k\\ge0$，$\\sum p_k=1$；分布函数是阶梯函数，跳跃点就是取值点，跳跃高度就是概率。',
            '连续型看密度：$f\\ge0$，$\\int_{-\\infty}^{+\\infty}f=1$；$F(x)=\\int_{-\\infty}^xf$ 处处连续，$f$ 的连续点处 $F\'=f$。',
            '连续型取单点概率为 $0$，区间端点开闭随意；密度值可以大于 $1$。',
            '分段密度求分布函数要逐段积分，每段都从 $-\\infty$ 累积上来。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'rv-common',
      title: '常见分布',
      minutes: 18,
      goal: '记牢 0-1、二项、几何、超几何、泊松、均匀、指数、正态八种分布，会用泊松近似、指数分布的无记忆性和正态分布的标准化。',
      syllabus: ['pr.2.3'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['常见连续分布', '常见离散分布', '常见分布', '随机变量及其分布·泊松'],
        quizKeyword: '正态分布',
      },
      steps: [
        {
          kind: 'explain',
          id: 'disc',
          title: '五种离散分布',
          body: `| 分布 | 分布律 | 背景 |
| --- | --- | --- |
| 0-1 分布 $B(1,p)$ | $P\\{X=1\\}=p,\\ P\\{X=0\\}=1-p$ | 一次试验成功与否 |
| 二项分布 $B(n,p)$ | $C_n^kp^k(1-p)^{n-k}$，$k=0,\\dots,n$ | $n$ 重伯努利试验成功次数 |
| 几何分布 $G(p)$ | $(1-p)^{k-1}p$，$k=1,2,\\dots$ | 首次成功所需试验次数 |
| 超几何分布 | $\\dfrac{C_M^kC_{N-M}^{n-k}}{C_N^n}$ | $N$ 件含 $M$ 件次品，不放回取 $n$ 件的次品数 |
| 泊松分布 $P(\\lambda)$ | $\\dfrac{\\lambda^k}{k!}e^{-\\lambda}$，$k=0,1,\\dots$（$\\lambda>0$） | 稀有事件发生次数 |

**泊松定理**：$n$ 很大、$p$ 很小时，二项分布可用泊松分布近似，取 $\\lambda=np$：

$$C_n^kp^k(1-p)^{n-k}\\approx\\frac{\\lambda^k}{k!}e^{-\\lambda}$$`,
          callout: { tone: 'tip', text: '放回抽样 → 二项分布；不放回抽样 → 超几何分布。' },
        },
        {
          kind: 'example',
          id: 'ex-poisson',
          title: '例题 · 泊松分布',
          problem: '设 $X\\sim P(\\lambda)$，且 $P\\{X=1\\}=P\\{X=2\\}$。求 $\\lambda$ 与 $P\\{X=0\\}$。',
          steps: [
            '列方程：$\\lambda e^{-\\lambda}=\\dfrac{\\lambda^2}{2}e^{-\\lambda}$。',
            '因 $\\lambda>0$，两边约去 $\\lambda e^{-\\lambda}$ 得 $1=\\dfrac\\lambda2$，$\\lambda=2$。',
            '$P\\{X=0\\}=e^{-2}$。',
          ],
          answer: '$\\lambda=2$，$P\\{X=0\\}=e^{-2}\\approx0.135$。',
        },
        {
          kind: 'explain',
          id: 'cont',
          title: '均匀分布与指数分布',
          body: `**均匀分布** $X\\sim U(a,b)$：

$$f(x)=\\begin{cases}\\dfrac1{b-a},&a<x<b\\\\0,&\\text{其他}\\end{cases}$$

落在 $(a,b)$ 内任一小区间的概率只与区间长度成正比，就是一维的几何概型。

**指数分布** $X\\sim E(\\lambda)$（$\\lambda>0$）：

$$f(x)=\\begin{cases}\\lambda e^{-\\lambda x},&x>0\\\\0,&x\\le0\\end{cases}\\qquad F(x)=\\begin{cases}1-e^{-\\lambda x},&x\\ge0\\\\0,&x<0\\end{cases}$$

常用 $P\\{X>t\\}=e^{-\\lambda t}$（$t\\ge0$）。指数分布有**无记忆性**：

$$P\\{X>s+t\\mid X>s\\}=P\\{X>t\\},\\quad s,t>0$$

已经用了 $s$ 小时的元件，再用 $t$ 小时的概率和新的一样。`,
        },
        {
          kind: 'example',
          id: 'ex-exp',
          title: '例题 · 无记忆性',
          problem: '设 $X\\sim E(2)$，求 $P\\{X>3\\mid X>1\\}$。',
          steps: [
            '定义：$P\\{X>3\\mid X>1\\}=\\dfrac{P\\{X>3,X>1\\}}{P\\{X>1\\}}=\\dfrac{P\\{X>3\\}}{P\\{X>1\\}}$。',
            '$=\\dfrac{e^{-6}}{e^{-2}}=e^{-4}$。',
            '用无记忆性一步到位：$P\\{X>1+2\\mid X>1\\}=P\\{X>2\\}=e^{-2\\times2}=e^{-4}$。',
          ],
          answer: '$P\\{X>3\\mid X>1\\}=e^{-4}$。',
        },
        {
          kind: 'explain',
          id: 'normal',
          title: '正态分布',
          body: `$X\\sim N(\\mu,\\sigma^2)$（$\\sigma>0$）：

$$f(x)=\\frac{1}{\\sqrt{2\\pi}\\,\\sigma}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}},\\quad -\\infty<x<+\\infty$$

图像关于 $x=\\mu$ 对称，在 $x=\\mu$ 处最高；$\\sigma$ 越小曲线越尖。

$\\mu=0,\\sigma=1$ 时是**标准正态** $N(0,1)$，分布函数记作 $\\Phi(x)$，有 $\\Phi(0)=\\dfrac12$，$\\Phi(-x)=1-\\Phi(x)$。

**标准化**：若 $X\\sim N(\\mu,\\sigma^2)$，则 $\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$，于是

$$P\\{X\\le x\\}=\\Phi\\left(\\frac{x-\\mu}{\\sigma}\\right),\\qquad P\\{|X-\\mu|<k\\sigma\\}=2\\Phi(k)-1$$`,
          callout: { tone: 'tip', text: '正态题先想对称：$P\\{X<\\mu-a\\}=P\\{X>\\mu+a\\}$，很多题不查表就能做。' },
        },
        {
          kind: 'example',
          id: 'ex-normal',
          title: '例题 · 正态分布的对称性',
          problem: '(1) 设 $X\\sim N(2,\\sigma^2)$，$P\\{2<X<4\\}=0.3$，求 $P\\{X<0\\}$。\n\n(2) 设 $X\\sim N(1,4)$，用 $\\Phi$ 表示 $P\\{X\\le3\\}$。',
          steps: [
            '(1) 对称轴 $x=2$：$P\\{X<2\\}=0.5$，且 $P\\{0<X<2\\}=P\\{2<X<4\\}=0.3$。',
            '所以 $P\\{X<0\\}=0.5-0.3=0.2$。',
            '(2) $\\mu=1$，$\\sigma=2$（注意 $4$ 是方差）：$P\\{X\\le3\\}=\\Phi\\left(\\dfrac{3-1}{2}\\right)=\\Phi(1)$。',
          ],
          answer: '(1) $0.2$；(2) $\\Phi(1)\\approx0.8413$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-sigma',
          title: '小测 · σ 变化',
          question: '设 $X\\sim N(\\mu,\\sigma^2)$，则随着 $\\sigma$ 增大，概率 $P\\{|X-\\mu|<\\sigma\\}$',
          options: ['单调增大', '单调减小', '保持不变', '增减不定'],
          answer: 2,
          explanation: '标准化后 $P\\{|X-\\mu|<\\sigma\\}=P\\left\\{\\left|\\dfrac{X-\\mu}{\\sigma}\\right|<1\\right\\}=2\\Phi(1)-1\\approx0.6827$，与 $\\mu,\\sigma$ 都无关。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-uniform',
          title: '小测 · 方程有实根',
          question: '设 $X\\sim U(0,5)$，求关于 $t$ 的方程 $t^2+Xt+1=0$ 有实根的概率。',
          accept: ['3/5', '0.6', '\\frac{3}{5}'],
          placeholder: '分数',
          explanation: '有实根 $\\iff X^2-4\\ge0\\iff X\\ge2$（$X$ 只在 $(0,5)$ 取值）。$P\\{2\\le X<5\\}=\\dfrac{5-2}{5}=\\dfrac35$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '离散五种：0-1、二项（放回/独立重复）、几何（首次成功）、超几何（不放回）、泊松；$n$ 大 $p$ 小时二项用泊松近似，$\\lambda=np$。',
            '均匀分布：概率与区间长度成正比；指数分布：$P\\{X>t\\}=e^{-\\lambda t}$，有无记忆性。',
            '正态分布：关于 $\\mu$ 对称；标准化 $\\dfrac{X-\\mu}{\\sigma}\\sim N(0,1)$；$\\Phi(-x)=1-\\Phi(x)$。',
            '$N(\\mu,\\sigma^2)$ 的第二个参数是方差，标准化时要开方。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'rv-function',
      title: '随机变量函数的分布',
      minutes: 16,
      goal: '已知 $X$ 的分布，会求 $Y=g(X)$ 的分布：离散型合并概率，连续型用分布函数法或单调公式法。',
      syllabus: ['pr.2.4'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['一维随机变量函数的分布', '一维随机变量及其分布'],
        quizKeyword: '函数的分布',
      },
      steps: [
        {
          kind: 'explain',
          id: 'disc',
          title: '离散型：算值、合并',
          body: `$X$ 是离散型，$Y=g(X)$ 也是离散型。做法只有两步：

1. 把 $X$ 的每个取值 $x_k$ 代入，算出 $y_k=g(x_k)$，概率仍是 $p_k$；
2. 若有几个 $x_k$ 算出相同的 $y$，把它们的概率**相加**合并。`,
        },
        {
          kind: 'example',
          id: 'ex-disc',
          title: '例题 · 求 $Y=X^2$ 的分布律',
          problem: '$X$ 的分布律为 $P\\{X=-1\\}=0.2$，$P\\{X=0\\}=0.3$，$P\\{X=1\\}=0.1$，$P\\{X=2\\}=0.4$。求 $Y=X^2$ 的分布律。',
          steps: [
            '代入：$X=-1,0,1,2$ 时 $Y=1,0,1,4$。',
            '$Y=1$ 来自 $X=-1$ 和 $X=1$，合并：$0.2+0.1=0.3$。',
            '$P\\{Y=0\\}=0.3$，$P\\{Y=4\\}=0.4$。',
          ],
          answer: '$P\\{Y=0\\}=0.3,\\ P\\{Y=1\\}=0.3,\\ P\\{Y=4\\}=0.4$，和为 $1$。',
        },
        {
          kind: 'explain',
          id: 'cdf-method',
          title: '连续型：分布函数法（通用）',
          body: `$X$ 有密度 $f_X(x)$，求 $Y=g(X)$ 的密度，最稳的方法是**先求分布函数再求导**：

$$F_Y(y)=P\\{Y\\le y\\}=P\\{g(X)\\le y\\}=\\int_{g(x)\\le y}f_X(x)\\,\\mathrm dx$$

然后 $f_Y(y)=F_Y'(y)$。

关键在于把 $\\{g(X)\\le y\\}$ 解成关于 $X$ 的区间，并**按 $y$ 分段讨论**：$y$ 落在 $Y$ 取不到的范围时，$F_Y$ 直接是 $0$ 或 $1$。`,
          callout: { tone: 'warn', text: '先确定 $Y$ 的取值范围，再在范围内求 $F_Y(y)$；范围外密度为 $0$，别忘了写出来。' },
        },
        {
          kind: 'example',
          id: 'ex-square',
          title: '例题 · 均匀分布的平方',
          problem: '设 $X\\sim U(0,2)$，求 $Y=X^2$ 的概率密度。',
          steps: [
            '$X\\in(0,2)$，所以 $Y\\in(0,4)$。$y\\le0$ 时 $F_Y(y)=0$；$y\\ge4$ 时 $F_Y(y)=1$。',
            '$0<y<4$：$F_Y(y)=P\\{X^2\\le y\\}=P\\{-\\sqrt y\\le X\\le\\sqrt y\\}=P\\{0<X\\le\\sqrt y\\}=\\dfrac{\\sqrt y}{2}$。',
            '求导：$f_Y(y)=\\dfrac{1}{4\\sqrt y}$，$0<y<4$。',
          ],
          answer: '$f_Y(y)=\\begin{cases}\\dfrac1{4\\sqrt y},&0<y<4\\\\0,&\\text{其他}\\end{cases}$。可验证 $\\displaystyle\\int_0^4\\dfrac{\\mathrm dy}{4\\sqrt y}=1$。',
        },
        {
          kind: 'explain',
          id: 'formula',
          title: '单调时的公式法',
          body: `若 $y=g(x)$ 在 $X$ 的取值范围上**严格单调、可导**，反函数为 $x=h(y)$，则

$$f_Y(y)=\\begin{cases}f_X\\big(h(y)\\big)\\,|h'(y)|,&y\\text{ 在 }g\\text{ 的值域内}\\\\0,&\\text{其他}\\end{cases}$$

绝对值来自单调递减时求导多出的负号。

一个重要推论：若 $X\\sim N(\\mu,\\sigma^2)$，$a\\ne0$，则

$$Y=aX+b\\sim N(a\\mu+b,\\ a^2\\sigma^2)$$

正态分布的线性函数仍是正态分布，标准化就是它的特例。`,
          callout: { tone: 'warn', text: '$g$ 不单调（如 $X^2$、$|X|$ 而 $X$ 可正可负）时不能直接套公式，回到分布函数法。' },
        },
        {
          kind: 'example',
          id: 'ex-exp',
          title: '例题 · 指数函数变换',
          problem: '设 $X\\sim E(1)$，求 $Y=e^X$ 的概率密度。',
          steps: [
            '$X>0$，所以 $Y=e^X>1$；$y=e^x$ 严格增，反函数 $h(y)=\\ln y$，$h\'(y)=\\dfrac1y$。',
            '$y>1$ 时：$f_Y(y)=f_X(\\ln y)\\cdot\\dfrac1y=e^{-\\ln y}\\cdot\\dfrac1y=\\dfrac1{y^2}$。',
            '检验：$\\displaystyle\\int_1^{+\\infty}\\dfrac{\\mathrm dy}{y^2}=1$。',
          ],
          answer: '$f_Y(y)=\\begin{cases}\\dfrac1{y^2},&y>1\\\\0,&y\\le1\\end{cases}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-linear',
          title: '小测 · 正态的线性变换',
          question: '设 $X\\sim N(1,4)$，则 $Y=2X+1$ 服从',
          options: ['$N(3,8)$', '$N(3,16)$', '$N(2,9)$', '$N(3,9)$'],
          answer: 1,
          explanation: '$a\\mu+b=2\\times1+1=3$，$a^2\\sigma^2=4\\times4=16$，所以 $Y\\sim N(3,16)$。常见错误是把方差只乘了 $a$ 得到 $8$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-log',
          title: '小测 · 求一个概率',
          question: '设 $X\\sim U(0,1)$，$Y=-2\\ln X$，求 $P\\{Y>2\\}$。',
          accept: ['e^{-1}', 'e^-1', 'e^(-1)', '1/e', '\\frac{1}{e}', '0.368', '0.3679'],
          placeholder: '如 e^{-1}',
          explanation: '$\\{Y>2\\}=\\{-2\\ln X>2\\}=\\{\\ln X<-1\\}=\\{X<e^{-1}\\}$，所以 $P\\{Y>2\\}=e^{-1}$。（进一步可得 $Y\\sim E\\left(\\tfrac12\\right)$。）',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '离散型：逐个代入算 $g(x_k)$，相同取值的概率相加。',
            '连续型通用方法：$F_Y(y)=P\\{g(X)\\le y\\}$，按 $y$ 分段，再求导得 $f_Y$。',
            '$g$ 严格单调可导时：$f_Y(y)=f_X(h(y))|h\'(y)|$，值域外为 $0$；不单调就回到分布函数法。',
            '正态的线性函数仍是正态：$aX+b\\sim N(a\\mu+b,a^2\\sigma^2)$。',
          ],
        },
      ],
    },
  ],
}
