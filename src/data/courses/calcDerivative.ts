import type { Chapter } from './schema'

/**
 * 高等数学 · 一元函数微分学（6 课时）
 * 对应考研数学大纲「一元函数微分学」全部 7 个考点（ca.2.1 ~ ca.2.7）：
 *   ca.2.3 参数方程求导、ca.2.7 弧微分与曲率 只考数一、数二，课内已注明。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文；例题与小测答案均已用 sympy 验证。
 */

const MATH = { domain: 'math', subject: '高等数学' } as const

export const CALC_DERIVATIVE_CHAPTER: Chapter = {
  id: 'derivative',
  title: '一元函数微分学',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'deriv-concept',
      title: '导数与微分的概念',
      minutes: 16,
      goal: '吃透导数的定义式，分清可导、可微与连续，会写切线法线，会判断分段函数在分段点处的可导性。',
      syllabus: ['ca.2.1'],
      examLink: {
        ...MATH,
        chapterAny: ['导数的定义', '导数定义', '导数与微分的概念', '导数概念与几何意义', '分段函数求导', '分段函数可导', '可导性'],
        quizKeyword: '导数的定义',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '导数就是增量比的极限',
          body: `设 $f(x)$ 在 $x_0$ 的某邻域内有定义。若极限

$$f'(x_0)=\\lim_{\\Delta x\\to 0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}$$

存在，就说 $f$ 在 $x_0$ **可导**，这个极限叫导数。

- 只让 $\\Delta x\\to 0^-$ 或 $\\Delta x\\to 0^+$，得到**左导数** $f'_-(x_0)$、**右导数** $f'_+(x_0)$；
- $f'(x_0)$ 存在 $\\iff$ 左、右导数都存在且相等。

**物理意义**：位移 $s(t)$ 对时间的导数是瞬时速度；一般地，导数是变化率。`,
          callout: {
            tone: 'warn',
            text: '定义式的结构是「同一点出发、增量趋于 0、分母就是那个增量」。像 $\\frac{f(x_0+h)-f(x_0-h)}{2h}$ 这种两边对称的式子，极限存在也推不出可导，例如 $|x|$ 在 $0$ 处。',
          },
        },
        {
          kind: 'explain',
          id: 'diff-geo',
          title: '微分与几何意义',
          body: `若增量可以写成 $\\Delta y=A\\Delta x+o(\\Delta x)$（$A$ 与 $\\Delta x$ 无关），就说 $f$ 在 $x_0$ **可微**，$\\mathrm{d}y=A\\Delta x$ 是 $\\Delta y$ 的线性主部。

- 一元函数：**可微 $\\iff$ 可导**，且 $A=f'(x_0)$，所以 $\\mathrm{d}y=f'(x_0)\\,\\mathrm{d}x$。
- **几何意义**：$f'(x_0)$ 是曲线在点 $(x_0,f(x_0))$ 处切线的斜率；$\\mathrm{d}y$ 是沿切线走的纵向增量，$\\Delta y$ 是沿曲线走的纵向增量。

切线与法线：

$$y-y_0=f'(x_0)(x-x_0),\\qquad y-y_0=-\\frac{1}{f'(x_0)}(x-x_0)\\ \\ (f'(x_0)\\ne 0)$$

若 $f'(x_0)=0$，切线是水平线 $y=y_0$，法线是竖直线 $x=x_0$。`,
        },
        {
          kind: 'explain',
          id: 'cont',
          title: '可导与连续',
          body: `**可导必连续**：$f(x_0+\\Delta x)-f(x_0)=\\frac{\\Delta y}{\\Delta x}\\cdot\\Delta x\\to f'(x_0)\\cdot 0=0$。

**连续不一定可导**：$f(x)=|x|$ 在 $0$ 处连续，但 $f'_-(0)=-1$，$f'_+(0)=1$，图形在原点有个「尖」。

所以判断可导性，第一步先看连续：在某点不连续，就一定不可导。`,
          callout: {
            tone: 'tip',
            text: '分段函数在**分段点**处的导数，一律回到定义（或分别求左、右导数）；不能先对两段分别求导再代入分段点。',
          },
        },
        {
          kind: 'example',
          id: 'ex-osc',
          title: '例题 · 分段点必须用定义',
          problem: '设 $f(x)=x^2\\sin\\frac1x\\ (x\\ne0)$，$f(0)=0$。求 $f\'(0)$，并判断 $f\'(x)$ 在 $x=0$ 处是否连续。',
          steps: [
            '分段点用定义：$f\'(0)=\\lim_{x\\to0}\\frac{x^2\\sin\\frac1x-0}{x}=\\lim_{x\\to0}x\\sin\\frac1x=0$（无穷小乘有界量）。',
            '$x\\ne0$ 时按公式求导：$f\'(x)=2x\\sin\\frac1x-\\cos\\frac1x$。',
            '$x\\to0$ 时 $2x\\sin\\frac1x\\to0$，而 $\\cos\\frac1x$ 在 $-1$ 与 $1$ 之间来回振荡，没有极限，所以 $\\lim_{x\\to0}f\'(x)$ 不存在。',
            '结论：$f$ 在 $0$ 处可导，但导函数在 $0$ 处不连续。若偷懒把 $x=0$ 代进 $f\'(x)$ 的表达式，会得出「不可导」的错误结论。',
          ],
          answer: '$f\'(0)=0$；$f\'(x)$ 在 $x=0$ 处不连续（$\\lim_{x\\to0}f\'(x)$ 不存在）。',
        },
        {
          kind: 'example',
          id: 'ex-piece',
          title: '例题 · 让分段函数可导',
          problem: '设 $f(x)=\\begin{cases}x^2+1,&x\\le1\\\\ ax+b,&x>1\\end{cases}$ 在 $x=1$ 处可导，求 $a,b$。',
          steps: [
            '可导必连续：$f(1)=2$，右极限 $\\lim_{x\\to1^+}(ax+b)=a+b$，所以 $a+b=2$。',
            '左导数：$f\'_-(1)=\\lim_{x\\to1^-}\\frac{(x^2+1)-2}{x-1}=\\lim_{x\\to1^-}(x+1)=2$。',
            '右导数：$f\'_+(1)=\\lim_{x\\to1^+}\\frac{(ax+b)-2}{x-1}=\\lim_{x\\to1^+}\\frac{a(x-1)}{x-1}=a$（用到了 $a+b=2$）。',
            '左右导数相等：$a=2$，从而 $b=0$。',
          ],
          answer: '$a=2,\\ b=0$。',
        },
        {
          kind: 'example',
          id: 'ex-tangent',
          title: '例题 · 切线与法线',
          problem: '求曲线 $y=x^3-2x$ 在点 $(1,-1)$ 处的切线方程和法线方程。',
          steps: [
            '$y\'=3x^2-2$，所以切线斜率 $k=y\'(1)=1$。',
            '切线：$y-(-1)=1\\cdot(x-1)$，即 $y=x-2$。',
            '法线斜率为 $-\\frac1k=-1$：$y+1=-(x-1)$，即 $y=-x$。',
          ],
          answer: '切线 $y=x-2$，法线 $y=-x$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-iff',
          title: '小测 · 可导的充要条件',
          question: '设 $f(0)=0$，则 $f(x)$ 在 $x=0$ 处可导的**充要条件**是',
          options: [
            '$\\lim_{h\\to0}\\frac{f(h^2)}{h^2}$ 存在',
            '$\\lim_{h\\to0}\\frac{f(h^3)}{h^3}$ 存在',
            '$\\lim_{h\\to0}\\frac{f(h)-f(-h)}{2h}$ 存在',
            '$\\lim_{h\\to0}\\frac{f(2h)-f(h)}{h}$ 存在',
          ],
          answer: 1,
          explanation:
            'A：$h^2\\ge0$，只能得到右导数。B：令 $u=h^3$，$h\\to0$ 时 $u$ 从两侧趋于 $0$ 且 $u\\ne0$，这正是 $\\lim_{u\\to0}\\frac{f(u)-f(0)}{u}$，与可导等价。C：对称差商，$|x|$ 是反例。D：式子里没有 $f(0)$，若 $f(x)=1\\ (x\\ne0)$、$f(0)=0$，极限为 $0$ 但 $f$ 在 $0$ 处都不连续。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-limit',
          title: '小测 · 凑出定义式',
          question: '设 $f(1)=0$，$f\'(1)=3$，则 $\\lim_{x\\to0}\\frac{f(1+2x)}{x}=$ ____',
          accept: ['6'],
          placeholder: '填一个数',
          explanation: '$\\frac{f(1+2x)}{x}=2\\cdot\\frac{f(1+2x)-f(1)}{2x}\\to2f\'(1)=6$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '导数是增量比的极限；可导 $\\iff$ 左、右导数存在且相等。',
            '一元函数可微 $\\iff$ 可导，$\\mathrm{d}y=f\'(x_0)\\,\\mathrm{d}x$。',
            '可导必连续，连续不一定可导（$|x|$ 在 $0$ 处）。',
            '切线斜率 $f\'(x_0)$，法线斜率 $-1/f\'(x_0)$；$f\'(x_0)=0$ 时法线是竖直线。',
            '分段点处的导数一律用定义或左右导数求。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'deriv-rules',
      title: '求导法则：复合、反函数、隐函数与参数方程',
      minutes: 17,
      goal: '熟练使用四则运算与复合函数求导，会求反函数、隐函数、对数求导法以及参数方程（数一、数二）的导数。',
      syllabus: ['ca.2.2', 'ca.2.3'],
      examLink: {
        ...MATH,
        chapterAny: ['导数与微分的计算', '隐函数求导', '参数方程求导', '参数方程二阶导数', '参数方程的切线', '参数方程与切线', '反函数的导数', '反函数求导'],
        quizKeyword: '求导',
      },
      steps: [
        {
          kind: 'explain',
          id: 'basic',
          title: '四则运算与基本公式',
          body: `**四则运算**：$(u\\pm v)'=u'\\pm v'$，$(uv)'=u'v+uv'$，$\\left(\\frac uv\\right)'=\\frac{u'v-uv'}{v^2}\\ (v\\ne0)$。

**基本初等函数**（要背到脱口而出）：

| 函数 | 导数 | 函数 | 导数 |
| --- | --- | --- | --- |
| $x^\\mu$ | $\\mu x^{\\mu-1}$ | $\\tan x$ | $\\sec^2x$ |
| $a^x$ | $a^x\\ln a$ | $\\cot x$ | $-\\csc^2x$ |
| $\\log_a x$ | $\\frac{1}{x\\ln a}$ | $\\sec x$ | $\\sec x\\tan x$ |
| $\\sin x$ | $\\cos x$ | $\\csc x$ | $-\\csc x\\cot x$ |
| $\\cos x$ | $-\\sin x$ | $\\arcsin x$ | $\\frac{1}{\\sqrt{1-x^2}}$ |
| $\\arctan x$ | $\\frac{1}{1+x^2}$ | $\\arccos x$ | $-\\frac{1}{\\sqrt{1-x^2}}$ |

$\\operatorname{arccot}x$ 的导数是 $-\\frac{1}{1+x^2}$。`,
        },
        {
          kind: 'explain',
          id: 'chain-inv',
          title: '复合函数与反函数',
          body: `**复合函数（链式法则）**：$y=f(u)$，$u=g(x)$ 都可导，则

$$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\mathrm{d}y}{\\mathrm{d}u}\\cdot\\frac{\\mathrm{d}u}{\\mathrm{d}x}=f'(g(x))\\,g'(x)$$

由外向内一层一层剥，每层求完乘上里面那层的导数。

**反函数**：$x=\\varphi(y)$ 单调、可导且 $\\varphi'(y)\\ne0$，则它的反函数 $y=f(x)$ 也可导，且

$$f'(x)=\\frac{1}{\\varphi'(y)}$$

例如 $y=\\arcsin x$ 是 $x=\\sin y\\ (|y|<\\tfrac\\pi2)$ 的反函数，$y'=\\frac{1}{\\cos y}=\\frac{1}{\\sqrt{1-x^2}}$。`,
          callout: {
            tone: 'warn',
            text: '反函数的二阶导数不是一阶导数的倒数再求导那么简单：$\\frac{\\mathrm{d}^2x}{\\mathrm{d}y^2}=\\frac{\\mathrm{d}}{\\mathrm{d}x}\\left(\\frac{1}{y\'}\\right)\\cdot\\frac{\\mathrm{d}x}{\\mathrm{d}y}=-\\frac{y\'\'}{(y\')^3}$，中间要再乘一次 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}$。',
          },
        },
        {
          kind: 'example',
          id: 'ex-chain',
          title: '例题 · 复合函数求导',
          problem: '求 $y=\\ln\\left(x+\\sqrt{1+x^2}\\right)$ 的导数。',
          steps: [
            '最外层是 $\\ln u$：$y\'=\\frac{1}{x+\\sqrt{1+x^2}}\\cdot\\left(x+\\sqrt{1+x^2}\\right)\'$。',
            '里层：$\\left(\\sqrt{1+x^2}\\right)\'=\\frac{1}{2\\sqrt{1+x^2}}\\cdot2x=\\frac{x}{\\sqrt{1+x^2}}$，所以 $\\left(x+\\sqrt{1+x^2}\\right)\'=\\frac{\\sqrt{1+x^2}+x}{\\sqrt{1+x^2}}$。',
            '相乘，分子与前面的分母约掉：$y\'=\\frac{1}{\\sqrt{1+x^2}}$。',
          ],
          answer: '$y\'=\\dfrac{1}{\\sqrt{1+x^2}}$（这个结果常用，值得记住）。',
        },
        {
          kind: 'explain',
          id: 'implicit',
          title: '隐函数与对数求导法',
          body: `**隐函数**：$y=y(x)$ 由方程 $F(x,y)=0$ 确定。做法是方程两边**同时对 $x$ 求导**，把 $y$ 看成 $x$ 的函数（碰到 $y$ 的函数就乘 $y'$），再解出 $y'$。

**对数求导法**：幂指函数 $u(x)^{v(x)}$，或由很多因子连乘、连除、开方组成的函数，先两边取对数，变乘除为加减，再按隐函数求导。

例如 $y=x^x\\ (x>0)$：$\\ln y=x\\ln x$，两边求导 $\\frac{y'}{y}=\\ln x+1$，所以 $y'=x^x(\\ln x+1)$。`,
          callout: { tone: 'tip', text: '求隐函数在某点的导数时，先由原方程算出该点的 $y$ 值，再代入求导后的式子，计算量最小。' },
        },
        {
          kind: 'example',
          id: 'ex-implicit',
          title: '例题 · 隐函数在一点的导数',
          problem: '设 $y=y(x)$ 由方程 $e^y+xy-e=0$ 确定，求 $y\'(0)$。',
          steps: [
            '先求点：$x=0$ 时 $e^y=e$，所以 $y(0)=1$。',
            '两边对 $x$ 求导：$e^y\\,y\'+y+xy\'=0$。',
            '解出 $y\'=-\\frac{y}{e^y+x}$。',
            '代入 $x=0,\\ y=1$：$y\'(0)=-\\frac{1}{e}$。',
          ],
          answer: '$y\'(0)=-\\dfrac1e$。',
        },
        {
          kind: 'explain',
          id: 'param',
          title: '参数方程求导（数一、数二）',
          body: `> 本步只考**数一、数二**，数三同学可以跳过。

设 $x=x(t)$，$y=y(t)$ 可导且 $x'(t)\\ne0$，则

$$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{y'(t)}{x'(t)}$$

二阶导数：把一阶导数（它仍是 $t$ 的函数）再对 $x$ 求导，

$$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=\\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right)\\Big/\\ x'(t)$$`,
          callout: {
            tone: 'warn',
            text: '二阶导数最常见的错误：对 $t$ 求完导后忘了再除以 $x\'(t)$。',
          },
        },
        {
          kind: 'example',
          id: 'ex-param',
          title: '例题 · 摆线的一、二阶导数（数一、数二）',
          problem: '设 $x=t-\\sin t$，$y=1-\\cos t$，求 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 与 $\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$，以及它们在 $t=\\frac\\pi2$ 处的值。',
          steps: [
            '$x\'(t)=1-\\cos t$，$y\'(t)=\\sin t$，所以 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{\\sin t}{1-\\cos t}$。',
            '对 $t$ 求导：$\\frac{\\cos t(1-\\cos t)-\\sin t\\cdot\\sin t}{(1-\\cos t)^2}=\\frac{\\cos t-1}{(1-\\cos t)^2}=-\\frac{1}{1-\\cos t}$。',
            '再除以 $x\'(t)=1-\\cos t$：$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=-\\frac{1}{(1-\\cos t)^2}$。',
            '$t=\\frac\\pi2$ 时 $\\cos t=0,\\ \\sin t=1$：一阶导数为 $1$，二阶导数为 $-1$。',
          ],
          answer: '$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\sin t}{1-\\cos t}$，$\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}=-\\dfrac{1}{(1-\\cos t)^2}$；在 $t=\\frac\\pi2$ 处分别为 $1$ 和 $-1$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-powexp',
          title: '小测 · 幂指函数',
          question: '$y=x^{\\sin x}\\ (x>0)$，则 $y\'=$',
          options: [
            '$\\sin x\\cdot x^{\\sin x-1}$',
            '$x^{\\sin x}\\ln x\\cos x$',
            '$x^{\\sin x}\\left(\\cos x\\ln x+\\frac{\\sin x}{x}\\right)$',
            '$x^{\\sin x}\\left(\\cos x\\ln x-\\frac{\\sin x}{x}\\right)$',
          ],
          answer: 2,
          explanation:
            '取对数 $\\ln y=\\sin x\\ln x$，两边求导 $\\frac{y\'}{y}=\\cos x\\ln x+\\frac{\\sin x}{x}$。A 把它当幂函数、B 把它当指数函数，都只算了一半。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-param',
          title: '小测 · 参数方程（数一、数二）',
          question: '设 $x=\\ln(1+t^2)$，$y=t-\\arctan t$，则 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 在 $t=1$ 处的值为 ____',
          accept: ['1/2', '0.5', '\\frac{1}{2}', '\\frac12'],
          placeholder: '如 1/3',
          explanation:
            '$y\'(t)=1-\\frac{1}{1+t^2}=\\frac{t^2}{1+t^2}$，$x\'(t)=\\frac{2t}{1+t^2}$，相除得 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac t2$，$t=1$ 时为 $\\frac12$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '复合函数：由外向内逐层求导再相乘。',
            '反函数：$f\'(x)=1/\\varphi\'(y)$；其二阶导数是 $-y\'\'/(y\')^3$。',
            '隐函数：两边对 $x$ 求导，$y$ 的函数要乘 $y\'$；求一点的导数先算出该点的 $y$。',
            '幂指函数、连乘除函数：先取对数再求导。',
            '参数方程（数一、数二）：$\\frac{\\mathrm{d}y}{\\mathrm{d}x}=\\frac{y\'(t)}{x\'(t)}$，二阶导数对 $t$ 求导后还要再除以 $x\'(t)$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'deriv-higher',
      title: '高阶导数与微分形式不变性',
      minutes: 14,
      goal: '记住常用函数的 $n$ 阶导数公式，会用莱布尼茨公式和拆项法求高阶导数，理解一阶微分形式不变性。',
      syllabus: ['ca.2.4'],
      examLink: { ...MATH, chapterAny: ['高阶导数'], quizKeyword: '高阶导数' },
      steps: [
        {
          kind: 'explain',
          id: 'formulas',
          title: '常用的 n 阶导数',
          body: `导数的导数叫二阶导数 $f''(x)$，依此类推得到 $n$ 阶导数 $f^{(n)}(x)$。下面几个公式要熟记：

- $\\left(e^{ax}\\right)^{(n)}=a^ne^{ax}$
- $(\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right)$，$(\\cos x)^{(n)}=\\cos\\left(x+\\frac{n\\pi}{2}\\right)$
- $\\left(\\frac{1}{x+a}\\right)^{(n)}=\\frac{(-1)^n n!}{(x+a)^{n+1}}$
- $\\left[\\ln(1+x)\\right]^{(n)}=\\frac{(-1)^{n-1}(n-1)!}{(1+x)^n}$
- $x^m$（$m$ 为正整数）：求 $m$ 次导得常数 $m!$，再求导就是 $0$。

求高阶导数的基本思路：**把函数化成上面这些「标准件」的和或积**。`,
        },
        {
          kind: 'explain',
          id: 'leibniz',
          title: '乘积的高阶导数：莱布尼茨公式',
          body: `$$(uv)^{(n)}=\\sum_{k=0}^{n}\\mathrm{C}_n^k\\,u^{(k)}v^{(n-k)}$$

形式上和二项式展开一样。最常用的情形是其中一个因子是**低次多项式**：它求几次导就变成 $0$，求和只剩前几项。`,
          callout: { tone: 'tip', text: '让多项式当 $u$（只求低阶），让 $e^{ax}$、$\\sin x$ 之类有 $n$ 阶公式的函数当 $v$。' },
        },
        {
          kind: 'example',
          id: 'ex-leibniz',
          title: '例题 · 莱布尼茨公式',
          problem: '设 $y=x^2e^{2x}$，求 $y^{(n)}$（$n\\ge2$）。',
          steps: [
            '取 $u=x^2$，$v=e^{2x}$。$u\'=2x$，$u\'\'=2$，$u^{(k)}=0\\ (k\\ge3)$；$v^{(m)}=2^me^{2x}$。',
            '只剩三项：$y^{(n)}=x^2\\cdot2^ne^{2x}+n\\cdot2x\\cdot2^{n-1}e^{2x}+\\frac{n(n-1)}{2}\\cdot2\\cdot2^{n-2}e^{2x}$。',
            '提出 $2^ne^{2x}$：$y^{(n)}=2^ne^{2x}\\left[x^2+nx+\\frac{n(n-1)}{4}\\right]$。',
          ],
          answer: '$y^{(n)}=2^ne^{2x}\\left[x^2+nx+\\dfrac{n(n-1)}{4}\\right]$。',
        },
        {
          kind: 'example',
          id: 'ex-split',
          title: '例题 · 拆项法',
          problem: '设 $y=\\dfrac{1}{x^2-3x+2}$，求 $y^{(n)}$。',
          steps: [
            '分母分解 $(x-1)(x-2)$，拆成部分分式：$y=\\frac{1}{x-2}-\\frac{1}{x-1}$。',
            '分别套公式 $\\left(\\frac{1}{x+a}\\right)^{(n)}=\\frac{(-1)^nn!}{(x+a)^{n+1}}$。',
          ],
          answer: '$y^{(n)}=(-1)^nn!\\left[\\dfrac{1}{(x-2)^{n+1}}-\\dfrac{1}{(x-1)^{n+1}}\\right]$。',
        },
        {
          kind: 'explain',
          id: 'invariance',
          title: '一阶微分形式不变性',
          body: `对 $y=f(u)$：

- 若 $u$ 是自变量，$\\mathrm{d}y=f'(u)\\,\\mathrm{d}u$；
- 若 $u=g(x)$ 是中间变量，$\\mathrm{d}y=f'(g(x))g'(x)\\,\\mathrm{d}x=f'(u)\\,\\mathrm{d}u$。

两种情形**写法完全一样**，这就是一阶微分形式不变性。它让我们可以「一层一层地取微分」，不必先想清楚谁是自变量；隐函数、参数方程两边同时取微分也靠它。`,
          callout: { tone: 'warn', text: '只有**一阶**微分有这个性质。二阶微分 $\\mathrm{d}^2y=f\'\'(x)\\mathrm{d}x^2$ 只在 $x$ 是自变量时成立。' },
        },
        {
          kind: 'example',
          id: 'ex-diff',
          title: '例题 · 逐层取微分',
          problem: '求 $y=\\ln\\left(1+e^{x^2}\\right)$ 的微分 $\\mathrm{d}y$。',
          steps: [
            '最外层：$\\mathrm{d}y=\\frac{1}{1+e^{x^2}}\\,\\mathrm{d}\\left(1+e^{x^2}\\right)=\\frac{1}{1+e^{x^2}}\\,\\mathrm{d}\\left(e^{x^2}\\right)$。',
            '下一层：$\\mathrm{d}\\left(e^{x^2}\\right)=e^{x^2}\\,\\mathrm{d}(x^2)=e^{x^2}\\cdot2x\\,\\mathrm{d}x$。',
            '合起来即可。',
          ],
          answer: '$\\mathrm{d}y=\\dfrac{2xe^{x^2}}{1+e^{x^2}}\\,\\mathrm{d}x$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-sin',
          title: '小测 · 正弦的高阶导数',
          question: '$(\\sin x)^{(10)}=$',
          options: ['$\\sin x$', '$-\\sin x$', '$\\cos x$', '$-\\cos x$'],
          answer: 1,
          explanation: '$\\sin\\left(x+\\frac{10\\pi}{2}\\right)=\\sin(x+5\\pi)=-\\sin x$。也可以记成每求 4 次导回到原样，$10=8+2$，相当于求 2 次导。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-f5',
          title: '小测 · 一点处的高阶导数',
          question: '设 $f(x)=x^2\\ln(1+x)$，则 $f^{(5)}(0)=$ ____',
          accept: ['40'],
          placeholder: '填一个数',
          explanation:
            '莱布尼茨公式中，$u=x^2$ 的各阶导数在 $x=0$ 处只有 $u\'\'(0)=2$ 不为 $0$，所以 $f^{(5)}(0)=\\mathrm{C}_5^2\\cdot2\\cdot[\\ln(1+x)]\'\'\'\\big|_{x=0}=10\\cdot2\\cdot2=40$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '熟记 $e^{ax}$、$\\sin x$、$\\cos x$、$\\frac{1}{x+a}$、$\\ln(1+x)$ 的 $n$ 阶导数公式。',
            '乘积用莱布尼茨公式，多项式因子只保留前几项。',
            '有理分式先拆成部分分式再套公式。',
            '一阶微分形式不变：无论 $u$ 是不是自变量，$\\mathrm{d}y=f\'(u)\\,\\mathrm{d}u$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'deriv-mvt',
      title: '微分中值定理与洛必达法则',
      minutes: 18,
      goal: '掌握罗尔、拉格朗日、柯西中值定理与泰勒公式的条件和结论，会构造辅助函数，会用洛必达法则与泰勒公式求极限。',
      syllabus: ['ca.2.5'],
      examLink: {
        ...MATH,
        chapterAny: ['微分中值定理', '罗尔', '拉格朗日中值', '柯西', '洛必达', '泰勒公式', '泰勒展开'],
        quizKeyword: '中值定理',
      },
      steps: [
        {
          kind: 'explain',
          id: 'rolle-lag',
          title: '罗尔、拉格朗日、柯西',
          body: `三个定理的条件都是：在 $[a,b]$ 上**连续**，在 $(a,b)$ 内**可导**。

| 定理 | 额外条件 | 结论（存在 $\\xi\\in(a,b)$） |
| --- | --- | --- |
| 罗尔 | $f(a)=f(b)$ | $f'(\\xi)=0$ |
| 拉格朗日 | — | $f(b)-f(a)=f'(\\xi)(b-a)$ |
| 柯西 | $g'(x)\\ne0$ | $\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(\\xi)}{g'(\\xi)}$ |

几何上：罗尔是「两端一样高，中间必有水平切线」；拉格朗日是「必有一点的切线平行于两端点连线」。罗尔是拉格朗日的特例，拉格朗日是柯西取 $g(x)=x$ 的特例。

**推论**：若在区间内 $f'(x)\\equiv0$，则 $f$ 在该区间上是常数。`,
          callout: { tone: 'warn', text: '$\\xi$ 在**开区间** $(a,b)$ 内，且一般与端点有关，不能当成常数随意取值。' },
        },
        {
          kind: 'explain',
          id: 'taylor',
          title: '泰勒公式',
          body: `若 $f$ 在含 $x_0$ 的区间内有 $n+1$ 阶导数，则

$$f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+R_n(x)$$

- **拉格朗日余项**：$R_n(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$，$\\xi$ 在 $x_0$ 与 $x$ 之间，用于证明与估值；
- **佩亚诺余项**：$R_n(x)=o\\left((x-x_0)^n\\right)$（只需 $n$ 阶可导），用于求极限。

$x_0=0$ 时叫麦克劳林公式，必背：

$$e^x=1+x+\\tfrac{x^2}{2!}+\\tfrac{x^3}{3!}+o(x^3),\\quad \\sin x=x-\\tfrac{x^3}{3!}+o(x^4),\\quad \\cos x=1-\\tfrac{x^2}{2!}+\\tfrac{x^4}{4!}+o(x^5)$$

$$\\ln(1+x)=x-\\tfrac{x^2}{2}+\\tfrac{x^3}{3}+o(x^3),\\quad (1+x)^\\alpha=1+\\alpha x+\\tfrac{\\alpha(\\alpha-1)}{2}x^2+o(x^2)$$`,
        },
        {
          kind: 'explain',
          id: 'aux',
          title: '构造辅助函数的基本套路',
          body: `证明「存在 $\\xi$ 使某个含 $f'(\\xi)$ 的式子成立」，常见做法是：把 $\\xi$ 换成 $x$，找一个函数 $F(x)$，使 $F'(x)$ 恰好是这个式子（乘上一个不为 0 的因子），再对 $F$ 用罗尔定理。

| 要证的式子 | 辅助函数 |
| --- | --- |
| $f'(\\xi)=k$ | $F(x)=f(x)-kx$ |
| $f'(\\xi)+\\lambda f(\\xi)=0$ | $F(x)=e^{\\lambda x}f(x)$ |
| $\\xi f'(\\xi)+n f(\\xi)=0$ | $F(x)=x^nf(x)$ |
| $f'(\\xi)g(\\xi)+f(\\xi)g'(\\xi)=0$ | $F(x)=f(x)g(x)$ |

找到 $F$ 后，关键是验证 $F$ 在两个端点**取值相等**。`,
        },
        {
          kind: 'example',
          id: 'ex-aux',
          title: '例题 · 用罗尔定理证明存在性',
          problem: '设 $f$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且 $f(1)=0$。证明：存在 $\\xi\\in(0,1)$，使 $\\xi f\'(\\xi)+2f(\\xi)=0$。',
          steps: [
            '对照套路，式子形如 $\\xi f\'(\\xi)+nf(\\xi)=0$，$n=2$，取 $F(x)=x^2f(x)$。',
            '$F$ 在 $[0,1]$ 上连续、$(0,1)$ 内可导，且 $F(0)=0$，$F(1)=f(1)=0$。',
            '由罗尔定理，存在 $\\xi\\in(0,1)$ 使 $F\'(\\xi)=2\\xi f(\\xi)+\\xi^2f\'(\\xi)=\\xi\\left[2f(\\xi)+\\xi f\'(\\xi)\\right]=0$。',
            '因为 $\\xi\\ne0$，所以 $\\xi f\'(\\xi)+2f(\\xi)=0$。',
          ],
          answer: '取 $F(x)=x^2f(x)$，对它在 $[0,1]$ 上用罗尔定理即得。',
        },
        {
          kind: 'explain',
          id: 'lhopital',
          title: '洛必达法则',
          body: `当 $x\\to a$（或 $x\\to\\infty$）时，若

1. $\\frac{f(x)}{g(x)}$ 是 $\\frac00$ 型或 $\\frac\\infty\\infty$ 型；
2. 在 $a$ 的去心邻域内 $f,g$ 可导且 $g'(x)\\ne0$；
3. $\\lim\\frac{f'(x)}{g'(x)}$ 存在（或为 $\\infty$），

则 $\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}$。

其他未定式先化成这两种：$0\\cdot\\infty$ 把一个因子挪到分母；$\\infty-\\infty$ 通分；$1^\\infty,\\ 0^0,\\ \\infty^0$ 写成 $e^{v\\ln u}$。`,
          callout: {
            tone: 'warn',
            text: '条件 3 不满足（$\\lim\\frac{f\'}{g\'}$ 不存在且不是 $\\infty$）时，**不能**说原极限不存在，只是这个方法失效。用之前先用等价无穷小把因子化简，常常事半功倍。',
          },
        },
        {
          kind: 'example',
          id: 'ex-lhop',
          title: '例题 · 洛必达与等价代换配合',
          problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\tan x-x}{x^2\\sin x}$。',
          steps: [
            '分母的因子 $\\sin x\\sim x$，先换掉：原式 $=\\lim\\limits_{x\\to0}\\frac{\\tan x-x}{x^3}$，是 $\\frac00$ 型。',
            '用一次洛必达：$\\lim\\limits_{x\\to0}\\frac{\\sec^2x-1}{3x^2}=\\lim\\limits_{x\\to0}\\frac{\\tan^2x}{3x^2}$。',
            '$\\tan x\\sim x$，所以极限为 $\\frac13$。',
          ],
          answer: '$\\dfrac13$。',
        },
        {
          kind: 'example',
          id: 'ex-taylor',
          title: '例题 · 泰勒公式求极限',
          problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\cos x-e^{-\\frac{x^2}{2}}}{x^4}$。',
          steps: [
            '分母是 $x^4$，分子各项展开到 $x^4$。',
            '$\\cos x=1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)$。',
            '$e^{u}=1+u+\\frac{u^2}{2}+o(u^2)$，代入 $u=-\\frac{x^2}{2}$：$e^{-\\frac{x^2}{2}}=1-\\frac{x^2}{2}+\\frac{x^4}{8}+o(x^4)$。',
            '相减：分子 $=\\left(\\frac{1}{24}-\\frac18\\right)x^4+o(x^4)=-\\frac{1}{12}x^4+o(x^4)$。',
          ],
          answer: '$-\\dfrac{1}{12}$。（这题若用洛必达要连续求四次导，展开快得多。）',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-lhop-fail',
          title: '小测 · 洛必达失效',
          question: '$\\lim\\limits_{x\\to\\infty}\\dfrac{x+\\sin x}{x}=$',
          options: ['不存在，因为 $\\lim\\limits_{x\\to\\infty}(1+\\cos x)$ 不存在', '$1$', '$2$', '$0$'],
          answer: 1,
          explanation:
            '直接拆开：$1+\\frac{\\sin x}{x}\\to1+0=1$。用洛必达得到 $\\lim(1+\\cos x)$ 不存在，这只说明法则的条件 3 不满足、方法失效，不能据此说原极限不存在。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-limit',
          title: '小测 · 经典极限',
          question: '$\\lim\\limits_{x\\to0}\\dfrac{x-\\sin x}{x^3}=$ ____',
          accept: ['1/6', '\\frac{1}{6}', '\\frac16'],
          placeholder: '如 1/2',
          explanation: '由 $\\sin x=x-\\frac{x^3}{6}+o(x^3)$，分子 $=\\frac{x^3}{6}+o(x^3)$，极限为 $\\frac16$。用洛必达三次也得同样结果。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '三个中值定理：闭区间连续、开区间可导；罗尔多要求端点等值，柯西多要求 $g\'\\ne0$。',
            '泰勒公式：拉格朗日余项用于证明，佩亚诺余项用于求极限；五个麦克劳林展开要背熟。',
            '证明存在 $\\xi$：把 $\\xi$ 换成 $x$，构造 $F$ 使 $F\'$ 正好是目标式，验证端点等值后用罗尔。',
            '洛必达只用于 $\\frac00$、$\\frac\\infty\\infty$；先等价代换化简；$\\lim\\frac{f\'}{g\'}$ 不存在时方法失效，不代表原极限不存在。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'deriv-application',
      title: '单调性、极值、凹凸、拐点、渐近线与最值',
      minutes: 18,
      goal: '会用一、二阶导数判断单调性、极值、凹凸性和拐点，会求三类渐近线和闭区间上的最值，能描绘函数图形。',
      syllabus: ['ca.2.6'],
      examLink: {
        ...MATH,
        chapterAny: [
          '单调性、极值',
          '单调性与极值',
          '单调性与凹凸',
          '函数的单调性',
          '利用单调性证明不等式',
          '极值与凹凸',
          '极值与拐点',
          '极值点与拐点',
          '凹凸',
          '拐点',
          '渐近线',
          '函数最值及其',
          '一元函数最值',
        ],
        quizKeyword: '极值',
      },
      steps: [
        {
          kind: 'explain',
          id: 'mono-ext',
          title: '单调性与极值',
          body: `**单调性**：在区间 $I$ 内 $f'(x)>0$，则 $f$ 在 $I$ 上单调增加；$f'(x)<0$ 则单调减少。$f'$ 只在个别点为 $0$ 不影响结论（如 $x^3$）。证明不等式时，常把两边之差设成函数，用单调性比较。

**极值**：
- 必要条件：$f$ 在 $x_0$ 可导且取极值，则 $f'(x_0)=0$。所以极值点只可能在**驻点**（$f'=0$）或**不可导点**。
- 第一充分条件：$f'$ 在 $x_0$ 两侧**变号**。左正右负是极大，左负右正是极小。
- 第二充分条件：$f'(x_0)=0$，$f''(x_0)\\ne0$。$f''(x_0)<0$ 极大，$f''(x_0)>0$ 极小。`,
          callout: { tone: 'warn', text: '不可导点也可能是极值点：$|x|$ 在 $0$ 处取极小值，但 $f\'(0)$ 不存在。' },
        },
        {
          kind: 'explain',
          id: 'convex',
          title: '凹凸性与拐点',
          body: `在区间内 $f''(x)>0$，曲线是**凹**的（向上弯，像碗口朝上）；$f''(x)<0$ 是**凸**的。

**拐点**：曲线凹凸性改变的分界点，写成**点的坐标** $(x_0,f(x_0))$。

- 候选点：$f''(x_0)=0$ 或 $f''(x_0)$ 不存在的点；
- 判别：$f''$ 在 $x_0$ 两侧变号；或 $f''(x_0)=0$ 且 $f'''(x_0)\\ne0$。`,
          callout: { tone: 'warn', text: '$f\'\'(x_0)=0$ 不一定是拐点：$y=x^4$ 在 $0$ 处 $f\'\'=0$，但两侧 $f\'\'>0$ 都不变号。' },
        },
        {
          kind: 'explain',
          id: 'asym',
          title: '三类渐近线与作图',
          body: `- **铅直渐近线** $x=a$：$\\lim\\limits_{x\\to a^-}f(x)$ 或 $\\lim\\limits_{x\\to a^+}f(x)$ 有一个为 $\\infty$。到无定义点、分段点去找。
- **水平渐近线** $y=b$：$\\lim\\limits_{x\\to+\\infty}f(x)=b$ 或 $\\lim\\limits_{x\\to-\\infty}f(x)=b$。
- **斜渐近线** $y=kx+b$（$k\\ne0$）：$k=\\lim\\frac{f(x)}{x}$，$b=\\lim\\left[f(x)-kx\\right]$。

$x\\to+\\infty$ 与 $x\\to-\\infty$ 要**分开算**，两边结果可能不同。同一侧有了水平渐近线就不会再有斜渐近线。

**描绘函数图形**：定义域与对称性 → 求 $f'$、$f''$ 的零点和不存在的点 → 列表看单调、极值、凹凸、拐点 → 求渐近线 → 描几个特殊点连线。`,
        },
        {
          kind: 'example',
          id: 'ex-full',
          title: '例题 · 一个函数看全貌',
          problem: '讨论 $f(x)=xe^{-x}$ 的单调性、极值、凹凸性、拐点与渐近线。',
          steps: [
            '$f\'(x)=(1-x)e^{-x}$：$x<1$ 时 $f\'>0$ 单增，$x>1$ 时 $f\'<0$ 单减；极大值 $f(1)=\\frac1e$。',
            '$f\'\'(x)=(x-2)e^{-x}$：$x<2$ 时凸，$x>2$ 时凹；两侧变号，拐点 $\\left(2,\\frac{2}{e^2}\\right)$。',
            '$\\lim\\limits_{x\\to+\\infty}xe^{-x}=0$，水平渐近线 $y=0$（向右）；$x\\to-\\infty$ 时 $f\\to-\\infty$ 且 $\\frac{f(x)}{x}=e^{-x}\\to+\\infty$，左侧没有渐近线。',
            '函数在全体实数上连续，没有铅直渐近线。',
          ],
          answer: '$(-\\infty,1)$ 增、$(1,+\\infty)$ 减，极大值 $\\frac1e$；$(-\\infty,2)$ 凸、$(2,+\\infty)$ 凹，拐点 $\\left(2,\\frac{2}{e^2}\\right)$；只有一条渐近线 $y=0$。',
        },
        {
          kind: 'example',
          id: 'ex-asym',
          title: '例题 · 求全部渐近线',
          problem: '求曲线 $y=xe^{\\frac1x}$ 的全部渐近线。',
          steps: [
            '无定义点 $x=0$：$x\\to0^+$ 时，令 $t=\\frac1x\\to+\\infty$，$y=\\frac{e^t}{t}\\to+\\infty$，所以 $x=0$ 是铅直渐近线（$x\\to0^-$ 时 $y\\to0$，一侧为 $\\infty$ 就够了）。',
            '$x\\to\\pm\\infty$ 时 $y\\to\\pm\\infty$，没有水平渐近线。',
            '斜率：$k=\\lim\\frac yx=\\lim e^{\\frac1x}=1$。',
            '截距：$b=\\lim x\\left(e^{\\frac1x}-1\\right)=\\lim x\\cdot\\frac1x=1$（$e^u-1\\sim u$）。$x\\to+\\infty$ 与 $x\\to-\\infty$ 结果相同。',
          ],
          answer: '铅直渐近线 $x=0$，斜渐近线 $y=x+1$，共 2 条。',
        },
        {
          kind: 'example',
          id: 'ex-max',
          title: '例题 · 闭区间上的最值',
          problem: '求 $f(x)=2x^3-3x^2-12x+1$ 在 $[-2,3]$ 上的最大值和最小值。',
          steps: [
            '$f\'(x)=6x^2-6x-12=6(x+1)(x-2)$，驻点 $x=-1,\\ x=2$，都在区间内；没有不可导点。',
            '比较驻点与端点的函数值：$f(-2)=-3$，$f(-1)=8$，$f(2)=-19$，$f(3)=-8$。',
            '最大的是 $8$，最小的是 $-19$。',
          ],
          answer: '最大值 $f(-1)=8$，最小值 $f(2)=-19$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-judge',
          title: '小测 · 哪个说法对',
          question: '设 $f$ 在所讨论的点附近二阶可导，下列说法**正确**的是',
          options: [
            '若 $f\'\'(x_0)=0$，则 $(x_0,f(x_0))$ 一定是拐点',
            '若 $f\'(x_0)=0$ 且 $f\'\'(x_0)>0$，则 $x_0$ 是极小值点',
            '函数的极值点处一定有 $f\'(x_0)=0$',
            '若在 $(a,b)$ 内 $f\'(x)>0$，则曲线在 $(a,b)$ 内是凹的',
          ],
          answer: 1,
          explanation:
            'A 反例 $x^4$；B 是第二充分条件；C 反例 $|x|$ 在 $0$ 处（不可导点也能是极值点）；D 中 $f\'>0$ 只说明单调增加，凹凸要看 $f\'\'$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-count',
          title: '小测 · 数渐近线',
          question: '曲线 $y=\\dfrac{x^2+x}{x^2-1}$ 的渐近线共有 ____ 条。',
          accept: ['2', '两', '二'],
          placeholder: '填一个数',
          explanation:
            '$y=\\frac{x(x+1)}{(x-1)(x+1)}$。$x\\to-1$ 时 $y\\to\\frac12$，不是铅直渐近线；$x\\to1$ 时 $y\\to\\infty$，$x=1$ 是铅直渐近线；$x\\to\\pm\\infty$ 时 $y\\to1$，$y=1$ 是水平渐近线，于是没有斜渐近线。共 2 条。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '$f\'$ 的符号定单调；极值点在驻点和不可导点中找，用 $f\'$ 变号或 $f\'\'$ 的符号判断。',
            '$f\'\'$ 的符号定凹凸；拐点是曲线上的点，要求 $f\'\'$ 两侧变号。',
            '渐近线：铅直看无定义点，水平、斜看 $x\\to\\pm\\infty$，两侧分开算。',
            '闭区间最值：比较驻点、不可导点与端点的函数值。',
          ],
          body: `| 看什么 | 用哪一阶 | 判断依据 |
| --- | --- | --- |
| 单调 | $f'$ | 符号 |
| 极值 | $f'$ / $f''$ | $f'$ 变号 / $f'=0,\\ f''\\ne0$ |
| 凹凸 | $f''$ | 符号 |
| 拐点 | $f''$ / $f'''$ | $f''$ 变号 / $f''=0,\\ f'''\\ne0$ |`,
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 6 课
    {
      id: 'deriv-curvature',
      title: '弧微分与曲率（数一、数二）',
      minutes: 13,
      goal: '本课仅数一、数二考：会写弧微分，会用公式求曲线的曲率、曲率半径和曲率圆。',
      syllabus: ['ca.2.7'],
      examLink: { ...MATH, chapterAny: ['曲率'], quizKeyword: '曲率' },
      steps: [
        {
          kind: 'explain',
          id: 'arc',
          title: '弧微分',
          body: `> 整课只考**数一、数二**，数三同学可以跳过。

把曲线上一小段弧长的微分记为 $\\mathrm{d}s$，它满足 $(\\mathrm{d}s)^2=(\\mathrm{d}x)^2+(\\mathrm{d}y)^2$（小段弧近似为切线段）。于是

- 曲线 $y=f(x)$：$\\mathrm{d}s=\\sqrt{1+y'^2}\\,\\mathrm{d}x$；
- 参数方程 $x=x(t),\\ y=y(t)$：$\\mathrm{d}s=\\sqrt{x'^2(t)+y'^2(t)}\\,\\mathrm{d}t$。

这里取弧长随 $x$（或 $t$）增大而增大的方向，所以根号前取正号。`,
        },
        {
          kind: 'explain',
          id: 'curv',
          title: '曲率：弯曲得有多厉害',
          body: `曲率 $K$ 衡量切线方向随弧长转动的快慢：$K=\\left|\\frac{\\mathrm{d}\\alpha}{\\mathrm{d}s}\\right|$，$\\alpha$ 是切线倾角。算出来是

$$K=\\frac{|y''|}{\\left(1+y'^2\\right)^{3/2}}$$

参数方程：

$$K=\\frac{|x'y''-x''y'|}{\\left(x'^2+y'^2\\right)^{3/2}}$$

直线 $K=0$；半径为 $R$ 的圆处处 $K=\\frac1R$。`,
          callout: { tone: 'warn', text: '分母的指数是 $\\frac32$，分子有**绝对值**，曲率总是非负。' },
        },
        {
          kind: 'explain',
          id: 'circle',
          title: '曲率圆与曲率半径',
          body: `$K\\ne0$ 时，$\\rho=\\frac1K$ 叫**曲率半径**。

在曲线上一点 $M$ 处的法线上、曲线凹向的一侧，取与 $M$ 相距 $\\rho$ 的点为圆心，以 $\\rho$ 为半径作圆，就是**曲率圆**。它与曲线在 $M$ 处：

- 有公共切线（$y'$ 相同）；
- 弯曲程度相同、凹向相同（$y''$ 相同）。

所以「曲率圆与曲线在 $M$ 处的 $y,\\ y',\\ y''$ 都相等」，这个结论常被用来出小题。`,
        },
        {
          kind: 'example',
          id: 'ex-parabola',
          title: '例题 · 抛物线的曲率',
          problem: '求抛物线 $y=x^2$ 在原点和在 $x=1$ 处的曲率，并写出原点处的曲率圆。',
          steps: [
            '$y\'=2x$，$y\'\'=2$，所以 $K=\\frac{2}{(1+4x^2)^{3/2}}$。',
            '原点：$K=2$，$\\rho=\\frac12$。抛物线开口向上，圆心在法线（$y$ 轴）上方 $\\frac12$ 处，即 $\\left(0,\\frac12\\right)$。',
            '$x=1$：$K=\\frac{2}{5^{3/2}}=\\frac{2}{5\\sqrt5}=\\frac{2\\sqrt5}{25}$。可见越往外越平。',
          ],
          answer: '原点处 $K=2$，曲率圆 $x^2+\\left(y-\\frac12\\right)^2=\\frac14$；$x=1$ 处 $K=\\dfrac{2\\sqrt5}{25}$。',
        },
        {
          kind: 'example',
          id: 'ex-ellipse',
          title: '例题 · 椭圆哪里最弯',
          problem: '椭圆 $x=a\\cos t,\\ y=b\\sin t\\ (a>b>0)$，求曲率的最大值和最小值。',
          steps: [
            '$x\'=-a\\sin t$，$x\'\'=-a\\cos t$，$y\'=b\\cos t$，$y\'\'=-b\\sin t$。',
            '$x\'y\'\'-x\'\'y\'=ab\\sin^2t+ab\\cos^2t=ab$，所以 $K=\\frac{ab}{\\left(a^2\\sin^2t+b^2\\cos^2t\\right)^{3/2}}$。',
            '分母中 $a^2\\sin^2t+b^2\\cos^2t=b^2+(a^2-b^2)\\sin^2t$，在 $\\sin t=0$ 时最小为 $b^2$，在 $\\sin^2t=1$ 时最大为 $a^2$。',
            '所以 $K_{\\max}=\\frac{ab}{b^3}=\\frac{a}{b^2}$（长轴端点），$K_{\\min}=\\frac{ab}{a^3}=\\frac{b}{a^2}$（短轴端点）。',
          ],
          answer: '长轴端点处曲率最大，为 $\\dfrac{a}{b^2}$；短轴端点处最小，为 $\\dfrac{b}{a^2}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-ln',
          title: '小测 · 曲率最大的点',
          question: '曲线 $y=\\ln x$ 上曲率最大的点的横坐标是',
          options: ['$1$', '$\\dfrac{\\sqrt2}{2}$', '$\\sqrt2$', '$\\dfrac12$'],
          answer: 1,
          explanation:
            '$y\'=\\frac1x$，$y\'\'=-\\frac{1}{x^2}$，$K=\\frac{1/x^2}{(1+1/x^2)^{3/2}}=\\frac{x}{(1+x^2)^{3/2}}\\ (x>0)$。$K\'=\\frac{1-2x^2}{(1+x^2)^{5/2}}$，令其为 $0$ 得 $x=\\frac{\\sqrt2}{2}$，左正右负，是最大值点。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rho',
          title: '小测 · 顶点处的曲率半径',
          question: '抛物线 $y=x^2-2x$ 在顶点处的曲率半径 $\\rho=$ ____',
          accept: ['1/2', '0.5', '\\frac{1}{2}', '\\frac12'],
          placeholder: '如 1/3',
          explanation: '顶点 $x=1$ 处 $y\'=0$，$y\'\'=2$，$K=\\frac{2}{1^{3/2}}=2$，$\\rho=\\frac12$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '本课内容只考数一、数二。',
            '弧微分 $\\mathrm{d}s=\\sqrt{1+y\'^2}\\,\\mathrm{d}x$，参数方程 $\\mathrm{d}s=\\sqrt{x\'^2+y\'^2}\\,\\mathrm{d}t$。',
            '曲率 $K=\\frac{|y\'\'|}{(1+y\'^2)^{3/2}}$；参数方程分子换成 $|x\'y\'\'-x\'\'y\'|$。',
            '曲率半径 $\\rho=1/K$；曲率圆在凹的一侧，与曲线在该点 $y,\\ y\',\\ y\'\'$ 都相同。',
          ],
        },
      ],
    },
  ],
}
