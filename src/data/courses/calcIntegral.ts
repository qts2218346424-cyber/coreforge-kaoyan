import type { Chapter } from './schema'

/**
 * 高等数学 · 一元函数积分学（6 课时）
 * 对应数学大纲「一元函数积分学」全部 7 个考点（ca.3.1 ~ ca.3.7），不讲大纲外内容。
 * 卷种差异只在确定处注明（弧长、侧面积、物理应用等为数一、数二；数三有经济应用）。
 * 内容为本项目自行编写，不摘录任何教材或辅导书原文；所有积分结果均已用 sympy 复核。
 */

export const CALC_INTEGRAL_CHAPTER: Chapter = {
  id: 'integral',
  title: '一元函数积分学',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'integral-antiderivative',
      title: '原函数与不定积分',
      minutes: 14,
      goal: '理解原函数与不定积分的关系，知道哪些函数一定有原函数，背熟基本积分公式。',
      syllabus: ['ca.3.1'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['不定积分', '原函数与不定积分', '原函数与分段', '分段函数的原函数'],
        quizKeyword: '不定积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '求导的逆运算',
          body: `在区间 $I$ 上，如果 $F'(x) = f(x)$，就称 $F(x)$ 是 $f(x)$ 的一个**原函数**。

原函数不唯一：$F(x)+C$ 也都是原函数；反过来，同一个函数的任意两个原函数只差一个常数（它们差的导数恒为 $0$）。

$f(x)$ 的**全体**原函数叫它的**不定积分**：

$$\\int f(x)\\,\\mathrm{d}x = F(x) + C$$

所以不定积分是一族函数，结果后面的 $+C$ 不能丢。`,
          callout: { tone: 'tip', text: '验算不定积分只有一个办法：把结果求导，看是不是被积函数。' },
        },
        {
          kind: 'explain',
          id: 'exist',
          title: '谁一定有原函数',
          body: `**原函数存在定理**：$f(x)$ 在区间 $I$ 上**连续**，则它在 $I$ 上一定有原函数。

反方向要记两条常考结论：

- $f(x)$ 在区间内有**第一类间断点**（可去或跳跃），则它在这个区间上**没有**原函数；
- 有第二类间断点的函数，可能有原函数，也可能没有，要具体看。

原因：导函数不会出现第一类间断点。`,
          callout: { tone: 'warn', text: '“有原函数”和“可积（定积分存在）”是两回事：$\\operatorname{sgn} x$ 在 $[-1,1]$ 上可积，却没有原函数。' },
        },
        {
          kind: 'explain',
          id: 'props',
          title: '基本性质',
          body: `求导与积分“互相抵消”，但要注意常数：

$$\\Big(\\int f(x)\\,\\mathrm{d}x\\Big)' = f(x), \\qquad \\int F'(x)\\,\\mathrm{d}x = F(x) + C$$

$$\\mathrm{d}\\int f(x)\\,\\mathrm{d}x = f(x)\\,\\mathrm{d}x, \\qquad \\int \\mathrm{d}F(x) = F(x) + C$$

**线性**：$\\int [\\alpha f(x) + \\beta g(x)]\\,\\mathrm{d}x = \\alpha\\int f(x)\\,\\mathrm{d}x + \\beta\\int g(x)\\,\\mathrm{d}x$（$\\alpha,\\beta$ 不同时为 $0$）。

先积后导，原样回来；先导后积，多出一个 $C$。`,
        },
        {
          kind: 'explain',
          id: 'table',
          title: '基本积分公式（必背）',
          body: `| 被积函数 | 一个原函数 |
| --- | --- |
| $x^{\\mu}\\ (\\mu \\ne -1)$ | $\\dfrac{x^{\\mu+1}}{\\mu+1}$ |
| $\\dfrac{1}{x}$ | $\\ln\\lvert x\\rvert$ |
| $a^x\\ (a>0, a\\ne 1)$ | $\\dfrac{a^x}{\\ln a}$ |
| $e^x$ | $e^x$ |
| $\\sin x$，$\\cos x$ | $-\\cos x$，$\\sin x$ |
| $\\sec^2 x$，$\\csc^2 x$ | $\\tan x$，$-\\cot x$ |
| $\\sec x\\tan x$，$\\csc x\\cot x$ | $\\sec x$，$-\\csc x$ |
| $\\dfrac{1}{1+x^2}$ | $\\arctan x$ |
| $\\dfrac{1}{\\sqrt{1-x^2}}$ | $\\arcsin x$ |
| $\\dfrac{1}{a^2+x^2}$ | $\\dfrac{1}{a}\\arctan\\dfrac{x}{a}$ |
| $\\dfrac{1}{\\sqrt{a^2-x^2}}$ | $\\arcsin\\dfrac{x}{a}$ |
| $\\dfrac{1}{x^2-a^2}$ | $\\dfrac{1}{2a}\\ln\\left\\lvert\\dfrac{x-a}{x+a}\\right\\rvert$ |
| $\\dfrac{1}{\\sqrt{x^2\\pm a^2}}$ | $\\ln\\left\\lvert x+\\sqrt{x^2\\pm a^2}\\right\\rvert$ |
| $\\tan x$，$\\cot x$ | $-\\ln\\lvert\\cos x\\rvert$，$\\ln\\lvert\\sin x\\rvert$ |
| $\\sec x$，$\\csc x$ | $\\ln\\lvert\\sec x+\\tan x\\rvert$，$\\ln\\lvert\\csc x-\\cot x\\rvert$ |

表中 $a>0$，每个结果后面都要加 $C$。`,
        },
        {
          kind: 'example',
          id: 'ex-split',
          title: '例题 · 拆开再套公式',
          problem: '求 $\\displaystyle\\int \\frac{(x^2+1)^2}{x^2}\\,\\mathrm{d}x$。',
          steps: [
            '先展开分子：$(x^2+1)^2 = x^4 + 2x^2 + 1$。',
            '逐项除以 $x^2$：被积函数 $= x^2 + 2 + x^{-2}$。',
            '逐项用幂函数公式：$\\dfrac{x^3}{3} + 2x + \\dfrac{x^{-1}}{-1}$。',
            '验算：$\\left(\\dfrac{x^3}{3} + 2x - \\dfrac{1}{x}\\right)\' = x^2 + 2 + \\dfrac{1}{x^2}$，正确。',
          ],
          answer: '$\\dfrac{x^3}{3} + 2x - \\dfrac{1}{x} + C$。',
        },
        {
          kind: 'example',
          id: 'ex-piecewise',
          title: '例题 · 分段函数的原函数',
          problem: '设 $f(x)=\\begin{cases} e^x, & x<0 \\\\ 1+x, & x\\ge 0 \\end{cases}$，求 $\\int f(x)\\,\\mathrm{d}x$。',
          steps: [
            '$f(x)$ 在 $x=0$ 处左右极限都是 $1$，等于 $f(0)$，所以 $f$ 连续，原函数存在。',
            '分段积分：$x<0$ 时为 $e^x + C_1$；$x\\ge 0$ 时为 $x + \\dfrac{x^2}{2} + C_2$。',
            '原函数可导，必然连续。在 $x=0$ 处令两段相等：$1 + C_1 = C_2$。',
            '取 $C_1 = C$，则 $C_2 = 1 + C$，只留下一个任意常数。',
          ],
          answer: '$\\int f(x)\\,\\mathrm{d}x = \\begin{cases} e^x + C, & x<0 \\\\ x + \\dfrac{x^2}{2} + 1 + C, & x\\ge 0 \\end{cases}$',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-exist',
          title: '小测 · 哪个没有原函数',
          question: '下列函数在 $[-1,1]$ 上**没有**原函数的是',
          options: ['$\\lvert x\\rvert$', '$\\operatorname{sgn} x$（符号函数）', '$\\cos x$', '$x^2$'],
          answer: 1,
          explanation: '$\\operatorname{sgn} x$ 在 $x=0$ 处是跳跃间断点（第一类），所以在 $[-1,1]$ 上没有原函数；其余三个都连续，一定有原函数，例如 $\\lvert x\\rvert$ 的一个原函数是 $\\frac{1}{2}x\\lvert x\\rvert$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-tan2',
          title: '小测 · 用恒等式变形',
          question: '$\\displaystyle\\int \\tan^2 x\\,\\mathrm{d}x = $ ______（写出含 $C$ 的结果）',
          accept: ['tanx-x+C', 'tan(x)-x+C', '-x+tanx+C', '-x+tan(x)+C', 'tanx-x+c', 'tan x - x + C'],
          placeholder: '如 sinx+x+C',
          explanation: '$\\tan^2 x = \\sec^2 x - 1$，所以 $\\int \\tan^2 x\\,\\mathrm{d}x = \\tan x - x + C$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$F\'(x)=f(x)$ 则 $F$ 是 $f$ 的原函数；不定积分是全体原函数，记得 $+C$。',
            '连续必有原函数；区间内有第一类间断点则没有原函数。',
            '先积后导原样回来，先导后积多一个 $C$；不定积分是线性的。',
            '基本积分公式要背熟；分段函数的原函数要在分段点处用连续性统一常数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'integral-definite-concept',
      title: '定积分的概念、性质与积分中值定理',
      minutes: 16,
      goal: '理解定积分是和式的极限，会用定义求和式极限，会用性质比较积分大小、估值，掌握积分中值定理。',
      syllabus: ['ca.3.2'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: [
          '定积分概念与性质',
          '定积分的概念',
          '定积分的定义',
          '定积分定义（',
          '定积分定义求',
          '定积分的比较',
          '定积分比较',
          '定积分的性质',
          '定积分的几何意义',
          '定积分与数列极限',
          '积分中值',
          '积分平均值',
        ],
        quizKeyword: '定积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '分割、近似、求和、取极限',
          body: `把 $[a,b]$ 任意分成 $n$ 个小区间，第 $i$ 个长 $\\Delta x_i$，在里面任取一点 $\\xi_i$，作和

$$S_n = \\sum_{i=1}^{n} f(\\xi_i)\\Delta x_i$$

记 $\\lambda$ 为最长小区间的长度。若 $\\lambda \\to 0$ 时 $S_n$ 的极限存在，且**与分法、$\\xi_i$ 的取法都无关**，这个极限就是定积分 $\\int_a^b f(x)\\,\\mathrm{d}x$。

- 定积分是一个**数**，只与 $f$ 和区间有关，与积分变量用什么字母无关；
- **可积的充分条件**：$f$ 在 $[a,b]$ 上连续；或有界且只有有限个间断点；
- **可积的必要条件**：$f$ 在 $[a,b]$ 上有界；
- 几何意义：$f$ 与 $x$ 轴围成的面积，$x$ 轴上方取正、下方取负。`,
        },
        {
          kind: 'explain',
          id: 'sum-limit',
          title: '把和式极限还原成定积分',
          body: `已知 $f$ 在 $[0,1]$ 上可积时，可以取特殊的分法：$n$ 等分，$\\xi_i$ 取右端点 $\\frac{i}{n}$，于是

$$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{i=1}^{n} f\\Big(\\frac{i}{n}\\Big) = \\int_0^1 f(x)\\,\\mathrm{d}x$$

识别方法：从和式里提出一个 $\\frac{1}{n}$，剩下的部分能写成 $\\frac{i}{n}$ 的函数。`,
          callout: { tone: 'tip', text: '$\\frac{1}{n}$ 是小区间长度 $\\mathrm{d}x$，$\\frac{i}{n}$ 是 $x$，$i$ 从 $1$ 到 $n$ 对应 $x$ 从 $0$ 到 $1$。' },
        },
        {
          kind: 'example',
          id: 'ex-riemann',
          title: '例题 · 和式极限',
          problem: '求 $\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^{n}\\frac{n}{n^2+i^2}$。',
          steps: [
            '分子分母同除 $n^2$：$\\dfrac{n}{n^2+i^2} = \\dfrac{1}{n}\\cdot\\dfrac{1}{1+(i/n)^2}$。',
            '提出了 $\\frac{1}{n}$，剩下的是 $f(i/n)$，其中 $f(x)=\\dfrac{1}{1+x^2}$。',
            '原极限 $= \\displaystyle\\int_0^1 \\frac{1}{1+x^2}\\,\\mathrm{d}x = \\arctan x\\Big|_0^1 = \\frac{\\pi}{4}$。',
          ],
          answer: '$\\dfrac{\\pi}{4}$。',
        },
        {
          kind: 'explain',
          id: 'props',
          title: '定积分的性质',
          body: `约定 $\\int_a^a f\\,\\mathrm{d}x = 0$，$\\int_b^a f\\,\\mathrm{d}x = -\\int_a^b f\\,\\mathrm{d}x$。

1. **线性**：常数可以提出，和的积分等于积分的和。
2. **区间可加**：$\\int_a^b f = \\int_a^c f + \\int_c^b f$，$c$ 在不在 $[a,b]$ 内都成立。
3. **保号性 / 比较**（$a<b$）：$f(x)\\le g(x)$ 则 $\\int_a^b f \\le \\int_a^b g$；特别地 $\\left\\lvert\\int_a^b f\\right\\rvert \\le \\int_a^b \\lvert f\\rvert$。
4. **估值**：$m \\le f(x) \\le M$，则 $m(b-a) \\le \\int_a^b f \\le M(b-a)$。

若 $f,g$ 连续、$f\\le g$ 且不恒等，则比较的结论是**严格**不等号。`,
          callout: { tone: 'warn', text: '比较、估值都要求下限小于上限，$a>b$ 时不等号方向要反过来。' },
        },
        {
          kind: 'example',
          id: 'ex-compare',
          title: '例题 · 比较积分大小',
          problem: '设 $I_1=\\int_0^1 x\\,\\mathrm{d}x$，$I_2=\\int_0^1 \\ln(1+x)\\,\\mathrm{d}x$，$I_3=\\int_0^1 \\sin x\\,\\mathrm{d}x$，比较大小。',
          steps: [
            '积分区间相同，只需比较被积函数在 $(0,1]$ 上的大小。',
            '$x>0$ 时 $\\sin x < x$，$\\ln(1+x) < x$，所以 $I_1$ 最大。',
            '比较 $\\sin x$ 与 $\\ln(1+x)$：$x>0$ 时 $\\sin x > x-\\dfrac{x^3}{6}$，$\\ln(1+x) \\le x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}$（都可以求导证明），相减得 $\\sin x-\\ln(1+x) > \\dfrac{x^2(1-x)}{2} \\ge 0$。',
            '所以在 $(0,1]$ 上 $\\ln(1+x) < \\sin x < x$，三个函数都连续，得 $I_2<I_3<I_1$。',
            '验证：$I_1=\\frac12$，$I_3=1-\\cos 1\\approx 0.460$，$I_2=2\\ln 2-1\\approx 0.386$。',
          ],
          answer: '$I_2 < I_3 < I_1$。',
        },
        {
          kind: 'explain',
          id: 'mvt',
          title: '积分中值定理',
          body: `若 $f(x)$ 在 $[a,b]$ 上**连续**，则至少存在一点 $\\xi\\in[a,b]$，使

$$\\int_a^b f(x)\\,\\mathrm{d}x = f(\\xi)(b-a)$$

几何上：曲边梯形的面积等于一个同底、高为 $f(\\xi)$ 的矩形面积。

$\\dfrac{1}{b-a}\\int_a^b f(x)\\,\\mathrm{d}x$ 叫 $f$ 在 $[a,b]$ 上的**平均值**。

证明题里常用它把积分“去掉”，换成一个点的函数值；对连续函数，$\\xi$ 可以取在开区间 $(a,b)$ 内（对原函数用拉格朗日中值定理即得）。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-estimate',
          title: '小测 · 估值',
          question: '$I=\\int_0^1 e^{x^2}\\,\\mathrm{d}x$ 的取值范围是',
          options: ['$0<I<1$', '$1<I<e$', '$e<I<e^2$', '$I>e^2$'],
          answer: 1,
          explanation: '在 $[0,1]$ 上 $1 \\le e^{x^2} \\le e$，且不恒等于端值，所以 $1 < I < e$（实际约为 $1.463$）。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-avg',
          title: '小测 · 平均值',
          question: '$f(x)=x^2$ 在 $[0,3]$ 上的平均值是 ______',
          accept: ['3'],
          placeholder: '填一个数',
          explanation: '$\\dfrac{1}{3}\\int_0^3 x^2\\,\\mathrm{d}x = \\dfrac{1}{3}\\cdot 9 = 3$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '定积分是和式极限，是一个数；连续或“有界 + 有限个间断点”可积，可积必有界。',
            '$\\lim\\limits_{n\\to\\infty}\\frac{1}{n}\\sum_{i=1}^{n} f(\\frac{i}{n}) = \\int_0^1 f(x)\\,\\mathrm{d}x$：先提 $\\frac{1}{n}$，再认 $f$。',
            '线性、区间可加、比较、估值；比较积分大小就是比较被积函数大小。',
            '积分中值定理：$\\int_a^b f = f(\\xi)(b-a)$，$\\frac{1}{b-a}\\int_a^b f$ 是平均值。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'integral-variable-limit',
      title: '变限积分求导与牛顿—莱布尼茨公式',
      minutes: 15,
      goal: '会对变限积分求导（含复合上下限、被积函数含 $x$ 的情形），会用牛顿—莱布尼茨公式算定积分。',
      syllabus: ['ca.3.3'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['变限积分', '积分上限函数', '变上限积分', '·定积分的计算', '·定积分计算'],
        quizKeyword: '变限积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'phi',
          title: '积分上限的函数',
          body: `让定积分的上限变动，就得到一个函数：

$$\\Phi(x) = \\int_a^x f(t)\\,\\mathrm{d}t$$

**定理**：$f$ 在 $[a,b]$ 上连续，则 $\\Phi(x)$ 在 $[a,b]$ 上可导，且

$$\\Phi'(x) = \\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_a^x f(t)\\,\\mathrm{d}t = f(x)$$

这说明：**连续函数的变上限积分就是它的一个原函数**——上一课的原函数存在定理就是这样来的。`,
          callout: { tone: 'tip', text: '$f$ 只是可积（有界）时，$\\Phi(x)$ 仍然连续，但不一定可导。' },
        },
        {
          kind: 'explain',
          id: 'general',
          title: '上下限都是函数时',
          body: `设 $f$ 连续，$\\varphi,\\psi$ 可导，由链式法则：

$$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{\\psi(x)}^{\\varphi(x)} f(t)\\,\\mathrm{d}t = f(\\varphi(x))\\,\\varphi'(x) - f(\\psi(x))\\,\\psi'(x)$$

口诀：上限代入乘上限的导数，减去下限代入乘下限的导数。`,
          callout: {
            tone: 'warn',
            text: '被积函数里含有求导变量 $x$ 时，不能直接套公式。先把 $x$ 提到积分号外，或换元把 $x$ 移到上下限里，再求导。',
          },
        },
        {
          kind: 'example',
          id: 'ex-limit',
          title: '例题 · 变限积分配洛必达',
          problem: '求 $\\displaystyle\\lim_{x\\to 0}\\frac{\\int_0^{x^2}\\sin t\\,\\mathrm{d}t}{x^4}$。',
          steps: [
            '$x\\to 0$ 时分子、分母都趋于 $0$，是 $\\frac{0}{0}$ 型，用洛必达法则。',
            '分子求导：$\\sin(x^2)\\cdot 2x$；分母求导：$4x^3$。',
            '$\\displaystyle\\lim_{x\\to 0}\\frac{2x\\sin(x^2)}{4x^3} = \\lim_{x\\to 0}\\frac{\\sin(x^2)}{2x^2} = \\frac{1}{2}$。',
          ],
          answer: '$\\dfrac{1}{2}$。',
        },
        {
          kind: 'example',
          id: 'ex-inner-x',
          title: '例题 · 被积函数里有 $x$',
          problem: '设 $F(x)=\\displaystyle\\int_0^x (x-t)e^t\\,\\mathrm{d}t$，求 $F\'\'(x)$。',
          steps: [
            '积分变量是 $t$，$x$ 对积分来说是常数，先拆开提出：$F(x) = x\\int_0^x e^t\\,\\mathrm{d}t - \\int_0^x te^t\\,\\mathrm{d}t$。',
            '第一项用乘积求导：$F\'(x) = \\int_0^x e^t\\,\\mathrm{d}t + xe^x - xe^x = \\int_0^x e^t\\,\\mathrm{d}t$。',
            '所以 $F\'(x)=e^x-1$，再求一次导：$F\'\'(x)=e^x$。',
          ],
          answer: '$F\'\'(x) = e^x$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-deriv',
          title: '小测 · 两头都在变',
          question: '$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\displaystyle\\int_x^{x^2} e^{t^2}\\,\\mathrm{d}t = $',
          options: ['$e^{x^4} - e^{x^2}$', '$2xe^{x^4} - e^{x^2}$', '$2xe^{x^2} - e^{x}$', '$e^{x^2} - 2xe^{x^4}$'],
          answer: 1,
          explanation: '上限 $x^2$：$e^{(x^2)^2}\\cdot 2x = 2xe^{x^4}$；下限 $x$：$e^{x^2}\\cdot 1$。相减得 $2xe^{x^4}-e^{x^2}$。',
        },
        {
          kind: 'explain',
          id: 'nl',
          title: '牛顿—莱布尼茨公式',
          body: `若 $f$ 在 $[a,b]$ 上连续，$F$ 是 $f$ 在 $[a,b]$ 上的一个原函数，则

$$\\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a) = F(x)\\Big|_a^b$$

它把“求和式极限”变成了“找原函数、代端点”，是计算定积分的主要工具。

被积函数带绝对值或是分段函数时，先按分段点拆开区间，再逐段用公式。`,
          callout: {
            tone: 'warn',
            text: '前提是 $f$ 在整个闭区间上连续。例如 $\\frac{1}{x^2}$ 在 $[-1,1]$ 上无界，硬套会得到 $-\\frac{1}{x}\\Big|_{-1}^{1}=-2$，这是错的（它是发散的反常积分）。',
          },
        },
        {
          kind: 'example',
          id: 'ex-abs',
          title: '例题 · 绝对值要拆开',
          problem: '计算 $\\displaystyle\\int_0^2 \\lvert x-1\\rvert\\,\\mathrm{d}x$。',
          steps: [
            '$x=1$ 是分段点：$[0,1]$ 上 $\\lvert x-1\\rvert = 1-x$，$[1,2]$ 上 $\\lvert x-1\\rvert = x-1$。',
            '$\\int_0^1 (1-x)\\,\\mathrm{d}x = \\left(x-\\frac{x^2}{2}\\right)\\Big|_0^1 = \\frac12$。',
            '$\\int_1^2 (x-1)\\,\\mathrm{d}x = \\left(\\frac{x^2}{2}-x\\right)\\Big|_1^2 = 0-\\left(-\\frac12\\right) = \\frac12$。',
            '相加得 $1$，与两个直角边为 $1$ 的三角形面积之和一致。',
          ],
          answer: '$1$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-cos',
          title: '小测 · 算一算',
          question: '$\\displaystyle\\int_0^{\\pi} \\lvert\\cos x\\rvert\\,\\mathrm{d}x = $ ______',
          accept: ['2'],
          placeholder: '填一个数',
          explanation: '在 $\\frac{\\pi}{2}$ 处拆开：$\\int_0^{\\pi/2}\\cos x\\,\\mathrm{d}x - \\int_{\\pi/2}^{\\pi}\\cos x\\,\\mathrm{d}x = 1 - (-1) = 2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$f$ 连续时 $\\left(\\int_a^x f(t)\\,\\mathrm{d}t\\right)\' = f(x)$，变上限积分是 $f$ 的一个原函数。',
            '$\\left(\\int_{\\psi(x)}^{\\varphi(x)} f(t)\\,\\mathrm{d}t\\right)\' = f(\\varphi)\\varphi\' - f(\\psi)\\psi\'$。',
            '被积函数含 $x$：先提到积分号外或换元，再求导；变限积分的极限常配洛必达。',
            '$\\int_a^b f = F(b)-F(a)$，前提是 $f$ 在 $[a,b]$ 上连续；绝对值、分段函数先拆区间。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'integral-substitution-parts',
      title: '换元积分法与分部积分法',
      minutes: 18,
      goal: '熟练凑微分、三角代换、根式代换和分部积分，并会用于定积分（换元换限、对称性）。',
      syllabus: ['ca.3.4'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['换元', '分部'],
        quizKeyword: '分部积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'sub1',
          title: '第一类换元：凑微分',
          body: `如果被积函数能写成 $f(\\varphi(x))\\,\\varphi'(x)$，就把 $\\varphi'(x)\\,\\mathrm{d}x$ 凑成 $\\mathrm{d}\\varphi(x)$：

$$\\int f(\\varphi(x))\\varphi'(x)\\,\\mathrm{d}x = \\int f(u)\\,\\mathrm{d}u \\Big|_{u=\\varphi(x)}$$

常用的凑法：

- $x\\,\\mathrm{d}x = \\frac12\\mathrm{d}(x^2)$，$\\frac{1}{\\sqrt{x}}\\mathrm{d}x = 2\\,\\mathrm{d}\\sqrt{x}$
- $\\frac{1}{x}\\mathrm{d}x = \\mathrm{d}\\ln x$，$e^x\\mathrm{d}x = \\mathrm{d}e^x$
- $\\cos x\\,\\mathrm{d}x = \\mathrm{d}\\sin x$，$\\sec^2 x\\,\\mathrm{d}x = \\mathrm{d}\\tan x$
- $\\frac{1}{1+x^2}\\mathrm{d}x = \\mathrm{d}\\arctan x$`,
        },
        {
          kind: 'example',
          id: 'ex-sub1',
          title: '例题 · 凑微分',
          problem: '求 (1) $\\displaystyle\\int xe^{x^2}\\,\\mathrm{d}x$；(2) $\\displaystyle\\int \\frac{\\mathrm{d}x}{x(1+\\ln x)}$。',
          steps: [
            '(1) $x\\,\\mathrm{d}x = \\frac12\\mathrm{d}(x^2)$，原式 $= \\frac12\\int e^{x^2}\\,\\mathrm{d}(x^2) = \\frac12 e^{x^2} + C$。',
            '(2) $\\frac{\\mathrm{d}x}{x} = \\mathrm{d}\\ln x = \\mathrm{d}(1+\\ln x)$，原式 $= \\int \\frac{\\mathrm{d}(1+\\ln x)}{1+\\ln x}$。',
            '$= \\ln\\lvert 1+\\ln x\\rvert + C$。',
          ],
          answer: '(1) $\\frac12 e^{x^2} + C$；(2) $\\ln\\lvert 1+\\ln x\\rvert + C$。',
        },
        {
          kind: 'explain',
          id: 'sub2',
          title: '第二类换元：去根号',
          body: `令 $x=\\psi(t)$（单调、可导且导数不为零），把难积的根号消掉：

| 被积函数含 | 代换 |
| --- | --- |
| $\\sqrt{a^2-x^2}$ | $x = a\\sin t$ |
| $\\sqrt{a^2+x^2}$ | $x = a\\tan t$ |
| $\\sqrt{x^2-a^2}$ | $x = a\\sec t$ |
| $\\sqrt[n]{ax+b}$ | $t = \\sqrt[n]{ax+b}$ |

不定积分做完要把 $t$ 换回 $x$。**定积分换元时上下限一起换**，算出 $t$ 的结果直接代新限，不必换回。`,
          callout: { tone: 'warn', text: '定积分换元“换元必换限”：新的下限对应原来的下限，哪怕它比新上限大也不要调换。' },
        },
        {
          kind: 'example',
          id: 'ex-trig-sub',
          title: '例题 · 三角代换',
          problem: '计算 $\\displaystyle\\int_0^1 \\sqrt{1-x^2}\\,\\mathrm{d}x$。',
          steps: [
            '令 $x=\\sin t$，$\\mathrm{d}x=\\cos t\\,\\mathrm{d}t$；$x=0$ 时 $t=0$，$x=1$ 时 $t=\\frac{\\pi}{2}$。',
            '在 $[0,\\frac{\\pi}{2}]$ 上 $\\sqrt{1-\\sin^2 t} = \\cos t$，原式 $=\\int_0^{\\pi/2}\\cos^2 t\\,\\mathrm{d}t$。',
            '$\\cos^2 t = \\frac{1+\\cos 2t}{2}$，积分得 $\\left(\\frac{t}{2}+\\frac{\\sin 2t}{4}\\right)\\Big|_0^{\\pi/2} = \\frac{\\pi}{4}$。',
            '几何意义验证：正是单位圆在第一象限的面积 $\\frac{\\pi}{4}$。',
          ],
          answer: '$\\dfrac{\\pi}{4}$。',
        },
        {
          kind: 'explain',
          id: 'parts',
          title: '分部积分',
          body: `由乘积求导公式倒过来：

$$\\int u\\,\\mathrm{d}v = uv - \\int v\\,\\mathrm{d}u, \\qquad \\int_a^b u\\,\\mathrm{d}v = uv\\Big|_a^b - \\int_a^b v\\,\\mathrm{d}u$$

关键是选谁当 $u$。按“**反、对、幂、指、三**”（反三角、对数、幂函数、指数、三角）的顺序，**排在前面的当 $u$**，排在后面的和 $\\mathrm{d}x$ 凑成 $\\mathrm{d}v$。

- $x^n e^x$、$x^n\\sin x$：幂函数当 $u$，每分部一次次数降一；
- $x^n\\ln x$、$x^n\\arctan x$：对数、反三角当 $u$，求导后变成代数式；
- $e^x\\sin x$ 这类：分部两次出现原积分，移项解方程。`,
        },
        {
          kind: 'example',
          id: 'ex-parts',
          title: '例题 · 分部积分',
          problem: '求 (1) $\\displaystyle\\int x\\ln x\\,\\mathrm{d}x$；(2) $\\displaystyle\\int_0^1 xe^x\\,\\mathrm{d}x$。',
          steps: [
            '(1) 对数当 $u$：$u=\\ln x$，$\\mathrm{d}v = x\\,\\mathrm{d}x = \\mathrm{d}\\frac{x^2}{2}$。',
            '原式 $= \\frac{x^2}{2}\\ln x - \\int \\frac{x^2}{2}\\cdot\\frac{1}{x}\\,\\mathrm{d}x = \\frac{x^2}{2}\\ln x - \\frac{x^2}{4} + C$。',
            '(2) 幂函数当 $u$：$u=x$，$\\mathrm{d}v=e^x\\mathrm{d}x$，原式 $= xe^x\\Big|_0^1 - \\int_0^1 e^x\\,\\mathrm{d}x = e-(e-1) = 1$。',
          ],
          answer: '(1) $\\frac{x^2}{2}\\ln x - \\frac{x^2}{4} + C$；(2) $1$。',
        },
        {
          kind: 'explain',
          id: 'symmetry',
          title: '换元得到的几个常用结论',
          body: `设 $f$ 连续：

- **对称区间**：$f$ 为奇函数时 $\\int_{-a}^{a} f = 0$；$f$ 为偶函数时 $\\int_{-a}^{a} f = 2\\int_0^a f$。
- **周期函数**：周期为 $T$，则 $\\int_a^{a+T} f = \\int_0^T f$，与起点 $a$ 无关。
- **正弦余弦的幂**：$\\int_0^{\\pi/2}\\sin^n x\\,\\mathrm{d}x = \\int_0^{\\pi/2}\\cos^n x\\,\\mathrm{d}x$，

$$= \\begin{cases} \\dfrac{n-1}{n}\\cdot\\dfrac{n-3}{n-2}\\cdots\\dfrac{1}{2}\\cdot\\dfrac{\\pi}{2}, & n \\text{ 为正偶数} \\\\[2mm] \\dfrac{n-1}{n}\\cdot\\dfrac{n-3}{n-2}\\cdots\\dfrac{2}{3}, & n \\text{ 为大于 1 的奇数} \\end{cases}$$

例如 $\\int_{-1}^{1}(x^3\\cos x + x^2)\\,\\mathrm{d}x$：$x^3\\cos x$ 是奇函数积分为 $0$，只剩 $2\\int_0^1 x^2\\,\\mathrm{d}x = \\frac23$。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-xcos',
          title: '小测 · 分部积分',
          question: '$\\displaystyle\\int x\\cos x\\,\\mathrm{d}x = $',
          options: ['$x\\sin x - \\cos x + C$', '$x\\sin x + \\cos x + C$', '$-x\\sin x + \\cos x + C$', '$\\frac{x^2}{2}\\sin x + C$'],
          answer: 1,
          explanation: '$u=x$，$\\mathrm{d}v=\\cos x\\,\\mathrm{d}x$：$x\\sin x - \\int\\sin x\\,\\mathrm{d}x = x\\sin x + \\cos x + C$。求导验算：$\\sin x + x\\cos x - \\sin x = x\\cos x$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-sin4',
          title: '小测 · 用公式',
          question: '$\\displaystyle\\int_0^{\\pi/2}\\sin^4 x\\,\\mathrm{d}x = $ ______',
          accept: ['3π/16', '3pi/16', '(3π)/16', '(3pi)/16', '3/16π', '3/16pi', '3*pi/16', '3\\pi/16'],
          placeholder: '如 π/4',
          explanation: '$n=4$ 为偶数：$\\frac34\\cdot\\frac12\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '凑微分：把 $\\varphi\'(x)\\,\\mathrm{d}x$ 凑成 $\\mathrm{d}\\varphi(x)$；常见凑法要熟。',
            '去根号：$\\sqrt{a^2-x^2}$ 用 $a\\sin t$，$\\sqrt{a^2+x^2}$ 用 $a\\tan t$，$\\sqrt{x^2-a^2}$ 用 $a\\sec t$，$\\sqrt[n]{ax+b}$ 整体设 $t$；定积分换元必换限。',
            '分部积分 $\\int u\\,\\mathrm{d}v = uv - \\int v\\,\\mathrm{d}u$，按“反对幂指三”选 $u$。',
            '奇零偶倍、周期函数平移区间、$\\int_0^{\\pi/2}\\sin^n x$ 的递推公式，能省很多计算。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'integral-rational-trig',
      title: '有理函数、三角有理式与简单无理函数的积分',
      minutes: 16,
      goal: '会把有理函数拆成部分分式再积分，会用合适的代换处理三角函数有理式和简单无理函数。',
      syllabus: ['ca.3.5'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['有理函数', '三角换元'],
        quizKeyword: '有理函数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'rational',
          title: '有理函数：部分分式',
          body: `有理函数 $\\dfrac{P(x)}{Q(x)}$ 的积分分三步：

1. **假分式先做除法**：分子次数 $\\ge$ 分母次数时，化成“多项式 + 真分式”。
2. **分母因式分解**，按因式写出部分分式：
   - 因式 $(x-a)^k$ 对应 $\\dfrac{A_1}{x-a}+\\dfrac{A_2}{(x-a)^2}+\\cdots+\\dfrac{A_k}{(x-a)^k}$；
   - 不可再分的二次因式 $x^2+px+q$（$p^2-4q<0$）对应 $\\dfrac{Bx+C}{x^2+px+q}$。
3. **待定系数**：通分比较系数，或代入特殊点（如分母的零点）。

拆完只剩几种基本积分：$\\frac{1}{x-a}$ 得对数，$\\frac{1}{(x-a)^k}$ 得幂函数，$\\frac{Bx+C}{x^2+px+q}$ 拆成“凑分母的导数”（得对数）加“配方”（得反正切）。`,
        },
        {
          kind: 'example',
          id: 'ex-partial',
          title: '例题 · 部分分式',
          problem: '求 $\\displaystyle\\int \\frac{2x+1}{(x-1)(x^2+1)}\\,\\mathrm{d}x$。',
          steps: [
            '设 $\\dfrac{2x+1}{(x-1)(x^2+1)} = \\dfrac{A}{x-1} + \\dfrac{Bx+C}{x^2+1}$，通分得 $2x+1 = A(x^2+1) + (Bx+C)(x-1)$。',
            '令 $x=1$：$3=2A$，$A=\\frac32$。比较 $x^2$ 系数：$0=A+B$，$B=-\\frac32$。比较常数项：$1=A-C$，$C=\\frac12$。',
            '$\\int\\frac{3/2}{x-1}\\mathrm{d}x = \\frac32\\ln\\lvert x-1\\rvert$；$\\int\\frac{-\\frac32 x}{x^2+1}\\mathrm{d}x = -\\frac34\\ln(x^2+1)$；$\\int\\frac{1/2}{x^2+1}\\mathrm{d}x = \\frac12\\arctan x$。',
          ],
          answer: '$\\dfrac32\\ln\\lvert x-1\\rvert - \\dfrac34\\ln(x^2+1) + \\dfrac12\\arctan x + C$。',
        },
        {
          kind: 'explain',
          id: 'trig',
          title: '三角函数有理式',
          body: `$R(\\sin x,\\cos x)$ 指由 $\\sin x$、$\\cos x$ 经四则运算得到的式子。

**万能代换**：令 $t=\\tan\\dfrac{x}{2}$，则

$$\\sin x = \\frac{2t}{1+t^2},\\quad \\cos x = \\frac{1-t^2}{1+t^2},\\quad \\mathrm{d}x = \\frac{2}{1+t^2}\\mathrm{d}t$$

一定能化成有理函数，但往往很繁，先看能不能用更简单的代换：

- 把 $\\sin x$ 换成 $-\\sin x$ 式子变号（关于 $\\sin x$ 是“奇”的）：令 $u=\\cos x$；
- 关于 $\\cos x$ 是“奇”的：令 $u=\\sin x$；
- $\\sin x$、$\\cos x$ 同时变号式子不变：令 $u=\\tan x$。

还有：先用倍角、积化和差等恒等式降次或化简。`,
        },
        {
          kind: 'example',
          id: 'ex-weierstrass',
          title: '例题 · 两种代换',
          problem: '求 (1) $\\displaystyle\\int \\sin^3 x\\,\\mathrm{d}x$；(2) $\\displaystyle\\int \\frac{\\mathrm{d}x}{2+\\cos x}$（在 $(-\\pi,\\pi)$ 内）。',
          steps: [
            '(1) 关于 $\\sin x$ 是奇的，令 $u=\\cos x$：$\\sin^3 x\\,\\mathrm{d}x = -(1-\\cos^2 x)\\,\\mathrm{d}\\cos x$。',
            '积分得 $-\\cos x + \\dfrac{\\cos^3 x}{3} + C$。',
            '(2) 用万能代换 $t=\\tan\\frac{x}{2}$：$2+\\cos x = \\dfrac{3+t^2}{1+t^2}$，原式 $=\\displaystyle\\int\\frac{2}{3+t^2}\\,\\mathrm{d}t$。',
            '$= \\dfrac{2}{\\sqrt3}\\arctan\\dfrac{t}{\\sqrt3} + C$，再把 $t$ 换回 $\\tan\\frac{x}{2}$。',
          ],
          answer: '(1) $-\\cos x + \\frac13\\cos^3 x + C$；(2) $\\dfrac{2}{\\sqrt3}\\arctan\\left(\\dfrac{1}{\\sqrt3}\\tan\\dfrac{x}{2}\\right) + C$。',
        },
        {
          kind: 'explain',
          id: 'irrational',
          title: '简单无理函数',
          body: `含 $\\sqrt[n]{ax+b}$ 或 $\\sqrt[n]{\\dfrac{ax+b}{cx+d}}$ 时，**把整个根式设为 $t$**，解出 $x$ 后代入，就化成了 $t$ 的有理函数。

同时含 $\\sqrt{x}$ 和 $\\sqrt[3]{x}$ 时，令 $t=\\sqrt[6]{x}$（取根指数的最小公倍数），两个根号一起消掉。

含 $\\sqrt{a^2\\pm x^2}$、$\\sqrt{x^2-a^2}$ 的，用上一课的三角代换。`,
        },
        {
          kind: 'example',
          id: 'ex-root',
          title: '例题 · 根式代换',
          problem: '求 $\\displaystyle\\int \\frac{\\mathrm{d}x}{1+\\sqrt{x}}$。',
          steps: [
            '令 $t=\\sqrt{x}$（$t\\ge 0$），$x=t^2$，$\\mathrm{d}x=2t\\,\\mathrm{d}t$。',
            '原式 $=\\displaystyle\\int\\frac{2t}{1+t}\\,\\mathrm{d}t = 2\\int\\Big(1-\\frac{1}{1+t}\\Big)\\mathrm{d}t = 2t - 2\\ln(1+t) + C$。',
            '换回 $x$。',
          ],
          answer: '$2\\sqrt{x} - 2\\ln(1+\\sqrt{x}) + C$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-trig-sub',
          title: '小测 · 选代换',
          question: '求 $\\displaystyle\\int \\sin^2 x\\cos^3 x\\,\\mathrm{d}x$，最简便的代换是',
          options: ['$u=\\cos x$', '$u=\\sin x$', '$u=\\tan x$', '$t=\\tan\\frac{x}{2}$'],
          answer: 1,
          explanation: '式子关于 $\\cos x$ 是奇的：$\\sin^2 x\\cos^3 x\\,\\mathrm{d}x = \\sin^2 x(1-\\sin^2 x)\\,\\mathrm{d}\\sin x$，令 $u=\\sin x$ 直接变成多项式积分。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-partial',
          title: '小测 · 部分分式算定积分',
          question: '$\\displaystyle\\int_0^1 \\frac{\\mathrm{d}x}{(x+1)(x+2)} = $ ______',
          accept: ['ln(4/3)', 'ln4/3', '2ln2-ln3', 'ln4-ln3', '2ln(2)-ln(3)', 'ln(4)-ln(3)', 'ln\\frac{4}{3}'],
          placeholder: '如 ln2',
          explanation: '$\\dfrac{1}{(x+1)(x+2)} = \\dfrac{1}{x+1} - \\dfrac{1}{x+2}$，积分得 $\\ln\\dfrac{x+1}{x+2}\\Big|_0^1 = \\ln\\dfrac23 - \\ln\\dfrac12 = \\ln\\dfrac43$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '有理函数：假分式先除，分母分解，按因式写部分分式，待定系数后逐项积分。',
            '$\\frac{Bx+C}{x^2+px+q}$：凑出分母的导数得对数，剩余部分配方得反正切。',
            '三角有理式：先看奇偶性选 $u=\\cos x$、$u=\\sin x$ 或 $u=\\tan x$，万能代换 $t=\\tan\\frac{x}{2}$ 兜底。',
            '简单无理函数：整个根式设为 $t$，化为有理函数。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 6 课
    {
      id: 'integral-improper-application',
      title: '反常积分与定积分的应用',
      minutes: 18,
      goal: '会计算两类反常积分，用 $p$ 积分和比较判别判断敛散；会用定积分求面积和旋转体体积。',
      syllabus: ['ca.3.6', 'ca.3.7'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: [
          '反常积分',
          '定积分的应用',
          '定积分应用',
          '定积分的几何应用',
          '定积分几何应用',
          '反常积分的几何应用',
          '物理应用',
          '旋转体',
          '弧长',
          '极坐标下的面积',
          '求面积',
        ],
        quizKeyword: '反常积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'improper',
          title: '两类反常积分',
          body: `**无穷区间**：$\\displaystyle\\int_a^{+\\infty} f(x)\\,\\mathrm{d}x = \\lim_{b\\to+\\infty}\\int_a^b f(x)\\,\\mathrm{d}x$，极限存在叫收敛，否则发散。

$\\int_{-\\infty}^{+\\infty}$ 要在中间任取一点拆成两个，**两个都收敛**才算收敛。

**无界函数**（瑕积分）：$f$ 在 $a$ 点附近无界（$a$ 叫瑕点），则

$$\\int_a^b f(x)\\,\\mathrm{d}x = \\lim_{\\varepsilon\\to 0^+}\\int_{a+\\varepsilon}^b f(x)\\,\\mathrm{d}x$$

瑕点在区间内部时，同样从瑕点拆开，两段都收敛才收敛。

计算时可以照常用牛顿—莱布尼茨公式，把 $F(+\\infty)$ 理解为 $\\lim\\limits_{x\\to+\\infty}F(x)$。`,
          callout: { tone: 'warn', text: '定积分里藏着的瑕点最容易漏看：拿到 $\\int_a^b$ 先检查被积函数在区间上是否有界。' },
        },
        {
          kind: 'explain',
          id: 'p-test',
          title: '判敛散：$p$ 积分与比较',
          body: `两个基准结论（$a>0$）：

$$\\int_a^{+\\infty}\\frac{\\mathrm{d}x}{x^p}\\ \\begin{cases}\\text{收敛}, & p>1\\\\ \\text{发散}, & p\\le 1\\end{cases} \\qquad \\int_0^a\\frac{\\mathrm{d}x}{x^p}\\ \\begin{cases}\\text{收敛}, & p<1\\\\ \\text{发散}, & p\\ge 1\\end{cases}$$

**比较判别**（被积函数非负）：大的收敛则小的收敛，小的发散则大的发散。

**极限形式**最好用：若 $x\\to+\\infty$（或 $x\\to$ 瑕点）时 $f(x)$ 与 $\\dfrac{1}{x^p}$（或 $\\dfrac{1}{(x-a)^p}$）是同阶无穷小/无穷大，则二者同敛散。`,
          callout: { tone: 'tip', text: '记法：无穷远处要衰减得够快（$p>1$），瑕点处要发散得够慢（$p<1$）；$p=1$ 两种都发散。' },
        },
        {
          kind: 'example',
          id: 'ex-compute',
          title: '例题 · 计算反常积分',
          problem: '计算 (1) $\\displaystyle\\int_0^{+\\infty} xe^{-x}\\,\\mathrm{d}x$；(2) $\\displaystyle\\int_{-\\infty}^{+\\infty}\\frac{\\mathrm{d}x}{1+x^2}$。',
          steps: [
            '(1) 分部积分：$\\int xe^{-x}\\,\\mathrm{d}x = -xe^{-x} - e^{-x} + C$。',
            '$\\lim\\limits_{x\\to+\\infty}(-xe^{-x}-e^{-x}) = 0$，$x=0$ 处值为 $-1$，所以积分 $=0-(-1)=1$。',
            '(2) 从 $0$ 拆开：$\\int_0^{+\\infty}\\frac{\\mathrm{d}x}{1+x^2} = \\frac{\\pi}{2}$，$\\int_{-\\infty}^{0}\\frac{\\mathrm{d}x}{1+x^2} = \\frac{\\pi}{2}$，都收敛。',
            '相加得 $\\pi$。',
          ],
          answer: '(1) $1$；(2) $\\pi$。',
        },
        {
          kind: 'example',
          id: 'ex-judge',
          title: '例题 · 两头都要看',
          problem: '判断 $\\displaystyle\\int_0^{+\\infty}\\frac{\\mathrm{d}x}{\\sqrt{x}\\,(1+x)}$ 的敛散性。',
          steps: [
            '$x=0$ 是瑕点，上限又是 $+\\infty$，从 $1$ 拆成两段分别判断。',
            '$\\int_0^1$：$x\\to 0^+$ 时被积函数与 $\\dfrac{1}{x^{1/2}}$ 同阶，$p=\\frac12<1$，收敛。',
            '$\\int_1^{+\\infty}$：$x\\to+\\infty$ 时与 $\\dfrac{1}{x^{3/2}}$ 同阶，$p=\\frac32>1$，收敛。',
            '两段都收敛，原积分收敛。（令 $t=\\sqrt{x}$ 可算出它等于 $\\pi$。）',
          ],
          answer: '收敛，值为 $\\pi$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-converge',
          title: '小测 · 哪个收敛',
          question: '下列反常积分中**收敛**的是',
          options: [
            '$\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{\\sqrt{x}}$',
            '$\\int_0^{1}\\frac{\\mathrm{d}x}{x^2}$',
            '$\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x^2}$',
            '$\\int_{-1}^{1}\\frac{\\mathrm{d}x}{x}$',
          ],
          answer: 2,
          explanation: '无穷区间 $p=2>1$ 收敛，值为 $1$。A：无穷区间 $p=\\frac12\\le 1$ 发散；B：瑕积分 $p=2\\ge 1$ 发散；D：$x=0$ 是瑕点，$\\int_0^1\\frac{\\mathrm{d}x}{x}$ 已发散，整个发散（不能用“奇函数积分为零”）。',
        },
        {
          kind: 'explain',
          id: 'apply',
          title: '定积分的应用：微元法',
          body: `思路：在 $[x, x+\\mathrm{d}x]$ 上写出所求量的近似 $\\mathrm{d}U = f(x)\\,\\mathrm{d}x$，再从 $a$ 积到 $b$。

**平面图形面积**

- 直角坐标：$S = \\int_a^b \\lvert f(x)-g(x)\\rvert\\,\\mathrm{d}x$（先求交点定上下限）；
- 极坐标：$S = \\dfrac12\\int_\\alpha^\\beta r^2(\\theta)\\,\\mathrm{d}\\theta$。

**旋转体体积**（$y=f(x)$，$a\\le x\\le b$）

- 绕 $x$ 轴：$V = \\pi\\int_a^b f^2(x)\\,\\mathrm{d}x$；
- 绕 $y$ 轴（$0\\le a<b$）：$V = 2\\pi\\int_a^b x\\lvert f(x)\\rvert\\,\\mathrm{d}x$。

**函数的平均值**：$\\dfrac{1}{b-a}\\int_a^b f(x)\\,\\mathrm{d}x$。`,
          callout: {
            tone: 'tip',
            text: '卷种差异：平面曲线弧长 $\\int_a^b\\sqrt{1+y\'^2}\\,\\mathrm{d}x$、旋转体侧面积、平行截面面积已知的立体体积，以及功、压力、引力、质心等物理应用为数一、数二要求；数三另有经济应用，如由边际成本求总成本 $C(x)=C(0)+\\int_0^x C\'(t)\\,\\mathrm{d}t$。',
          },
        },
        {
          kind: 'example',
          id: 'ex-area-vol',
          title: '例题 · 面积与旋转体体积',
          problem: '平面图形 $D$ 由 $y=x$ 与 $y=x^2$ 围成。求 (1) $D$ 的面积；(2) $D$ 绕 $x$ 轴旋转一周所得旋转体的体积。',
          steps: [
            '交点：$x=x^2$ 得 $x=0$、$x=1$；在 $[0,1]$ 上 $x \\ge x^2$。',
            '(1) $S = \\int_0^1 (x-x^2)\\,\\mathrm{d}x = \\frac12-\\frac13 = \\frac16$。',
            '(2) 绕 $x$ 轴转出的是“外体积减内体积”：$V=\\pi\\int_0^1 (x^2 - x^4)\\,\\mathrm{d}x$。',
            '$= \\pi\\left(\\frac13-\\frac15\\right) = \\dfrac{2\\pi}{15}$。注意是 $\\pi\\int(f^2-g^2)$，不是 $\\pi\\int(f-g)^2$。',
          ],
          answer: '(1) $\\dfrac16$；(2) $\\dfrac{2\\pi}{15}$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-volume',
          title: '小测 · 旋转体体积',
          question: '曲线 $y=\\sqrt{x}$（$0\\le x\\le 1$）与 $x$ 轴、直线 $x=1$ 围成的图形绕 $x$ 轴旋转一周，体积为 ______',
          accept: ['π/2', 'pi/2', '1/2π', '1/2pi', '\\pi/2', '0.5π'],
          placeholder: '如 π/3',
          explanation: '$V = \\pi\\int_0^1 (\\sqrt{x})^2\\,\\mathrm{d}x = \\pi\\int_0^1 x\\,\\mathrm{d}x = \\dfrac{\\pi}{2}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '反常积分 = 定积分的极限；$\\int_{-\\infty}^{+\\infty}$ 和内部瑕点都要拆开，每段收敛才收敛。',
            '$\\int_a^{+\\infty}\\frac{\\mathrm{d}x}{x^p}$ 在 $p>1$ 时收敛，$\\int_0^a\\frac{\\mathrm{d}x}{x^p}$ 在 $p<1$ 时收敛；非负函数用比较判别（极限形式找同阶的 $x^{-p}$）。',
            '面积 $\\int\\lvert f-g\\rvert\\,\\mathrm{d}x$、极坐标 $\\frac12\\int r^2\\,\\mathrm{d}\\theta$；绕 $x$ 轴 $\\pi\\int f^2$，绕 $y$ 轴 $2\\pi\\int x\\lvert f\\rvert$。',
            '弧长、侧面积、物理应用为数一、数二要求；数三有经济应用。',
          ],
        },
      ],
    },
  ],
}
