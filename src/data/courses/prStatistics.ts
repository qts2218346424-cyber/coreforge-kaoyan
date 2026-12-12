import type { Chapter } from './schema'

/**
 * 概率论与数理统计 · 数理统计的基本概念（3 课时）
 * 对应数学大纲概率论与数理统计「数理统计的基本概念」全部 3 个考点（pr.6.1 ~ pr.6.3），数一、数三考，数二不考。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文。
 */

const STAT_EXAM_LINK = {
  domain: 'math' as const,
  subject: '概率论与数理统计',
  // 真题库里本章只有这两类标签
  chapterAny: ['数理统计的基本概念', '正态总体的常用抽样分布'],
}

export const PR_STATISTICS_CHAPTER: Chapter = {
  id: 'statistics',
  title: '数理统计的基本概念',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'statistics-sample',
      title: '总体、样本与统计量（数一、数三）',
      minutes: 14,
      goal: '理解简单随机样本和统计量，会算样本均值、样本方差、样本矩，掌握 $E\\overline X$、$D\\overline X$、$ES^2$ 三个结论。',
      syllabus: ['pr.6.1'],
      examLink: { ...STAT_EXAM_LINK, quizKeyword: '统计量' },
      steps: [
        {
          kind: 'explain',
          id: 'sample',
          title: '总体与简单随机样本',
          body: `> 适用卷种：**数一、数三都考，两卷要求相同；数二不考概率。**

研究对象的全体叫**总体**，其中每个成员叫**个体**。我们关心的是个体的某个数量指标，所以总体就看成一个随机变量 $X$，它的分布就是总体分布。

从总体中抽 $n$ 个个体观察，得到 $X_1,X_2,\\dots,X_n$。如果满足

1. **独立性**：$X_1,\\dots,X_n$ 相互独立；
2. **代表性**：每个 $X_i$ 都与总体 $X$ 同分布，

就称它为来自总体 $X$ 的**简单随机样本**，$n$ 叫样本容量。抽样后得到的具体数 $x_1,\\dots,x_n$ 叫样本值（观测值）。

若总体密度为 $f(x)$，则样本的联合密度为
$$f(x_1,\\dots,x_n)=\\prod_{i=1}^nf(x_i)$$
离散总体同理，把密度换成分布律。`,
          callout: { tone: 'tip', text: '"简单随机样本" = 独立同分布，且与总体同分布。后面所有计算都从这一句出发。' },
        },
        {
          kind: 'explain',
          id: 'stat',
          title: '统计量与常用统计量',
          body: `样本的函数 $g(X_1,\\dots,X_n)$，如果**不含任何未知参数**，就叫**统计量**。统计量是随机变量，代入样本值后得到一个数。

常用统计量：

| 名称 | 定义 |
| --- | --- |
| 样本均值 | $\\overline X=\\dfrac1n\\sum\\limits_{i=1}^nX_i$ |
| 样本方差 | $S^2=\\dfrac1{n-1}\\sum\\limits_{i=1}^n(X_i-\\overline X)^2$ |
| 样本标准差 | $S=\\sqrt{S^2}$ |
| 样本 $k$ 阶原点矩 | $A_k=\\dfrac1n\\sum\\limits_{i=1}^nX_i^k$（$A_1=\\overline X$） |
| 样本 $k$ 阶中心矩 | $B_k=\\dfrac1n\\sum\\limits_{i=1}^n(X_i-\\overline X)^k$ |

常用恒等式：$\\sum\\limits_{i=1}^n(X_i-\\overline X)^2=\\sum\\limits_{i=1}^nX_i^2-n\\overline X^2$，因此 $B_2=\\dfrac{n-1}nS^2$。`,
          callout: { tone: 'warn', text: '样本方差 $S^2$ 的分母是 $n-1$，二阶中心矩 $B_2$ 的分母是 $n$，两者不要混。' },
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-stat',
          title: '小测 · 哪个不是统计量',
          question: '设 $X_1,\\dots,X_n$ 是来自总体 $N(\\mu,\\sigma^2)$ 的简单随机样本，其中 $\\mu$ 未知、$\\sigma^2$ 已知。下列**不是**统计量的是',
          options: [
            '$\\overline X$',
            '$\\dfrac1{\\sigma^2}\\sum\\limits_{i=1}^n(X_i-\\mu)^2$',
            '$\\dfrac1{\\sigma^2}\\sum\\limits_{i=1}^nX_i^2$',
            '$\\max\\{X_1,\\dots,X_n\\}$',
          ],
          answer: 1,
          explanation: '统计量不能含未知参数。$\\mu$ 未知，所以 B 不是统计量；$\\sigma^2$ 已知，C 是统计量。',
        },
        {
          kind: 'explain',
          id: 'moments',
          title: '样本均值与样本方差的数字特征',
          body: `设总体 $X$ 的 $EX=\\mu$，$DX=\\sigma^2$ 存在，$X_1,\\dots,X_n$ 是简单随机样本。**不论总体是什么分布**，都有

$$E\\overline X=\\mu,\\qquad D\\overline X=\\frac{\\sigma^2}n,\\qquad E(S^2)=\\sigma^2$$

推导 $E(S^2)$：$E\\left[\\sum X_i^2-n\\overline X^2\\right]=n(\\sigma^2+\\mu^2)-n\\left(\\dfrac{\\sigma^2}n+\\mu^2\\right)=(n-1)\\sigma^2$，再除以 $n-1$。

另外，由辛钦大数定律，样本 $k$ 阶原点矩依概率收敛于总体 $k$ 阶原点矩：$A_k\\xrightarrow{P}E(X^k)$（只要后者存在）。`,
          callout: { tone: 'tip', text: '常用推论：$E(\\overline X^2)=D\\overline X+(E\\overline X)^2=\\dfrac{\\sigma^2}n+\\mu^2$。' },
        },
        {
          kind: 'example',
          id: 'ex-data',
          title: '例题 · 由样本值计算',
          problem: '从某总体中抽得样本值 $3,\\ 5,\\ 7,\\ 4,\\ 6$。求样本均值 $\\bar x$、样本方差 $s^2$ 和样本二阶中心矩 $b_2$。',
          steps: [
            '$\\bar x=\\dfrac{3+5+7+4+6}{5}=5$。',
            '离差平方和 $\\sum(x_i-\\bar x)^2=4+0+4+1+1=10$。',
            '$s^2=\\dfrac{10}{5-1}=2.5$，$b_2=\\dfrac{10}{5}=2$。',
          ],
          answer: '$\\bar x=5$，$s^2=2.5$，$b_2=2$，满足 $b_2=\\dfrac{n-1}{n}s^2$。',
        },
        {
          kind: 'example',
          id: 'ex-poisson',
          title: '例题 · 泊松总体',
          problem: '设 $X_1,\\dots,X_n$ 是来自泊松分布 $P(\\lambda)$ 的简单随机样本，求 $E\\overline X$、$D\\overline X$、$E(S^2)$ 和 $E(\\overline X^2)$。',
          steps: [
            '泊松分布 $EX=DX=\\lambda$。',
            '$E\\overline X=\\lambda$，$D\\overline X=\\dfrac\\lambda n$，$E(S^2)=DX=\\lambda$。',
            '$E(\\overline X^2)=D\\overline X+(E\\overline X)^2=\\dfrac\\lambda n+\\lambda^2$。',
          ],
          answer: '$E\\overline X=\\lambda$，$D\\overline X=\\dfrac\\lambda n$，$E(S^2)=\\lambda$，$E(\\overline X^2)=\\dfrac\\lambda n+\\lambda^2$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-dxbar',
          title: '小测 · 样本均值的方差',
          question: '设 $X_1,\\dots,X_{10}$ 是来自区间 $(0,2)$ 上均匀分布总体的简单随机样本，则 $D\\overline X=$ ____（填分数）。',
          accept: ['1/30', '\\frac{1}{30}', '\\dfrac{1}{30}'],
          placeholder: '如 1/12',
          explanation: '$U(0,2)$ 的方差为 $\\dfrac{(2-0)^2}{12}=\\dfrac13$，所以 $D\\overline X=\\dfrac{1/3}{10}=\\dfrac1{30}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '简单随机样本：$X_1,\\dots,X_n$ 相互独立，且都与总体同分布；联合密度是各自密度之积。',
            '统计量：样本的函数且不含未知参数。',
            '$\\overline X$、$S^2$（分母 $n-1$）、$A_k$、$B_k$（分母 $n$），$B_2=\\dfrac{n-1}nS^2$。',
            '任意总体：$E\\overline X=\\mu$，$D\\overline X=\\sigma^2/n$，$E(S^2)=\\sigma^2$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'statistics-three-dist',
      title: '卡方分布、t 分布、F 分布与分位数（数一、数三）',
      minutes: 17,
      goal: '掌握三大抽样分布的构造和性质，会判断统计量服从的分布，会用分位数的对称关系。',
      syllabus: ['pr.6.2'],
      examLink: { ...STAT_EXAM_LINK, quizKeyword: '分布' },
      steps: [
        {
          kind: 'explain',
          id: 'chi2',
          title: '$\\chi^2$ 分布',
          body: `> 适用卷种：**数一、数三都考，两卷要求相同；数二不考概率。**

设 $X_1,\\dots,X_n$ 相互独立，都服从 $N(0,1)$，则
$$\\chi^2=X_1^2+X_2^2+\\cdots+X_n^2\\sim\\chi^2(n)$$
称为自由度为 $n$ 的 $\\chi^2$ 分布。自由度就是"独立标准正态平方的个数"。

性质：

- $E\\chi^2=n$，$D\\chi^2=2n$（由 $E(X_i^2)=1$，$E(X_i^4)=3$ 得 $D(X_i^2)=2$）；
- **可加性**：$\\chi_1^2\\sim\\chi^2(n_1)$，$\\chi_2^2\\sim\\chi^2(n_2)$ 且独立，则 $\\chi_1^2+\\chi_2^2\\sim\\chi^2(n_1+n_2)$；
- 取值非负，密度曲线右偏。`,
          callout: { tone: 'warn', text: '必须是**标准**正态。若 $X_i\\sim N(\\mu,\\sigma^2)$，要先标准化成 $\\dfrac{X_i-\\mu}{\\sigma}$ 再平方求和。' },
        },
        {
          kind: 'explain',
          id: 't-f',
          title: '$t$ 分布与 $F$ 分布',
          body: `**$t$ 分布**：$X\\sim N(0,1)$，$Y\\sim\\chi^2(n)$，$X,Y$ 独立，则
$$T=\\frac{X}{\\sqrt{Y/n}}\\sim t(n)$$
密度关于 $0$ 对称，形状像标准正态但尾部更厚；$n\\to\\infty$ 时趋于 $N(0,1)$。

**$F$ 分布**：$U\\sim\\chi^2(n_1)$，$V\\sim\\chi^2(n_2)$，$U,V$ 独立，则
$$F=\\frac{U/n_1}{V/n_2}\\sim F(n_1,n_2)$$
第一自由度对应分子，第二自由度对应分母。

两条常用关系：

- $F\\sim F(n_1,n_2)\\Rightarrow\\dfrac1F\\sim F(n_2,n_1)$；
- $T\\sim t(n)\\Rightarrow T^2\\sim F(1,n)$（分子 $X^2\\sim\\chi^2(1)$）。`,
          callout: { tone: 'tip', text: '判断分布的口诀：$\\chi^2$ 是"标准正态平方和"，$t$ 是"标准正态 ÷ $\\sqrt{\\chi^2/\\text{自由度}}$"，$F$ 是"两个 $\\chi^2$ 各除自由度再相除"，并且都要求独立。' },
        },
        {
          kind: 'example',
          id: 'ex-identify',
          title: '例题 · 判断统计量的分布',
          problem: '设 $X_1,X_2,X_3,X_4$ 是来自 $N(0,1)$ 的简单随机样本。\n\n（1）$T=\\dfrac{X_1-X_2}{\\sqrt{X_3^2+X_4^2}}$ 服从什么分布？\n（2）$W=\\dfrac{(X_1+X_2)^2}{X_3^2+X_4^2}$ 服从什么分布？',
          steps: [
            '$X_1-X_2\\sim N(0,2)$，所以 $\\dfrac{X_1-X_2}{\\sqrt2}\\sim N(0,1)$；$X_3^2+X_4^2\\sim\\chi^2(2)$，且两者独立。',
            '（1）$T=\\dfrac{(X_1-X_2)/\\sqrt2}{\\sqrt{(X_3^2+X_4^2)/2}}$，正是 $t$ 分布的构造，$T\\sim t(2)$。',
            '同理 $\\dfrac{X_1+X_2}{\\sqrt2}\\sim N(0,1)$，所以 $\\dfrac{(X_1+X_2)^2}{2}\\sim\\chi^2(1)$，与 $X_3^2+X_4^2$ 独立。',
            '（2）$W=\\dfrac{\\frac{(X_1+X_2)^2}{2}\\big/1}{(X_3^2+X_4^2)\\big/2}$，所以 $W\\sim F(1,2)$。',
          ],
          answer: '（1）$T\\sim t(2)$；（2）$W\\sim F(1,2)$。关键是先把分子分母凑成"标准正态"和"$\\chi^2$ 除以自由度"。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-tf',
          title: '小测 · $t$ 与 $F$ 的关系',
          question: '设随机变量 $T\\sim t(n)$（$n>1$），则 $\\dfrac1{T^2}$ 服从',
          options: ['$F(1,n)$', '$F(n,1)$', '$\\chi^2(n)$', '$t(n)$'],
          answer: 1,
          explanation: '$T^2\\sim F(1,n)$，再取倒数，两个自由度交换：$\\dfrac1{T^2}\\sim F(n,1)$。',
        },
        {
          kind: 'explain',
          id: 'quantile',
          title: '上 $\\alpha$ 分位数',
          body: `对 $0<\\alpha<1$，若 $P\\{X>x_\\alpha\\}=\\alpha$，称 $x_\\alpha$ 为 $X$ 的**上 $\\alpha$ 分位数**（右侧尾部面积为 $\\alpha$ 的点）。记号：$u_\\alpha$（标准正态）、$\\chi^2_\\alpha(n)$、$t_\\alpha(n)$、$F_\\alpha(n_1,n_2)$。

由对称性或倒数关系：

$$u_{1-\\alpha}=-u_\\alpha,\\qquad t_{1-\\alpha}(n)=-t_\\alpha(n),\\qquad F_{1-\\alpha}(n_1,n_2)=\\frac1{F_\\alpha(n_2,n_1)}$$

$\\chi^2$ 分布不对称，没有这样的关系，只能查表。

常见数值：$u_{0.05}=1.645$，$u_{0.025}=1.96$，$t_{0.025}(10)=2.228$，$\\chi^2_{0.05}(10)=18.307$，$F_{0.05}(3,10)=3.71$。

对称分布的双侧概率：$P\\{|T|>t_{\\alpha/2}(n)\\}=\\alpha$，$P\\{|U|<u_{\\alpha/2}\\}=1-\\alpha$。`,
          callout: { tone: 'warn', text: '有的书用"下分位数"（左侧面积为 $\\alpha$）。做题先看题目定义：本课统一用上分位数。' },
        },
        {
          kind: 'example',
          id: 'ex-quantile',
          title: '例题 · 分位数的对称与倒数关系',
          problem: '已知 $t_{0.05}(10)=1.8125$，$F_{0.05}(3,10)=3.71$。\n\n（1）设 $T\\sim t(10)$，求 $c$ 使 $P\\{T<c\\}=0.05$，并求 $P\\{|T|<1.8125\\}$；\n（2）求 $F_{0.95}(10,3)$。',
          steps: [
            '（1）$P\\{T<c\\}=0.05$ 等价于 $P\\{T>c\\}=0.95$，所以 $c=t_{0.95}(10)=-t_{0.05}(10)=-1.8125$。',
            '$P\\{|T|<1.8125\\}=1-P\\{T>1.8125\\}-P\\{T<-1.8125\\}=1-0.05-0.05=0.9$。',
            '（2）$F_{0.95}(10,3)=\\dfrac1{F_{0.05}(3,10)}=\\dfrac1{3.71}\\approx0.2695$。',
          ],
          answer: '（1）$c=-1.8125$，$P\\{|T|<1.8125\\}=0.9$；（2）$F_{0.95}(10,3)\\approx0.270$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-chi2',
          title: '小测 · $\\chi^2$ 分布的矩',
          question: '设 $X\\sim\\chi^2(6)$，则 $E(X^2)=$ ____。',
          accept: ['48'],
          explanation: '$EX=6$，$DX=2\\times6=12$，$E(X^2)=DX+(EX)^2=12+36=48$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '$\\chi^2(n)$：$n$ 个独立 $N(0,1)$ 的平方和，$E=n$，$D=2n$，具有可加性。',
            '$t(n)=\\dfrac{N(0,1)}{\\sqrt{\\chi^2(n)/n}}$，关于 0 对称；$F(n_1,n_2)=\\dfrac{\\chi^2(n_1)/n_1}{\\chi^2(n_2)/n_2}$；都要求分子分母独立。',
            '$\\dfrac1F\\sim F(n_2,n_1)$，$t^2\\sim F(1,n)$。',
            '上分位数：$u_{1-\\alpha}=-u_\\alpha$，$t_{1-\\alpha}=-t_\\alpha$，$F_{1-\\alpha}(n_1,n_2)=1/F_\\alpha(n_2,n_1)$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'statistics-normal-sampling',
      title: '正态总体的抽样分布（数一、数三）',
      minutes: 16,
      goal: '记牢单个、两个正态总体下样本均值和样本方差的抽样分布，并会用它们求概率与数字特征。',
      syllabus: ['pr.6.3'],
      examLink: { ...STAT_EXAM_LINK, quizKeyword: '抽样分布' },
      steps: [
        {
          kind: 'explain',
          id: 'single',
          title: '单个正态总体',
          body: `> 适用卷种：**数一、数三都考，两卷要求相同；数二不考概率。**

设 $X_1,\\dots,X_n$ 是来自 $N(\\mu,\\sigma^2)$ 的简单随机样本，$\\overline X$、$S^2$ 为样本均值与样本方差，则

1. $\\overline X\\sim N\\left(\\mu,\\dfrac{\\sigma^2}n\\right)$，即 $\\dfrac{\\overline X-\\mu}{\\sigma/\\sqrt n}\\sim N(0,1)$；
2. $\\dfrac{(n-1)S^2}{\\sigma^2}=\\dfrac1{\\sigma^2}\\sum\\limits_{i=1}^n(X_i-\\overline X)^2\\sim\\chi^2(n-1)$；
3. $\\overline X$ 与 $S^2$ **相互独立**；
4. $\\dfrac{\\overline X-\\mu}{S/\\sqrt n}\\sim t(n-1)$（由 1、2、3 按 $t$ 分布构造得到）；
5. $\\dfrac1{\\sigma^2}\\sum\\limits_{i=1}^n(X_i-\\mu)^2\\sim\\chi^2(n)$。

注意 2 和 5 的区别：用 $\\overline X$ 代替 $\\mu$，失去一个自由度。`,
          callout: { tone: 'tip', text: '由第 2 条可得 $D(S^2)=\\dfrac{\\sigma^4}{(n-1)^2}\\cdot2(n-1)=\\dfrac{2\\sigma^4}{n-1}$，这是常考的数字特征。' },
        },
        {
          kind: 'explain',
          id: 'two',
          title: '两个正态总体',
          body: `设 $X_1,\\dots,X_{n_1}$ 来自 $N(\\mu_1,\\sigma_1^2)$，$Y_1,\\dots,Y_{n_2}$ 来自 $N(\\mu_2,\\sigma_2^2)$，两样本相互独立，样本方差分别为 $S_1^2,S_2^2$。

1. **方差比**：
$$\\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,\\ n_2-1)$$
2. **均值差**：$\\overline X-\\overline Y\\sim N\\left(\\mu_1-\\mu_2,\\ \\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}\\right)$；
3. 若 $\\sigma_1^2=\\sigma_2^2$（未知），记 $S_w^2=\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$，则
$$\\frac{(\\overline X-\\overline Y)-(\\mu_1-\\mu_2)}{S_w\\sqrt{\\frac1{n_1}+\\frac1{n_2}}}\\sim t(n_1+n_2-2)$$

第 1 条来自两个独立的 $\\chi^2$ 各除以自由度再相除；第 3 条的分母用到 $\\chi^2$ 的可加性：$\\dfrac{(n_1-1)S_1^2+(n_2-1)S_2^2}{\\sigma^2}\\sim\\chi^2(n_1+n_2-2)$。`,
        },
        {
          kind: 'example',
          id: 'ex-prob',
          title: '例题 · 样本均值的概率与 $D(S^2)$',
          problem: '设 $X_1,\\dots,X_{16}$ 是来自 $N(\\mu,4)$ 的简单随机样本。求 $P\\{|\\overline X-\\mu|<1\\}$ 和 $D(S^2)$。（$\\Phi(2)=0.9772$）',
          steps: [
            '$\\overline X\\sim N\\left(\\mu,\\dfrac4{16}\\right)$，标准差 $\\dfrac12$。',
            '$P\\{|\\overline X-\\mu|<1\\}=P\\left\\{\\left|\\dfrac{\\overline X-\\mu}{1/2}\\right|<2\\right\\}=2\\Phi(2)-1=0.9544$。',
            '$\\dfrac{15S^2}{4}\\sim\\chi^2(15)$，方差为 $30$，所以 $D(S^2)=\\dfrac{16}{225}\\times30=\\dfrac{32}{15}$。',
          ],
          answer: '$P\\{|\\overline X-\\mu|<1\\}=0.9544$，$D(S^2)=\\dfrac{32}{15}$（即 $\\dfrac{2\\sigma^4}{n-1}$）。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-wrong',
          title: '小测 · 找出错误结论',
          question: '设 $X_1,\\dots,X_n$ 是来自 $N(\\mu,\\sigma^2)$ 的简单随机样本，下列结论**错误**的是',
          options: [
            '$\\dfrac{\\overline X-\\mu}{\\sigma/\\sqrt n}\\sim N(0,1)$',
            '$\\dfrac1{\\sigma^2}\\sum\\limits_{i=1}^n(X_i-\\overline X)^2\\sim\\chi^2(n)$',
            '$\\dfrac1{\\sigma^2}\\sum\\limits_{i=1}^n(X_i-\\mu)^2\\sim\\chi^2(n)$',
            '$\\dfrac{\\overline X-\\mu}{S/\\sqrt n}\\sim t(n-1)$',
          ],
          answer: 1,
          explanation: '离差平方和 $\\sum(X_i-\\overline X)^2$ 除以 $\\sigma^2$ 服从 $\\chi^2(n-1)$，不是 $\\chi^2(n)$。用 $\\mu$ 时才是 $\\chi^2(n)$。',
        },
        {
          kind: 'example',
          id: 'ex-s2',
          title: '例题 · 样本方差的概率',
          problem: '设 $X_1,\\dots,X_{11}$ 是来自 $N(\\mu,\\sigma^2)$ 的简单随机样本。求 $P\\{S^2>1.8307\\sigma^2\\}$。（$\\chi^2_{0.05}(10)=18.307$）',
          steps: [
            '$n=11$，$\\dfrac{10S^2}{\\sigma^2}\\sim\\chi^2(10)$。',
            '$P\\{S^2>1.8307\\sigma^2\\}=P\\left\\{\\dfrac{10S^2}{\\sigma^2}>18.307\\right\\}$。',
            '$18.307$ 正是 $\\chi^2_{0.05}(10)$，所以概率为 $0.05$。',
          ],
          answer: '$P\\{S^2>1.8307\\sigma^2\\}=0.05$。',
        },
        {
          kind: 'example',
          id: 'ex-indep',
          title: '例题 · 利用 $\\overline X$ 与 $S^2$ 的独立性',
          problem: '设 $X_1,\\dots,X_n$ 是来自 $N(\\mu,\\sigma^2)$ 的简单随机样本，求 $E(\\overline X^2S^2)$。',
          steps: [
            '正态总体下 $\\overline X$ 与 $S^2$ 独立，所以 $\\overline X^2$ 与 $S^2$ 也独立，$E(\\overline X^2S^2)=E(\\overline X^2)\\,E(S^2)$。',
            '$E(\\overline X^2)=D\\overline X+(E\\overline X)^2=\\dfrac{\\sigma^2}n+\\mu^2$，$E(S^2)=\\sigma^2$。',
          ],
          answer: '$E(\\overline X^2S^2)=\\left(\\mu^2+\\dfrac{\\sigma^2}n\\right)\\sigma^2$。独立性只在**正态总体**下成立，非正态总体不能这样拆。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-df',
          title: '小测 · 自由度',
          question: '设 $X_1,\\dots,X_9$ 是来自 $N(\\mu,\\sigma^2)$ 的简单随机样本，则 $\\dfrac{\\overline X-\\mu}{S/3}$ 服从 $t$ 分布，自由度为 ____。',
          accept: ['8', 't(8)'],
          explanation: '$n=9$，$\\sqrt n=3$，$\\dfrac{\\overline X-\\mu}{S/\\sqrt n}\\sim t(n-1)=t(8)$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '单正态总体：$\\overline X\\sim N(\\mu,\\sigma^2/n)$；$\\dfrac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$；$\\overline X$ 与 $S^2$ 独立；$\\dfrac{\\overline X-\\mu}{S/\\sqrt n}\\sim t(n-1)$。',
            '用 $\\mu$ 时 $\\dfrac1{\\sigma^2}\\sum(X_i-\\mu)^2\\sim\\chi^2(n)$；用 $\\overline X$ 时自由度减 1。',
            '双正态总体：$\\dfrac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}\\sim F(n_1-1,n_2-1)$；方差相等时均值差用 $S_w$ 构造 $t(n_1+n_2-2)$。',
            '常用数字特征：$D(S^2)=\\dfrac{2\\sigma^4}{n-1}$；$E(\\overline X^2S^2)=E(\\overline X^2)E(S^2)$（仅正态总体）。',
          ],
          body: '这些抽样分布是下一章参数估计的基础（数一还要用它们做区间估计和假设检验）。',
        },
      ],
    },
  ],
}
