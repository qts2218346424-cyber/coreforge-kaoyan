import type { Chapter } from './schema'

/**
 * 高等数学 · 常微分方程与差分方程（5 课时）
 * 对应数学大纲「常微分方程」全部 10 个考点（ca.8.1 ~ ca.8.10），不讲大纲外内容。
 * 卷种：伯努利方程、全微分方程、欧拉方程仅数一；可降阶的高阶方程为数一、数二；差分方程仅数三。
 * 内容为本项目自行编写，不摘录任何教材或辅导书原文；所有例题与小测答案均已用 sympy 复核。
 */

export const CALC_ODE_CHAPTER: Chapter = {
  id: 'ode',
  title: '常微分方程与差分方程',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'ode-first-order',
      title: '基本概念与一阶方程（可分离、齐次、一阶线性）',
      minutes: 16,
      goal: '分清阶、解、通解、特解；会认出并解三类基本一阶方程：可分离变量、齐次方程、一阶线性方程。',
      syllabus: ['ca.8.1', 'ca.8.2'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['可分离', '一阶线性', '一阶非齐次线性', '（齐次方程）'],
        quizKeyword: '微分方程',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '微分方程的基本概念（三卷通用）',
          body: `含有未知函数**导数**（或微分）的方程叫**微分方程**；未知函数是一元函数的，叫常微分方程。

- **阶**：方程中出现的最高阶导数的阶数。$y'' + xy' = \\sin x$ 是二阶。
- **解**：代入方程后使其恒成立的函数。
- **通解**：含有任意常数、且**相互独立的任意常数个数等于方程的阶数**的解。
- **特解**：通解中的常数取定值后得到的解，常由**初始条件**（如 $y(x_0)=y_0$）确定。
- **积分曲线**：一个解的图形；通解对应一族曲线。

求解微分方程，本质上就是“把导数消掉”——不断积分。`,
          callout: { tone: 'warn', text: '通解不一定包含全部解。例如 $y\'=y^2$ 的通解 $y=-\\dfrac{1}{x+C}$ 就不含 $y\\equiv 0$。题目只说“求通解”时按惯例写出含任意常数的那一族即可。' },
        },
        {
          kind: 'explain',
          id: 'separable',
          title: '可分离变量方程',
          body: `形如

$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = f(x)\\,g(y)$$

的方程。做法：把 $y$ 全挪到左边、$x$ 全挪到右边，两边各自积分：

$$\\int \\frac{\\mathrm{d}y}{g(y)} = \\int f(x)\\,\\mathrm{d}x + C \\qquad (g(y)\\ne 0)$$

判断技巧：右端能否写成“只含 $x$ 的因子 × 只含 $y$ 的因子”。例如 $e^{x-y} = e^x \\cdot e^{-y}$ 可以分离，$e^{x+y}$ 也可以，但 $\\sin(x+y)$ 不行。`,
          callout: { tone: 'tip', text: '积分出 $\\ln|y|$ 时，可以把 $\\pm e^{C}$ 合并写成新的常数 $C$，于是 $\\ln|y| = \\varphi(x) + C$ 直接写成 $y = Ce^{\\varphi(x)}$。' },
        },
        {
          kind: 'explain',
          id: 'homogeneous',
          title: '齐次方程：换元化为可分离',
          body: `形如

$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\varphi\\!\\left(\\frac{y}{x}\\right)$$

的方程叫**齐次方程**（右端只依赖于比值 $y/x$）。

令 $u = \\dfrac{y}{x}$，即 $y = ux$，则 $y' = u + xu'$，代入得

$$x\\frac{\\mathrm{d}u}{\\mathrm{d}x} = \\varphi(u) - u$$

这就是关于 $u, x$ 的可分离变量方程。解出 $u$ 后再换回 $y = ux$。

识别：把右端分子分母同除以 $x$ 的同一次幂，看能否只剩 $y/x$。例如 $\\dfrac{x+y}{x-y} = \\dfrac{1 + y/x}{1 - y/x}$。`,
        },
        {
          kind: 'explain',
          id: 'linear',
          title: '一阶线性方程与通解公式',
          body: `形如

$$y' + P(x)\\,y = Q(x)$$

的方程叫**一阶线性方程**（$y$ 和 $y'$ 都是一次的）。$Q\\equiv 0$ 时为齐次，否则为非齐次。

两边同乘 $e^{\\int P\\,\\mathrm{d}x}$，左边恰好变成 $\\big(y\\,e^{\\int P\\,\\mathrm{d}x}\\big)'$，积分得**通解公式**：

$$y = e^{-\\int P(x)\\,\\mathrm{d}x}\\left[\\int Q(x)\\,e^{\\int P(x)\\,\\mathrm{d}x}\\,\\mathrm{d}x + C\\right]$$

结构上：通解 = 对应齐次方程的通解 $Ce^{-\\int P\\,\\mathrm{d}x}$ + 非齐次的一个特解。`,
          callout: { tone: 'tip', text: '公式里的 $\\int P\\,\\mathrm{d}x$ 只取一个原函数，不加 $C$；整个公式只在方括号里加一个 $C$。有时把 $x$ 看成 $y$ 的函数，方程反而是关于 $x$ 的一阶线性方程。' },
        },
        {
          kind: 'example',
          id: 'ex-sep',
          title: '例题 · 可分离变量',
          problem: '求 $y\' = e^{x-y}$ 满足 $y(0) = \\ln 2$ 的特解。',
          steps: [
            '右端 $e^{x-y} = e^x\\cdot e^{-y}$，可以分离：$e^{y}\\,\\mathrm{d}y = e^{x}\\,\\mathrm{d}x$。',
            '两边积分：$e^{y} = e^{x} + C$。',
            '代入 $x=0,\\ y=\\ln 2$：$2 = 1 + C$，得 $C = 1$。',
            '所以 $e^y = e^x + 1$，取对数即得特解。',
          ],
          answer: '$y = \\ln(e^x + 1)$。',
        },
        {
          kind: 'example',
          id: 'ex-homog',
          title: '例题 · 齐次方程',
          problem: '求 $y\' = \\dfrac{y}{x} + \\dfrac{x}{y}$（$x>0$）满足 $y(1) = 2$ 的特解。',
          steps: [
            '右端只依赖 $y/x$，令 $y = ux$，则 $y\' = u + xu\'$。',
            '代入：$u + xu\' = u + \\dfrac{1}{u}$，即 $u\\,\\mathrm{d}u = \\dfrac{\\mathrm{d}x}{x}$。',
            '积分：$\\dfrac{u^2}{2} = \\ln x + C$，换回 $u = y/x$：$y^2 = x^2(2\\ln x + 2C)$。',
            '代入 $y(1)=2$：$4 = 2C$，于是 $y^2 = x^2(2\\ln x + 4)$；又 $y(1)>0$，取正根。',
          ],
          answer: '$y = x\\sqrt{2\\ln x + 4}$。',
        },
        {
          kind: 'example',
          id: 'ex-linear',
          title: '例题 · 一阶线性方程',
          problem: '求 $y\' + \\dfrac{1}{x}y = \\dfrac{\\sin x}{x}$（$x>0$）满足 $y(\\pi) = 1$ 的特解。',
          steps: [
            '$P(x) = \\dfrac1x$，$e^{\\int P\\,\\mathrm{d}x} = e^{\\ln x} = x$。',
            '两边乘 $x$：$xy\' + y = \\sin x$，即 $(xy)\' = \\sin x$。',
            '积分：$xy = -\\cos x + C$。',
            '代入 $y(\\pi)=1$：$\\pi = 1 + C$，$C = \\pi - 1$。',
          ],
          answer: '$y = \\dfrac{\\pi - 1 - \\cos x}{x}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-type',
          title: '小测 · 认方程类型',
          question: '方程 $y\' = \\dfrac{x + y}{x - y}$ 属于',
          options: ['可分离变量方程', '齐次方程', '一阶线性方程', '以上都不是'],
          answer: 1,
          explanation: '分子分母同除以 $x$：$y\' = \\dfrac{1 + y/x}{1 - y/x}$，右端只依赖 $y/x$，是齐次方程，令 $y = ux$ 求解。它既不能分离变量，$y$ 也不是一次出现在线性形式里。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-linear',
          title: '小测 · 一阶线性方程求值',
          question: '设 $y(x)$ 是 $y\' + y = e^{-x}$ 满足 $y(0) = 0$ 的解，则 $y(1) = $ ______',
          accept: ['1/e', 'e^{-1}', 'e^(-1)', 'e^-1', '\\frac{1}{e}', '1/e^1'],
          placeholder: '如 2/e',
          explanation: '两边乘 $e^{x}$：$(e^x y)\' = 1$，所以 $e^x y = x + C$，$y = (x + C)e^{-x}$。由 $y(0)=0$ 得 $C=0$，$y = xe^{-x}$，故 $y(1) = e^{-1}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '通解中独立任意常数的个数 = 方程的阶数；特解由初始条件定常数。',
            '可分离变量：$\\dfrac{\\mathrm{d}y}{g(y)} = f(x)\\,\\mathrm{d}x$，两边积分。',
            '齐次方程 $y\' = \\varphi(y/x)$：令 $y = ux$，化成可分离变量。',
            '一阶线性 $y\' + Py = Q$：乘 $e^{\\int P\\,\\mathrm{d}x}$ 凑成 $(y e^{\\int P\\,\\mathrm{d}x})\'$，或直接套通解公式。',
          ],
          body: `| 类型 | 标准形式 | 关键一步 |
| --- | --- | --- |
| 可分离变量 | $y' = f(x)g(y)$ | 分离后积分 |
| 齐次方程 | $y' = \\varphi(y/x)$ | $y = ux$ |
| 一阶线性 | $y' + P(x)y = Q(x)$ | 乘 $e^{\\int P\\,\\mathrm{d}x}$ |`,
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'ode-bernoulli-exact-reducible',
      title: '伯努利方程、全微分方程（数一）与可降阶方程（数一、数二）',
      minutes: 17,
      goal: '数一：会用换元解伯努利方程、会判定并求解全微分方程；数一、数二：掌握三类可降阶的高阶方程。',
      syllabus: ['ca.8.3', 'ca.8.4'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['伯努利', '全微分方程', '可降阶'],
        quizKeyword: '可降阶',
      },
      steps: [
        {
          kind: 'explain',
          id: 'bernoulli',
          title: '伯努利方程（仅数一）',
          body: `本课前半（伯努利、全微分方程）只考**数一**；后半（可降阶）考**数一、数二**，数三不考本课。

形如

$$y' + P(x)\\,y = Q(x)\\,y^{n} \\qquad (n \\ne 0, 1)$$

的方程叫**伯努利方程**。它比一阶线性方程右端多了一个 $y^n$。

做法：两边除以 $y^n$，令 $z = y^{1-n}$，则 $z' = (1-n)y^{-n}y'$，方程化为关于 $z$ 的**一阶线性方程**：

$$z' + (1-n)P(x)\\,z = (1-n)Q(x)$$

解出 $z$，再换回 $y$。`,
          callout: { tone: 'tip', text: '记换元只记一句：$z = y^{1-n}$。$n = 0$ 或 $1$ 时它本身就是线性方程，不必换元。' },
        },
        {
          kind: 'example',
          id: 'ex-bern',
          title: '例题 · 伯努利方程（数一）',
          problem: '求 $y\' + \\dfrac{1}{x}y = x\\,y^2$ 的通解。',
          steps: [
            '$n = 2$，令 $z = y^{1-2} = y^{-1}$，则 $z\' = -y^{-2}y\'$。',
            '原方程两边乘 $-y^{-2}$：$-y^{-2}y\' - \\dfrac{1}{x}y^{-1} = -x$，即 $z\' - \\dfrac{1}{x}z = -x$。',
            '乘积分因子 $e^{-\\ln x} = \\dfrac1x$：$\\left(\\dfrac{z}{x}\\right)\' = -1$，得 $\\dfrac{z}{x} = -x + C$。',
            '所以 $z = Cx - x^2$，再由 $y = 1/z$ 换回。',
          ],
          answer: '$y = \\dfrac{1}{Cx - x^2}$（另有解 $y \\equiv 0$）。',
        },
        {
          kind: 'explain',
          id: 'exact',
          title: '全微分方程（仅数一）',
          body: `方程 $P(x,y)\\,\\mathrm{d}x + Q(x,y)\\,\\mathrm{d}y = 0$，如果左端恰好是某个函数 $u(x,y)$ 的全微分，即 $\\mathrm{d}u = P\\,\\mathrm{d}x + Q\\,\\mathrm{d}y$，就叫**全微分方程**，通解为

$$u(x, y) = C$$

**判定**：在单连通区域内 $P, Q$ 有连续偏导数时，

$$\\frac{\\partial P}{\\partial y} = \\frac{\\partial Q}{\\partial x}$$

**求 $u$**：沿折线积分 $u = \\int_{x_0}^{x} P(x, y_0)\\,\\mathrm{d}x + \\int_{y_0}^{y} Q(x, y)\\,\\mathrm{d}y$；或者“分组凑微分”，把能看出的全微分逐项凑出来。`,
        },
        {
          kind: 'example',
          id: 'ex-exact',
          title: '例题 · 全微分方程（数一）',
          problem: '求 $(3x^2 + 2xy)\\,\\mathrm{d}x + (x^2 - 2y)\\,\\mathrm{d}y = 0$ 的通解。',
          steps: [
            '$P = 3x^2 + 2xy$，$Q = x^2 - 2y$，$\\dfrac{\\partial P}{\\partial y} = 2x = \\dfrac{\\partial Q}{\\partial x}$，是全微分方程。',
            '取起点 $(0,0)$ 走折线：$\\int_0^x 3x^2\\,\\mathrm{d}x + \\int_0^y (x^2 - 2y)\\,\\mathrm{d}y = x^3 + x^2y - y^2$。',
            '也可以凑：$3x^2\\,\\mathrm{d}x = \\mathrm{d}(x^3)$，$2xy\\,\\mathrm{d}x + x^2\\,\\mathrm{d}y = \\mathrm{d}(x^2y)$，$-2y\\,\\mathrm{d}y = \\mathrm{d}(-y^2)$。',
            '验算：$u_x = 3x^2 + 2xy = P$，$u_y = x^2 - 2y = Q$。',
          ],
          answer: '$x^3 + x^2y - y^2 = C$。',
        },
        {
          kind: 'explain',
          id: 'reducible',
          title: '可降阶的高阶方程（数一、数二）',
          body: `三种类型，思路都是“降一阶再说”：

1. **$y^{(n)} = f(x)$**：连续积分 $n$ 次，每次加一个常数。
2. **$y'' = f(x, y')$**（不显含 $y$）：令 $y' = p(x)$，则 $y'' = p'$，化为 $p' = f(x, p)$。
3. **$y'' = f(y, y')$**（不显含 $x$）：令 $y' = p(y)$，则
$$y'' = \\frac{\\mathrm{d}p}{\\mathrm{d}x} = \\frac{\\mathrm{d}p}{\\mathrm{d}y}\\cdot\\frac{\\mathrm{d}y}{\\mathrm{d}x} = p\\,\\frac{\\mathrm{d}p}{\\mathrm{d}y}$$
化为以 $y$ 为自变量的一阶方程 $p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y} = f(y, p)$。`,
          callout: { tone: 'warn', text: '第 3 类最容易写错成 $y\'\' = \\dfrac{\\mathrm{d}p}{\\mathrm{d}x}$ 后继续把 $p$ 当 $x$ 的函数。有初始条件时，最好**每降一阶就代入一次**定常数，计算量小很多。' },
        },
        {
          kind: 'example',
          id: 'ex-red-x',
          title: '例题 · 不显含 y 的方程',
          problem: '求 $(1 + x^2)y\'\' = 2xy\'$ 满足 $y(0) = 1,\\ y\'(0) = 3$ 的特解。',
          steps: [
            '不显含 $y$，令 $y\' = p$，则 $(1+x^2)p\' = 2xp$，分离变量：$\\dfrac{\\mathrm{d}p}{p} = \\dfrac{2x}{1+x^2}\\mathrm{d}x$。',
            '积分：$p = C_1(1 + x^2)$。代入 $y\'(0) = 3$：$C_1 = 3$。',
            '于是 $y\' = 3 + 3x^2$，再积分：$y = 3x + x^3 + C_2$。',
            '代入 $y(0) = 1$：$C_2 = 1$。',
          ],
          answer: '$y = x^3 + 3x + 1$。',
        },
        {
          kind: 'example',
          id: 'ex-red-y',
          title: '例题 · 不显含 x 的方程',
          problem: '求 $y\'\' = 2yy\'$ 满足 $y(0) = 1,\\ y\'(0) = 2$ 的特解。',
          steps: [
            '不显含 $x$，令 $y\' = p(y)$，$y\'\' = p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y}$，方程变为 $p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y} = 2yp$。',
            '由初始条件 $p \\ne 0$，约去 $p$：$\\dfrac{\\mathrm{d}p}{\\mathrm{d}y} = 2y$，得 $p = y^2 + C_1$。',
            '$y = 1$ 时 $p = 2$：$C_1 = 1$，所以 $y\' = 1 + y^2$。',
            '分离变量：$\\arctan y = x + C_2$，由 $y(0)=1$ 得 $C_2 = \\dfrac{\\pi}{4}$。',
          ],
          answer: '$y = \\tan\\left(x + \\dfrac{\\pi}{4}\\right)$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-reduce',
          title: '小测 · 选对换元',
          question: '解方程 $yy\'\' - (y\')^2 = 0$，应该',
          options: [
            '令 $y\' = p(x)$，$y\'\' = p\'(x)$',
            '令 $y\' = p(y)$，$y\'\' = p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y}$',
            '令 $u = \\dfrac{y}{x}$',
            '令 $z = y^{-1}$ 化为一阶线性方程',
          ],
          answer: 1,
          explanation: '方程里没有出现自变量 $x$，属于 $y\'\' = f(y, y\')$ 型，令 $y\' = p(y)$，$y\'\' = p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y}$。代入得 $yp\\dfrac{\\mathrm{d}p}{\\mathrm{d}y} = p^2$，可解出 $y = C_2e^{C_1x}$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-bern',
          title: '小测 · 伯努利方程的换元（数一）',
          question: '把伯努利方程 $y\' + y = y^3$ 化为一阶线性方程，应令 $z = $ ______',
          accept: ['y^{-2}', 'y^(-2)', 'y^-2', '1/y^2', '1/y^{2}', '\\frac{1}{y^2}'],
          placeholder: '如 y^{-1}',
          explanation: '$n = 3$，$z = y^{1-n} = y^{-2}$。此时 $z\' = -2y^{-3}y\'$，方程化为 $z\' - 2z = -2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '伯努利（数一）：$y\' + Py = Qy^n$，令 $z = y^{1-n}$ 化为一阶线性方程。',
            '全微分方程（数一）：$P_y = Q_x$ 时，求出 $u(x,y)$，通解为 $u(x,y) = C$。',
            '可降阶（数一、数二）：$y^{(n)} = f(x)$ 逐次积分；缺 $y$ 令 $y\' = p(x)$；缺 $x$ 令 $y\' = p(y)$，$y\'\' = p\\dfrac{\\mathrm{d}p}{\\mathrm{d}y}$。',
            '有初始条件时边降阶边定常数，省力又不容易错。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'ode-linear-structure',
      title: '线性方程解的结构与常系数齐次方程',
      minutes: 16,
      goal: '掌握线性方程解的叠加与结构定理；会用特征方程写出二阶及高阶常系数齐次线性方程的通解。',
      syllabus: ['ca.8.5', 'ca.8.6'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['解的结构', '常系数齐次', '常系数线性齐次', '二阶常系数齐次'],
        quizKeyword: '齐次线性微分方程',
      },
      steps: [
        {
          kind: 'explain',
          id: 'structure',
          title: '线性方程解的结构',
          body: `以二阶为例（高阶同理）。设

$$y'' + P(x)y' + Q(x)y = f(x) \\quad (1), \\qquad y'' + P(x)y' + Q(x)y = 0 \\quad (2)$$

1. **叠加**：$y_1, y_2$ 是 (2) 的解，则 $C_1y_1 + C_2y_2$ 也是 (2) 的解。
2. **齐次通解**：$y_1, y_2$ 是 (2) 的两个**线性无关**的解（$y_1/y_2$ 不是常数），则 $C_1y_1 + C_2y_2$ 是 (2) 的通解。
3. **非齐次通解** = (2) 的通解 + (1) 的一个特解 $y^*$。
4. **差是齐次解**：(1) 的两个解之差是 (2) 的解。
5. **右端叠加**：$y_1^*, y_2^*$ 分别是右端为 $f_1, f_2$ 的特解，则 $y_1^* + y_2^*$ 是右端为 $f_1 + f_2$ 的特解。`,
          callout: { tone: 'warn', text: '(1) 的解的线性组合 $C_1y_1 + C_2y_2$：当 $C_1 + C_2 = 1$ 时仍是 (1) 的解；当 $C_1 + C_2 = 0$ 时是 (2) 的解。选择题最爱考这一点。' },
        },
        {
          kind: 'explain',
          id: 'char',
          title: '二阶常系数齐次：特征方程',
          body: `对 $y'' + py' + qy = 0$（$p, q$ 为常数），试 $y = e^{rx}$，得**特征方程**

$$r^2 + pr + q = 0$$

按根的情况写通解：

| 特征根 | 通解 |
| --- | --- |
| 两个不等实根 $r_1 \\ne r_2$ | $y = C_1e^{r_1x} + C_2e^{r_2x}$ |
| 二重根 $r_1 = r_2 = r$ | $y = (C_1 + C_2x)e^{rx}$ |
| 共轭复根 $\\alpha \\pm i\\beta$ | $y = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$ |

反过来，已知通解（或几个解），也能反推出特征根，进而写出方程。`,
        },
        {
          kind: 'explain',
          id: 'higher',
          title: '高于二阶的常系数齐次方程',
          body: `$y^{(n)} + p_1y^{(n-1)} + \\cdots + p_ny = 0$ 的特征方程为 $r^n + p_1r^{n-1} + \\cdots + p_n = 0$，每个根贡献通解中的若干项：

- 单实根 $r$：$Ce^{rx}$；
- $k$ 重实根 $r$：$(C_1 + C_2x + \\cdots + C_kx^{k-1})e^{rx}$；
- 一对单复根 $\\alpha \\pm i\\beta$：$e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$；
- 一对 $k$ 重复根：上式两个系数都换成 $k-1$ 次多项式。

总项数（任意常数个数）恰好等于阶数 $n$，可以用来自检。`,
        },
        {
          kind: 'example',
          id: 'ex-char',
          title: '例题 · 二阶常系数齐次',
          problem: '求 $y\'\' - 2y\' - 3y = 0$ 满足 $y(0) = 0,\\ y\'(0) = 4$ 的特解。',
          steps: [
            '特征方程 $r^2 - 2r - 3 = 0$，即 $(r-3)(r+1) = 0$，$r_1 = 3,\\ r_2 = -1$。',
            '通解 $y = C_1e^{3x} + C_2e^{-x}$。',
            '由 $y(0)=0$：$C_1 + C_2 = 0$；由 $y\'(0)=4$：$3C_1 - C_2 = 4$。',
            '解得 $C_1 = 1,\\ C_2 = -1$。',
          ],
          answer: '$y = e^{3x} - e^{-x}$。',
        },
        {
          kind: 'example',
          id: 'ex-structure',
          title: '例题 · 由三个特解反推方程',
          problem: '已知 $y_1 = x,\\ y_2 = x + e^x,\\ y_3 = 1 + x + e^x$ 是某个二阶常系数非齐次线性方程的三个解，求其通解及该方程。',
          steps: [
            '两解之差是齐次解：$y_2 - y_1 = e^x$，$y_3 - y_2 = 1$，二者线性无关。',
            '齐次通解为 $C_1 + C_2e^x$，于是方程通解 $y = C_1 + C_2e^x + x$。',
            '齐次解 $1 = e^{0x}$ 与 $e^{x}$ 说明特征根是 $0, 1$，特征方程 $r(r-1) = 0$，左端为 $y\'\' - y\'$。',
            '把特解 $y_1 = x$ 代入：$0 - 1 = f(x)$，所以 $f(x) = -1$。',
          ],
          answer: '通解 $y = C_1 + C_2e^x + x$，方程为 $y\'\' - y\' = -1$。',
        },
        {
          kind: 'example',
          id: 'ex-third',
          title: '例题 · 三阶常系数齐次',
          problem: '求 $y\'\'\' - y\'\' + y\' - y = 0$ 的通解。',
          steps: [
            '特征方程 $r^3 - r^2 + r - 1 = 0$，分组因式分解：$r^2(r-1) + (r-1) = (r-1)(r^2+1) = 0$。',
            '特征根 $r_1 = 1$，$r_{2,3} = \\pm i$（$\\alpha = 0,\\ \\beta = 1$）。',
            '$r=1$ 贡献 $C_1e^x$；$\\pm i$ 贡献 $C_2\\cos x + C_3\\sin x$。三个常数，与阶数相符。',
          ],
          answer: '$y = C_1e^x + C_2\\cos x + C_3\\sin x$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-struct',
          title: '小测 · 解的结构',
          question: '$y_1, y_2$ 是 $y\'\' + P(x)y\' + Q(x)y = f(x)$（$f \\not\\equiv 0$）的两个不同的解，下列一定是对应齐次方程的解的是',
          options: ['$y_1 + y_2$', '$y_1 - y_2$', '$\\dfrac{y_1 + y_2}{2}$', '$2y_1 - y_2$'],
          answer: 1,
          explanation: '组合系数之和为 $0$ 时是齐次方程的解：$y_1 - y_2$ 的系数和 $1 + (-1) = 0$。$\\frac{y_1+y_2}{2}$ 与 $2y_1 - y_2$ 系数和为 $1$，是非齐次方程的解；$y_1 + y_2$ 系数和为 $2$，两者都不是。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-double',
          title: '小测 · 二重根',
          question: '设 $y(x)$ 满足 $y\'\' - 4y\' + 4y = 0$，$y(0) = 1$，$y\'(0) = 0$，则 $y(1) = $ ______',
          accept: ['-e^2', '-e^{2}', '-e^(2)', '-1e^2'],
          placeholder: '如 2e^3',
          explanation: '特征根 $r = 2$（二重），$y = (C_1 + C_2x)e^{2x}$。$y(0) = C_1 = 1$；$y\'(0) = C_2 + 2C_1 = 0$，$C_2 = -2$。所以 $y = (1 - 2x)e^{2x}$，$y(1) = -e^2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '线性齐次方程的解可叠加；两个线性无关解的组合就是二阶齐次通解。',
            '非齐次通解 = 齐次通解 + 一个特解；非齐次两解之差是齐次解。',
            '特征方程 $r^2 + pr + q = 0$：不等实根、二重根、共轭复根三种写法要背熟。',
            '高阶：$k$ 重根乘 $1, x, \\dots, x^{k-1}$；常数个数等于阶数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'ode-nonhomog-euler',
      title: '常系数非齐次方程、欧拉方程（数一）与简单应用',
      minutes: 18,
      goal: '会按自由项类型设二阶常系数非齐次方程的特解；数一会解欧拉方程；能从几何、物理等条件列出微分方程。',
      syllabus: ['ca.8.7', 'ca.8.8', 'ca.8.9'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['二阶常系数非齐次', '常系数非齐次', '特解形式', '二阶常系数线性', '欧拉方程', '微分方程的应用', '微分方程的几何应用'],
        quizKeyword: '非齐次线性微分方程',
      },
      steps: [
        {
          kind: 'explain',
          id: 'type1',
          title: '自由项 $e^{\\lambda x}P_m(x)$',
          body: `解 $y'' + py' + qy = f(x)$：先求齐次通解，再设一个特解 $y^*$，代入定系数。

当 $f(x) = e^{\\lambda x}P_m(x)$（$P_m$ 是 $m$ 次多项式，纯多项式时 $\\lambda = 0$，纯指数时 $m = 0$），设

$$y^* = x^k\\,Q_m(x)\\,e^{\\lambda x}$$

其中 $Q_m$ 是待定的 $m$ 次多项式（**系数要写全**），

$$k = \\begin{cases} 0, & \\lambda \\text{ 不是特征根} \\\\ 1, & \\lambda \\text{ 是单根} \\\\ 2, & \\lambda \\text{ 是二重根} \\end{cases}$$`,
          callout: { tone: 'tip', text: '代入时可以令 $y^* = u(x)e^{\\lambda x}$，化为 $u\'\' + (2\\lambda + p)u\' + (\\lambda^2 + p\\lambda + q)u = P_m(x)$，比硬算导数省事。' },
        },
        {
          kind: 'explain',
          id: 'type2',
          title: '自由项含正弦、余弦',
          body: `当 $f(x) = e^{\\alpha x}\\big[P_l(x)\\cos\\beta x + P_n(x)\\sin\\beta x\\big]$ 时，设

$$y^* = x^k e^{\\alpha x}\\big[R_m(x)\\cos\\beta x + S_m(x)\\sin\\beta x\\big],\\quad m = \\max\\{l, n\\}$$

$k = 0$ 或 $1$，看 $\\alpha + i\\beta$ **是不是特征根**。

要点：

- 即使 $f$ 里只有 $\\cos$，特解里 $\\cos$、$\\sin$ 两项**都要设**；
- 自由项是几类之和时，分别求特解再相加（右端叠加原理）。`,
        },
        {
          kind: 'example',
          id: 'ex-poly-exp',
          title: '例题 · 多项式乘指数',
          problem: '求 $y\'\' - 3y\' + 2y = xe^{2x}$ 的通解。',
          steps: [
            '特征方程 $r^2 - 3r + 2 = 0$，$r_1 = 1,\\ r_2 = 2$；齐次通解 $C_1e^x + C_2e^{2x}$。',
            '$\\lambda = 2$ 是单根，$k = 1$；$P_m = x$ 是一次，设 $y^* = x(ax + b)e^{2x}$。',
            '令 $y^* = ue^{2x}$，$u = ax^2 + bx$，代入化为 $u\'\' + u\' = x$，即 $2a + 2ax + b = x$。',
            '比较系数：$2a = 1,\\ 2a + b = 0$，得 $a = \\dfrac12,\\ b = -1$，$y^* = \\left(\\dfrac{x^2}{2} - x\\right)e^{2x}$。',
          ],
          answer: '$y = C_1e^x + C_2e^{2x} + \\left(\\dfrac{x^2}{2} - x\\right)e^{2x}$。',
        },
        {
          kind: 'example',
          id: 'ex-trig',
          title: '例题 · 自由项为余弦',
          problem: '求 $y\'\' + y = 2\\cos x$ 的通解。',
          steps: [
            '特征根 $\\pm i$，齐次通解 $C_1\\cos x + C_2\\sin x$。',
            '$\\alpha + i\\beta = i$ 是特征根，$k = 1$，设 $y^* = x(a\\cos x + b\\sin x)$。',
            '代入：$y^{*\\prime\\prime} + y^* = -2a\\sin x + 2b\\cos x = 2\\cos x$，得 $a = 0,\\ b = 1$。',
            '所以 $y^* = x\\sin x$。',
          ],
          answer: '$y = C_1\\cos x + C_2\\sin x + x\\sin x$。',
        },
        {
          kind: 'explain',
          id: 'euler',
          title: '欧拉方程（仅数一）',
          body: `本步只考**数一**。形如

$$x^2y'' + p\\,xy' + q\\,y = f(x)$$

的方程叫（二阶）**欧拉方程**：每一项中 $x$ 的次数与导数阶数相同。

做法：令 $x = e^t$（$x>0$），记 $D = \\dfrac{\\mathrm{d}}{\\mathrm{d}t}$，则

$$xy' = Dy, \\qquad x^2y'' = D(D-1)y$$

方程化为关于 $t$ 的**常系数**线性方程 $[D(D-1) + pD + q]\\,y = f(e^t)$，按前面的方法解，最后把 $t = \\ln x$ 换回。`,
        },
        {
          kind: 'example',
          id: 'ex-euler',
          title: '例题 · 欧拉方程（数一）',
          problem: '求 $x^2y\'\' - 2xy\' + 2y = 2x^3$（$x>0$）的通解。',
          steps: [
            '令 $x = e^t$：$D(D-1)y - 2Dy + 2y = 2e^{3t}$，即 $y_{tt} - 3y_t + 2y = 2e^{3t}$。',
            '特征根 $1, 2$，齐次通解 $C_1e^t + C_2e^{2t}$。',
            '$3$ 不是特征根，设 $y^* = Ae^{3t}$：$(9 - 9 + 2)A = 2$，$A = 1$。',
            '换回 $e^t = x$：$y = C_1x + C_2x^2 + x^3$。',
          ],
          answer: '$y = C_1x + C_2x^2 + x^3$。',
        },
        {
          kind: 'example',
          id: 'ex-app',
          title: '例题 · 几何应用',
          problem: '曲线 $y = y(x)$（$x>0$）过点 $(1, 1)$，其上任一点处切线在 $y$ 轴上的截距等于该点的横坐标，求此曲线。',
          steps: [
            '点 $(x, y)$ 处切线 $Y - y = y\'(X - x)$，令 $X = 0$ 得截距 $y - xy\'$。',
            '列方程：$y - xy\' = x$，即 $y\' - \\dfrac{1}{x}y = -1$（一阶线性）。',
            '乘 $\\dfrac1x$：$\\left(\\dfrac{y}{x}\\right)\' = -\\dfrac1x$，得 $\\dfrac{y}{x} = -\\ln x + C$。',
            '代入 $(1,1)$：$C = 1$。',
          ],
          answer: '$y = x(1 - \\ln x)$。应用题的关键是把文字条件翻译成含 $y\'$ 的等式，再按类型求解。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-form',
          title: '小测 · 设特解形式',
          question: '方程 $y\'\' - 2y\' + y = e^x$ 的特解应设为',
          options: ['$Ae^x$', '$Axe^x$', '$Ax^2e^x$', '$(Ax + B)e^x$'],
          answer: 2,
          explanation: '特征方程 $(r-1)^2 = 0$，$r = 1$ 是二重根；$\\lambda = 1$ 是二重特征根，$k = 2$，设 $y^* = Ax^2e^x$。代入可得 $A = \\dfrac12$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-poly',
          title: '小测 · 多项式自由项',
          question: '方程 $y\'\' + y\' = 2x$ 有一个形如 $y^* = x(ax + b)$ 的特解，则 $y^* = $ ______',
          accept: ['x^2-2x', '-2x+x^2', 'x(x-2)', 'x^{2}-2x', 'x*(x-2)'],
          placeholder: '如 x^2+x',
          explanation: '特征根 $0, -1$，$\\lambda = 0$ 是单根，所以多乘一个 $x$。$y^{*\\prime} = 2ax + b$，$y^{*\\prime\\prime} = 2a$，代入：$2ax + 2a + b = 2x$，得 $a = 1,\\ b = -2$，$y^* = x^2 - 2x$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '$f = e^{\\lambda x}P_m(x)$：设 $y^* = x^kQ_m(x)e^{\\lambda x}$，$k$ 是 $\\lambda$ 作为特征根的重数（0、1、2）。',
            '$f$ 含 $\\cos\\beta x$、$\\sin\\beta x$：$\\cos$、$\\sin$ 都要设，$k$ 看 $\\alpha + i\\beta$ 是否为特征根。',
            '欧拉方程（数一）：$x = e^t$，$xy\' = Dy$，$x^2y\'\' = D(D-1)y$，化为常系数方程。',
            '应用题：先把几何或物理条件翻译成微分方程，再找初始条件定常数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'ode-difference',
      title: '一阶常系数线性差分方程（数三）',
      minutes: 13,
      goal: '数三：理解差分与差分方程的概念，会求一阶常系数线性差分方程的通解与特解。',
      syllabus: ['ca.8.10'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['差分'],
        quizKeyword: '差分方程',
      },
      steps: [
        {
          kind: 'explain',
          id: 'diff',
          title: '差分与差分方程（仅数三）',
          body: `本课只考**数三**。

把函数 $y_t = y(t)$ 只在 $t = 0, 1, 2, \\dots$ 上取值，相邻两项之差叫**一阶差分**：

$$\\Delta y_t = y_{t+1} - y_t$$

再做一次差分得**二阶差分**：$\\Delta^2 y_t = y_{t+2} - 2y_{t+1} + y_t$。

含有未知函数差分（或不同时刻取值 $y_t, y_{t+1}, \\dots$）的方程叫**差分方程**；其中**最大下标与最小下标之差**就是它的阶。例如 $y_{t+3} - y_{t+1} = 1$ 是二阶的。

差分的性质很像导数：$\\Delta(Cy_t) = C\\Delta y_t$，$\\Delta(y_t + z_t) = \\Delta y_t + \\Delta z_t$。`,
        },
        {
          kind: 'explain',
          id: 'homog',
          title: '一阶常系数线性差分方程',
          body: `标准形式：

$$y_{t+1} + a\\,y_t = f(t) \\qquad (a \\ne 0 \\text{ 为常数})$$

**齐次**（$f \\equiv 0$）：$y_{t+1} = -a\\,y_t$，是公比为 $-a$ 的等比数列，通解

$$Y_t = C(-a)^t$$

**非齐次**：和微分方程一样，

$$y_t = C(-a)^t + y_t^*$$

其中 $y_t^*$ 是非齐次方程的一个特解。`,
        },
        {
          kind: 'explain',
          id: 'particular',
          title: '特解怎么设',
          body: `| 自由项 $f(t)$ | 条件 | 特解形式 |
| --- | --- | --- |
| $P_m(t)$（$m$ 次多项式） | $a \\ne -1$ | $Q_m(t)$ |
| | $a = -1$ | $t\\,Q_m(t)$ |
| $b^t P_m(t)$ | $b \\ne -a$ | $b^t Q_m(t)$ |
| | $b = -a$ | $t\\,b^t Q_m(t)$ |

$Q_m$ 是待定的 $m$ 次多项式。规律和微分方程一样：**和齐次解“撞车”时就多乘一个 $t$**——齐次解是 $(-a)^t$，多项式相当于 $b = 1$，所以 $a = -1$ 时要乘 $t$。`,
          callout: { tone: 'tip', text: '代入时只需把 $y_{t+1}^*$ 中的 $t$ 换成 $t+1$，再比较两边同类项系数。' },
        },
        {
          kind: 'example',
          id: 'ex-const',
          title: '例题 · 常数自由项',
          problem: '求 $y_{t+1} - 2y_t = 3$ 满足 $y_0 = 1$ 的解。',
          steps: [
            '$a = -2$，齐次通解 $C\\cdot 2^t$。',
            '$f = 3$ 是零次多项式，$a \\ne -1$，设 $y_t^* = A$：$A - 2A = 3$，$A = -3$。',
            '通解 $y_t = C\\cdot 2^t - 3$；由 $y_0 = 1$：$C - 3 = 1$，$C = 4$。',
          ],
          answer: '$y_t = 4\\cdot 2^t - 3$。',
        },
        {
          kind: 'example',
          id: 'ex-poly',
          title: '例题 · 需要多乘 t 的情形',
          problem: '求 $y_{t+1} - y_t = t$ 的通解。',
          steps: [
            '$a = -1$，齐次通解 $C\\cdot 1^t = C$。',
            '$f = t$ 是一次多项式且 $a = -1$，设 $y_t^* = t(At + B)$。',
            '$y_{t+1}^* - y_t^* = A(t+1)^2 + B(t+1) - At^2 - Bt = 2At + A + B = t$。',
            '比较系数：$2A = 1,\\ A + B = 0$，$A = \\dfrac12,\\ B = -\\dfrac12$。',
          ],
          answer: '$y_t = C + \\dfrac{t(t-1)}{2}$。',
        },
        {
          kind: 'example',
          id: 'ex-exp',
          title: '例题 · 指数自由项',
          problem: '求 $y_{t+1} + y_t = 2^t$ 的通解。',
          steps: [
            '$a = 1$，齐次通解 $C(-1)^t$。',
            '$f = 2^t$，$b = 2 \\ne -a = -1$，设 $y_t^* = A\\cdot 2^t$。',
            '代入：$2A\\cdot 2^t + A\\cdot 2^t = 2^t$，$A = \\dfrac13$。',
          ],
          answer: '$y_t = C(-1)^t + \\dfrac{2^t}{3}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-form',
          title: '小测 · 设特解',
          question: '差分方程 $y_{t+1} - 3y_t = 3^t$ 的特解应设为',
          options: ['$A\\cdot 3^t$', '$At\\cdot 3^t$', '$At^2\\cdot 3^t$', '$(At + B)\\cdot 3^t$'],
          answer: 1,
          explanation: '$a = -3$，齐次解是 $C\\cdot 3^t$；自由项 $b = 3 = -a$，与齐次解撞车，设 $y_t^* = At\\cdot 3^t$。代入：$3A(t+1)3^t - 3At\\cdot 3^t = 3A\\cdot 3^t = 3^t$，$A = \\dfrac13$，即 $y_t^* = t\\cdot 3^{t-1}$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-value',
          title: '小测 · 齐次差分方程求值',
          question: '$y_{t+1} - 2y_t = 0$，$y_0 = 3$，则 $y_3 = $ ______',
          accept: ['24'],
          placeholder: '填一个数',
          explanation: '通解 $y_t = C\\cdot 2^t$，由 $y_0 = 3$ 得 $C = 3$，$y_3 = 3\\cdot 2^3 = 24$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '$\\Delta y_t = y_{t+1} - y_t$；差分方程的阶 = 最大下标 − 最小下标。',
            '$y_{t+1} + ay_t = f(t)$ 的齐次通解是 $C(-a)^t$；非齐次通解 = 齐次通解 + 特解。',
            '特解按自由项设：多项式设同次多项式，$b^tP_m(t)$ 设 $b^tQ_m(t)$；与齐次解撞车（$a = -1$ 或 $b = -a$）时多乘 $t$。',
          ],
        },
      ],
    },
  ],
}
