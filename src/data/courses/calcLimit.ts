import type { Chapter } from './schema'

/**
 * 高等数学 · 函数、极限与连续（5 课时）
 * 对应数学大纲高等数学「函数、极限、连续」全部 6 个考点（ca.1.1 ~ ca.1.6），数一、数二、数三共同内容，不讲大纲外内容。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const CALC_LIMIT_CHAPTER: Chapter = {
  id: 'limit',
  title: '函数、极限与连续',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'limit-function',
      title: '函数的概念与性质',
      minutes: 14,
      goal: '抓住函数的两要素，会判断有界、单调、奇偶、周期，会处理复合、反函数与分段函数。',
      syllabus: ['ca.1.1'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['函数的概念', '奇偶性', '函数、极限与连续'],
        quizKeyword: '函数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '函数：一个 $x$ 对应唯一一个 $y$',
          body: `设 $D$ 是一个非空数集，如果按某个法则 $f$，$D$ 中每个 $x$ 都对应**唯一**确定的实数 $y$，就说 $y=f(x)$ 是定义在 $D$ 上的函数。

决定一个函数的只有两样东西：**定义域**和**对应法则**。两者都相同，就是同一个函数，和用什么字母表示无关。

例如 $f(x)=\\dfrac{x^2-1}{x-1}$ 与 $g(x)=x+1$ 不是同一个函数：前者在 $x=1$ 处没有定义。`,
          callout: { tone: 'tip', text: '求定义域常见限制：分母不为 $0$，偶次根号下 $\\ge 0$，对数真数 $>0$，$\\arcsin$、$\\arccos$ 的自变量在 $[-1,1]$ 内。' },
        },
        {
          kind: 'explain',
          id: 'props',
          title: '四个性质：有界、单调、奇偶、周期',
          body: `| 性质 | 含义 | 要点 |
| --- | --- | --- |
| 有界 | 存在 $M>0$，使 $\\lvert f(x)\\rvert\\le M$ 对区间内所有 $x$ 成立 | 与**区间**有关：$\\dfrac1x$ 在 $[1,+\\infty)$ 有界，在 $(0,1)$ 无界 |
| 单调 | $x_1<x_2$ 时总有 $f(x_1)<f(x_2)$（或 $>$） | 也与区间有关 |
| 奇偶 | 奇：$f(-x)=-f(x)$；偶：$f(-x)=f(x)$ | 定义域必须关于原点对称；奇函数若在 $0$ 处有定义，则 $f(0)=0$ |
| 周期 | 存在 $T>0$，使 $f(x+T)=f(x)$ | 通常说的周期指最小正周期 |

运算规律：奇 $\\pm$ 奇 = 奇，偶 $\\pm$ 偶 = 偶，奇 $\\times$ 奇 = 偶，奇 $\\times$ 偶 = 奇。`,
          callout: { tone: 'warn', text: '判断奇偶先看定义域是否关于原点对称，不对称的直接是非奇非偶。' },
        },
        {
          kind: 'example',
          id: 'ex-odd',
          title: '例题 · 判断奇偶性',
          problem: '判断 $f(x)=\\ln\\left(x+\\sqrt{x^2+1}\\right)$ 的奇偶性。',
          steps: [
            '定义域：对任意实数 $x$，$\\sqrt{x^2+1}>|x|\\ge -x$，所以 $x+\\sqrt{x^2+1}>0$，定义域是 $(-\\infty,+\\infty)$，关于原点对称。',
            '算 $f(-x)=\\ln\\left(-x+\\sqrt{x^2+1}\\right)$。',
            '把 $f(x)+f(-x)$ 合成一个对数：$\\ln\\left[(\\sqrt{x^2+1}+x)(\\sqrt{x^2+1}-x)\\right]=\\ln(x^2+1-x^2)=\\ln 1=0$。',
            '所以 $f(-x)=-f(x)$。',
          ],
          answer: '$f(x)$ 是奇函数。这个函数在后面的积分、反函数题里经常出现，值得记住。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-bounded',
          title: '小测 · 哪个有界',
          question: '下列函数在所给区间上**有界**的是',
          options: [
            '$x\\sin x$，$(-\\infty,+\\infty)$',
            '$\\sin\\dfrac1x$，$(0,1)$',
            '$\\dfrac1x$，$(0,1)$',
            '$x^2$，$(-\\infty,+\\infty)$',
          ],
          answer: 1,
          explanation: '$\\left|\\sin\\dfrac1x\\right|\\le 1$，有界。$x\\sin x$ 在 $x=2k\\pi+\\dfrac{\\pi}{2}$ 处取值 $2k\\pi+\\dfrac{\\pi}{2}$，可以任意大；$\\dfrac1x$ 在 $x\\to0^+$ 时无限增大；$x^2$ 也无界。',
        },
        {
          kind: 'explain',
          id: 'kinds',
          title: '复合、反函数、分段、隐函数与初等函数',
          body: `- **复合函数** $y=f(g(x))$：要求 $g(x)$ 的值落在 $f$ 的定义域里，做题时由外向内逐层代入。
- **反函数**：$y=f(x)$ 若一一对应，从中解出 $x=f^{-1}(y)$，再把字母换回得 $y=f^{-1}(x)$。单调函数一定有反函数；$y=f(x)$ 与 $y=f^{-1}(x)$ 的图像关于直线 $y=x$ 对称。
- **分段函数**：不同区间用不同表达式，如 $|x|$、符号函数 $\\operatorname{sgn}x$、取整函数 $[x]$。分段点是讨论极限、连续的重点。
- **隐函数**：由方程 $F(x,y)=0$ 确定的函数，如 $x^2+y^2=1$（$y\\ge0$）确定 $y=\\sqrt{1-x^2}$。
- **初等函数**：由常数和五类基本初等函数（幂、指数、对数、三角、反三角）经过有限次四则运算和复合得到、并能用一个式子表示的函数。`,
        },
        {
          kind: 'example',
          id: 'ex-compose',
          title: '例题 · 复合与反函数',
          problem: '(1) 设 $f(x)=\\begin{cases}1,&|x|\\le1\\\\0,&|x|>1\\end{cases}$，求 $f(f(x))$。\n\n(2) 求 $y=\\dfrac{e^x-e^{-x}}{2}$ 的反函数。',
          steps: [
            '(1) 不管 $x$ 是多少，$f(x)$ 只取 $0$ 或 $1$，都满足 $|f(x)|\\le1$。',
            '所以外层总落在第一段：$f(f(x))=1$，$x\\in(-\\infty,+\\infty)$。',
            '(2) 令 $u=e^x>0$，则 $2y=u-\\dfrac1u$，即 $u^2-2yu-1=0$。',
            '解得 $u=y\\pm\\sqrt{y^2+1}$，因 $u>0$ 只取正号：$e^x=y+\\sqrt{y^2+1}$，$x=\\ln\\left(y+\\sqrt{y^2+1}\\right)$。',
          ],
          answer: '(1) $f(f(x))\\equiv1$；(2) 反函数为 $y=\\ln\\left(x+\\sqrt{x^2+1}\\right)$，$x\\in\\mathbb{R}$——正好是上一道例题里的奇函数。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-period',
          title: '小测 · 最小正周期',
          question: '$f(x)=\\sin^2x$ 的最小正周期是多少？',
          accept: ['π', 'pi', '\\pi', '$\\pi$'],
          placeholder: '如 2π',
          explanation: '$\\sin^2x=\\dfrac{1-\\cos2x}{2}$，$\\cos2x$ 的周期是 $\\pi$，所以最小正周期为 $\\pi$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-ff',
          title: '小测 · 复合一下',
          question: '设 $f(x)=\\dfrac{x}{x-1}$，则 $f(f(x))$ 化简后等于什么（$x\\ne1$）？',
          accept: ['x', '$x$'],
          placeholder: '用 x 表示',
          explanation: '$f(f(x))=\\dfrac{\\frac{x}{x-1}}{\\frac{x}{x-1}-1}=\\dfrac{\\frac{x}{x-1}}{\\frac{1}{x-1}}=x$。这个函数的反函数就是它自己。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '函数由定义域和对应法则两要素确定。',
            '有界、单调与所给区间有关；奇偶先看定义域是否关于原点对称；奇函数在 $0$ 有定义则 $f(0)=0$。',
            '复合函数由外向内代入；单调函数有反函数，图像关于 $y=x$ 对称。',
            '初等函数：基本初等函数经有限次四则运算与复合、用一个式子表示；分段函数的分段点是后面讨论极限、连续的重点。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'limit-definition',
      title: '极限的定义与性质',
      minutes: 16,
      goal: '读懂数列极限与函数极限的定义，会用左右极限判断极限是否存在，掌握唯一性、有界性、保号性。',
      syllabus: ['ca.1.2'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['左极限', '数列敛散', '数列的敛散', '函数、极限、连续·数列', '无穷小与无穷大（概念'],
        quizKeyword: '极限',
      },
      steps: [
        {
          kind: 'explain',
          id: 'seq',
          title: '数列极限：$\\varepsilon$–$N$ 定义',
          body: `$\\lim\\limits_{n\\to\\infty}x_n=a$ 的意思是：

> 对任意给定的 $\\varepsilon>0$，总存在正整数 $N$，当 $n>N$ 时，恒有 $|x_n-a|<\\varepsilon$。

几何上：不管把 $a$ 周围的带子 $(a-\\varepsilon,a+\\varepsilon)$ 收得多窄，从某一项以后，数列的项**全部**落在带子里，外面最多只有有限项。

所以：改变、增加或去掉数列的有限项，不影响它的敛散性和极限值。`,
          callout: { tone: 'tip', text: '$N$ 依赖于 $\\varepsilon$，但不唯一；定义只要求"存在"。' },
        },
        {
          kind: 'explain',
          id: 'func',
          title: '函数极限与左右极限',
          body: `- $x\\to x_0$：$\\lim\\limits_{x\\to x_0}f(x)=A$ 指对任意 $\\varepsilon>0$，存在 $\\delta>0$，当 $0<|x-x_0|<\\delta$ 时，$|f(x)-A|<\\varepsilon$。
- $x\\to\\infty$：对任意 $\\varepsilon>0$，存在 $X>0$，当 $|x|>X$ 时，$|f(x)-A|<\\varepsilon$。

注意 $0<|x-x_0|$：极限只看 $x_0$ **附近**，与 $f$ 在 $x_0$ 处有没有定义、取什么值无关。

只让 $x$ 从左侧靠近得**左极限** $f(x_0^-)$，从右侧靠近得**右极限** $f(x_0^+)$。

$$\\lim_{x\\to x_0}f(x)=A\\iff f(x_0^-)=f(x_0^+)=A$$

同理，$x\\to\\infty$ 时的极限存在 $\\iff$ $x\\to+\\infty$ 与 $x\\to-\\infty$ 的极限都存在且相等。`,
          callout: { tone: 'warn', text: '遇到分段函数的分段点、$e^{\\frac1x}$、$\\arctan\\dfrac1x$、$\\dfrac{|x|}{x}$、$[x]$，一定要分左右算。' },
        },
        {
          kind: 'explain',
          id: 'props',
          title: '极限的性质',
          body: `收敛数列与有极限的函数，有三条基本性质：

1. **唯一性**：极限若存在则唯一。
2. **有界性**：收敛数列一定有界；函数极限存在则在该点某去心邻域内**局部有界**。反过来，有界不一定收敛，如 $(-1)^n$。
3. **保号性**：若 $\\lim f(x)=A>0$，则在某去心邻域内 $f(x)>0$；反过来，若在去心邻域内 $f(x)\\ge0$ 且极限存在，则 $A\\ge0$。

此外，数列收敛于 $a$ 时，它的**任一子数列**也收敛于 $a$。因此找到两个收敛到不同值的子数列，就能断定原数列发散。`,
          callout: { tone: 'warn', text: '保号性反推时等号会"冒出来"：$f(x)>0$ 只能推出 $A\\ge0$，例如 $x^2>0$（$x\\ne0$），但 $\\lim\\limits_{x\\to0}x^2=0$。' },
        },
        {
          kind: 'example',
          id: 'ex-onesided',
          title: '例题 · 分左右求极限',
          problem: '求 $\\lim\\limits_{x\\to0}\\left(\\dfrac{1+2e^{\\frac1x}}{1+e^{\\frac1x}}-\\dfrac{|x|}{2x}\\right)$。',
          steps: [
            '$e^{\\frac1x}$ 与 $\\dfrac{|x|}{x}$ 在 $x=0$ 两侧表现不同，分左右算。',
            '$x\\to0^+$：$\\dfrac1x\\to+\\infty$，$e^{\\frac1x}\\to+\\infty$。分子分母同除以 $e^{\\frac1x}$：$\\dfrac{e^{-\\frac1x}+2}{e^{-\\frac1x}+1}\\to2$；又 $\\dfrac{|x|}{2x}=\\dfrac12$。右极限 $=2-\\dfrac12=\\dfrac32$。',
            '$x\\to0^-$：$\\dfrac1x\\to-\\infty$，$e^{\\frac1x}\\to0$，第一项 $\\to\\dfrac{1}{1}=1$；又 $\\dfrac{|x|}{2x}=-\\dfrac12$。左极限 $=1+\\dfrac12=\\dfrac32$。',
            '左右极限相等。',
          ],
          answer: '极限存在，等于 $\\dfrac32$。',
        },
        {
          kind: 'example',
          id: 'ex-subseq',
          title: '例题 · 用子数列判断发散',
          problem: '判断数列 $x_n=(-1)^n\\dfrac{n}{n+1}$ 是否收敛。',
          steps: [
            '取偶数项：$x_{2k}=\\dfrac{2k}{2k+1}\\to1$。',
            '取奇数项：$x_{2k-1}=-\\dfrac{2k-1}{2k}\\to-1$。',
            '两个子数列极限不同，而收敛数列的所有子数列极限都相同。',
            '另外它有界（$|x_n|<1$），这正说明"有界"推不出"收敛"。',
          ],
          answer: '数列发散。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-arctan',
          title: '小测 · 左极限',
          question: '$\\lim\\limits_{x\\to0^-}\\arctan\\dfrac1x=$ ？',
          accept: ['-π/2', '-pi/2', '-\\pi/2', '-\\frac{\\pi}{2}', '-1/2π', '-π／2'],
          placeholder: '如 π/2',
          explanation: '$x\\to0^-$ 时 $\\dfrac1x\\to-\\infty$，$\\arctan\\dfrac1x\\to-\\dfrac{\\pi}{2}$。右极限是 $\\dfrac{\\pi}{2}$，所以 $\\lim\\limits_{x\\to0}\\arctan\\dfrac1x$ 不存在。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-sign',
          title: '小测 · 保号性',
          question: '设 $\\lim\\limits_{x\\to a}\\dfrac{f(x)}{(x-a)^2}=-1$，则在 $x=a$ 的某去心邻域内',
          options: ['$f(x)>0$', '$f(x)<0$', '$f(x)$ 的符号不能确定', '$f(x)=0$'],
          answer: 1,
          explanation: '由保号性，在某去心邻域内 $\\dfrac{f(x)}{(x-a)^2}<0$；而 $(x-a)^2>0$，所以 $f(x)<0$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-floor',
          title: '小测 · 取整函数',
          question: '$f(x)=[x]$（不超过 $x$ 的最大整数），则在 $x=1$ 处',
          options: ['左极限 $1$，右极限 $1$，极限为 $1$', '左极限 $0$，右极限 $1$，极限不存在', '左极限 $1$，右极限 $0$，极限不存在', '左右极限都是 $0$'],
          answer: 1,
          explanation: '$x\\to1^-$ 时 $x\\in(0,1)$，$[x]=0$；$x\\to1^+$ 时 $x\\in(1,2)$，$[x]=1$。左右极限不等，极限不存在。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '数列极限：任给 $\\varepsilon$，存在 $N$，$n>N$ 后 $|x_n-a|<\\varepsilon$；有限项不影响敛散性。',
            '函数极限只看去心邻域，与该点函数值无关；极限存在 $\\iff$ 左右极限都存在且相等。',
            '性质：唯一性、（局部）有界性、（局部）保号性；保号性反推只能得到 $\\ge$ 或 $\\le$。',
            '两个子数列极限不同 $\\Rightarrow$ 数列发散；有界不一定收敛。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'limit-infinitesimal',
      title: '无穷小及其比较',
      minutes: 16,
      goal: '理解无穷小与无穷大，会比较无穷小的阶，熟记常用等价无穷小并正确替换。',
      syllabus: ['ca.1.3'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['无穷小'],
        quizKeyword: '无穷小',
      },
      steps: [
        {
          kind: 'explain',
          id: 'what',
          title: '无穷小与无穷大',
          body: `- **无穷小**：在某个变化过程中极限为 $0$ 的量。如 $x\\to0$ 时 $\\sin x$ 是无穷小。说无穷小一定要带上变化过程：$x\\to1$ 时 $\\sin x$ 就不是。
- **无穷大**：在某个变化过程中绝对值无限增大的量，记作 $\\lim f(x)=\\infty$（此时极限按定义是不存在的）。

几个常用结论：

1. $\\lim f(x)=A\\iff f(x)=A+\\alpha$，其中 $\\alpha$ 是同一过程下的无穷小。
2. 同一过程中，无穷大的倒数是无穷小；不取零值的无穷小的倒数是无穷大。
3. 有限个无穷小的和、积仍是无穷小。
4. **有界函数与无穷小的乘积是无穷小**，如 $\\lim\\limits_{x\\to0}x\\sin\\dfrac1x=0$。`,
          callout: { tone: 'warn', text: '无穷大一定无界，无界不一定是无穷大。例如 $x\\sin x$ 在 $(-\\infty,+\\infty)$ 上无界，但 $x\\to\\infty$ 时它并不是无穷大（在 $x=k\\pi$ 处取 $0$）。' },
        },
        {
          kind: 'explain',
          id: 'compare',
          title: '无穷小的比较：谁趋于 0 更快',
          body: `设同一过程中 $\\alpha\\to0$，$\\beta\\to0$，且 $\\alpha\\ne0$，看比值 $\\lim\\dfrac{\\beta}{\\alpha}$：

| 极限值 | 说法 | 记号 |
| --- | --- | --- |
| $0$ | $\\beta$ 是比 $\\alpha$ **高阶**的无穷小 | $\\beta=o(\\alpha)$ |
| $\\infty$ | $\\beta$ 是比 $\\alpha$ **低阶**的无穷小 | |
| $c\\ne0$ | **同阶**无穷小 | |
| $1$ | **等价**无穷小 | $\\beta\\sim\\alpha$ |
| $\\lim\\dfrac{\\beta}{\\alpha^k}=c\\ne0$（$k>0$） | $\\beta$ 是关于 $\\alpha$ 的 **$k$ 阶**无穷小 | |

$x\\to0$ 时说"$k$ 阶无穷小"，默认是关于 $x$ 的，即 $\\beta\\sim cx^k$。`,
          callout: { tone: 'tip', text: '比值的极限也可能不存在，此时两者不能比较，例如 $x\\to0$ 时的 $x\\sin\\dfrac1x$ 与 $x$。' },
        },
        {
          kind: 'explain',
          id: 'table',
          title: '常用等价无穷小（$x\\to0$）',
          body: `| 等价关系 | |
| --- | --- |
| $\\sin x\\sim x$，$\\tan x\\sim x$ | $\\arcsin x\\sim x$，$\\arctan x\\sim x$ |
| $\\ln(1+x)\\sim x$ | $e^x-1\\sim x$ |
| $a^x-1\\sim x\\ln a$（$a>0,a\\ne1$） | $(1+x)^{\\mu}-1\\sim\\mu x$ |
| $1-\\cos x\\sim\\dfrac12x^2$ | |

前两个由下一课的重要极限 $\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x}=1$ 和 $\\lim\\limits_{x\\to0}(1+x)^{\\frac1x}=e$ 得到，其余都可以由它们推出。

表里的 $x$ 可以换成**任何趋于 $0$ 的式子**：$x\\to0$ 时 $\\ln(1+x^2)\\sim x^2$，$e^{\\sin x}-1\\sim\\sin x\\sim x$。`,
        },
        {
          kind: 'explain',
          id: 'replace',
          title: '等价替换：乘除可换，加减慎换',
          body: `若 $\\alpha\\sim\\alpha'$，$\\beta\\sim\\beta'$，且 $\\lim\\dfrac{\\beta'}{\\alpha'}$ 存在，则

$$\\lim\\frac{\\beta}{\\alpha}=\\lim\\frac{\\beta'}{\\alpha'}$$

也就是说，极限式中作为**乘积或商的因子**的无穷小，可以整体换成它的等价无穷小。`,
          callout: { tone: 'warn', text: '加减中的项不能随手各自替换。$\\dfrac{\\tan x-\\sin x}{x^3}$ 若把 $\\tan x$、$\\sin x$ 都换成 $x$，分子变成 $0$，得出错误结果 $0$。应先化成乘积再替换。' },
        },
        {
          kind: 'example',
          id: 'ex-tan-sin',
          title: '例题 · 先化积再替换',
          problem: '求 $\\lim\\limits_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^3}$。',
          steps: [
            '化成乘积：$\\tan x-\\sin x=\\tan x\\,(1-\\cos x)$。',
            '两个因子分别替换：$\\tan x\\sim x$，$1-\\cos x\\sim\\dfrac12x^2$，所以分子 $\\sim\\dfrac12x^3$。',
            '原式 $=\\lim\\limits_{x\\to0}\\dfrac{\\frac12x^3}{x^3}=\\dfrac12$。',
          ],
          answer: '$\\dfrac12$。顺带得到：$x\\to0$ 时 $\\tan x-\\sin x$ 是 $x$ 的 $3$ 阶无穷小。',
        },
        {
          kind: 'example',
          id: 'ex-order',
          title: '例题 · 求无穷小的阶',
          problem: '$x\\to0$ 时，$\\left(\\sqrt{1+x^2}-1\\right)\\sin x$ 是 $x$ 的几阶无穷小？',
          steps: [
            '$\\sqrt{1+x^2}-1=(1+x^2)^{\\frac12}-1\\sim\\dfrac12x^2$。',
            '$\\sin x\\sim x$。',
            '乘积 $\\sim\\dfrac12x^2\\cdot x=\\dfrac12x^3$，即 $\\lim\\limits_{x\\to0}\\dfrac{(\\sqrt{1+x^2}-1)\\sin x}{x^3}=\\dfrac12\\ne0$。',
          ],
          answer: '$3$ 阶无穷小。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-equiv',
          title: '小测 · 哪个与 $x$ 等价',
          question: '当 $x\\to0$ 时，下列无穷小中与 $x$ **等价**的是',
          options: ['$\\ln(1+2x)$', '$e^x-1$', '$1-\\cos x$', '$\\sqrt{1+x}-1$'],
          answer: 1,
          explanation: '$e^x-1\\sim x$。其余：$\\ln(1+2x)\\sim2x$（同阶不等价），$1-\\cos x\\sim\\dfrac12x^2$（高阶），$\\sqrt{1+x}-1\\sim\\dfrac12x$（同阶不等价）。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-ratio',
          title: '小测 · 替换求极限',
          question: '$\\lim\\limits_{x\\to0}\\dfrac{\\ln(1+3x)}{\\sin2x}=$ ？',
          accept: ['3/2', '1.5', '\\frac{3}{2}', '\\frac32', '3／2'],
          placeholder: '分数或小数',
          explanation: '$\\ln(1+3x)\\sim3x$，$\\sin2x\\sim2x$，原式 $=\\dfrac{3x}{2x}=\\dfrac32$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '无穷小、无穷大都要带上变化过程；有界量 $\\times$ 无穷小 = 无穷小；无穷大必无界，反之不然。',
            '看 $\\lim\\dfrac{\\beta}{\\alpha}$：$0$ 高阶、$\\infty$ 低阶、$c\\ne0$ 同阶、$1$ 等价；$\\beta\\sim cx^k$ 即 $k$ 阶。',
            '熟记 $x\\to0$ 的等价表：$\\sin x,\\tan x,\\arcsin x,\\arctan x,\\ln(1+x),e^x-1\\sim x$；$1-\\cos x\\sim\\frac12x^2$；$(1+x)^\\mu-1\\sim\\mu x$。',
            '因子可以整体替换，加减项先化成乘积再换。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'limit-compute',
      title: '极限运算：四则、两个准则与两个重要极限',
      minutes: 18,
      goal: '会用四则运算法则、夹逼准则、单调有界准则和两个重要极限计算常见类型的极限。',
      syllabus: ['ca.1.4'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['两个重要极限', '极限存在准则', '单调有界', '1^\\infty', '确定极限中的参数', '极限计算', '未定式极限', '幂指函数', '函数极限的计算', '函数极限（等价无穷小）'],
        quizKeyword: '极限',
      },
      steps: [
        {
          kind: 'explain',
          id: 'arith',
          title: '四则运算法则与常见变形',
          body: `若 $\\lim f(x)=A$，$\\lim g(x)=B$ 都**存在**，则

$$\\lim[f\\pm g]=A\\pm B,\\quad \\lim fg=AB,\\quad \\lim\\frac fg=\\frac AB\\ (B\\ne0)$$

法则只在各部分极限都存在时才能拆开用。遇到 $\\dfrac00$、$\\dfrac{\\infty}{\\infty}$、$\\infty-\\infty$ 等未定式，要先变形：

- $\\dfrac{\\infty}{\\infty}$ 型的有理式：分子分母同除以最高次幂。$x\\to\\infty$ 时，分子次数 $<$ 分母为 $0$，相等为最高次系数之比，$>$ 为 $\\infty$。
- $\\dfrac00$ 型：因式分解约去零因子、根式有理化，或用上一课的等价无穷小替换。
- $\\infty-\\infty$ 型：通分或有理化，化成分式。`,
          callout: { tone: 'tip', text: '$\\dfrac00$、$\\dfrac{\\infty}{\\infty}$ 型还有一个利器——洛必达法则，它要用到导数，放在后面的微分学一章再学。' },
        },
        {
          kind: 'example',
          id: 'ex-arith',
          title: '例题 · 有理式与 $\\infty-\\infty$',
          problem: '求 (1) $\\lim\\limits_{x\\to\\infty}\\dfrac{3x^2-x+1}{2x^2+5}$；(2) $\\lim\\limits_{x\\to+\\infty}\\left(\\sqrt{x^2+x}-x\\right)$。',
          steps: [
            '(1) 分子分母同除以 $x^2$：$\\dfrac{3-\\frac1x+\\frac1{x^2}}{2+\\frac5{x^2}}\\to\\dfrac32$。',
            '(2) $\\infty-\\infty$ 型，分子有理化：$\\sqrt{x^2+x}-x=\\dfrac{x}{\\sqrt{x^2+x}+x}$。',
            '同除以 $x$（$x>0$）：$\\dfrac{1}{\\sqrt{1+\\frac1x}+1}\\to\\dfrac12$。',
          ],
          answer: '(1) $\\dfrac32$；(2) $\\dfrac12$。',
        },
        {
          kind: 'explain',
          id: 'criteria',
          title: '两个极限存在准则',
          body: `**夹逼准则**：若在某个范围内 $g\\le f\\le h$，且 $\\lim g=\\lim h=A$，则 $\\lim f=A$。

适用于 $n$ 项和、带 $\\sin$、$[x]$ 等不好直接算、但容易放缩的式子。关键是**放缩后两边极限相同**。

**单调有界准则**：单调增加且有上界的数列必收敛；单调减少且有下界的数列也必收敛。

适用于递推数列 $x_{n+1}=f(x_n)$。步骤：先证单调、有界（常用数学归纳法），得到极限 $a$ 存在；再在递推式两边取极限，解方程求 $a$。`,
          callout: { tone: 'warn', text: '必须先证明极限存在，才能对递推式两边取极限。否则会得出荒谬结论：$x_{n+1}=2x_n$，$x_1=1$，取极限得 $a=2a$，$a=0$，但数列趋于 $+\\infty$。' },
        },
        {
          kind: 'example',
          id: 'ex-squeeze',
          title: '例题 · 夹逼准则',
          problem: '求 $\\lim\\limits_{n\\to\\infty}n\\left(\\dfrac1{n^2+1}+\\dfrac1{n^2+2}+\\cdots+\\dfrac1{n^2+n}\\right)$。',
          steps: [
            '括号里共 $n$ 项，每一项介于 $\\dfrac1{n^2+n}$ 与 $\\dfrac1{n^2+1}$ 之间。',
            '所以 $\\dfrac{n\\cdot n}{n^2+n}\\le$ 原式 $\\le\\dfrac{n\\cdot n}{n^2+1}$。',
            '左边 $\\dfrac{n^2}{n^2+n}\\to1$，右边 $\\dfrac{n^2}{n^2+1}\\to1$。',
          ],
          answer: '由夹逼准则，极限为 $1$。',
        },
        {
          kind: 'example',
          id: 'ex-monotone',
          title: '例题 · 单调有界准则',
          problem: '设 $x_1=\\sqrt2$，$x_{n+1}=\\sqrt{2+x_n}$，证明 $\\{x_n\\}$ 收敛并求极限。',
          steps: [
            '有界：$x_1=\\sqrt2<2$；若 $x_k<2$，则 $x_{k+1}=\\sqrt{2+x_k}<\\sqrt4=2$。由归纳法，$0<x_n<2$。',
            '单调：$x_{n+1}^2-x_n^2=2+x_n-x_n^2=(2-x_n)(1+x_n)>0$，而 $x_n>0$，所以 $x_{n+1}>x_n$，单调增加。',
            '单调增加且有上界，极限存在，记为 $a$，且 $a\\ge x_1>0$。',
            '递推式两边取极限：$a=\\sqrt{2+a}$，即 $a^2-a-2=0$，$a=2$ 或 $a=-1$，舍去负值。',
          ],
          answer: '数列收敛，$\\lim\\limits_{n\\to\\infty}x_n=2$。',
        },
        {
          kind: 'explain',
          id: 'two',
          title: '两个重要极限与 $1^\\infty$ 型',
          body: `$$\\lim_{x\\to0}\\frac{\\sin x}{x}=1,\\qquad \\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^x=\\lim_{x\\to0}(1+x)^{\\frac1x}=e$$

用的时候认准**形式**：$\\dfrac{\\sin\\square}{\\square}$ 中 $\\square\\to0$；$(1+\\square)^{\\frac1\\square}$ 中 $\\square\\to0$。

**$1^\\infty$ 型**（底数 $\\to1$，指数 $\\to\\infty$）的通用做法：若 $u\\to1$，$v\\to\\infty$，且 $\\lim v(u-1)=A$，则

$$\\lim u^v=e^{A}$$

原因：$u^v=\\left[(1+(u-1))^{\\frac{1}{u-1}}\\right]^{v(u-1)}$，方括号里趋于 $e$。`,
          callout: { tone: 'warn', text: '看清趋向：$\\lim\\limits_{x\\to\\infty}\\dfrac{\\sin x}{x}=0$（有界 $\\times$ 无穷小），$\\lim\\limits_{x\\to\\infty}x\\sin\\dfrac1x=1$（这才是重要极限的形式）。' },
        },
        {
          kind: 'example',
          id: 'ex-1inf',
          title: '例题 · $1^\\infty$ 型',
          problem: '求 $\\lim\\limits_{x\\to\\infty}\\left(\\dfrac{x+1}{x-1}\\right)^x$。',
          steps: [
            '底数 $\\dfrac{x+1}{x-1}\\to1$，指数 $\\to\\infty$，是 $1^\\infty$ 型。',
            '$u-1=\\dfrac{x+1}{x-1}-1=\\dfrac{2}{x-1}$。',
            '$v(u-1)=\\dfrac{2x}{x-1}\\to2$。',
          ],
          answer: '原式 $=e^2$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-cos',
          title: '小测 · 再来一个 $1^\\infty$',
          question: '$\\lim\\limits_{x\\to0}(\\cos x)^{\\frac1{x^2}}=$ ？',
          accept: ['e^{-1/2}', 'e^(-1/2)', 'e^-1/2', '1/√e', '1/sqrt(e)', 'e^{-\\frac12}', 'e^{-\\frac{1}{2}}', '1/\\sqrt{e}', '\\frac{1}{\\sqrt{e}}', 'e^(-0.5)', 'e^{-0.5}'],
          placeholder: '如 e^{2}',
          explanation: '$1^\\infty$ 型：$\\dfrac{1}{x^2}(\\cos x-1)\\sim\\dfrac{1}{x^2}\\cdot\\left(-\\dfrac{x^2}{2}\\right)=-\\dfrac12$，所以原式 $=e^{-\\frac12}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-param',
          title: '小测 · 确定参数',
          question: '若 $\\lim\\limits_{x\\to\\infty}\\left(\\dfrac{x^2}{x+1}-ax-b\\right)=0$，则',
          options: ['$a=1,\\ b=1$', '$a=1,\\ b=-1$', '$a=-1,\\ b=1$', '$a=0,\\ b=1$'],
          answer: 1,
          explanation: '做除法：$\\dfrac{x^2}{x+1}=x-1+\\dfrac{1}{x+1}$。于是原式 $=(1-a)x-(1+b)+\\dfrac1{x+1}$，极限为 $0$ 需 $1-a=0$ 且 $1+b=0$，即 $a=1$，$b=-1$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '四则法则要求各部分极限存在；未定式先变形：同除最高次、约零因子、有理化、等价替换。',
            '夹逼：放缩后两边极限相同；单调有界：先证存在，再对递推式取极限。',
            '$\\lim\\limits_{x\\to0}\\dfrac{\\sin x}{x}=1$，$\\lim\\limits_{x\\to0}(1+x)^{\\frac1x}=e$，认准形式和趋向。',
            '$1^\\infty$ 型：$\\lim u^v=e^{\\lim v(u-1)}$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'limit-continuity',
      title: '连续、间断点与闭区间上连续函数的性质',
      minutes: 17,
      goal: '会判断函数在一点是否连续，会找间断点并分类，会用最值定理、介值定理和零点定理。',
      syllabus: ['ca.1.5', 'ca.1.6'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['间断点', '函数、极限、连续·函数的连续性', '闭区间连续', '左极限'],
        quizKeyword: '连续',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '连续：极限值等于函数值',
          body: `$f(x)$ 在 $x_0$ 处**连续**，指

$$\\lim_{x\\to x_0}f(x)=f(x_0)$$

它包含三件事：$f$ 在 $x_0$ 有定义；极限存在；两者相等。等价说法：$\\Delta x\\to0$ 时 $\\Delta y=f(x_0+\\Delta x)-f(x_0)\\to0$。

- 左连续：$f(x_0^-)=f(x_0)$；右连续：$f(x_0^+)=f(x_0)$。
- **连续 $\\iff$ 既左连续又右连续**。分段函数在分段点处就按这个判断。

在区间内每一点都连续，就说函数在该区间上连续（端点处只要求单侧连续）。

**初等函数在其定义区间内都是连续的**，因此求初等函数在定义区间内一点的极限，直接代入函数值即可。`,
        },
        {
          kind: 'explain',
          id: 'types',
          title: '间断点的分类',
          body: `三件事有一件不满足，$x_0$ 就是**间断点**。按左右极限分类：

| 类别 | 类型 | 特征 | 例子 |
| --- | --- | --- | --- |
| 第一类（左右极限都存在） | 可去间断点 | 左右极限相等，但不等于 $f(x_0)$ 或 $f$ 在 $x_0$ 无定义 | $\\dfrac{\\sin x}{x}$，$x=0$ |
| | 跳跃间断点 | 左右极限不相等 | $\\dfrac{\\lvert x\\rvert}{x}$，$x=0$ |
| 第二类（左右极限至少一个不存在） | 无穷间断点 | 至少一侧趋于 $\\infty$ | $\\dfrac1x$，$x=0$ |
| | 振荡间断点 | 函数值来回振荡，无极限 | $\\sin\\dfrac1x$，$x=0$ |

可去间断点只要补充或修改该点的函数值，就能变成连续点。`,
          callout: { tone: 'tip', text: '找间断点：初等函数看**没有定义的点**，分段函数看**分段点**，然后逐个分左右算极限。' },
        },
        {
          kind: 'example',
          id: 'ex-classify',
          title: '例题 · 找出间断点并分类',
          problem: '求 $f(x)=\\dfrac{x^2-x}{|x|(x^2-1)}$ 的间断点，并判断类型。',
          steps: [
            '无定义的点：$x=0$，$x=1$，$x=-1$，这三个就是间断点。',
            '化简（$x\\ne0,\\pm1$）：$f(x)=\\dfrac{x(x-1)}{|x|(x-1)(x+1)}=\\dfrac{x}{|x|}\\cdot\\dfrac1{x+1}$。',
            '$x=0$：右极限 $1\\cdot1=1$，左极限 $(-1)\\cdot1=-1$，不相等 $\\Rightarrow$ 跳跃间断点。',
            '$x=1$：$\\lim\\limits_{x\\to1}f(x)=1\\cdot\\dfrac12=\\dfrac12$，极限存在但无定义 $\\Rightarrow$ 可去间断点。',
            '$x=-1$：$\\dfrac{x}{|x|}=-1$，而 $\\dfrac1{x+1}\\to\\infty$ $\\Rightarrow$ 无穷间断点。',
          ],
          answer: '$x=0$ 跳跃（第一类），$x=1$ 可去（第一类），$x=-1$ 无穷（第二类）。',
        },
        {
          kind: 'example',
          id: 'ex-param',
          title: '例题 · 让分段函数连续',
          problem: '设 $f(x)=\\begin{cases}\\dfrac{\\sin2x}{x},&x<0\\\\a,&x=0\\\\\\dfrac{\\ln(1+bx)}{x},&x>0\\end{cases}$ 在 $x=0$ 处连续，求 $a,b$。',
          steps: [
            '左极限：$\\lim\\limits_{x\\to0^-}\\dfrac{\\sin2x}{x}=\\lim\\dfrac{2x}{x}=2$。',
            '右极限：$\\ln(1+bx)\\sim bx$，$\\lim\\limits_{x\\to0^+}\\dfrac{bx}{x}=b$。',
            '连续 $\\iff$ 左极限 $=$ 右极限 $=f(0)$：$2=b=a$。',
          ],
          answer: '$a=2$，$b=2$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-type',
          title: '小测 · 判断类型',
          question: '$x=0$ 是 $f(x)=\\sin\\dfrac1x$ 的',
          options: ['可去间断点', '跳跃间断点', '无穷间断点', '振荡间断点'],
          answer: 3,
          explanation: '$x\\to0$ 时 $\\dfrac1x\\to\\infty$，$\\sin\\dfrac1x$ 在 $-1$ 与 $1$ 之间无限次来回振荡，左右极限都不存在，也不趋于 $\\infty$，属于第二类中的振荡间断点。',
        },
        {
          kind: 'explain',
          id: 'closed',
          title: '闭区间上连续函数的性质',
          body: `设 $f(x)$ 在**闭区间** $[a,b]$ 上连续，则：

1. **有界性与最值定理**：$f$ 在 $[a,b]$ 上有界，且一定能取到最大值 $M$ 和最小值 $m$。
2. **介值定理**：对介于 $m$ 与 $M$ 之间的任意数 $C$，至少存在一点 $\\xi\\in[a,b]$，使 $f(\\xi)=C$。
3. **零点定理**：若 $f(a)\\cdot f(b)<0$，则至少存在一点 $\\xi\\in(a,b)$，使 $f(\\xi)=0$。

零点定理常用来证明"方程在某区间内至少有一个根"。`,
          callout: { tone: 'warn', text: '"闭区间"和"连续"两个条件缺一不可：$\\dfrac1x$ 在 $(0,1]$ 上连续但无界；在 $[0,1]$ 上有一个间断点的函数也可能取不到最大值。' },
        },
        {
          kind: 'example',
          id: 'ex-root',
          title: '例题 · 零点定理证明有根',
          problem: '证明方程 $x^5-3x-1=0$ 在区间 $(1,2)$ 内至少有一个实根。',
          steps: [
            '令 $f(x)=x^5-3x-1$，它是多项式，在 $[1,2]$ 上连续。',
            '$f(1)=1-3-1=-3<0$，$f(2)=32-6-1=25>0$。',
            '$f(1)\\cdot f(2)<0$，由零点定理，存在 $\\xi\\in(1,2)$ 使 $f(\\xi)=0$。',
          ],
          answer: '方程在 $(1,2)$ 内至少有一个实根。（只说明"至少一个"；要证"恰好一个"，还需单调性，后面用导数讨论。）',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-remove',
          title: '小测 · 补充定义',
          question: '$f(x)=\\dfrac{x-1}{x^2-1}$ 在 $x=1$ 处是可去间断点。要使它在 $x=1$ 处连续，应补充定义 $f(1)=$ ？',
          accept: ['1/2', '0.5', '\\frac{1}{2}', '\\frac12', '1／2'],
          placeholder: '分数或小数',
          explanation: '$\\lim\\limits_{x\\to1}\\dfrac{x-1}{(x-1)(x+1)}=\\lim\\limits_{x\\to1}\\dfrac1{x+1}=\\dfrac12$，令 $f(1)=\\dfrac12$ 即可。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-max',
          title: '小测 · 一定能取到最大值吗',
          question: '下列函数在所给区间上**一定能取到最大值**的是',
          options: [
            '$f(x)=x$，$(0,1)$',
            '$f(x)=\\dfrac1x$，$(0,1]$',
            '$f(x)=\\begin{cases}x,&0\\le x<1\\\\0,&x=1\\end{cases}$，$[0,1]$',
            '$f(x)=x^2-2x$，$[0,3]$',
          ],
          answer: 3,
          explanation: '只有 D 是闭区间上的连续函数，由最值定理必取到最大值（$f(3)=3$）。A 是开区间，取不到 $1$；B 无界；C 在 $x=1$ 处间断，函数值无限接近 $1$ 却取不到。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '连续：$\\lim\\limits_{x\\to x_0}f(x)=f(x_0)$；连续 $\\iff$ 左连续且右连续；初等函数在定义区间内连续。',
            '第一类间断点（左右极限都存在）：相等为可去，不等为跳跃；第二类：无穷、振荡等。',
            '找间断点：看无定义点和分段点，逐个算左右极限。',
            '闭区间上的连续函数：有界、取得最值、取得介于最值之间的任何值；$f(a)f(b)<0$ 时 $(a,b)$ 内必有零点。',
          ],
        },
      ],
    },
  ],
}
