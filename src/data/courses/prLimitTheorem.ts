import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 大数定律和中心极限定理（2 课时）
 * 对应数学大纲概率论与数理统计「大数定律和中心极限定理」全部 3 个考点（pr.5.1 ~ pr.5.3），数一、数三考，数二不考。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

const LIMIT_EXAM_LINK = {
  domain: 'math' as const,
  subject: '概率论与数理统计',
  // 真题库里本章标签只有这两类，两课共用
  chapterAny: ['大数定律和中心极限定理', '切比雪夫不等式'],
}

export const PR_LIMIT_THEOREM_CHAPTER: Chapter = {
  id: 'limit-theorem',
  title: '大数定律和中心极限定理',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'limit-theorem-lln',
      title: '切比雪夫不等式与大数定律（数一、数三）',
      minutes: 15,
      goal: '会用切比雪夫不等式估计概率，理解依概率收敛，分清切比雪夫、伯努利、辛钦三个大数定律的条件和结论。',
      syllabus: ['pr.5.1', 'pr.5.2'],
      examLink: { ...LIMIT_EXAM_LINK, quizKeyword: '大数定律' },
      steps: [
        {
          kind: 'explain',
          id: 'chebyshev',
          title: '切比雪夫不等式',
          body: `> 适用卷种：**数一、数三都考，两卷要求相同；数二不考概率。**

设随机变量 $X$ 的期望 $EX$ 和方差 $DX$ 都存在，则对任意 $\\varepsilon>0$，

$$P\\{|X-EX|\\ge\\varepsilon\\}\\le\\frac{DX}{\\varepsilon^2},\\qquad P\\{|X-EX|<\\varepsilon\\}\\ge1-\\frac{DX}{\\varepsilon^2}$$

直观理解：方差越小，$X$ 越集中在期望附近，偏离超过 $\\varepsilon$ 的概率就越小。

它的好处是**不需要知道分布**，只要期望和方差；代价是估计比较粗，只能给出上界或下界。`,
          callout: { tone: 'tip', text: '看到"估计概率""用切比雪夫不等式"，第一步就是凑成 $|X-EX|$ 的形式，算出 $EX$ 和 $DX$。' },
        },
        {
          kind: 'example',
          id: 'ex-cheb',
          title: '例题 · 两个随机变量之和',
          problem: '设 $EX=-2$，$EY=2$，$DX=1$，$DY=4$，$X$ 与 $Y$ 的相关系数 $\\rho_{XY}=-0.5$。用切比雪夫不等式估计 $P\\{|X+Y|\\ge6\\}$。',
          steps: [
            '令 $Z=X+Y$，则 $EZ=-2+2=0$，所以 $|X+Y|=|Z-EZ|$，正好是切比雪夫不等式的形式。',
            '$\\operatorname{Cov}(X,Y)=\\rho_{XY}\\sqrt{DX}\\sqrt{DY}=-0.5\\times1\\times2=-1$。',
            '$DZ=DX+DY+2\\operatorname{Cov}(X,Y)=1+4-2=3$。',
            '$P\\{|Z-EZ|\\ge6\\}\\le\\dfrac{3}{6^2}=\\dfrac{1}{12}$。',
          ],
          answer: '$P\\{|X+Y|\\ge6\\}\\le\\dfrac1{12}$。注意题目要的是"$\\ge$"，给的是上界。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-3sigma',
          title: '小测 · 三倍标准差',
          question: '设 $EX=\\mu$，$DX=\\sigma^2>0$。由切比雪夫不等式，$P\\{|X-\\mu|<3\\sigma\\}\\ge$ ____（填分数）。',
          accept: ['8/9', '\\frac{8}{9}', '\\dfrac{8}{9}', '0.889'],
          placeholder: '如 3/4',
          explanation: '$P\\{|X-\\mu|<3\\sigma\\}\\ge1-\\dfrac{\\sigma^2}{(3\\sigma)^2}=1-\\dfrac19=\\dfrac89$。不论 $X$ 是什么分布都成立。',
        },
        {
          kind: 'explain',
          id: 'conv',
          title: '依概率收敛',
          body: `大数定律说的是"平均值越来越接近某个常数"，"接近"的含义要用**依概率收敛**来刻画：

若对任意 $\\varepsilon>0$，都有
$$\\lim_{n\\to\\infty}P\\{|Y_n-a|<\\varepsilon\\}=1,$$
就说随机变量序列 $Y_n$ **依概率收敛**于常数 $a$，记作 $Y_n\\xrightarrow{P}a$。

意思是：$n$ 足够大时，$Y_n$ 落在 $a$ 的任意小邻域外的概率可以任意小。

常用性质：若 $X_n\\xrightarrow{P}a$，$Y_n\\xrightarrow{P}b$，$g(x,y)$ 在点 $(a,b)$ 连续，则 $g(X_n,Y_n)\\xrightarrow{P}g(a,b)$。例如 $X_n+Y_n\\xrightarrow{P}a+b$，$X_n^2\\xrightarrow{P}a^2$。`,
          callout: { tone: 'warn', text: '依概率收敛不是说"$Y_n$ 最终等于 $a$"，而是"偏离 $a$ 的概率趋于 0"。' },
        },
        {
          kind: 'explain',
          id: 'lln',
          title: '三个大数定律',
          body: `| 名称 | 条件 | 结论 |
| --- | --- | --- |
| 切比雪夫大数定律 | $X_1,X_2,\\dots$ 相互独立，方差都存在且有公共上界 $DX_i\\le C$ | $\\dfrac1n\\sum\\limits_{i=1}^nX_i-\\dfrac1n\\sum\\limits_{i=1}^nEX_i\\xrightarrow{P}0$ |
| 伯努利大数定律 | $n_A$ 是 $n$ 重伯努利试验中 $A$ 发生的次数，$P(A)=p$ | $\\dfrac{n_A}{n}\\xrightarrow{P}p$ |
| 辛钦大数定律 | $X_1,X_2,\\dots$ **独立同分布**，$EX_i=\\mu$ 存在 | $\\dfrac1n\\sum\\limits_{i=1}^nX_i\\xrightarrow{P}\\mu$ |

几点说明：

- 切比雪夫大数定律用切比雪夫不等式就能证：$D\\left(\\frac1n\\sum X_i\\right)\\le\\frac Cn\\to0$。
- 伯努利大数定律是"频率稳定于概率"的数学表述，可看成辛钦大数定律在 $X_i\\sim B(1,p)$ 时的特例。
- 辛钦大数定律**不要求方差存在**，只要同分布、期望存在。

辛钦大数定律最常用：独立同分布时，$\\dfrac1n\\sum X_i^k\\xrightarrow{P}E(X^k)$（只要 $E(X^k)$ 存在），这正是后面矩估计的依据。`,
        },
        {
          kind: 'example',
          id: 'ex-khinchin',
          title: '例题 · 样本二阶矩的极限与估计',
          problem: '设 $X_1,X_2,\\dots$ 独立同分布，都服从区间 $(0,1)$ 上的均匀分布，$Y_n=\\dfrac1n\\sum\\limits_{i=1}^nX_i^2$。\n\n（1）当 $n\\to\\infty$ 时，$Y_n$ 依概率收敛于什么？\n（2）用切比雪夫不等式给出 $P\\{|Y_n-a|\\ge\\varepsilon\\}$ 的上界（$a$ 为（1）中的极限）。',
          steps: [
            '$X_1^2,X_2^2,\\dots$ 也独立同分布，期望 $E(X^2)=\\displaystyle\\int_0^1x^2\\,dx=\\dfrac13$ 存在，由辛钦大数定律 $Y_n\\xrightarrow{P}\\dfrac13$。',
            '$EY_n=\\dfrac13$。再算 $D(X^2)=E(X^4)-[E(X^2)]^2=\\dfrac15-\\dfrac19=\\dfrac4{45}$。',
            '由独立性，$DY_n=\\dfrac1{n^2}\\cdot n\\cdot\\dfrac4{45}=\\dfrac{4}{45n}$。',
            '切比雪夫不等式：$P\\left\\{\\left|Y_n-\\dfrac13\\right|\\ge\\varepsilon\\right\\}\\le\\dfrac{4}{45n\\varepsilon^2}$，且右端 $\\to0$，与（1）一致。',
          ],
          answer: '（1）$Y_n\\xrightarrow{P}\\dfrac13$；（2）$P\\left\\{\\left|Y_n-\\dfrac13\\right|\\ge\\varepsilon\\right\\}\\le\\dfrac{4}{45n\\varepsilon^2}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-lln',
          title: '小测 · 平均值的极限',
          question: '设 $X_1,X_2,\\dots$ 独立同分布，都服从参数为 $\\lambda$ 的指数分布，则当 $n\\to\\infty$ 时，$\\dfrac1n\\sum\\limits_{i=1}^nX_i^2$ 依概率收敛于',
          options: ['$\\dfrac1\\lambda$', '$\\dfrac1{\\lambda^2}$', '$\\dfrac2{\\lambda^2}$', '$\\lambda^2$'],
          answer: 2,
          explanation: '由辛钦大数定律，极限是 $E(X^2)=DX+(EX)^2=\\dfrac1{\\lambda^2}+\\dfrac1{\\lambda^2}=\\dfrac2{\\lambda^2}$。选 $\\dfrac1{\\lambda^2}$ 是把 $E(X^2)$ 当成了 $DX$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '切比雪夫不等式：$P\\{|X-EX|\\ge\\varepsilon\\}\\le\\dfrac{DX}{\\varepsilon^2}$，只用期望和方差，不用分布。',
            '依概率收敛：$\\lim P\\{|Y_n-a|<\\varepsilon\\}=1$；对连续函数保持。',
            '切比雪夫大数定律：独立 + 方差有公共上界；伯努利：频率 $\\to$ 概率；辛钦：独立同分布 + 期望存在。',
            '求"$\\frac1n\\sum g(X_i)$ 依概率收敛于什么"，答案就是 $E[g(X)]$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'limit-theorem-clt',
      title: '中心极限定理（数一、数三）',
      minutes: 16,
      goal: '掌握列维—林德伯格定理与棣莫弗—拉普拉斯定理，会用正态分布近似计算独立和的概率。',
      syllabus: ['pr.5.3'],
      examLink: { ...LIMIT_EXAM_LINK, quizKeyword: '中心极限' },
      steps: [
        {
          kind: 'explain',
          id: 'levy',
          title: '列维—林德伯格定理（独立同分布中心极限定理）',
          body: `> 适用卷种：**数一、数三都考，两卷要求相同；数二不考概率。**

设 $X_1,X_2,\\dots$ **独立同分布**，$EX_i=\\mu$，$DX_i=\\sigma^2>0$，则对任意实数 $x$，

$$\\lim_{n\\to\\infty}P\\left\\{\\frac{\\sum_{i=1}^nX_i-n\\mu}{\\sqrt n\\,\\sigma}\\le x\\right\\}=\\Phi(x)$$

做题时直接用它的近似形式（$n$ 较大）：

$$\\sum_{i=1}^nX_i\\ \\overset{\\text{近似}}{\\sim}\\ N(n\\mu,\\ n\\sigma^2),\\qquad \\overline X=\\frac1n\\sum_{i=1}^nX_i\\ \\overset{\\text{近似}}{\\sim}\\ N\\left(\\mu,\\ \\frac{\\sigma^2}n\\right)$$

不管 $X_i$ 本身是什么分布（均匀、指数、泊松……），只要独立同分布、方差有限，和就近似正态。`,
          callout: { tone: 'tip', text: '套路：求和的期望 $n\\mu$、方差 $n\\sigma^2$ → 标准化 → 查 $\\Phi$。' },
        },
        {
          kind: 'explain',
          id: 'demoivre',
          title: '棣莫弗—拉普拉斯定理（二项分布的正态近似）',
          body: `设 $Y_n\\sim B(n,p)$，$0<p<1$，则对任意实数 $x$，

$$\\lim_{n\\to\\infty}P\\left\\{\\frac{Y_n-np}{\\sqrt{np(1-p)}}\\le x\\right\\}=\\Phi(x)$$

即 $n$ 较大时 $Y_n\\overset{\\text{近似}}{\\sim}N\\big(np,\\ np(1-p)\\big)$。

它是上一条的特例：$Y_n$ 可以写成 $n$ 个独立同分布的 $B(1,p)$ 之和，每个期望 $p$、方差 $p(1-p)$。

**和大数定律的区别**：大数定律只说平均值收敛到一个常数；中心极限定理进一步给出和（或平均值）**近似服从什么分布**，因此能算出具体概率。`,
          callout: { tone: 'warn', text: '标准化时分母是标准差 $\\sqrt{np(1-p)}$，不是方差，这是最常见的失分点。' },
        },
        {
          kind: 'example',
          id: 'ex-levy',
          title: '例题 · 元件寿命之和',
          problem: '某种元件寿命（单位：h）服从均值为 $100$ 的指数分布。现有 $16$ 只这种元件，一只损坏后立即换上下一只，各元件寿命相互独立。求这 $16$ 只元件总共使用超过 $1920$ h 的概率的近似值。（$\\Phi(0.8)=0.7881$）',
          steps: [
            '设第 $i$ 只寿命为 $X_i$，指数分布均值 $100$，方差为均值的平方 $100^2=10^4$。',
            '总寿命 $T=\\sum\\limits_{i=1}^{16}X_i$，$ET=1600$，$DT=16\\times10^4$，标准差 $\\sqrt{DT}=400$。',
            '由列维—林德伯格定理，$T\\overset{\\text{近似}}{\\sim}N(1600,400^2)$。',
            '$P\\{T>1920\\}\\approx1-\\Phi\\left(\\dfrac{1920-1600}{400}\\right)=1-\\Phi(0.8)=0.2119$。',
          ],
          answer: '所求概率约为 $0.2119$。',
        },
        {
          kind: 'example',
          id: 'ex-binom',
          title: '例题 · 部件正常工作的个数',
          problem: '某系统由 $100$ 个相互独立的部件组成，每个部件正常工作的概率为 $0.9$。系统至少要有 $85$ 个部件正常工作才能运行，求系统能运行的概率的近似值。（$\\Phi(1.67)=0.9525$）',
          steps: [
            '正常工作的部件数 $Y\\sim B(100,\\,0.9)$，$np=90$，$np(1-p)=9$，标准差 $3$。',
            '由棣莫弗—拉普拉斯定理，$Y\\overset{\\text{近似}}{\\sim}N(90,3^2)$。',
            '$P\\{Y\\ge85\\}\\approx1-\\Phi\\left(\\dfrac{85-90}{3}\\right)=1-\\Phi\\left(-\\dfrac53\\right)=\\Phi\\left(\\dfrac53\\right)$。',
            '$\\dfrac53\\approx1.67$，查表得 $\\Phi(1.67)=0.9525$。',
          ],
          answer: '系统能运行的概率约为 $0.952$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-binom',
          title: '小测 · 二项分布近似',
          question: '设 $X_1,\\dots,X_{100}$ 独立同分布，$P\\{X_i=1\\}=0.2$，$P\\{X_i=0\\}=0.8$。由中心极限定理，$P\\left\\{\\sum\\limits_{i=1}^{100}X_i\\le24\\right\\}\\approx$',
          options: ['$\\Phi(0.2)$', '$\\Phi(0.25)$', '$\\Phi(1)$', '$\\Phi(4)$'],
          answer: 2,
          explanation: '和服从 $B(100,0.2)$，期望 $20$，方差 $16$，标准差 $4$。$P\\{\\sum X_i\\le24\\}\\approx\\Phi\\left(\\dfrac{24-20}{4}\\right)=\\Phi(1)$。选 $\\Phi(0.25)$ 是除以了方差 $16$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-mean',
          title: '小测 · 样本均值的近似分布',
          question: '设 $X_1,\\dots,X_{36}$ 独立同分布，$EX_i=2$，$DX_i=9$，$\\overline X=\\dfrac1{36}\\sum\\limits_{i=1}^{36}X_i$。由中心极限定理，$P\\{1.5<\\overline X<2.5\\}\\approx2\\Phi(a)-1$，则 $a=$ ____。',
          accept: ['1', '1.0'],
          explanation: '$\\overline X\\overset{\\text{近似}}{\\sim}N\\left(2,\\dfrac9{36}\\right)$，标准差 $0.5$。$P\\{|\\overline X-2|<0.5\\}\\approx2\\Phi\\left(\\dfrac{0.5}{0.5}\\right)-1=2\\Phi(1)-1$，所以 $a=1$。',
        },
        {
          kind: 'example',
          id: 'ex-n',
          title: '例题 · 需要多少次试验（与切比雪夫对比）',
          problem: '独立地抛一枚均匀硬币 $n$ 次，$Y$ 为正面次数。要使 $P\\left\\{\\left|\\dfrac Yn-0.5\\right|<0.05\\right\\}\\ge0.95$，$n$ 至少取多少？分别用中心极限定理和切比雪夫不等式估计。（$\\Phi(1.96)=0.975$）',
          steps: [
            '$Y\\sim B(n,0.5)$，$E\\dfrac Yn=0.5$，$D\\dfrac Yn=\\dfrac{0.25}{n}$，标准差 $\\dfrac{0.5}{\\sqrt n}$。',
            '中心极限定理：$P\\approx2\\Phi\\left(\\dfrac{0.05}{0.5/\\sqrt n}\\right)-1=2\\Phi(0.1\\sqrt n)-1\\ge0.95$，即 $\\Phi(0.1\\sqrt n)\\ge0.975$。',
            '所以 $0.1\\sqrt n\\ge1.96$，$n\\ge384.16$，取 $n=385$。',
            '切比雪夫：$P\\ge1-\\dfrac{0.25/n}{0.05^2}=1-\\dfrac{100}{n}\\ge0.95$，得 $n\\ge2000$。',
          ],
          answer: '中心极限定理给出 $n\\ge385$，切比雪夫不等式给出 $n\\ge2000$。切比雪夫不用分布信息，所以保守得多。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '列维—林德伯格：独立同分布、$DX_i=\\sigma^2>0$ ⇒ $\\sum X_i\\overset{\\text{近似}}{\\sim}N(n\\mu,n\\sigma^2)$，$\\overline X\\overset{\\text{近似}}{\\sim}N(\\mu,\\sigma^2/n)$。',
            '棣莫弗—拉普拉斯：$B(n,p)\\overset{\\text{近似}}{\\sim}N(np,np(1-p))$，是前者的特例。',
            '计算三步：求和的期望与方差 → 用**标准差**标准化 → 查 $\\Phi$。',
            '大数定律管"收敛到常数"，中心极限定理管"近似什么分布"；同样问题，正态近似比切比雪夫估计精确得多。',
          ],
        },
      ],
    },
  ],
}
