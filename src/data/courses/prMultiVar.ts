import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 多维随机变量及其分布（5 课时）
 * 对应数学大纲概率论与数理统计「多维随机变量及其分布」全部 5 个考点（pr.3.1 ~ pr.3.5），数一、数三考，数二不考。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const PR_MULTI_VAR_CHAPTER: Chapter = {
  id: 'multi-var',
  title: '多维随机变量及其分布',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'multi-var-discrete',
      title: '二维随机变量与离散型联合分布（数一、数三）',
      minutes: 16,
      goal: '理解联合分布函数，会写二维离散型随机变量的联合分布律，并由它求边缘分布和条件分布。',
      syllabus: ['pr.3.1'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['二维离散', '二维随机变量及其分布', '边缘分布和条件分布'],
        quizKeyword: '二维离散',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '二维随机变量与联合分布函数',
          body: `> 适用卷种：**本章数一、数三都考，考法相同；数二不考概率。**

同一次试验里同时观察两个量，比如一个人的身高 $X$ 和体重 $Y$，就得到**二维随机变量** $(X,Y)$。

它的**联合分布函数**是

$$F(x,y)=P\\{X\\le x,\\ Y\\le y\\}$$

也就是点 $(X,Y)$ 落在以 $(x,y)$ 为右上角的"左下无穷象限"里的概率。性质与一维类似：

- 对 $x$、对 $y$ 分别单调不减，且分别右连续；
- $F(-\\infty,y)=F(x,-\\infty)=0$，$F(+\\infty,+\\infty)=1$；
- 落在矩形里的概率：$P\\{x_1<X\\le x_2,\\ y_1<Y\\le y_2\\}=F(x_2,y_2)-F(x_1,y_2)-F(x_2,y_1)+F(x_1,y_1)$。

让另一个变量跑到 $+\\infty$ 就得到**边缘分布函数**：$F_X(x)=F(x,+\\infty)$，$F_Y(y)=F(+\\infty,y)$。`,
          callout: { tone: 'tip', text: '联合分布决定两个边缘分布；但两个边缘分布一般**定不出**联合分布——还差"两者怎么关联"的信息。' },
        },
        {
          kind: 'explain',
          id: 'table',
          title: '联合分布律、边缘分布律、条件分布律',
          body: `$X$ 取 $x_1,x_2,\\dots$，$Y$ 取 $y_1,y_2,\\dots$，记

$$p_{ij}=P\\{X=x_i,\\ Y=y_j\\},\\qquad p_{ij}\\ge0,\\ \\sum_i\\sum_j p_{ij}=1$$

习惯画成一张表：行是 $X$ 的取值，列是 $Y$ 的取值。

- **边缘分布律**：行和 $p_{i\\cdot}=\\sum_j p_{ij}=P\\{X=x_i\\}$，列和 $p_{\\cdot j}=\\sum_i p_{ij}=P\\{Y=y_j\\}$。
- **条件分布律**：在 $Y=y_j$（$p_{\\cdot j}>0$）的条件下

$$P\\{X=x_i\\mid Y=y_j\\}=\\frac{p_{ij}}{p_{\\cdot j}}$$

即"把第 $j$ 列单独拿出来，除以列和"。同理 $P\\{Y=y_j\\mid X=x_i\\}=p_{ij}/p_{i\\cdot}$，是"第 $i$ 行除以行和"。

反过来，**联合 = 边缘 × 条件**：$p_{ij}=P\\{X=x_i\\}P\\{Y=y_j\\mid X=x_i\\}$，这就是乘法公式，专门用来处理"先定 $X$、再定 $Y$"的两步试验。`,
        },
        {
          kind: 'example',
          id: 'ex-two-step',
          title: '例题 · 两步试验写联合分布',
          problem: '从 $1,2,3$ 中等可能地取一个数，记为 $X$；再从 $1,\\dots,X$ 中等可能地取一个数，记为 $Y$。求 $(X,Y)$ 的联合分布律、$Y$ 的边缘分布律，以及 $Y=1$ 条件下 $X$ 的条件分布律。',
          steps: [
            '乘法公式：$P\\{X=i,Y=j\\}=P\\{X=i\\}P\\{Y=j\\mid X=i\\}=\\dfrac13\\cdot\\dfrac1i$，其中 $1\\le j\\le i$；$j>i$ 时为 $0$。',
            '列成表：$X=1$ 行：$\\tfrac13,0,0$；$X=2$ 行：$\\tfrac16,\\tfrac16,0$；$X=3$ 行：$\\tfrac19,\\tfrac19,\\tfrac19$。',
            '列和：$P\\{Y=1\\}=\\tfrac13+\\tfrac16+\\tfrac19=\\tfrac{11}{18}$，$P\\{Y=2\\}=\\tfrac16+\\tfrac19=\\tfrac5{18}$，$P\\{Y=3\\}=\\tfrac19=\\tfrac2{18}$，三者相加为 $1$。',
            '第 1 列除以列和 $\\tfrac{11}{18}$：$P\\{X=1\\mid Y=1\\}=\\tfrac{6}{11}$，$P\\{X=2\\mid Y=1\\}=\\tfrac3{11}$，$P\\{X=3\\mid Y=1\\}=\\tfrac2{11}$。',
          ],
          answer: '$Y$ 的分布律为 $\\tfrac{11}{18},\\tfrac5{18},\\tfrac19$（对应 $Y=1,2,3$）；$Y=1$ 条件下 $X$ 取 $1,2,3$ 的概率为 $\\tfrac6{11},\\tfrac3{11},\\tfrac2{11}$。条件分布各项之和也是 $1$，可以用来自检。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-marginal',
          title: '小测 · 联合与边缘',
          question: '关于二维随机变量 $(X,Y)$，下列说法正确的是',
          options: [
            '已知 $X$ 和 $Y$ 的边缘分布，就能唯一确定联合分布',
            '已知联合分布，就能唯一确定 $X$ 和 $Y$ 的边缘分布',
            '条件分布律 $P\\{X=x_i\\mid Y=y_j\\}$ 对 $j$ 求和等于 $1$',
            '$p_{ij}=p_{i\\cdot}\\,p_{\\cdot j}$ 对任意二维离散型随机变量都成立',
          ],
          answer: 1,
          explanation: '边缘分布由联合分布求行和、列和得到，B 对。A 反过来不成立（边缘相同的联合分布可以有很多个）。C 应该是对 $i$ 求和等于 $1$。D 只在 $X,Y$ 独立时成立，是下下节课的内容。',
        },
        {
          kind: 'example',
          id: 'ex-unknown',
          title: '例题 · 由条件概率定未知参数',
          problem: '$(X,Y)$ 的联合分布律为：$P\\{X=0,Y=0\\}=0.1$，$P\\{X=0,Y=1\\}=a$，$P\\{X=1,Y=0\\}=b$，$P\\{X=1,Y=1\\}=0.4$。已知 $P\\{Y=1\\mid X=0\\}=\\dfrac23$，求 $a,b$ 及 $P\\{X+Y=1\\}$。',
          steps: [
            '$P\\{X=0\\}=0.1+a$，所以 $P\\{Y=1\\mid X=0\\}=\\dfrac{a}{0.1+a}=\\dfrac23$，解得 $3a=0.2+2a$，$a=0.2$。',
            '各项和为 $1$：$0.1+0.2+b+0.4=1$，$b=0.3$。',
            '$\\{X+Y=1\\}=\\{X=0,Y=1\\}\\cup\\{X=1,Y=0\\}$，两者互斥，$P=a+b=0.5$。',
          ],
          answer: '$a=0.2$，$b=0.3$，$P\\{X+Y=1\\}=0.5$。含参数的表格题，常用条件只有两类：概率之和为 $1$，加上题目给的一个条件（条件概率、期望或独立性）。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-cond',
          title: '小测 · 求条件概率',
          question: '$X$ 取 $0,1$，$Y$ 取 $-1,0,1$，联合分布律为：$X=0$ 行依次 $0.1,\\ 0.2,\\ 0.1$；$X=1$ 行依次 $0.2,\\ 0.1,\\ 0.3$。求 $P\\{X=1\\mid Y\\ge0\\}$。',
          accept: ['4/7', '0.571', '0.5714'],
          placeholder: '写成分数',
          explanation: '$P\\{Y\\ge0\\}=0.2+0.1+0.1+0.3=0.7$，$P\\{X=1,Y\\ge0\\}=0.1+0.3=0.4$，所以 $P\\{X=1\\mid Y\\ge0\\}=\\dfrac{0.4}{0.7}=\\dfrac47$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-rect',
          title: '小测 · 用分布函数算矩形概率',
          question: '设 $F(x,y)$ 为 $(X,Y)$ 的联合分布函数，则 $P\\{X>a,\\ Y>b\\}$ 等于',
          options: [
            '$1-F(a,b)$',
            '$1-F_X(a)-F_Y(b)+F(a,b)$',
            '$(1-F_X(a))(1-F_Y(b))$',
            '$F(+\\infty,+\\infty)-F(a,b)$',
          ],
          answer: 1,
          explanation: '$\\{X>a,Y>b\\}$ 的对立事件是 $\\{X\\le a\\}\\cup\\{Y\\le b\\}$，由加法公式其概率为 $F_X(a)+F_Y(b)-F(a,b)$，取对立得 B。A 与 D 相同，少算了"一个大一个小"的部分；C 只在独立时成立。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '联合分布函数 $F(x,y)=P\\{X\\le x,Y\\le y\\}$；边缘 $F_X(x)=F(x,+\\infty)$。联合定边缘，边缘一般定不了联合。',
            '离散型画表：行和是 $X$ 的边缘，列和是 $Y$ 的边缘；条件分布 = 那一行（列）÷ 行（列）和。',
            '两步试验用乘法公式写联合分布：$p_{ij}=P\\{X=x_i\\}P\\{Y=y_j\\mid X=x_i\\}$。',
            '含参数的表：概率和为 $1$ + 题目给的一个条件，列方程解出参数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'multi-var-continuous',
      title: '二维连续型：联合密度、边缘密度与条件密度',
      minutes: 18,
      goal: '会用联合密度求区域概率，会正确定限求边缘密度和条件密度。',
      syllabus: ['pr.3.2'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['二维连续', '条件概率密度', '边缘分布和条件分布', '二维随机变量及其分布'],
        quizKeyword: '概率密度',
      },
      steps: [
        {
          kind: 'explain',
          id: 'density',
          title: '联合概率密度',
          body: `> 适用卷种：数一、数三。

若存在非负函数 $f(x,y)$ 使 $F(x,y)=\\displaystyle\\int_{-\\infty}^{x}\\int_{-\\infty}^{y}f(u,v)\\,dv\\,du$，就称 $(X,Y)$ 为**二维连续型**，$f$ 为**联合概率密度**。

- $f(x,y)\\ge0$，$\\displaystyle\\iint_{\\mathbb R^2}f(x,y)\\,dx\\,dy=1$（常用来定常数）；
- 在 $f$ 的连续点处 $\\dfrac{\\partial^2F}{\\partial x\\,\\partial y}=f(x,y)$；
- 对平面区域 $D$：$P\\{(X,Y)\\in D\\}=\\displaystyle\\iint_D f(x,y)\\,dx\\,dy$。

所以二维连续型的计算，本质就是**二重积分**：先画出 $f>0$ 的区域，再和要求的区域 $D$ 取交集。`,
          callout: { tone: 'warn', text: '积分区域只能是"$f>0$ 的区域"与 $D$ 的交集。不画图直接套 $0$ 到 $1$ 的积分限，是这类题最常见的错误。' },
        },
        {
          kind: 'explain',
          id: 'marginal',
          title: '边缘密度：对另一个变量积分',
          body: `$$f_X(x)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,dy,\\qquad f_Y(y)=\\int_{-\\infty}^{+\\infty}f(x,y)\\,dx$$

**定限三步**：

1. 画出 $f(x,y)>0$ 的区域 $G$；
2. 求 $f_X(x)$ 时，在 $G$ 的 $x$ 范围内固定一个 $x$，画一条竖线，看它穿过 $G$ 时 $y$ 从哪到哪，那就是积分限；
3. 范围外 $f_X(x)=0$，写答案时**分段写全**。

求 $f_Y(y)$ 就画横线，看 $x$ 的范围。`,
        },
        {
          kind: 'example',
          id: 'ex-marginal',
          title: '例题 · 定常数、求边缘、求概率',
          problem: '设 $f(x,y)=\\begin{cases}cx,&0<y<x<1\\\\0,&\\text{其他}\\end{cases}$。求 (1) $c$；(2) $f_X(x)$、$f_Y(y)$；(3) $P\\{X+Y\\le1\\}$。',
          steps: [
            '区域 $G$ 是三角形：$0<x<1$，$0<y<x$。(1) $\\displaystyle\\int_0^1\\int_0^x cx\\,dy\\,dx=c\\int_0^1x^2dx=\\frac c3=1$，所以 $c=3$。',
            '(2) 固定 $x\\in(0,1)$，竖线上 $y$ 从 $0$ 到 $x$：$f_X(x)=\\displaystyle\\int_0^x3x\\,dy=3x^2$。',
            '固定 $y\\in(0,1)$，横线上 $x$ 从 $y$ 到 $1$：$f_Y(y)=\\displaystyle\\int_y^1 3x\\,dx=\\frac32(1-y^2)$。范围外都为 $0$。',
            '(3) $G$ 与 $x+y\\le1$ 的交集：$0<y<\\tfrac12$，$y<x\\le1-y$。$P=\\displaystyle\\int_0^{1/2}\\int_y^{1-y}3x\\,dx\\,dy=\\int_0^{1/2}\\frac32(1-2y)\\,dy=\\frac38$。',
          ],
          answer: '$c=3$；$f_X(x)=3x^2\\ (0<x<1)$，$f_Y(y)=\\tfrac32(1-y^2)\\ (0<y<1)$，其余为 $0$；$P\\{X+Y\\le1\\}=\\tfrac38$。',
        },
        {
          kind: 'explain',
          id: 'conditional',
          title: '条件概率密度',
          body: `在 $X=x$（$f_X(x)>0$）的条件下，$Y$ 的**条件概率密度**为

$$f_{Y\\mid X}(y\\mid x)=\\frac{f(x,y)}{f_X(x)}$$

它是关于 $y$ 的一个密度（$x$ 当常数），所以 $P\\{Y\\in B\\mid X=x\\}=\\displaystyle\\int_B f_{Y\\mid X}(y\\mid x)\\,dy$。同理 $f_{X\\mid Y}(x\\mid y)=f(x,y)/f_Y(y)$。

反过来写就是**连续型的乘法公式**：

$$f(x,y)=f_X(x)\\,f_{Y\\mid X}(y\\mid x)$$

题目说"$X$ 服从某分布，在 $X=x$ 的条件下 $Y$ 服从某分布"，就用它先拼出联合密度，再求 $Y$ 的边缘密度。`,
          callout: { tone: 'warn', text: '条件密度一定要写清"条件变量的取值范围"和"自身变量的取值范围"，例如"$0<x<1$ 时，$f_{Y\\mid X}(y\\mid x)=\\dfrac1x,\\ 0<y<x$"。' },
        },
        {
          kind: 'example',
          id: 'ex-cond',
          title: '例题 · 求条件密度与条件概率',
          problem: '仍用上一题的 $f(x,y)=3x\\ (0<y<x<1)$。求 $f_{Y\\mid X}(y\\mid x)$、$f_{X\\mid Y}(x\\mid y)$，以及 $P\\{Y\\le\\tfrac14\\mid X=\\tfrac12\\}$。',
          steps: [
            '$0<x<1$ 时，$f_{Y\\mid X}(y\\mid x)=\\dfrac{3x}{3x^2}=\\dfrac1x$，$0<y<x$。即给定 $X=x$，$Y$ 在 $(0,x)$ 上均匀。',
            '$0<y<1$ 时，$f_{X\\mid Y}(x\\mid y)=\\dfrac{3x}{\\frac32(1-y^2)}=\\dfrac{2x}{1-y^2}$，$y<x<1$。',
            '$X=\\tfrac12$ 时 $Y\\sim U(0,\\tfrac12)$，所以 $P\\{Y\\le\\tfrac14\\mid X=\\tfrac12\\}=\\dfrac{1/4}{1/2}=\\dfrac12$。',
          ],
          answer: '$f_{Y\\mid X}(y\\mid x)=\\dfrac1x\\ (0<y<x)$，$f_{X\\mid Y}(x\\mid y)=\\dfrac{2x}{1-y^2}\\ (y<x<1)$，所求条件概率为 $\\dfrac12$。',
        },
        {
          kind: 'example',
          id: 'ex-build',
          title: '例题 · 由"边缘 × 条件"拼联合',
          problem: '$X\\sim U(0,1)$；在 $X=x\\ (0<x<1)$ 的条件下，$Y\\sim U(0,x)$。求 $Y$ 的概率密度 $f_Y(y)$。',
          steps: [
            '$f_X(x)=1\\ (0<x<1)$，$f_{Y\\mid X}(y\\mid x)=\\dfrac1x\\ (0<y<x)$。',
            '联合密度 $f(x,y)=f_X(x)f_{Y\\mid X}(y\\mid x)=\\dfrac1x$，区域为 $0<y<x<1$。',
            '对 $y\\in(0,1)$，横线上 $x$ 从 $y$ 到 $1$：$f_Y(y)=\\displaystyle\\int_y^1\\frac1x\\,dx=-\\ln y$。',
          ],
          answer: '$f_Y(y)=\\begin{cases}-\\ln y,&0<y<1\\\\0,&\\text{其他}\\end{cases}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-limit',
          title: '小测 · 定限',
          question: '设 $f(x,y)=8xy$，$0<x<y<1$（其他为 $0$），则当 $0<x<1$ 时 $f_X(x)=$',
          options: ['$4x(1-x^2)$', '$4x$', '$4x^3$', '$4x(1-x)$'],
          answer: 0,
          explanation: '固定 $x$，竖线上 $y$ 从 $x$ 到 $1$：$f_X(x)=\\int_x^1 8xy\\,dy=4x(1-x^2)$。B 是把 $y$ 从 $0$ 积到 $1$ 的错误结果；C 是 $f_Y(y)=\\int_0^y8xy\\,dx=4y^3$ 的形状，写错了变量。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-condprob',
          title: '小测 · 条件概率',
          question: '设 $f(x,y)=e^{-y}$，$0<x<y$（其他为 $0$）。求 $P\\{Y<2\\mid X=1\\}$。',
          accept: ['1-e^{-1}', '1-e^(-1)', '1-1/e', '1-e^-1', '(e-1)/e', '1-\\frac{1}{e}'],
          placeholder: '如 1-e^{-1}',
          explanation: '$f_X(x)=\\int_x^{+\\infty}e^{-y}dy=e^{-x}\\ (x>0)$，所以 $f_{Y\\mid X}(y\\mid1)=\\dfrac{e^{-y}}{e^{-1}}=e^{-(y-1)}$，$y>1$。$P\\{Y<2\\mid X=1\\}=\\int_1^2e^{-(y-1)}dy=1-e^{-1}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '联合密度：非负、全平面积分为 $1$；$P\\{(X,Y)\\in D\\}=\\iint_D f$，积分区域是 $D$ 与 $f>0$ 区域的交集。',
            '边缘密度：$f_X(x)=\\int f(x,y)dy$，竖线定 $y$ 的限；$f_Y$ 用横线定 $x$ 的限，答案分段写全。',
            '条件密度 $f_{Y\\mid X}(y\\mid x)=f(x,y)/f_X(x)$，对 $y$ 是一个密度；两个范围都要写。',
            '"$X$ 的分布 + 给定 $X$ 时 $Y$ 的分布"：$f=f_Xf_{Y\\mid X}$ 拼出联合，再积分求 $f_Y$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'multi-var-independence',
      title: '随机变量的独立性与不相关性',
      minutes: 16,
      goal: '会用分布判断两个随机变量是否独立，分清独立与不相关的关系。',
      syllabus: ['pr.3.3'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['随机变量不相关性', '独立指数分布', '独立性与期望', '二维随机变量及其分布', '二维离散型分布'],
        quizKeyword: '独立',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '独立性的定义与判别',
          body: `> 适用卷种：数一、数三。

若对任意 $x,y$ 都有 $F(x,y)=F_X(x)F_Y(y)$，即事件 $\\{X\\le x\\}$ 与 $\\{Y\\le y\\}$ 总是独立，就称 $X$ 与 $Y$ **相互独立**。

实际判别用分布律或密度：

- **离散型**：对**所有** $i,j$ 都有 $p_{ij}=p_{i\\cdot}\\,p_{\\cdot j}$；
- **连续型**：$f(x,y)=f_X(x)f_Y(y)$ 几乎处处成立（在平面上除去面积为零的点集外处处成立）。

独立时，联合分布可以由两个边缘分布相乘得到——这是"边缘定联合"唯一常见的情形。

推广：$n$ 个随机变量相互独立，指联合分布函数等于 $n$ 个边缘分布函数之积。若 $X,Y$ 独立，则 $g(X)$ 与 $h(Y)$ 也独立（如 $X^2$ 与 $e^Y$）。`,
        },
        {
          kind: 'explain',
          id: 'quick',
          title: '快速判断的两个技巧',
          body: `**离散型看表**：

- 只要有一格 $p_{ij}=0$，而它所在行和、列和都不为 $0$，就**一定不独立**；
- 独立 $\\iff$ 表的各行成比例（各列也成比例）。

**连续型看密度**：

- $f(x,y)$ 能写成 $g(x)h(y)$ 的乘积，**并且** $f>0$ 的区域是一个"矩形"（$x$ 的范围与 $y$ 无关，如 $0<x<1,\\ y>0$），则独立；
- $f>0$ 的区域不是矩形（如 $0<y<x<1$），则一定不独立，哪怕式子本身能拆开。`,
          callout: { tone: 'warn', text: '$f(x,y)=8xy\\ (0<x<y<1)$ 式子能拆成 $8x\\cdot y$，但区域是三角形，所以**不独立**。区域条件 $x<y$ 本身就把两个变量绑在了一起。' },
        },
        {
          kind: 'example',
          id: 'ex-ind-table',
          title: '例题 · 由独立性补全分布表',
          problem: '$X$ 取 $1,2$，$Y$ 取 $1,2,3$。已知 $P\\{X=1,Y=1\\}=\\tfrac16$，$P\\{X=1,Y=2\\}=\\tfrac19$，$P\\{X=1,Y=3\\}=\\tfrac1{18}$，$P\\{X=2,Y=1\\}=\\tfrac13$，另两格 $P\\{X=2,Y=2\\}=a$，$P\\{X=2,Y=3\\}=b$。若 $X,Y$ 独立，求 $a,b$。',
          steps: [
            '第一行和 $P\\{X=1\\}=\\tfrac16+\\tfrac19+\\tfrac1{18}=\\tfrac{6}{18}=\\tfrac13$，所以 $P\\{X=2\\}=\\tfrac23$。',
            '独立时 $P\\{Y=j\\}=\\dfrac{P\\{X=1,Y=j\\}}{P\\{X=1\\}}$：$P\\{Y=2\\}=\\tfrac19\\div\\tfrac13=\\tfrac13$，$P\\{Y=3\\}=\\tfrac1{18}\\div\\tfrac13=\\tfrac16$。',
            '$a=P\\{X=2\\}P\\{Y=2\\}=\\tfrac23\\cdot\\tfrac13=\\tfrac29$，$b=\\tfrac23\\cdot\\tfrac16=\\tfrac19$。',
            '检验：$P\\{Y=1\\}=\\tfrac16+\\tfrac13=\\tfrac12$，而 $\\tfrac13\\cdot\\tfrac12=\\tfrac16$ 与第一格一致；全表和为 $1$。',
          ],
          answer: '$a=\\dfrac29$，$b=\\dfrac19$。思路：独立 ⇔ 各行成比例，第二行是第一行的 $2$ 倍。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-judge',
          title: '小测 · 哪个独立',
          question: '下列联合密度（只写出正值部分，其余为 $0$）中，$X$ 与 $Y$ 相互独立的是',
          options: [
            '$f(x,y)=4xy,\\ 0<x<1,\\ 0<y<1$',
            '$f(x,y)=8xy,\\ 0<x<y<1$',
            '$f(x,y)=x+y,\\ 0<x<1,\\ 0<y<1$',
            '$f(x,y)=e^{-y},\\ 0<x<y$',
          ],
          answer: 0,
          explanation: 'A：$4xy=2x\\cdot2y$ 且区域是正方形，$f_X=2x$、$f_Y=2y$，乘积正好是 $f$，独立。B、D 区域不是矩形；C 的 $x+y$ 不能写成乘积，都不独立。',
        },
        {
          kind: 'explain',
          id: 'uncorr',
          title: '不相关：只看"线性关系"',
          body: `**不相关**的定义要用到下一章的协方差：若 $\\operatorname{Cov}(X,Y)=0$，即

$$E(XY)=E(X)E(Y)$$

就称 $X$ 与 $Y$ 不相关（相关系数 $\\rho_{XY}=0$）。它只说明两者之间**没有线性关系**。

两者的关系（期望、方差存在时）：

- **独立 ⇒ 不相关**：独立时 $E(XY)=E(X)E(Y)$；
- **不相关 ⇏ 独立**：可能有非线性的依赖；
- 若 $(X,Y)$ 服从**二维正态分布**，则独立 ⇔ 不相关（下一课）。`,
          callout: { tone: 'tip', text: '记忆：独立是"完全没关系"，不相关只是"没有直线关系"。前者强、后者弱。' },
        },
        {
          kind: 'example',
          id: 'ex-uncorr',
          title: '例题 · 不相关但不独立',
          problem: '$X$ 等可能地取 $-1,0,1$，令 $Y=X^2$。判断 $X$ 与 $Y$ 是否不相关、是否独立。',
          steps: [
            '$E(X)=0$，$E(XY)=E(X^3)=\\tfrac13(-1+0+1)=0$，所以 $E(XY)=E(X)E(Y)=0$，**不相关**。',
            '$P\\{X=0,Y=0\\}=P\\{X=0\\}=\\tfrac13$，而 $P\\{X=0\\}P\\{Y=0\\}=\\tfrac13\\cdot\\tfrac13=\\tfrac19$。',
            '两者不等，所以**不独立**——事实上 $Y$ 完全由 $X$ 决定。',
          ],
          answer: '$X$ 与 $Y$ 不相关但不独立。这是"不相关推不出独立"的标准反例。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-exp',
          title: '小测 · 独立指数变量',
          question: '$X\\sim E(1)$，$Y\\sim E(2)$（参数为率），且相互独立。求 $P\\{X<Y\\}$。',
          accept: ['1/3', '0.333', '0.3333'],
          placeholder: '写成分数',
          explanation: '独立时 $f(x,y)=e^{-x}\\cdot2e^{-2y}\\ (x,y>0)$。$P\\{X<Y\\}=\\int_0^{+\\infty}2e^{-2y}\\left(\\int_0^y e^{-x}dx\\right)dy=\\int_0^{+\\infty}2e^{-2y}(1-e^{-y})dy=1-\\tfrac23=\\tfrac13$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-statement',
          title: '小测 · 判断正误',
          question: '下列说法正确的是',
          options: [
            '若 $X$ 与 $Y$ 不相关，则 $X$ 与 $Y$ 独立',
            '若 $X$ 与 $Y$ 独立，则 $X^2$ 与 $Y^2$ 独立',
            '离散型只要有一组 $i,j$ 使 $p_{ij}=p_{i\\cdot}p_{\\cdot j}$，$X,Y$ 就独立',
            '$f(x,y)$ 能写成 $g(x)h(y)$，$X,Y$ 就一定独立',
          ],
          answer: 1,
          explanation: '独立随机变量的函数仍独立，B 对。A 只对二维正态等特殊情形成立；C 要求对**所有** $i,j$ 成立；D 还要求正值区域是矩形。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '独立：$F=F_XF_Y$；离散型对所有格子 $p_{ij}=p_{i\\cdot}p_{\\cdot j}$，连续型 $f=f_Xf_Y$。',
            '快判：表中有零格（行列和非零）⇒ 不独立；密度可分离且区域为矩形 ⇒ 独立，区域非矩形 ⇒ 不独立。',
            '不相关：$E(XY)=E(X)E(Y)$。独立 ⇒ 不相关，反之不成立；二维正态下两者等价。',
            '独立随机变量的函数 $g(X)$、$h(Y)$ 仍独立。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'multi-var-common',
      title: '常用二维分布：二维均匀分布与二维正态分布',
      minutes: 16,
      goal: '会用二维均匀分布算概率、求边缘与条件密度；掌握二维正态分布的性质。',
      syllabus: ['pr.3.4', 'pr.3.3'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['二维正态', '二维均匀', '二维随机变量及其分布', '二维连续型及函数'],
        quizKeyword: '二维正态',
      },
      steps: [
        {
          kind: 'explain',
          id: 'uniform',
          title: '二维均匀分布',
          body: `> 适用卷种：数一、数三。

设平面有界区域 $D$ 的面积为 $S_D$，若

$$f(x,y)=\\begin{cases}\\dfrac1{S_D},&(x,y)\\in D\\\\0,&\\text{其他}\\end{cases}$$

就称 $(X,Y)$ 在 $D$ 上服从**均匀分布**。对 $D$ 内的子区域 $G$：

$$P\\{(X,Y)\\in G\\}=\\frac{G\\cap D\\ \\text{的面积}}{S_D}$$

和几何概型一样，**比面积**即可，不必真的积分。

- $D$ 是边与坐标轴平行的矩形时，$X,Y$ 分别是一维均匀分布，且相互独立；
- $D$ 不是这种矩形时，边缘分布一般**不再均匀**，$X,Y$ 也不独立；但条件分布仍是均匀的（在那条竖线或横线与 $D$ 相交的线段上均匀）。`,
        },
        {
          kind: 'example',
          id: 'ex-uniform',
          title: '例题 · 曲边区域上的均匀分布',
          problem: '$(X,Y)$ 在 $D=\\{(x,y):0<x<1,\\ x^2<y<x\\}$ 上服从均匀分布。求联合密度、两个边缘密度，判断独立性，并求 $f_{X\\mid Y}(x\\mid y)$。',
          steps: [
            '$S_D=\\int_0^1(x-x^2)dx=\\tfrac16$，所以 $f(x,y)=6$，$(x,y)\\in D$。',
            '竖线：$f_X(x)=\\int_{x^2}^{x}6\\,dy=6(x-x^2)$，$0<x<1$。横线：$y$ 固定时 $x$ 从 $y$ 到 $\\sqrt y$，$f_Y(y)=6(\\sqrt y-y)$，$0<y<1$。',
            '$f_X(x)f_Y(y)\\ne6$，且 $D$ 不是矩形，所以**不独立**；边缘也都不是均匀分布。',
            '$0<y<1$ 时 $f_{X\\mid Y}(x\\mid y)=\\dfrac{6}{6(\\sqrt y-y)}=\\dfrac1{\\sqrt y-y}$，$y<x<\\sqrt y$，正是该横截线段上的均匀分布。',
          ],
          answer: '$f_X(x)=6(x-x^2)$，$f_Y(y)=6(\\sqrt y-y)$（均在 $(0,1)$ 内，其余为 $0$）；不独立；给定 $Y=y$，$X$ 在 $(y,\\sqrt y)$ 上均匀。',
        },
        {
          kind: 'explain',
          id: 'normal',
          title: '二维正态分布及其性质',
          body: `记 $(X,Y)\\sim N(\\mu_1,\\mu_2;\\sigma_1^2,\\sigma_2^2;\\rho)$，其中 $\\sigma_1,\\sigma_2>0$，$|\\rho|<1$，密度为

$$f(x,y)=\\frac{1}{2\\pi\\sigma_1\\sigma_2\\sqrt{1-\\rho^2}}\\exp\\left\\{-\\frac{1}{2(1-\\rho^2)}\\left[\\frac{(x-\\mu_1)^2}{\\sigma_1^2}-\\frac{2\\rho(x-\\mu_1)(y-\\mu_2)}{\\sigma_1\\sigma_2}+\\frac{(y-\\mu_2)^2}{\\sigma_2^2}\\right]\\right\\}$$

公式不必死记，**性质必须记牢**：

1. 边缘分布：$X\\sim N(\\mu_1,\\sigma_1^2)$，$Y\\sim N(\\mu_2,\\sigma_2^2)$，与 $\\rho$ 无关；
2. $\\rho$ 就是 $X,Y$ 的相关系数；**$X,Y$ 独立 ⇔ $\\rho=0$（不相关）**；
3. $aX+bY$（$a,b$ 不全为 $0$）服从一维正态分布；
4. 若 $\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}\\ne0$，则 $(aX+bY,\\ cX+dY)$ 仍服从二维正态分布；
5. 条件分布也是一维正态分布。

另外：若 $X,Y$ 各自服从正态分布**且相互独立**，则 $(X,Y)$ 服从二维正态分布。`,
          callout: { tone: 'warn', text: '$X$、$Y$ 各自是正态分布，推不出 $(X,Y)$ 是二维正态，也推不出 $X+Y$ 是正态。"不相关 ⇔ 独立"必须以"联合正态"为前提。' },
        },
        {
          kind: 'example',
          id: 'ex-normal',
          title: '例题 · 标准二维正态落在圆内',
          problem: '$(X,Y)\\sim N(0,0;1,1;0)$。求 $P\\{X^2+Y^2\\le1\\}$ 和 $P\\{X<Y\\}$。',
          steps: [
            '$\\rho=0$，所以 $X,Y$ 独立，$f(x,y)=\\dfrac1{2\\pi}e^{-\\frac{x^2+y^2}{2}}$。',
            '用极坐标：$P\\{X^2+Y^2\\le1\\}=\\displaystyle\\int_0^{2\\pi}d\\theta\\int_0^1\\frac1{2\\pi}e^{-r^2/2}r\\,dr=\\left[-e^{-r^2/2}\\right]_0^1=1-e^{-1/2}$。',
            '$f$ 关于直线 $y=x$ 对称，且 $P\\{X=Y\\}=0$，所以 $P\\{X<Y\\}=P\\{X>Y\\}=\\tfrac12$。也可以看 $X-Y\\sim N(0,2)$，它小于 $0$ 的概率为 $\\tfrac12$。',
          ],
          answer: '$P\\{X^2+Y^2\\le1\\}=1-e^{-1/2}$，$P\\{X<Y\\}=\\dfrac12$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-normal',
          title: '小测 · 二维正态的独立性',
          question: '设 $(X,Y)$ 服从二维正态分布，且 $X$ 与 $Y$ 不相关，则',
          options: [
            '$X$ 与 $Y$ 相互独立',
            '$X$ 与 $Y$ 不一定独立',
            '$X+Y$ 不一定服从正态分布',
            '$X$ 与 $Y$ 必有相同的分布',
          ],
          answer: 0,
          explanation: '二维正态下不相关（$\\rho=0$）⇔ 独立，A 对。C 错：二维正态的线性组合一定是正态。D 错：方差可以不同。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rect',
          title: '小测 · 矩形上的均匀分布',
          question: '$(X,Y)$ 在矩形 $\\{0\\le x\\le2,\\ 0\\le y\\le1\\}$ 上服从均匀分布，求 $P\\{X\\le Y\\}$。',
          accept: ['1/4', '0.25', '.25'],
          placeholder: '分数或小数',
          explanation: '矩形面积为 $2$。$\\{x\\le y\\}$ 在矩形内是以 $(0,0),(0,1),(1,1)$ 为顶点的三角形，面积 $\\tfrac12$。概率 $=\\dfrac{1/2}{2}=\\dfrac14$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '二维均匀分布：$f=1/S_D$，求概率就是比面积；区域不是平行于坐标轴的矩形时，边缘不均匀、不独立，但条件分布仍均匀。',
            '二维正态：边缘是正态、与 $\\rho$ 无关；$\\rho$ 是相关系数；独立 ⇔ $\\rho=0$。',
            '二维正态的非零线性组合是正态；可逆线性变换后仍是二维正态。',
            '单个变量都正态 ≠ 联合正态；独立的正态变量才能保证联合正态。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'multi-var-function',
      title: '两个及以上随机变量简单函数的分布',
      minutes: 18,
      goal: '会求 $X+Y$、$\\max$、$\\min$ 等简单函数的分布，包括离散型、连续型和离散连续混合三种情形。',
      syllabus: ['pr.3.5'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['两个及多个随机变量简单函数的分布', '多维随机变量·函数的分布', '最大值的分布', '和的分布', '二维连续型及函数的分布'],
        quizKeyword: '函数的分布',
      },
      steps: [
        {
          kind: 'explain',
          id: 'discrete',
          title: '离散型：列值、合并',
          body: `> 适用卷种：数一、数三。

$Z=g(X,Y)$，$(X,Y)$ 是离散型时：

1. 对表中每一格算出 $g(x_i,y_j)$；
2. 把 $Z$ 取值相同的格子概率**加起来**。

两个常用的**可加性**（都要求独立）：

- $X\\sim B(n_1,p)$，$Y\\sim B(n_2,p)$ ⇒ $X+Y\\sim B(n_1+n_2,p)$（$p$ 必须相同）；
- $X\\sim P(\\lambda_1)$，$Y\\sim P(\\lambda_2)$ ⇒ $X+Y\\sim P(\\lambda_1+\\lambda_2)$。`,
        },
        {
          kind: 'example',
          id: 'ex-discrete',
          title: '例题 · 离散型的和与最大值',
          problem: '$(X,Y)$ 的联合分布律：$P\\{0,0\\}=0.1$，$P\\{0,1\\}=0.2$，$P\\{1,0\\}=0.3$，$P\\{1,1\\}=0.4$（记号 $P\\{i,j\\}$ 表示 $P\\{X=i,Y=j\\}$）。求 $Z=X+Y$ 与 $W=\\max(X,Y)$ 的分布律。',
          steps: [
            '四格对应的 $X+Y$ 依次为 $0,1,1,2$；$\\max(X,Y)$ 依次为 $0,1,1,1$。',
            '$Z$：$P\\{Z=0\\}=0.1$，$P\\{Z=1\\}=0.2+0.3=0.5$，$P\\{Z=2\\}=0.4$。',
            '$W$：$P\\{W=0\\}=0.1$，$P\\{W=1\\}=0.2+0.3+0.4=0.9$。',
          ],
          answer: '$Z$ 取 $0,1,2$ 的概率为 $0.1,0.5,0.4$；$W$ 取 $0,1$ 的概率为 $0.1,0.9$。',
        },
        {
          kind: 'explain',
          id: 'continuous',
          title: '连续型：分布函数法与卷积公式',
          body: `**通用方法（分布函数法）**：

$$F_Z(z)=P\\{g(X,Y)\\le z\\}=\\iint_{g(x,y)\\le z}f(x,y)\\,dx\\,dy$$

对 $z$ 分段讨论区域 $\\{g\\le z\\}$ 与 $f>0$ 区域的交集，求出 $F_Z$ 后再求导得 $f_Z$。

**和的公式**：$Z=X+Y$ 时

$$f_Z(z)=\\int_{-\\infty}^{+\\infty}f(x,z-x)\\,dx$$

若 $X,Y$ 独立，就是**卷积公式** $f_Z(z)=\\displaystyle\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)\\,dx$。

用公式时把被积函数非零的条件写成关于 $x$ 的不等式（$z$ 当参数），再按 $z$ 分段定限。

**正态的可加性**：$X\\sim N(\\mu_1,\\sigma_1^2)$，$Y\\sim N(\\mu_2,\\sigma_2^2)$ 独立，则 $aX+bY\\sim N(a\\mu_1+b\\mu_2,\\ a^2\\sigma_1^2+b^2\\sigma_2^2)$（$a,b$ 不全为零）。`,
        },
        {
          kind: 'example',
          id: 'ex-conv',
          title: '例题 · 两个均匀分布之和',
          problem: '$X,Y$ 独立，都服从 $U(0,1)$。求 $Z=X+Y$ 的概率密度。',
          steps: [
            '$f_X(x)f_Y(z-x)$ 非零 $\\iff 0<x<1$ 且 $0<z-x<1$，即 $\\max(0,z-1)<x<\\min(1,z)$。',
            '$0<z<1$ 时：$x\\in(0,z)$，$f_Z(z)=\\int_0^z1\\,dx=z$。',
            '$1\\le z<2$ 时：$x\\in(z-1,1)$，$f_Z(z)=\\int_{z-1}^1 1\\,dx=2-z$。其余 $f_Z(z)=0$。',
          ],
          answer: '$f_Z(z)=\\begin{cases}z,&0<z<1\\\\2-z,&1\\le z<2\\\\0,&\\text{其他}\\end{cases}$，图形是一个三角形——两个独立均匀分布之和不再是均匀分布。',
        },
        {
          kind: 'explain',
          id: 'maxmin',
          title: '最大值与最小值',
          body: `设 $X,Y$ **独立**，分布函数为 $F_X,F_Y$，$M=\\max(X,Y)$，$N=\\min(X,Y)$。

$$F_M(z)=P\\{X\\le z,\\ Y\\le z\\}=F_X(z)F_Y(z)$$

$$F_N(z)=1-P\\{X>z,\\ Y>z\\}=1-[1-F_X(z)][1-F_Y(z)]$$

推广到 $n$ 个独立同分布（分布函数 $F$）：

$$F_{\\max}(z)=[F(z)]^n,\\qquad F_{\\min}(z)=1-[1-F(z)]^n$$

记法：最大值 $\\le z$ ⇔ 全都 $\\le z$；最小值 $>z$ ⇔ 全都 $>z$。`,
          callout: { tone: 'tip', text: '独立指数分布的最小值仍是指数分布：$X\\sim E(\\lambda_1)$，$Y\\sim E(\\lambda_2)$ 独立，则 $\\min(X,Y)\\sim E(\\lambda_1+\\lambda_2)$。' },
        },
        {
          kind: 'example',
          id: 'ex-min',
          title: '例题 · 独立指数分布的最小值',
          problem: '$X\\sim E(1)$，$Y\\sim E(2)$ 独立。求 $N=\\min(X,Y)$ 的分布，以及 $P\\{N>1\\}$。',
          steps: [
            '$z>0$ 时 $1-F_X(z)=e^{-z}$，$1-F_Y(z)=e^{-2z}$。',
            '$F_N(z)=1-e^{-z}e^{-2z}=1-e^{-3z}$（$z>0$），$z\\le0$ 时为 $0$，所以 $N\\sim E(3)$。',
            '$P\\{N>1\\}=e^{-3}$。',
          ],
          answer: '$\\min(X,Y)\\sim E(3)$，$P\\{N>1\\}=e^{-3}$。',
        },
        {
          kind: 'example',
          id: 'ex-mixed',
          title: '例题 · 离散 + 连续',
          problem: '$X$ 取 $0,1$ 的概率为 $0.3,0.7$；$Y\\sim U(0,1)$；$X,Y$ 独立。求 $Z=X+Y$ 的分布函数和 $P\\{Z\\le1.5\\}$。',
          steps: [
            '以离散变量 $X$ 的取值为完备事件组，用全概率公式：$F_Z(z)=0.3P\\{Y\\le z\\mid X=0\\}+0.7P\\{Y\\le z-1\\mid X=1\\}$。',
            '由独立性去掉条件：$F_Z(z)=0.3F_Y(z)+0.7F_Y(z-1)$。',
            '求导得 $f_Z(z)=0.3\\ (0<z<1)$，$0.7\\ (1<z<2)$，其余为 $0$，$Z$ 是连续型。',
            '$P\\{Z\\le1.5\\}=0.3\\cdot1+0.7\\cdot0.5=0.65$。',
          ],
          answer: '$F_Z(z)=0.3F_Y(z)+0.7F_Y(z-1)$，$P\\{Z\\le1.5\\}=0.65$。离散与连续混合时，一律"按离散变量的取值用全概率公式拆开"。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-normal-sum',
          title: '小测 · 正态可加性',
          question: '$X\\sim N(1,1)$，$Y\\sim N(2,4)$，且相互独立，则 $X+Y$ 服从',
          options: ['$N(3,5)$', '$N(3,3)$', '$N(3,\\sqrt5)$', '$N(3,9)$'],
          answer: 0,
          explanation: '独立正态之和仍正态，均值相加 $1+2=3$，方差相加 $1+4=5$。注意 $N(\\mu,\\sigma^2)$ 的第二个参数是方差，不是标准差，所以不是 $\\sqrt5$；也不是把标准差相加后平方得到的 $9$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-max',
          title: '小测 · 最大值',
          question: '$X_1,X_2,X_3$ 独立同分布于 $U(0,1)$，求 $P\\{\\max(X_1,X_2,X_3)\\le\\tfrac12\\}$。',
          accept: ['1/8', '0.125', '.125'],
          placeholder: '分数或小数',
          explanation: '最大值 $\\le\\tfrac12$ ⇔ 三个都 $\\le\\tfrac12$，概率 $\\left(\\tfrac12\\right)^3=\\tfrac18$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '离散型：逐格算函数值，相同取值的概率相加；独立的二项（同 $p$）、泊松可加。',
            '连续型：分布函数法 $F_Z(z)=\\iint_{g\\le z}f$ 最通用；和用 $f_Z(z)=\\int f(x,z-x)dx$，独立时为卷积，按 $z$ 分段定限。',
            '独立时 $F_{\\max}=F_XF_Y$，$F_{\\min}=1-(1-F_X)(1-F_Y)$；$n$ 个同分布时为 $F^n$ 与 $1-(1-F)^n$。',
            '离散 + 连续：按离散变量的取值用全概率公式拆开；独立正态的线性组合仍正态。',
          ],
        },
      ],
    },
  ],
}
