import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 随机变量的数字特征（4 课时）
 * 对应数学大纲概率论与数理统计「随机变量的数字特征」全部 3 个考点（pr.4.1 ~ pr.4.3），数一、数三考，数二不考。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

export const PR_MOMENT_CHAPTER: Chapter = {
  id: 'moment',
  title: '随机变量的数字特征',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'moment-expectation',
      title: '数学期望的定义与性质（数一、数三）',
      minutes: 15,
      goal: '会按定义计算离散型和连续型随机变量的期望，熟练运用期望的线性性质。',
      syllabus: ['pr.4.1'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['数学期望', '期望与方差', '数字特征·期望', '独立性与期望'],
        quizKeyword: '数学期望',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '数学期望：概率加权的平均',
          body: `> 适用卷种：**本章数一、数三都考，考法相同；数二不考概率。**

分布描述了随机变量的全部信息，但很多时候只需要几个"代表数字"，最重要的就是**数学期望**（均值）。

- **离散型**：$P\\{X=x_k\\}=p_k$，若 $\\sum_k|x_k|p_k<+\\infty$，则 $E(X)=\\displaystyle\\sum_k x_kp_k$；
- **连续型**：密度 $f(x)$，若 $\\int_{-\\infty}^{+\\infty}|x|f(x)\\,dx<+\\infty$，则 $E(X)=\\displaystyle\\int_{-\\infty}^{+\\infty}xf(x)\\,dx$。

直观上，就是"取值 × 概率"再求和（积分）。`,
          callout: { tone: 'warn', text: '定义要求级数或积分**绝对收敛**，否则期望不存在。选择题里会出现"密度存在但期望不存在"的例子，例如 $f(x)=\\dfrac{1}{\\pi(1+x^2)}$，$\\int|x|f(x)dx$ 发散。' },
        },
        {
          kind: 'example',
          id: 'ex-geo',
          title: '例题 · 几何分布的期望',
          problem: '某人投篮，每次命中率 $p=0.4$，各次独立，投中即停。求所需投篮次数 $X$ 的期望。',
          steps: [
            '$P\\{X=k\\}=(1-p)^{k-1}p$，$k=1,2,\\dots$，即 $X$ 服从几何分布。',
            '$E(X)=\\displaystyle\\sum_{k=1}^{\\infty}k(1-p)^{k-1}p$。记 $q=1-p$，利用 $\\displaystyle\\sum_{k=1}^\\infty kq^{k-1}=\\frac{1}{(1-q)^2}$（对 $\\sum q^k$ 逐项求导）。',
            '$E(X)=p\\cdot\\dfrac1{p^2}=\\dfrac1p=\\dfrac1{0.4}=2.5$。',
          ],
          answer: '$E(X)=\\dfrac1p=2.5$ 次。几何分布的期望 $\\dfrac1p$ 要记住，直观上"命中率 $40\\%$，平均 $2.5$ 次中一次"。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-cont',
          title: '小测 · 连续型期望',
          question: '$X$ 的概率密度为 $f(x)=2x$（$0<x<1$），其余为 $0$。求 $E(X)$。',
          accept: ['2/3', '0.667', '0.6667'],
          placeholder: '写成分数',
          explanation: '$E(X)=\\int_0^1x\\cdot2x\\,dx=\\left.\\dfrac{2x^3}{3}\\right|_0^1=\\dfrac23$。',
        },
        {
          kind: 'explain',
          id: 'props',
          title: '期望的性质',
          body: `设 $C,a,b$ 为常数，所涉期望都存在：

1. $E(C)=C$；
2. $E(aX+b)=aE(X)+b$；
3. $E(X+Y)=E(X)+E(Y)$——**不需要任何独立性条件**，推广到 $n$ 个也成立；
4. 若 $X,Y$ **独立**，则 $E(XY)=E(X)E(Y)$（更一般地，只要不相关就成立）。

性质 3 最有威力：一个复杂的计数型随机变量，可以拆成若干个"示性变量"之和

$$X=X_1+\\cdots+X_n,\\quad X_i=\\begin{cases}1,&\\text{第 }i\\text{ 件事发生}\\\\0,&\\text{否则}\\end{cases}$$

于是 $E(X)=\\sum P\\{\\text{第 }i\\text{ 件事发生}\\}$，完全不需要求 $X$ 的分布。二项分布 $E(X)=np$ 就可以这样一行得到。`,
        },
        {
          kind: 'example',
          id: 'ex-indicator',
          title: '例题 · 拆成示性变量求期望',
          problem: '把 4 个球独立、等可能地放入 4 个盒子（每盒容量不限）。求空盒个数 $X$ 的期望。',
          steps: [
            '令 $X_i=1$ 表示第 $i$ 个盒子空着，否则 $X_i=0$，则 $X=X_1+X_2+X_3+X_4$。',
            '第 $i$ 个盒子空着 ⇔ 4 个球都放进了另外 3 个盒子：$P\\{X_i=1\\}=\\left(\\dfrac34\\right)^4=\\dfrac{81}{256}$。',
            '$E(X)=4\\cdot\\dfrac{81}{256}=\\dfrac{81}{64}$。',
          ],
          answer: '$E(X)=\\dfrac{81}{64}\\approx1.27$。注意 $X_1,\\dots,X_4$ 并不独立，但期望可加性不需要独立。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-props',
          title: '小测 · 哪条需要独立',
          question: '设下列期望都存在。下面等式中，**一般需要附加条件**（如独立或不相关）才成立的是',
          options: [
            '$E(X+Y)=E(X)+E(Y)$',
            '$E(3X-2)=3E(X)-2$',
            '$E(XY)=E(X)E(Y)$',
            '$E(X-Y)=E(X)-E(Y)$',
          ],
          answer: 2,
          explanation: 'A、B、D 都是线性性质，无条件成立。C 要求 $X,Y$ 不相关（独立是它的充分条件）。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '离散 $E(X)=\\sum x_kp_k$，连续 $E(X)=\\int xf(x)dx$，都要求绝对收敛，否则期望不存在。',
            '$E(aX+b)=aE(X)+b$；$E(X+Y)=E(X)+E(Y)$ 无需独立。',
            '$E(XY)=E(X)E(Y)$ 在独立（更一般是不相关）时成立。',
            '计数问题拆成示性变量之和，$E(X)=\\sum P(\\text{各事件})$。几何分布 $E(X)=1/p$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'moment-variance',
      title: '方差、标准差与常见分布的数字特征',
      minutes: 15,
      goal: '掌握方差的计算公式与性质，熟记常见分布的期望和方差并会反求参数。',
      syllabus: ['pr.4.1'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['方差、标准差', '期望与方差', '数字特征·方差', '常见分布数字特征', '泊松分布与二项分布复合', '数字特征·泊松分布', '线性变换'],
        quizKeyword: '方差',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '方差与标准差',
          body: `> 适用卷种：数一、数三。

期望描述"中心在哪"，**方差**描述"离中心有多散"：

$$D(X)=E\\big[(X-E(X))^2\\big]$$

记作 $D(X)$ 或 $\\operatorname{Var}(X)$。**标准差** $\\sigma(X)=\\sqrt{D(X)}$，与 $X$ 同量纲。

计算时几乎总用

$$D(X)=E(X^2)-[E(X)]^2$$

先求 $E(X)$，再求 $E(X^2)$（离散 $\\sum x_k^2p_k$，连续 $\\int x^2f(x)dx$）。

**标准化**：若 $D(X)>0$，$X^*=\\dfrac{X-E(X)}{\\sqrt{D(X)}}$ 满足 $E(X^*)=0$，$D(X^*)=1$。`,
        },
        {
          kind: 'explain',
          id: 'props',
          title: '方差的性质',
          body: `1. $D(C)=0$；反过来 $D(X)=0\\iff P\\{X=C\\}=1$（$C=E(X)$）；
2. $D(aX+b)=a^2D(X)$——平移不改变方差，系数要**平方**；
3. $D(X\\pm Y)=D(X)+D(Y)\\pm2\\operatorname{Cov}(X,Y)$；
4. $X,Y$ 独立（或不相关）时，$D(X\\pm Y)=D(X)+D(Y)$——**减号也变加号**；
5. 对任意常数 $c$，$E(X-c)^2\\ge D(X)$，当且仅当 $c=E(X)$ 时取等号。`,
          callout: { tone: 'warn', text: '$D(2X-3Y)$（独立）$=4D(X)+9D(Y)$，不是 $2D(X)-3D(Y)$。系数平方后都是正的。' },
        },
        {
          kind: 'example',
          id: 'ex-var',
          title: '例题 · 用公式求方差',
          problem: '$X$ 的密度为 $f(x)=2x\\ (0<x<1)$，其余为 $0$。求 $D(X)$ 和 $D(3X+1)$。',
          steps: [
            '$E(X)=\\int_0^1 2x^2dx=\\dfrac23$。',
            '$E(X^2)=\\int_0^1 2x^3dx=\\dfrac12$。',
            '$D(X)=\\dfrac12-\\dfrac49=\\dfrac1{18}$，$D(3X+1)=9\\cdot\\dfrac1{18}=\\dfrac12$。',
          ],
          answer: '$D(X)=\\dfrac1{18}$，$D(3X+1)=\\dfrac12$。',
        },
        {
          kind: 'explain',
          id: 'table',
          title: '常见分布的期望与方差',
          body: `| 分布 | 期望 | 方差 |
| --- | --- | --- |
| 0—1 分布 $B(1,p)$ | $p$ | $p(1-p)$ |
| 二项 $B(n,p)$ | $np$ | $np(1-p)$ |
| 泊松 $P(\\lambda)$ | $\\lambda$ | $\\lambda$ |
| 几何 $G(p)$（首次成功的次数） | $\\dfrac1p$ | $\\dfrac{1-p}{p^2}$ |
| 超几何（$N$ 件含 $M$ 件次品，取 $n$ 件） | $\\dfrac{nM}{N}$ | $\\dfrac{nM}{N}\\left(1-\\dfrac MN\\right)\\dfrac{N-n}{N-1}$ |
| 均匀 $U(a,b)$ | $\\dfrac{a+b}2$ | $\\dfrac{(b-a)^2}{12}$ |
| 指数 $E(\\lambda)$ | $\\dfrac1\\lambda$ | $\\dfrac1{\\lambda^2}$ |
| 正态 $N(\\mu,\\sigma^2)$ | $\\mu$ | $\\sigma^2$ |

这张表要背熟。很多题是"已知期望、方差反求参数"，或者"求 $E(X^2)$"——直接用 $E(X^2)=D(X)+[E(X)]^2$。`,
          callout: { tone: 'tip', text: '指数分布 $E(\\lambda)$ 的参数是"率"，期望是 $1/\\lambda$；若题目把密度写成 $\\frac1\\theta e^{-x/\\theta}$，期望就是 $\\theta$，先看清写法。' },
        },
        {
          kind: 'example',
          id: 'ex-poisson',
          title: '例题 · 由分布特征反求参数',
          problem: '$X\\sim P(\\lambda)$，且 $P\\{X=1\\}=P\\{X=2\\}$。求 $E(X^2)$。',
          steps: [
            '$\\lambda e^{-\\lambda}=\\dfrac{\\lambda^2}{2}e^{-\\lambda}$，$\\lambda>0$，解得 $\\lambda=2$。',
            '泊松分布 $E(X)=D(X)=\\lambda=2$。',
            '$E(X^2)=D(X)+[E(X)]^2=2+4=6$。',
          ],
          answer: '$E(X^2)=6$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-binom',
          title: '小测 · 反求二项分布参数',
          question: '$X\\sim B(n,p)$，$E(X)=2.4$，$D(X)=1.44$。求 $n$。',
          accept: ['6', 'n=6'],
          placeholder: '整数',
          explanation: '$\\dfrac{D(X)}{E(X)}=1-p=\\dfrac{1.44}{2.4}=0.6$，所以 $p=0.4$，$n=\\dfrac{2.4}{0.4}=6$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-lin',
          title: '小测 · 线性组合的方差',
          question: '$X,Y$ 相互独立，$D(X)=4$，$D(Y)=2$。则 $D(2X-3Y)=$',
          options: ['$34$', '$-2$', '$10$', '$22$'],
          answer: 0,
          explanation: '独立时 $D(2X-3Y)=4D(X)+9D(Y)=16+18=34$。$-2$ 是没有平方的 $2\\cdot4-3\\cdot2$；$22$ 是 $16+6$，只给一个系数平方了。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$D(X)=E(X^2)-[E(X)]^2$；标准差 $\\sqrt{D(X)}$；标准化后期望 $0$、方差 $1$。',
            '$D(aX+b)=a^2D(X)$；$D(X\\pm Y)=D(X)+D(Y)\\pm2\\operatorname{Cov}(X,Y)$，独立时减号也变加号。',
            '常见分布的期望方差表必须熟记，泊松 $\\lambda,\\lambda$，指数 $1/\\lambda,1/\\lambda^2$，均匀 $(b-a)^2/12$。',
            '求 $E(X^2)$ 首选 $D(X)+[E(X)]^2$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'moment-function',
      title: '随机变量函数的数学期望',
      minutes: 18,
      goal: '不求分布直接计算 $E[g(X)]$ 与 $E[g(X,Y)]$，会处理最大最小值和经济类最优化应用题。',
      syllabus: ['pr.4.2'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['随机变量函数的数学期望', '最大最小值的期望', '数学期望与方差', '数学期望及基本性质'],
        quizKeyword: '函数的数学期望',
      },
      steps: [
        {
          kind: 'explain',
          id: 'one',
          title: '一维：不必先求 $g(X)$ 的分布',
          body: `> 适用卷种：数一、数三。

$Y=g(X)$ 的期望可以直接用 $X$ 的分布来算：

- 离散：$E[g(X)]=\\displaystyle\\sum_k g(x_k)p_k$；
- 连续：$E[g(X)]=\\displaystyle\\int_{-\\infty}^{+\\infty}g(x)f(x)\\,dx$。

（同样要求绝对收敛。）这省去了"先求 $Y$ 的分布再求期望"的大量工作。`,
          callout: { tone: 'tip', text: '$g$ 是分段函数（如 $\\min(X,1)$、利润函数）时，就按 $g$ 的分段把积分拆开。' },
        },
        {
          kind: 'example',
          id: 'ex-one',
          title: '例题 · 指数分布的函数',
          problem: '$X\\sim E(1)$。求 $E(e^{-2X})$ 和 $E[\\min(X,1)]$。',
          steps: [
            '$E(e^{-2X})=\\int_0^{+\\infty}e^{-2x}e^{-x}dx=\\int_0^{+\\infty}e^{-3x}dx=\\dfrac13$。',
            '$\\min(X,1)=X$（$X<1$），$=1$（$X\\ge1$）。所以 $E[\\min(X,1)]=\\int_0^1xe^{-x}dx+\\int_1^{+\\infty}1\\cdot e^{-x}dx$。',
            '$\\int_0^1xe^{-x}dx=\\left[-(x+1)e^{-x}\\right]_0^1=1-2e^{-1}$；第二项 $=e^{-1}$。',
            '相加：$E[\\min(X,1)]=1-e^{-1}$。',
          ],
          answer: '$E(e^{-2X})=\\dfrac13$，$E[\\min(X,1)]=1-e^{-1}$。',
        },
        {
          kind: 'explain',
          id: 'two',
          title: '二维：对联合分布求和或积分',
          body: `$Z=g(X,Y)$：

- 离散：$E[g(X,Y)]=\\displaystyle\\sum_i\\sum_j g(x_i,y_j)p_{ij}$；
- 连续：$E[g(X,Y)]=\\displaystyle\\iint g(x,y)f(x,y)\\,dx\\,dy$。

所以 $E(XY)$、$E(X^2+Y^2)$、$E|X-Y|$、$E[\\max(X,Y)]$ 等都可以直接用联合分布算，积分区域还是 $f>0$ 的区域。遇到 $\\max$、$\\min$、绝对值，按 $x>y$ 与 $x<y$ 把区域一分为二。`,
        },
        {
          kind: 'example',
          id: 'ex-two',
          title: '例题 · 用联合密度求 $E(XY)$',
          problem: '$(X,Y)$ 的密度为 $f(x,y)=3x\\ (0<y<x<1)$，其余为 $0$。求 $E(XY)$ 和 $E\\left(\\dfrac YX\\right)$。',
          steps: [
            '$E(XY)=\\displaystyle\\int_0^1\\int_0^x xy\\cdot3x\\,dy\\,dx=\\int_0^13x^2\\cdot\\frac{x^2}{2}dx=\\frac{3}{10}$。',
            '$E\\left(\\dfrac YX\\right)=\\displaystyle\\int_0^1\\int_0^x\\frac yx\\cdot3x\\,dy\\,dx=\\int_0^1\\frac{3x^2}{2}dx=\\frac12$。',
          ],
          answer: '$E(XY)=\\dfrac3{10}$，$E\\left(\\dfrac YX\\right)=\\dfrac12$。这里的 $E(XY)$ 下节课求协方差还要用。',
        },
        {
          kind: 'example',
          id: 'ex-maxmin',
          title: '例题 · 最大值、最小值的期望',
          problem: '$X,Y$ 独立，都服从 $U(0,1)$。求 $E[\\max(X,Y)]$、$E[\\min(X,Y)]$ 和 $E|X-Y|$。',
          steps: [
            '联合密度在单位正方形上为 $1$。由对称性，$E[\\max(X,Y)]=2\\displaystyle\\int_0^1\\int_0^x x\\,dy\\,dx=2\\int_0^1x^2dx=\\frac23$。',
            '$\\max+\\min=X+Y$，所以 $E[\\min(X,Y)]=E(X)+E(Y)-\\dfrac23=1-\\dfrac23=\\dfrac13$。',
            '$|X-Y|=\\max(X,Y)-\\min(X,Y)$，所以 $E|X-Y|=\\dfrac23-\\dfrac13=\\dfrac13$。',
          ],
          answer: '$E[\\max]=\\dfrac23$，$E[\\min]=\\dfrac13$，$E|X-Y|=\\dfrac13$。巧用 $\\max+\\min=X+Y$、$\\max-\\min=|X-Y|$ 可以少算两个积分。',
        },
        {
          kind: 'example',
          id: 'ex-profit',
          title: '例题 · 期望利润最大（经济应用，数三尤为常见）',
          problem: '某商品的需求量 $X\\sim U(0,100)$（单位：件）。商店进货 $a$ 件（$0<a<100$），每售出一件获利 $3$ 元，每积压一件亏损 $1$ 元。进货多少件时期望利润最大？',
          steps: [
            '利润 $g(X)=\\begin{cases}3X-(a-X)=4X-a,&X<a\\\\3a,&X\\ge a\\end{cases}$。',
            '$E[g(X)]=\\displaystyle\\int_0^a(4x-a)\\frac{dx}{100}+\\int_a^{100}3a\\cdot\\frac{dx}{100}=\\frac{a^2}{100}+\\frac{3a(100-a)}{100}=3a-\\frac{a^2}{50}$。',
            '对 $a$ 求导：$3-\\dfrac{a}{25}=0$，$a=75$；二阶导为负，是最大值。',
            '最大期望利润 $3\\cdot75-\\dfrac{75^2}{50}=112.5$ 元。',
          ],
          answer: '进货 $75$ 件时期望利润最大，为 $112.5$ 元。套路：写出分段的利润函数 → 用 $E[g(X)]$ 公式积分 → 对决策变量求最值。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-ex2',
          title: '小测 · 求 $E(X^2)$',
          question: '$X\\sim U(0,2)$，求 $E(X^2)$。',
          accept: ['4/3', '1.333', '1.3333'],
          placeholder: '写成分数',
          explanation: '直接积分 $\\int_0^2x^2\\cdot\\tfrac12dx=\\tfrac43$；或用 $D(X)+[E(X)]^2=\\tfrac{4}{12}+1=\\tfrac43$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-exy',
          title: '小测 · 离散型 $E(XY)$',
          question: '$(X,Y)$ 的联合分布律：$P\\{X=0,Y=0\\}=0.1$，$P\\{X=0,Y=1\\}=0.2$，$P\\{X=1,Y=0\\}=0.3$，$P\\{X=1,Y=1\\}=0.4$。则 $E(XY)=$',
          options: ['$0.4$', '$0.42$', '$0.7$', '$1$'],
          answer: 0,
          explanation: '只有 $X=Y=1$ 那一格 $xy\\ne0$，$E(XY)=1\\cdot1\\cdot0.4=0.4$。而 $E(X)E(Y)=0.7\\times0.6=0.42$，两者不等，所以这里的 $X,Y$ 不独立。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '$E[g(X)]=\\sum g(x_k)p_k$ 或 $\\int g(x)f(x)dx$，不用先求 $g(X)$ 的分布。',
            '$E[g(X,Y)]$ 对联合分布律求和或对联合密度积分，区域取 $f>0$ 的部分。',
            '$\\max$、$\\min$、绝对值按 $x>y$、$x<y$ 分区域；记住 $\\max+\\min=X+Y$，$\\max-\\min=|X-Y|$。',
            '经济应用：写分段利润 → 求期望 → 对决策变量求最值。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'moment-covariance',
      title: '矩、协方差与相关系数',
      minutes: 18,
      goal: '会计算协方差和相关系数，掌握它们的性质及不相关的等价条件。',
      syllabus: ['pr.4.3'],
      examLink: {
        domain: 'math',
        subject: '概率论与数理统计',
        chapterAny: ['协方差', '相关系数', '矩及基本性质', '数字特征·二维正态'],
        quizKeyword: '相关系数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'moment',
          title: '矩',
          body: `> 适用卷种：数一、数三。

把期望、方差、协方差统一起来，就是各种**矩**（$k,l$ 为正整数）：

| 名称 | 定义 |
| --- | --- |
| $k$ 阶原点矩 | $E(X^k)$ |
| $k$ 阶中心矩 | $E\\big[(X-E(X))^k\\big]$ |
| $k+l$ 阶混合矩 | $E(X^kY^l)$ |
| $k+l$ 阶混合中心矩 | $E\\big[(X-E(X))^k(Y-E(Y))^l\\big]$ |

于是：期望是一阶原点矩，方差是二阶中心矩，协方差是 $1+1$ 阶混合中心矩。后面数理统计里的"矩估计"用的就是原点矩。`,
        },
        {
          kind: 'explain',
          id: 'cov',
          title: '协方差及其性质',
          body: `$$\\operatorname{Cov}(X,Y)=E\\big[(X-E(X))(Y-E(Y))\\big]=E(XY)-E(X)E(Y)$$

计算几乎总用后一个式子。性质：

1. $\\operatorname{Cov}(X,Y)=\\operatorname{Cov}(Y,X)$，$\\operatorname{Cov}(X,X)=D(X)$；
2. $\\operatorname{Cov}(X,C)=0$；$\\operatorname{Cov}(aX+b,\\ cY+d)=ac\\operatorname{Cov}(X,Y)$；
3. $\\operatorname{Cov}(X_1+X_2,\\ Y)=\\operatorname{Cov}(X_1,Y)+\\operatorname{Cov}(X_2,Y)$（双线性，像多项式乘法一样展开）；
4. $D(X\\pm Y)=D(X)+D(Y)\\pm2\\operatorname{Cov}(X,Y)$。`,
          callout: { tone: 'tip', text: '展开 $\\operatorname{Cov}(aX+bY,\\ cX+dY)=ac\\,D(X)+(ad+bc)\\operatorname{Cov}(X,Y)+bd\\,D(Y)$，和展开 $(aX+bY)(cX+dY)$ 一个样。' },
        },
        {
          kind: 'explain',
          id: 'rho',
          title: '相关系数与不相关',
          body: `$D(X)>0$，$D(Y)>0$ 时，**相关系数**

$$\\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sqrt{D(X)}\\sqrt{D(Y)}}$$

它是两个标准化变量的协方差，没有量纲。性质：

1. $|\\rho_{XY}|\\le1$；
2. $|\\rho_{XY}|=1\\iff$ 存在常数 $a\\ne0,\\ b$ 使 $P\\{Y=aX+b\\}=1$；$a>0$ 时 $\\rho=1$，$a<0$ 时 $\\rho=-1$；
3. $\\rho_{XY}$ 刻画的是**线性**相关程度。

$\\rho_{XY}=0$ 称**不相关**，以下几条互相等价：

$$\\rho_{XY}=0\\iff\\operatorname{Cov}(X,Y)=0\\iff E(XY)=E(X)E(Y)\\iff D(X+Y)=D(X)+D(Y)$$`,
        },
        {
          kind: 'example',
          id: 'ex-rho',
          title: '例题 · 连续型相关系数',
          problem: '$(X,Y)$ 的密度为 $f(x,y)=3x\\ (0<y<x<1)$，其余为 $0$。求 $\\operatorname{Cov}(X,Y)$ 和 $\\rho_{XY}$。',
          steps: [
            '前面已求得 $f_X(x)=3x^2$，$f_Y(y)=\\tfrac32(1-y^2)$，$E(XY)=\\tfrac3{10}$。',
            '$E(X)=\\int_0^13x^3dx=\\tfrac34$，$E(X^2)=\\int_0^13x^4dx=\\tfrac35$，$D(X)=\\tfrac35-\\tfrac9{16}=\\tfrac3{80}$。',
            '$E(Y)=\\int_0^1\\tfrac32y(1-y^2)dy=\\tfrac38$，$E(Y^2)=\\int_0^1\\tfrac32y^2(1-y^2)dy=\\tfrac15$，$D(Y)=\\tfrac15-\\tfrac9{64}=\\tfrac{19}{320}$。',
            '$\\operatorname{Cov}(X,Y)=\\tfrac3{10}-\\tfrac34\\cdot\\tfrac38=\\tfrac{48-45}{160}=\\tfrac3{160}$。',
            '$\\rho_{XY}=\\dfrac{3/160}{\\sqrt{\\frac3{80}\\cdot\\frac{19}{320}}}=\\dfrac{3/160}{\\sqrt{57}/160}=\\dfrac3{\\sqrt{57}}=\\dfrac{\\sqrt{57}}{19}\\approx0.40$。',
          ],
          answer: '$\\operatorname{Cov}(X,Y)=\\dfrac3{160}$，$\\rho_{XY}=\\dfrac{\\sqrt{57}}{19}$。$\\rho>0$，说明 $X$ 大时 $Y$ 也倾向于大，这与区域 $0<y<x$ 的形状一致。',
        },
        {
          kind: 'example',
          id: 'ex-bilinear',
          title: '例题 · 用双线性展开',
          problem: '$D(X)=4$，$D(Y)=9$，$\\rho_{XY}=\\dfrac12$。求 $D(X+Y)$；并求常数 $a$，使 $X+Y$ 与 $X-aY$ 不相关。',
          steps: [
            '$\\operatorname{Cov}(X,Y)=\\rho\\sqrt{D(X)D(Y)}=\\tfrac12\\cdot2\\cdot3=3$。',
            '$D(X+Y)=4+9+2\\cdot3=19$。',
            '$\\operatorname{Cov}(X+Y,\\ X-aY)=D(X)-a\\operatorname{Cov}(X,Y)+\\operatorname{Cov}(Y,X)-aD(Y)=4-3a+3-9a=7-12a$。',
            '令 $7-12a=0$，得 $a=\\dfrac7{12}$。',
          ],
          answer: '$D(X+Y)=19$，$a=\\dfrac{7}{12}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-linear',
          title: '小测 · 线性关系的相关系数',
          question: '设 $D(X)>0$，$Y=3-2X$，则 $\\rho_{XY}=$',
          options: ['$-1$', '$1$', '$-2$', '$0$'],
          answer: 0,
          explanation: '$\\operatorname{Cov}(X,Y)=-2D(X)$，$\\sqrt{D(Y)}=2\\sqrt{D(X)}$，所以 $\\rho=\\dfrac{-2D(X)}{\\sqrt{D(X)}\\cdot2\\sqrt{D(X)}}=-1$。斜率为负的线性关系，相关系数就是 $-1$，与斜率大小无关；$|\\rho|$ 不可能超过 $1$。',
        },
        {
          kind: 'example',
          id: 'ex-normal',
          title: '例题 · 二维正态下的"和"与"差"',
          problem: '$(X,Y)\\sim N(0,0;1,1;\\rho)$，$U=X+Y$，$V=X-Y$。$U$ 与 $V$ 是否独立？',
          steps: [
            '$\\operatorname{Cov}(U,V)=D(X)-D(Y)=1-1=0$，所以 $U,V$ 不相关。',
            '变换系数行列式 $\\begin{vmatrix}1&1\\\\1&-1\\end{vmatrix}=-2\\ne0$，所以 $(U,V)$ 仍服从二维正态分布。',
            '二维正态下不相关 ⇔ 独立，所以 $U,V$ 独立。',
          ],
          answer: '$U$ 与 $V$ 相互独立（只要 $D(X)=D(Y)$ 就成立，与 $\\rho$ 无关）。非正态时只能得出"不相关"。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-var',
          title: '小测 · 由相关系数求方差',
          question: '$D(X)=1$，$D(Y)=4$，$\\rho_{XY}=-\\dfrac12$。求 $D(2X-Y)$。',
          accept: ['12'],
          placeholder: '整数',
          explanation: '$\\operatorname{Cov}(X,Y)=-\\tfrac12\\cdot1\\cdot2=-1$。$D(2X-Y)=4D(X)+D(Y)-2\\cdot2\\operatorname{Cov}(X,Y)=4+4+4=12$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '期望 = 一阶原点矩，方差 = 二阶中心矩，协方差 = 1+1 阶混合中心矩。',
            '$\\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$，双线性，像多项式乘法一样展开；$D(X\\pm Y)=D(X)+D(Y)\\pm2\\operatorname{Cov}$。',
            '$\\rho=\\operatorname{Cov}/(\\sigma_X\\sigma_Y)$，$|\\rho|\\le1$，$|\\rho|=1$ ⇔ 几乎必然线性相关。',
            '不相关 ⇔ $\\operatorname{Cov}=0$ ⇔ $E(XY)=E(X)E(Y)$ ⇔ $D(X+Y)=D(X)+D(Y)$；二维正态下不相关 ⇔ 独立。',
          ],
        },
      ],
    },
  ],
}
