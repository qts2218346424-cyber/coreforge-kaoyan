import type { Chapter } from './schema'

/**
 * 高等数学 · 多元函数积分学（6 课时）
 * 对应数学大纲「多元函数积分学」全部 6 个考点（ca.6.1 ~ ca.6.6），不讲大纲外内容。
 * 卷种：ca.6.1 二重积分数一、数二、数三都考；ca.6.2 ~ ca.6.6 只考数一，课题与第一步已注明。
 * 内容为本项目自行编写，不摘录任何教材或辅导书原文；所有例题与小测结果均已用 sympy 复核。
 */

export const CALC_MULTI_INTEGRAL_CHAPTER: Chapter = {
  id: 'multi-integral',
  title: '多元函数积分学',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'mint-double-cartesian',
      title: '二重积分的概念、性质与直角坐标计算',
      minutes: 15,
      goal: '理解二重积分的定义与几何意义，会用性质比较大小，会把二重积分化成直角坐标下的累次积分。',
      syllabus: ['ca.6.1'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: [
          '二重积分概念',
          '二重积分的定义',
          '二重积分的比较',
          '二重积分（直角坐标）',
          '二重积分计算：直角坐标',
          '二重积分（分区域）',
          '二重积分（分部积分）',
          '二重积分的分部积分',
          '重积分的计算',
        ],
        quizKeyword: '二重积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '从曲顶柱体说起',
          body: `> 二重积分（本课与下一课）**数一、数二、数三都考**。

设 $f(x,y)$ 在有界闭区域 $D$ 上有定义。把 $D$ 任意分成 $n$ 个小块 $\\Delta\\sigma_i$（同时表示面积），在每块上任取一点 $(\\xi_i,\\eta_i)$，作和并让最大小块直径 $\\lambda \\to 0$：

$$\\iint_D f(x,y)\\,\\mathrm{d}\\sigma = \\lim_{\\lambda\\to 0}\\sum_{i=1}^{n} f(\\xi_i,\\eta_i)\\,\\Delta\\sigma_i$$

只要极限存在且与分法、取点无关，就说 $f$ 在 $D$ 上可积。$f$ 在有界闭区域上**连续**，一定可积。

**几何意义**：$f\\ge 0$ 时，它是以 $D$ 为底、以曲面 $z=f(x,y)$ 为顶的曲顶柱体的体积。`,
          callout: { tone: 'tip', text: '真题偶尔给一个和式极限，让你认出它是某个二重积分：把 $\\frac{i}{n},\\frac{j}{n}$ 看成取点，$\\frac{1}{n^2}$ 看成 $\\Delta\\sigma$。' },
        },
        {
          kind: 'explain',
          id: 'props',
          title: '常用性质',
          body: `和定积分一一对应：

- **线性**、**区域可加**：$D = D_1\\cup D_2$（无公共内点）时积分可拆开相加；
- $\\iint_D 1\\,\\mathrm{d}\\sigma = \\sigma_D$（$D$ 的面积）；
- **保号 / 比较**：在 $D$ 上 $f\\le g$，则 $\\iint_D f\\,\\mathrm{d}\\sigma \\le \\iint_D g\\,\\mathrm{d}\\sigma$；
- **估值**：$m\\le f\\le M$，则 $m\\,\\sigma_D \\le \\iint_D f\\,\\mathrm{d}\\sigma \\le M\\,\\sigma_D$；
- **中值定理**：$f$ 在 $D$ 上连续，则存在 $(\\xi,\\eta)\\in D$，使 $\\iint_D f\\,\\mathrm{d}\\sigma = f(\\xi,\\eta)\\,\\sigma_D$。`,
          callout: { tone: 'warn', text: '比较两个积分大小时，关键是判断被积函数在**整个区域**上谁大谁小，常要先确定 $D$ 上某个式子（如 $x+y$）的取值范围。' },
        },
        {
          kind: 'explain',
          id: 'iterated',
          title: '直角坐标：化成累次积分',
          body: `直角坐标下 $\\mathrm{d}\\sigma = \\mathrm{d}x\\,\\mathrm{d}y$。按区域形状选次序：

- **X 型**：$D=\\{(x,y)\\mid a\\le x\\le b,\\ \\varphi_1(x)\\le y\\le \\varphi_2(x)\\}$，
$$\\iint_D f\\,\\mathrm{d}\\sigma = \\int_a^b \\mathrm{d}x\\int_{\\varphi_1(x)}^{\\varphi_2(x)} f(x,y)\\,\\mathrm{d}y$$
- **Y 型**：$D=\\{(x,y)\\mid c\\le y\\le d,\\ \\psi_1(y)\\le x\\le \\psi_2(y)\\}$，先对 $x$ 积分。

定限方法：外层变量的范围是常数；在这个范围内任取一个值，沿内层变量增大的方向画一条直线穿过 $D$，**进入 $D$ 时碰到的边界是内层下限，离开时碰到的是上限**，它们是外层变量的函数。

选次序看两点：哪种次序**不用分块**；哪种次序内层积分**积得出来**。`,
        },
        {
          kind: 'example',
          id: 'ex-xtype',
          title: '例题 · X 型区域',
          problem: '计算 $\\displaystyle\\iint_D xy\\,\\mathrm{d}\\sigma$，其中 $D$ 由 $y=x$ 与 $y=x^2$ 围成。',
          steps: [
            '求交点：$x = x^2$ 得 $x=0$ 或 $x=1$。在 $0<x<1$ 上 $x^2 < x$，所以 $D:\\ 0\\le x\\le 1,\\ x^2\\le y\\le x$。',
            '内层：$\\displaystyle\\int_{x^2}^{x} xy\\,\\mathrm{d}y = x\\cdot\\frac{y^2}{2}\\Big|_{x^2}^{x} = \\frac{x^3 - x^5}{2}$。',
            '外层：$\\displaystyle\\int_0^1 \\frac{x^3-x^5}{2}\\,\\mathrm{d}x = \\frac12\\left(\\frac14-\\frac16\\right) = \\frac{1}{24}$。',
          ],
          answer: '$\\dfrac{1}{24}$',
        },
        {
          kind: 'example',
          id: 'ex-order',
          title: '例题 · 选对次序免分块',
          problem: '计算 $\\displaystyle\\iint_D \\frac{x^2}{y^2}\\,\\mathrm{d}\\sigma$，其中 $D$ 由 $x=2$、$y=x$、$xy=1$ 围成。',
          steps: [
            '三条线交点：$(1,1)$、$(2,2)$、$\\left(2,\\frac12\\right)$。区域在 $1\\le x\\le 2$ 之间，下边界 $y=\\frac1x$，上边界 $y=x$。',
            '若按 Y 型，左边界在 $y=1$ 处由 $xy=1$ 换成 $y=x$，要分两块；按 X 型只要一块。',
            '内层：$\\displaystyle\\int_{1/x}^{x} \\frac{x^2}{y^2}\\,\\mathrm{d}y = x^2\\left(-\\frac1y\\right)\\Big|_{1/x}^{x} = x^2\\left(x - \\frac1x\\right) = x^3 - x$。',
            '外层：$\\displaystyle\\int_1^2 (x^3 - x)\\,\\mathrm{d}x = \\left(4-\\frac14\\right) - \\left(2-\\frac12\\right) = \\frac94$。',
          ],
          answer: '$\\dfrac{9}{4}$',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-compare',
          title: '小测 · 比较大小',
          question: '设 $D:\\ (x-2)^2+(y-1)^2\\le 2$，$I_1=\\iint_D (x+y)^2\\,\\mathrm{d}\\sigma$，$I_2=\\iint_D (x+y)^3\\,\\mathrm{d}\\sigma$，则',
          options: ['$I_1 < I_2$', '$I_1 = I_2$', '$I_1 > I_2$', '无法确定'],
          answer: 0,
          explanation: '圆心 $(2,1)$ 到直线 $x+y=1$ 的距离为 $\\frac{|2+1-1|}{\\sqrt2}=\\sqrt2$，恰为半径，直线与圆相切，所以在 $D$ 上 $x+y\\ge 1$，且只在切点处取等号。于是 $(x+y)^3\\ge (x+y)^2$，并在 $D$ 的绝大部分上严格成立，故 $I_1<I_2$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rect',
          title: '小测 · 矩形区域',
          question: '$D=[0,1]\\times[0,2]$，则 $\\displaystyle\\iint_D xy^2\\,\\mathrm{d}\\sigma = $ ______',
          accept: ['4/3', '\\frac{4}{3}', '\\frac43', '1又1/3'],
          placeholder: '如 1/2',
          explanation: '矩形区域且被积函数可分离：$\\int_0^1 x\\,\\mathrm{d}x\\cdot\\int_0^2 y^2\\,\\mathrm{d}y = \\frac12\\cdot\\frac83 = \\frac43$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '二重积分是和式极限；$f\\ge0$ 时表示曲顶柱体体积；连续函数在有界闭区域上可积。',
            '性质：线性、区域可加、$\\iint_D 1\\,\\mathrm{d}\\sigma$ 为面积、比较、估值、中值定理。',
            '直角坐标化累次积分：外层限是常数，内层限是外层变量的函数。',
            '选次序：优先不分块、内层积得出来；矩形区域上可分离的被积函数直接拆成两个定积分相乘。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'mint-double-polar',
      title: '极坐标、对称性与交换积分次序',
      minutes: 17,
      goal: '会用极坐标算二重积分，会用奇偶对称与轮换对称化简，会交换累次积分的次序。',
      syllabus: ['ca.6.1'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: [
          '二重积分（极坐标',
          '二重积分（对称',
          '二重积分（轮换',
          '二重积分（平移',
          '二重积分（交换',
          '二重积分的对称',
          '二重积分化为极坐标',
          '二重积分计算：直角坐标、极坐标',
          '交换积分次序',
          '二重积分交换积分次序',
          '二重积分·交换积分次序',
        ],
        quizKeyword: '二重积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'polar',
          title: '极坐标：面积元多一个 r',
          body: `> 本课数一、数二、数三都考。

令 $x=r\\cos\\theta,\\ y=r\\sin\\theta$，则面积元 $\\mathrm{d}\\sigma = r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$：

$$\\iint_D f(x,y)\\,\\mathrm{d}\\sigma = \\int_{\\alpha}^{\\beta}\\mathrm{d}\\theta\\int_{r_1(\\theta)}^{r_2(\\theta)} f(r\\cos\\theta, r\\sin\\theta)\\,r\\,\\mathrm{d}r$$

**什么时候用**：区域是圆、圆环、扇形，或被积函数含 $x^2+y^2$、$\\frac{y}{x}$。

常见边界的极坐标方程：
- $x^2+y^2=a^2 \\Rightarrow r=a$；
- $x^2+y^2=2ax \\Rightarrow r=2a\\cos\\theta,\\ -\\frac{\\pi}{2}\\le\\theta\\le\\frac{\\pi}{2}$；
- $x^2+y^2=2ay \\Rightarrow r=2a\\sin\\theta,\\ 0\\le\\theta\\le\\pi$。`,
          callout: { tone: 'warn', text: '最常见的失分：忘了乘 $r$。' },
        },
        {
          kind: 'example',
          id: 'ex-polar',
          title: '例题 · 偏心圆',
          problem: '计算 $\\displaystyle\\iint_D \\sqrt{x^2+y^2}\\,\\mathrm{d}\\sigma$，$D:\\ x^2+y^2\\le 2x$。',
          steps: [
            '边界 $x^2+y^2=2x$ 化为 $r=2\\cos\\theta$，区域：$-\\frac{\\pi}{2}\\le\\theta\\le\\frac{\\pi}{2},\\ 0\\le r\\le 2\\cos\\theta$。',
            '被积函数 $\\sqrt{x^2+y^2}=r$，再乘面积元的 $r$：内层 $\\displaystyle\\int_0^{2\\cos\\theta} r^2\\,\\mathrm{d}r = \\frac{8}{3}\\cos^3\\theta$。',
            '外层：$\\displaystyle\\frac83\\int_{-\\pi/2}^{\\pi/2}\\cos^3\\theta\\,\\mathrm{d}\\theta = \\frac83\\cdot 2\\cdot\\frac23 = \\frac{32}{9}$（用 $\\int_0^{\\pi/2}\\cos^3\\theta\\,\\mathrm{d}\\theta=\\frac23$）。',
          ],
          answer: '$\\dfrac{32}{9}$',
        },
        {
          kind: 'explain',
          id: 'symmetry',
          title: '对称性：先看再算',
          body: `**奇偶对称**：$D$ 关于 $y$ 轴对称（$x$ 换成 $-x$ 区域不变），则
- $f$ 关于 $x$ 为奇函数（$f(-x,y)=-f(x,y)$）：$\\iint_D f\\,\\mathrm{d}\\sigma = 0$；
- $f$ 关于 $x$ 为偶函数：$\\iint_D f\\,\\mathrm{d}\\sigma = 2\\iint_{D_1} f\\,\\mathrm{d}\\sigma$，$D_1$ 为 $x\\ge0$ 的一半。

关于 $x$ 轴对称时，把上面的 $x$ 换成 $y$ 看。

**轮换对称**：$D$ 关于直线 $y=x$ 对称（$x,y$ 互换区域不变），则
$$\\iint_D f(x,y)\\,\\mathrm{d}\\sigma = \\iint_D f(y,x)\\,\\mathrm{d}\\sigma$$
例如 $\\iint_D x^2\\,\\mathrm{d}\\sigma = \\iint_D y^2\\,\\mathrm{d}\\sigma = \\frac12\\iint_D (x^2+y^2)\\,\\mathrm{d}\\sigma$。`,
          callout: { tone: 'tip', text: '奇偶性看的是“区域关于哪条轴对称”配“被积函数关于对应变量的奇偶”，两者必须匹配。' },
        },
        {
          kind: 'example',
          id: 'ex-sym',
          title: '例题 · 对称性一步化简',
          problem: '$D:\\ x^2+y^2\\le 1$，计算 $\\displaystyle\\iint_D (x^3y + x^2)\\,\\mathrm{d}\\sigma$。',
          steps: [
            '$D$ 关于 $y$ 轴对称，$x^3y$ 关于 $x$ 是奇函数，所以 $\\iint_D x^3y\\,\\mathrm{d}\\sigma = 0$。',
            '$D$ 关于 $y=x$ 对称，轮换对称给出 $\\iint_D x^2\\,\\mathrm{d}\\sigma = \\frac12\\iint_D (x^2+y^2)\\,\\mathrm{d}\\sigma$。',
            '用极坐标：$\\displaystyle\\frac12\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 r^2\\cdot r\\,\\mathrm{d}r = \\frac12\\cdot 2\\pi\\cdot\\frac14 = \\frac{\\pi}{4}$。',
          ],
          answer: '$\\dfrac{\\pi}{4}$',
        },
        {
          kind: 'explain',
          id: 'swap',
          title: '交换积分次序',
          body: `内层积不出来（如 $\\int e^{x^2}\\,\\mathrm{d}x$、$\\int \\frac{\\sin y}{y}\\,\\mathrm{d}y$）时，换个次序往往就能算。三步：

1. 由累次积分的上下限**写出区域** $D$ 的不等式；
2. **画图**；
3. 按另一种次序**重新定限**。

极坐标与直角坐标之间的互化也是同样的套路：先还原区域，再换坐标定限。`,
          callout: {
            tone: 'tip',
            text: '数三还要求会算无界区域上较简单的反常二重积分，做法同样是化累次积分再取极限，例如 $\\iint_{\\mathbb{R}^2} e^{-(x^2+y^2)}\\,\\mathrm{d}\\sigma = \\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^{+\\infty} e^{-r^2}r\\,\\mathrm{d}r = \\pi$。',
          },
        },
        {
          kind: 'example',
          id: 'ex-swap',
          title: '例题 · 换序后积得出来',
          problem: '计算 $\\displaystyle\\int_0^1 \\mathrm{d}x\\int_x^1 \\frac{\\sin y}{y}\\,\\mathrm{d}y$。',
          steps: [
            '$\\frac{\\sin y}{y}$ 没有初等原函数，按原次序算不动。',
            '还原区域：$0\\le x\\le 1,\\ x\\le y\\le 1$，即直线 $y=x$、$y=1$、$x=0$ 围成的三角形。',
            '换成先 $x$ 后 $y$：$0\\le y\\le 1,\\ 0\\le x\\le y$。',
            '$\\displaystyle\\int_0^1 \\frac{\\sin y}{y}\\,\\mathrm{d}y\\int_0^y \\mathrm{d}x = \\int_0^1 \\sin y\\,\\mathrm{d}y = 1-\\cos 1$。',
          ],
          answer: '$1-\\cos 1$',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-swap',
          title: '小测 · 交换次序',
          question: '$\\displaystyle\\int_0^1 \\mathrm{d}x\\int_{x^2}^{x} f(x,y)\\,\\mathrm{d}y$ 交换次序后等于',
          options: [
            '$\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{y}^{\\sqrt y} f(x,y)\\,\\mathrm{d}x$',
            '$\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{\\sqrt y}^{y} f(x,y)\\,\\mathrm{d}x$',
            '$\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{y^2}^{y} f(x,y)\\,\\mathrm{d}x$',
            '$\\displaystyle\\int_0^1 \\mathrm{d}y\\int_{0}^{\\sqrt y} f(x,y)\\,\\mathrm{d}x$',
          ],
          answer: 0,
          explanation: '区域是 $y=x^2$ 与 $y=x$ 之间、$0\\le x\\le1$。对固定的 $y\\in[0,1]$，从左到右先碰到直线 $x=y$，再碰到抛物线 $x=\\sqrt y$（因为 $y\\le\\sqrt y$），所以 $y\\le x\\le\\sqrt y$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-sym-fill',
          title: '小测 · 对称性 + 极坐标',
          question: '$D:\\ x^2+y^2\\le 1$，则 $\\displaystyle\\iint_D (x+1)^2\\,\\mathrm{d}\\sigma = $ ______',
          accept: ['5π/4', '5pi/4', '5/4π', '5/4pi', '\\frac{5\\pi}{4}', '\\frac{5}{4}\\pi', '1.25π'],
          placeholder: '如 3π/2',
          explanation: '展开为 $x^2+2x+1$。$2x$ 是奇函数，积分为 $0$；$\\iint_D x^2\\,\\mathrm{d}\\sigma=\\frac{\\pi}{4}$（上一道例题）；$\\iint_D 1\\,\\mathrm{d}\\sigma=\\pi$。合计 $\\frac{5\\pi}{4}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '极坐标面积元 $\\mathrm{d}\\sigma=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$；圆域、扇形或含 $x^2+y^2$ 时优先用。',
            '奇偶对称：区域对称轴与被积函数的奇偶变量要对应；轮换对称：$D$ 关于 $y=x$ 对称时可互换 $x,y$。',
            '交换次序三步：还原区域 → 画图 → 重新定限；内层积不出来时首先想到它。',
            '数三：会算简单的无界区域反常二重积分，仍是化累次积分后取极限。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'mint-triple',
      title: '三重积分（数一）',
      minutes: 15,
      goal: '会用直角坐标（先一后二、先二后一）、柱面坐标、球面坐标计算三重积分，并会利用对称性化简。',
      syllabus: ['ca.6.2'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['三重积分'],
        quizKeyword: '三重积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'def',
          title: '概念与直角坐标',
          body: `> 本课只考**数一**。

三重积分 $\\iiint_\\Omega f(x,y,z)\\,\\mathrm{d}V$ 的定义、性质与二重积分完全平行；$f$ 看成密度时它就是 $\\Omega$ 的质量，$\\iiint_\\Omega 1\\,\\mathrm{d}V$ 是 $\\Omega$ 的体积。

直角坐标下两种思路：

- **先一后二（投影法）**：$\\Omega$ 投影到 $xOy$ 面得 $D_{xy}$，上下曲面为 $z_1(x,y)\\le z\\le z_2(x,y)$，
$$\\iiint_\\Omega f\\,\\mathrm{d}V = \\iint_{D_{xy}}\\mathrm{d}x\\,\\mathrm{d}y\\int_{z_1(x,y)}^{z_2(x,y)} f\\,\\mathrm{d}z$$
- **先二后一（截面法）**：$z\\in[c,d]$，用平面 $Z=z$ 截 $\\Omega$ 得截面 $D_z$，
$$\\iiint_\\Omega f\\,\\mathrm{d}V = \\int_c^d \\mathrm{d}z\\iint_{D_z} f\\,\\mathrm{d}x\\,\\mathrm{d}y$$
被积函数只含 $z$、截面面积好算时，截面法最快。`,
        },
        {
          kind: 'explain',
          id: 'coords',
          title: '柱面坐标与球面坐标',
          body: `**柱面坐标**：$x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ z=z$，
$$\\mathrm{d}V = r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$$
适合投影是圆域、被积函数含 $x^2+y^2$ 的情形（旋转抛物面、圆柱、圆锥）。

**球面坐标**：$x=\\rho\\sin\\varphi\\cos\\theta,\\ y=\\rho\\sin\\varphi\\sin\\theta,\\ z=\\rho\\cos\\varphi$，其中 $\\varphi\\in[0,\\pi]$ 是与 $z$ 轴正向的夹角，
$$\\mathrm{d}V = \\rho^2\\sin\\varphi\\,\\mathrm{d}\\rho\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$$
适合球、球的一部分、被积函数含 $x^2+y^2+z^2$ 的情形。圆锥面 $z=\\sqrt{x^2+y^2}$ 在球面坐标下就是 $\\varphi=\\frac{\\pi}{4}$。`,
          callout: { tone: 'warn', text: '柱面坐标多一个 $r$，球面坐标多一个 $\\rho^2\\sin\\varphi$，别漏。' },
        },
        {
          kind: 'explain',
          id: 'sym',
          title: '对称性照样好用',
          body: `- $\\Omega$ 关于 $xOy$ 面对称：$f$ 关于 $z$ 为奇函数则积分为 $0$；为偶函数则等于上半部分的 $2$ 倍。其余坐标面同理。
- **轮换对称**：$\\Omega$ 在 $x,y,z$ 互换下不变（如球 $x^2+y^2+z^2\\le R^2$），则
$$\\iiint_\\Omega x^2\\,\\mathrm{d}V=\\iiint_\\Omega y^2\\,\\mathrm{d}V=\\iiint_\\Omega z^2\\,\\mathrm{d}V=\\frac13\\iiint_\\Omega (x^2+y^2+z^2)\\,\\mathrm{d}V$$

选坐标系的顺序：先看对称性能消掉什么，再看区域形状与被积函数决定用直角、柱面还是球面坐标。`,
        },
        {
          kind: 'example',
          id: 'ex-slice',
          title: '例题 · 截面法',
          problem: '计算 $\\displaystyle\\iiint_\\Omega z\\,\\mathrm{d}V$，$\\Omega$ 由旋转抛物面 $z=x^2+y^2$ 与平面 $z=1$ 围成。',
          steps: [
            '被积函数只含 $z$，用截面法。$z\\in[0,1]$，截面 $D_z:\\ x^2+y^2\\le z$，面积为 $\\pi z$。',
            '$\\displaystyle\\iiint_\\Omega z\\,\\mathrm{d}V = \\int_0^1 z\\cdot\\pi z\\,\\mathrm{d}z = \\frac{\\pi}{3}$。',
            '用柱面坐标核对：$\\displaystyle\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 r\\,\\mathrm{d}r\\int_{r^2}^1 z\\,\\mathrm{d}z = 2\\pi\\int_0^1 \\frac{r-r^5}{2}\\,\\mathrm{d}r = \\frac{\\pi}{3}$，一致。',
          ],
          answer: '$\\dfrac{\\pi}{3}$',
        },
        {
          kind: 'example',
          id: 'ex-sphere',
          title: '例题 · 球面坐标',
          problem: '计算 $\\displaystyle\\iiint_\\Omega (x^2+y^2+z^2)\\,\\mathrm{d}V$，$\\Omega:\\ x^2+y^2+z^2\\le 1$。',
          steps: [
            '球面坐标：$0\\le\\rho\\le1,\\ 0\\le\\varphi\\le\\pi,\\ 0\\le\\theta\\le2\\pi$，被积函数为 $\\rho^2$。',
            '$\\displaystyle\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^{\\pi}\\sin\\varphi\\,\\mathrm{d}\\varphi\\int_0^1 \\rho^2\\cdot\\rho^2\\,\\mathrm{d}\\rho$。',
            '三个因子分别是 $2\\pi$、$2$、$\\frac15$，相乘得 $\\frac{4\\pi}{5}$。',
          ],
          answer: '$\\dfrac{4\\pi}{5}$',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-z2',
          title: '小测 · 轮换对称',
          question: '$\\Omega:\\ x^2+y^2+z^2\\le R^2$，则 $\\displaystyle\\iiint_\\Omega z^2\\,\\mathrm{d}V = $',
          options: ['$\\dfrac{4\\pi R^5}{5}$', '$\\dfrac{4\\pi R^5}{15}$', '$\\dfrac{4\\pi R^3}{3}$', '$\\dfrac{2\\pi R^5}{15}$'],
          answer: 1,
          explanation: '轮换对称：$\\iiint z^2 = \\frac13\\iiint (x^2+y^2+z^2) = \\frac13\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^\\pi\\sin\\varphi\\,\\mathrm{d}\\varphi\\int_0^R\\rho^4\\,\\mathrm{d}\\rho = \\frac13\\cdot\\frac{4\\pi R^5}{5} = \\frac{4\\pi R^5}{15}$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-vol',
          title: '小测 · 求体积',
          question: '旋转抛物面 $z=x^2+y^2$ 与平面 $z=1$ 围成的立体体积为 ______',
          accept: ['π/2', 'pi/2', '\\frac{\\pi}{2}', '1/2π', '0.5π'],
          placeholder: '如 π/3',
          explanation: '截面法：$V=\\int_0^1 \\pi z\\,\\mathrm{d}z = \\frac{\\pi}{2}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '三重积分（数一）：$\\iiint_\\Omega 1\\,\\mathrm{d}V$ 是体积；性质与二重积分平行。',
            '直角坐标：先一后二（投影）或先二后一（截面）；被积函数只含 $z$ 时截面法最快。',
            '柱面坐标 $\\mathrm{d}V=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}z$；球面坐标 $\\mathrm{d}V=\\rho^2\\sin\\varphi\\,\\mathrm{d}\\rho\\,\\mathrm{d}\\varphi\\,\\mathrm{d}\\theta$。',
            '先用奇偶对称、轮换对称化简，再选坐标系。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'mint-line-integral',
      title: '两类曲线积分、格林公式与路径无关（数一）',
      minutes: 18,
      goal: '会算第一、二类曲线积分，知道两类的关系，会用格林公式，会判断平面曲线积分与路径无关并求原函数。',
      syllabus: ['ca.6.3'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['曲线积分', '格林', '路径无关', '全微分条件'],
        quizKeyword: '曲线积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'first',
          title: '第一类曲线积分（对弧长）',
          body: `> 本课只考**数一**。

$\\int_L f(x,y)\\,\\mathrm{d}s$：$f$ 看成线密度，它就是曲线 $L$ 的质量。

**算法：化成定积分**。$L:\\ x=x(t),\\ y=y(t),\\ \\alpha\\le t\\le\\beta$，则
$$\\int_L f\\,\\mathrm{d}s = \\int_\\alpha^\\beta f(x(t),y(t))\\sqrt{x'^2(t)+y'^2(t)}\\,\\mathrm{d}t$$
$L:\\ y=y(x)$ 时 $\\mathrm{d}s=\\sqrt{1+y'^2}\\,\\mathrm{d}x$。

要点：
- 与方向**无关**，定积分**下限一定小于上限**；
- 被积函数在曲线上取值，可以先把曲线方程代进去化简；
- 奇偶对称、轮换对称同样能用。`,
        },
        {
          kind: 'example',
          id: 'ex-first',
          title: '例题 · 对弧长的积分',
          problem: '计算 $\\displaystyle\\int_L x\\,\\mathrm{d}s$，$L$ 为抛物线 $y=x^2$ 上从 $(0,0)$ 到 $(1,1)$ 的一段。',
          steps: [
            '$\\mathrm{d}s=\\sqrt{1+(2x)^2}\\,\\mathrm{d}x$，$x$ 从 $0$ 到 $1$。',
            '$\\displaystyle\\int_0^1 x\\sqrt{1+4x^2}\\,\\mathrm{d}x = \\frac18\\int_0^1\\sqrt{1+4x^2}\\,\\mathrm{d}(1+4x^2) = \\frac18\\cdot\\frac23(1+4x^2)^{3/2}\\Big|_0^1$。',
            '$=\\dfrac{1}{12}\\left(5\\sqrt5-1\\right)$。',
          ],
          answer: '$\\dfrac{5\\sqrt5-1}{12}$',
        },
        {
          kind: 'explain',
          id: 'second',
          title: '第二类曲线积分（对坐标）',
          body: `$\\int_L P\\,\\mathrm{d}x + Q\\,\\mathrm{d}y$：变力 $\\boldsymbol F=(P,Q)$ 沿**有向**曲线 $L$ 做的功。

**算法**：参数化后，$t$ 从**起点**对应的值积到**终点**对应的值（下限可以大于上限）：
$$\\int_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y = \\int_{\\alpha}^{\\beta}\\big[P\\,x'(t)+Q\\,y'(t)\\big]\\mathrm{d}t$$

- 方向反过来，积分变号；
- 空间曲线 $\\int_\\Gamma P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z$ 同样处理。

**两类的关系**：$(\\cos\\alpha,\\cos\\beta)$ 为 $L$ 上与方向一致的单位切向量，
$$\\int_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y = \\int_L (P\\cos\\alpha+Q\\cos\\beta)\\,\\mathrm{d}s$$`,
        },
        {
          kind: 'explain',
          id: 'green',
          title: '格林公式',
          body: `$D$ 是平面有界闭区域，边界 $L$ 分段光滑、取**正向**（沿边界走，$D$ 在左手边），$P,Q$ 在 $D$ 上有一阶连续偏导，则
$$\\oint_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y = \\iint_D \\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\mathrm{d}x\\,\\mathrm{d}y$$

用法：
- **闭曲线**：直接用，注意方向，反向加负号；
- **不闭**：补一段简单线段使其闭合，用完格林公式再减去补线上的积分；
- **区域内有奇点**（$P,Q$ 不满足条件的点，如原点）：不能直接用，挖去一个小圆再用。
- 特例：$\\frac12\\oint_L x\\,\\mathrm{d}y-y\\,\\mathrm{d}x$ 等于 $D$ 的面积。`,
          callout: { tone: 'warn', text: '用格林公式前先查三件事：曲线闭不闭、方向对不对、区域内有没有奇点。' },
        },
        {
          kind: 'example',
          id: 'ex-green',
          title: '例题 · 用格林公式',
          problem: '计算 $\\displaystyle\\oint_L (2xy-x^2)\\,\\mathrm{d}x+(x+y^2)\\,\\mathrm{d}y$，$L$ 为 $y=x^2$ 与 $y^2=x$ 所围区域的正向边界。',
          steps: [
            '$\\dfrac{\\partial Q}{\\partial x}-\\dfrac{\\partial P}{\\partial y} = 1-2x$，曲线闭合、正向、无奇点，可用格林公式。',
            '$D:\\ 0\\le x\\le1,\\ x^2\\le y\\le\\sqrt x$，原式 $=\\displaystyle\\int_0^1 (1-2x)(\\sqrt x - x^2)\\,\\mathrm{d}x$。',
            '$\\int_0^1(\\sqrt x-x^2)\\,\\mathrm{d}x=\\frac13$，$\\int_0^1 2x(\\sqrt x-x^2)\\,\\mathrm{d}x = 2\\left(\\frac25-\\frac14\\right)=\\frac{3}{10}$。',
            '原式 $=\\dfrac13-\\dfrac{3}{10}=\\dfrac{1}{30}$。直接沿两段曲线参数化计算也得 $\\frac{1}{30}$。',
          ],
          answer: '$\\dfrac{1}{30}$',
        },
        {
          kind: 'explain',
          id: 'path',
          title: '平面曲线积分与路径无关',
          body: `设 $G$ 是**单连通**区域，$P,Q$ 在 $G$ 内有一阶连续偏导。下面四条**互相等价**：

1. 沿 $G$ 内任意闭曲线，$\\oint_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y=0$；
2. $\\int_L P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 在 $G$ 内与路径无关，只与起点、终点有关；
3. $P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y$ 是某个函数 $u(x,y)$ 的全微分；
4. 在 $G$ 内处处有 $\\dfrac{\\partial Q}{\\partial x}=\\dfrac{\\partial P}{\\partial y}$。

满足时，$\\int_{A}^{B} P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y = u(B)-u(A)$。求 $u$：沿折线积分 $u(x,y)=\\int_{x_0}^{x}P(x,y_0)\\,\\mathrm{d}x+\\int_{y_0}^{y}Q(x,y)\\,\\mathrm{d}y$，或用偏积分凑出来。`,
          callout: { tone: 'warn', text: '“单连通”不能丢：$\\frac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2}$ 在去掉原点的平面上满足条件 4，但绕原点一圈积分不为 $0$。' },
        },
        {
          kind: 'example',
          id: 'ex-path',
          title: '例题 · 求原函数',
          problem: '计算 $\\displaystyle\\int_{(0,0)}^{(1,2)} (x^2+2xy)\\,\\mathrm{d}x+(x^2+y^3)\\,\\mathrm{d}y$。',
          steps: [
            '$\\dfrac{\\partial P}{\\partial y}=2x=\\dfrac{\\partial Q}{\\partial x}$，在全平面（单连通）成立，积分与路径无关。',
            '找 $u$：由 $u_x=x^2+2xy$ 得 $u=\\frac{x^3}{3}+x^2y+\\varphi(y)$；再由 $u_y=x^2+\\varphi\'(y)=x^2+y^3$ 得 $\\varphi(y)=\\frac{y^4}{4}$。',
            '$u=\\dfrac{x^3}{3}+x^2y+\\dfrac{y^4}{4}$，原式 $=u(1,2)-u(0,0)=\\dfrac13+2+4$。',
          ],
          answer: '$\\dfrac{19}{3}$',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-singular',
          title: '小测 · 有奇点',
          question: '$L$ 为单位圆 $x^2+y^2=1$，逆时针。$\\displaystyle\\oint_L \\frac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2} = $',
          options: ['$0$', '$\\pi$', '$2\\pi$', '$-2\\pi$'],
          answer: 2,
          explanation: '原点是奇点，不能直接说“满足 $Q_x=P_y$ 所以为 $0$”。在圆上 $x^2+y^2=1$，令 $x=\\cos t,\\ y=\\sin t$，被积式化为 $(\\cos^2 t+\\sin^2 t)\\,\\mathrm{d}t$，$t$ 从 $0$ 到 $2\\pi$，结果为 $2\\pi$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-area',
          title: '小测 · 格林公式求面积',
          question: '$L$ 为椭圆 $\\dfrac{x^2}{4}+y^2=1$，取正向，则 $\\displaystyle\\oint_L x\\,\\mathrm{d}y-y\\,\\mathrm{d}x = $ ______',
          accept: ['4π', '4pi', '4\\pi'],
          placeholder: '如 2π',
          explanation: '由格林公式，$\\oint_L x\\,\\mathrm{d}y-y\\,\\mathrm{d}x=\\iint_D 2\\,\\mathrm{d}\\sigma$，即椭圆面积的 $2$ 倍。椭圆面积 $\\pi ab=2\\pi$，结果为 $4\\pi$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '第一类曲线积分：化定积分，$\\mathrm{d}s=\\sqrt{x\'^2+y\'^2}\\,\\mathrm{d}t$，下限小于上限，与方向无关。',
            '第二类曲线积分：从起点积到终点，反向变号；两类通过单位切向量 $(\\cos\\alpha,\\cos\\beta)$ 相联系。',
            '格林公式：闭、正向、无奇点；不闭就补线，有奇点就挖洞。',
            '单连通区域内 $Q_x=P_y$ ⇔ 与路径无关 ⇔ 全微分 ⇔ 闭路积分为 $0$；求出原函数 $u$ 后终点减起点。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'mint-surface-integral',
      title: '两类曲面积分、高斯与斯托克斯公式（数一）',
      minutes: 18,
      goal: '会算第一、二类曲面积分，会用高斯公式与斯托克斯公式，会求散度与旋度。',
      syllabus: ['ca.6.4', 'ca.6.5'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['曲面积分', '高斯', '斯托克斯', '散度', '旋度', '场论'],
        quizKeyword: '曲面积分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'first',
          title: '第一类曲面积分（对面积）',
          body: `> 本课只考**数一**。

$\\iint_\\Sigma f(x,y,z)\\,\\mathrm{d}S$：$f$ 看成面密度，它就是曲面 $\\Sigma$ 的质量；与曲面的侧**无关**。

**算法：投影成二重积分**。$\\Sigma:\\ z=z(x,y)$，在 $xOy$ 面的投影为 $D_{xy}$，则
$$\\iint_\\Sigma f\\,\\mathrm{d}S = \\iint_{D_{xy}} f\\big(x,y,z(x,y)\\big)\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$$

一投（找投影区域）、二代（把 $z$ 代入被积函数）、三换（$\\mathrm{d}S$ 换成 $\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$）。也可投到别的坐标面。曲面方程可以先代入被积函数化简，对称性照常使用。`,
        },
        {
          kind: 'example',
          id: 'ex-first',
          title: '例题 · 锥面上的积分',
          problem: '计算 $\\displaystyle\\iint_\\Sigma z\\,\\mathrm{d}S$，$\\Sigma$ 为锥面 $z=\\sqrt{x^2+y^2}$ 介于 $z=0$ 与 $z=1$ 之间的部分。',
          steps: [
            '$z_x=\\frac{x}{\\sqrt{x^2+y^2}},\\ z_y=\\frac{y}{\\sqrt{x^2+y^2}}$，故 $\\sqrt{1+z_x^2+z_y^2}=\\sqrt2$。投影 $D_{xy}:\\ x^2+y^2\\le1$。',
            '原式 $=\\displaystyle\\iint_{D_{xy}}\\sqrt{x^2+y^2}\\cdot\\sqrt2\\,\\mathrm{d}x\\,\\mathrm{d}y=\\sqrt2\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 r\\cdot r\\,\\mathrm{d}r$。',
            '$=\\sqrt2\\cdot2\\pi\\cdot\\dfrac13=\\dfrac{2\\sqrt2\\,\\pi}{3}$。',
          ],
          answer: '$\\dfrac{2\\sqrt2\\,\\pi}{3}$',
        },
        {
          kind: 'explain',
          id: 'second',
          title: '第二类曲面积分（对坐标）',
          body: `$\\iint_\\Sigma P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y$：向量场 $\\boldsymbol A=(P,Q,R)$ 穿过**有向**曲面 $\\Sigma$ 指定一侧的通量；换到另一侧，积分变号。

**逐项投影**：以 $R\\,\\mathrm{d}x\\,\\mathrm{d}y$ 为例，$\\Sigma:\\ z=z(x,y)$，
$$\\iint_\\Sigma R\\,\\mathrm{d}x\\,\\mathrm{d}y = \\pm\\iint_{D_{xy}} R\\big(x,y,z(x,y)\\big)\\,\\mathrm{d}x\\,\\mathrm{d}y$$
上侧取正、下侧取负。曲面垂直于 $xOy$ 面（如柱面侧面）时，$\\iint_\\Sigma R\\,\\mathrm{d}x\\,\\mathrm{d}y=0$。

**两类的关系**：$(\\cos\\alpha,\\cos\\beta,\\cos\\gamma)$ 是与所取侧一致的单位法向量，
$$\\iint_\\Sigma P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y=\\iint_\\Sigma (P\\cos\\alpha+Q\\cos\\beta+R\\cos\\gamma)\\,\\mathrm{d}S$$
$\\Sigma:\\ z=z(x,y)$ 取上侧时，还可把三项合成一次投影：$\\iint_{D_{xy}}(-Pz_x-Qz_y+R)\\,\\mathrm{d}x\\,\\mathrm{d}y$。`,
        },
        {
          kind: 'explain',
          id: 'gauss',
          title: '高斯公式与散度',
          body: `$\\Omega$ 是空间有界闭区域，边界曲面 $\\Sigma$ 取**外侧**，$P,Q,R$ 在 $\\Omega$ 上有一阶连续偏导，则
$$\\oiint_\\Sigma P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y = \\iiint_\\Omega\\left(\\frac{\\partial P}{\\partial x}+\\frac{\\partial Q}{\\partial y}+\\frac{\\partial R}{\\partial z}\\right)\\mathrm{d}V$$

括号里就是**散度**：$\\operatorname{div}\\boldsymbol A=\\dfrac{\\partial P}{\\partial x}+\\dfrac{\\partial Q}{\\partial y}+\\dfrac{\\partial R}{\\partial z}$（一个数量）。高斯公式说：穿出闭曲面的通量等于散度在内部的积分。

用法与格林公式一样：**闭、外侧、无奇点**；不闭就补平面，内有奇点就挖去小球。`,
        },
        {
          kind: 'example',
          id: 'ex-gauss',
          title: '例题 · 补面用高斯公式',
          problem: '计算 $I=\\displaystyle\\iint_\\Sigma x\\,\\mathrm{d}y\\,\\mathrm{d}z+y\\,\\mathrm{d}z\\,\\mathrm{d}x+z\\,\\mathrm{d}x\\,\\mathrm{d}y$，$\\Sigma$ 为 $z=1-x^2-y^2\\ (z\\ge0)$ 的上侧。',
          steps: [
            '$\\Sigma$ 不闭。补 $\\Sigma_1:\\ z=0,\\ x^2+y^2\\le1$，取**下侧**，与 $\\Sigma$ 合起来是闭曲面的外侧。',
            '$\\operatorname{div}\\boldsymbol A=1+1+1=3$，高斯公式：$\\oiint = 3V$，$V=\\int_0^1\\pi(1-z)\\,\\mathrm{d}z=\\frac{\\pi}{2}$，所以闭曲面上积分为 $\\frac{3\\pi}{2}$。',
            '$\\Sigma_1$ 上 $z=0$，且 $\\Sigma_1$ 垂直于 $yOz$、$zOx$ 面，前两项为 $0$；第三项 $z=0$ 也为 $0$。故 $\\iint_{\\Sigma_1}=0$。',
            '$I=\\dfrac{3\\pi}{2}-0=\\dfrac{3\\pi}{2}$。（用合一投影直接算 $\\iint_{D_{xy}}(2x^2+2y^2+1-x^2-y^2)\\,\\mathrm{d}x\\,\\mathrm{d}y$ 也得 $\\frac{3\\pi}{2}$。）',
          ],
          answer: '$\\dfrac{3\\pi}{2}$',
        },
        {
          kind: 'explain',
          id: 'stokes',
          title: '斯托克斯公式与旋度',
          body: `$\\Gamma$ 是曲面 $\\Sigma$ 的边界，$\\Gamma$ 的方向与 $\\Sigma$ 的侧符合**右手法则**（四指沿 $\\Gamma$，拇指指向所取的侧），则
$$\\oint_\\Gamma P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z=\\iint_\\Sigma\\begin{vmatrix}\\mathrm{d}y\\,\\mathrm{d}z & \\mathrm{d}z\\,\\mathrm{d}x & \\mathrm{d}x\\,\\mathrm{d}y\\\\ \\dfrac{\\partial}{\\partial x} & \\dfrac{\\partial}{\\partial y} & \\dfrac{\\partial}{\\partial z}\\\\ P & Q & R\\end{vmatrix}$$

**旋度**（一个向量）：
$$\\operatorname{rot}\\boldsymbol A=\\left(\\frac{\\partial R}{\\partial y}-\\frac{\\partial Q}{\\partial z},\\ \\frac{\\partial P}{\\partial z}-\\frac{\\partial R}{\\partial x},\\ \\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)$$
斯托克斯公式说：沿 $\\Gamma$ 的环流量等于旋度穿过 $\\Sigma$ 的通量，即 $\\iint_\\Sigma \\operatorname{rot}\\boldsymbol A\\cdot\\boldsymbol n\\,\\mathrm{d}S$。$\\Gamma$ 是平面曲线时，取 $\\Sigma$ 为它围成的平面块最省事。`,
          callout: { tone: 'tip', text: '散度是数，旋度是向量。行列式按第一行展开就得到旋度的三个分量。' },
        },
        {
          kind: 'example',
          id: 'ex-stokes',
          title: '例题 · 斯托克斯公式',
          problem: '计算 $\\displaystyle\\oint_\\Gamma y\\,\\mathrm{d}x+z\\,\\mathrm{d}y+x\\,\\mathrm{d}z$，$\\Gamma$ 为球面 $x^2+y^2+z^2=a^2$ 与平面 $x+y+z=0$ 的交线，从 $x$ 轴正向看去为逆时针。',
          steps: [
            '$\\operatorname{rot}\\boldsymbol A=\\left(\\frac{\\partial x}{\\partial y}-\\frac{\\partial z}{\\partial z},\\ \\frac{\\partial y}{\\partial z}-\\frac{\\partial x}{\\partial x},\\ \\frac{\\partial z}{\\partial x}-\\frac{\\partial y}{\\partial y}\\right)=(-1,-1,-1)$。',
            '取 $\\Sigma$ 为平面 $x+y+z=0$ 上被 $\\Gamma$ 围成的圆盘。由右手法则，法向量取 $x$ 分量为正的一侧：$\\boldsymbol n=\\frac{1}{\\sqrt3}(1,1,1)$。',
            '$\\operatorname{rot}\\boldsymbol A\\cdot\\boldsymbol n=-\\sqrt3$。平面过球心，圆盘半径为 $a$，面积 $\\pi a^2$。',
            '原式 $=\\displaystyle\\iint_\\Sigma(-\\sqrt3)\\,\\mathrm{d}S=-\\sqrt3\\,\\pi a^2$。',
          ],
          answer: '$-\\sqrt3\\,\\pi a^2$',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-rot',
          title: '小测 · 求旋度',
          question: '$\\boldsymbol A=(xy,\\ yz,\\ zx)$，则 $\\operatorname{rot}\\boldsymbol A=$',
          options: ['$(y,\\ z,\\ x)$', '$(-y,\\ -z,\\ -x)$', '$(-z,\\ -x,\\ -y)$', '$x+y+z$'],
          answer: 1,
          explanation: '$P=xy,Q=yz,R=zx$。$R_y-Q_z=0-y$，$P_z-R_x=0-z$，$Q_x-P_y=0-x$，所以 $\\operatorname{rot}\\boldsymbol A=(-y,-z,-x)$。选项 D 是散度 $\\operatorname{div}\\boldsymbol A$，它是一个数。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-div',
          title: '小测 · 求散度',
          question: '$\\boldsymbol A=(x^2y,\\ y^2z,\\ z^2x)$，则 $\\operatorname{div}\\boldsymbol A$ 在点 $(1,2,3)$ 处的值为 ______',
          accept: ['22'],
          placeholder: '填一个数',
          explanation: '$\\operatorname{div}\\boldsymbol A=2xy+2yz+2zx$，代入 $(1,2,3)$：$4+12+6=22$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '第一类曲面积分：一投二代三换，$\\mathrm{d}S=\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$，与侧无关。',
            '第二类曲面积分：逐项投影，上侧正下侧负；垂直于投影面的曲面该项为 $0$；两类用单位法向量联系。',
            '高斯公式：闭曲面外侧的通量 $=\\iiint_\\Omega \\operatorname{div}\\boldsymbol A\\,\\mathrm{d}V$；不闭补面，有奇点挖小球。',
            '斯托克斯公式：环流量 $=$ 旋度的通量，方向按右手法则；散度是数，旋度是向量。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 6 课
    {
      id: 'mint-applications',
      title: '多元积分的应用（数一）',
      minutes: 14,
      goal: '会用重积分、曲线积分、曲面积分求面积、体积、曲面面积、质量、质心（形心）、转动惯量、功和通量。',
      syllabus: ['ca.6.6'],
      examLink: {
        domain: 'math',
        subject: '高等数学',
        chapterAny: ['重积分的应用', '三重积分的应用', '多元积分物理应用'],
        quizKeyword: '质心',
      },
      steps: [
        {
          kind: 'explain',
          id: 'geo',
          title: '几何量',
          body: `> 本课按**数一**要求讲。

| 求什么 | 公式 |
| --- | --- |
| 平面区域面积 | $\\iint_D \\mathrm{d}\\sigma$ |
| 立体体积 | $\\iiint_\\Omega \\mathrm{d}V$，或 $\\iint_D \\lvert z_2-z_1\\rvert\\,\\mathrm{d}\\sigma$ |
| 曲面面积 | $\\iint_\\Sigma \\mathrm{d}S=\\iint_{D_{xy}}\\sqrt{1+z_x^2+z_y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$ |
| 曲线弧长 | $\\int_L \\mathrm{d}s$ |

几何量都是“被积函数取 $1$”的积分。`,
        },
        {
          kind: 'explain',
          id: 'phys',
          title: '物理量：质量、质心、转动惯量',
          body: `以平面薄片（面密度 $\\mu(x,y)$）为例：

- 质量 $M=\\iint_D \\mu\\,\\mathrm{d}\\sigma$；
- 质心 $\\bar x=\\dfrac{\\iint_D x\\mu\\,\\mathrm{d}\\sigma}{M},\\ \\bar y=\\dfrac{\\iint_D y\\mu\\,\\mathrm{d}\\sigma}{M}$；$\\mu$ 为常数时就是**形心**，只和形状有关；
- 转动惯量 $I_x=\\iint_D y^2\\mu\\,\\mathrm{d}\\sigma$，$I_y=\\iint_D x^2\\mu\\,\\mathrm{d}\\sigma$，对原点 $I_O=\\iint_D (x^2+y^2)\\mu\\,\\mathrm{d}\\sigma$。

空间物体、曲线、曲面一样，只要把积分换成 $\\iiint\\,\\mathrm{d}V$、$\\int\\,\\mathrm{d}s$、$\\iint\\,\\mathrm{d}S$。例如空间物体对 $z$ 轴的转动惯量 $I_z=\\iiint_\\Omega (x^2+y^2)\\mu\\,\\mathrm{d}V$——平方的是**到轴的距离**。`,
          callout: { tone: 'tip', text: '求形心先看对称性：图形关于哪条轴（哪个面）对称，形心就在它上面，只需算剩下的坐标。' },
        },
        {
          kind: 'explain',
          id: 'field',
          title: '场的量：功、通量、环流量',
          body: `- **功**：力 $\\boldsymbol F=(P,Q,R)$ 沿有向曲线 $\\Gamma$ 做功 $W=\\int_\\Gamma P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z$；
- **通量**：向量场 $\\boldsymbol A$ 穿过有向曲面 $\\Sigma$ 的通量 $\\Phi=\\iint_\\Sigma P\\,\\mathrm{d}y\\,\\mathrm{d}z+Q\\,\\mathrm{d}z\\,\\mathrm{d}x+R\\,\\mathrm{d}x\\,\\mathrm{d}y$；
- **环流量**：$\\boldsymbol A$ 沿有向闭曲线 $\\Gamma$ 的环流量 $\\oint_\\Gamma P\\,\\mathrm{d}x+Q\\,\\mathrm{d}y+R\\,\\mathrm{d}z$。

计算时就是上两课的第二类曲线、曲面积分，闭曲线、闭曲面优先想格林、高斯、斯托克斯公式。`,
        },
        {
          kind: 'example',
          id: 'ex-area',
          title: '例题 · 曲面面积',
          problem: '求旋转抛物面 $z=x^2+y^2$ 被平面 $z=2$ 截下部分（$z\\le2$）的面积。',
          steps: [
            '投影 $D_{xy}:\\ x^2+y^2\\le2$；$\\sqrt{1+z_x^2+z_y^2}=\\sqrt{1+4x^2+4y^2}$。',
            '极坐标：$S=\\displaystyle\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^{\\sqrt2}\\sqrt{1+4r^2}\\,r\\,\\mathrm{d}r = 2\\pi\\cdot\\frac{1}{12}(1+4r^2)^{3/2}\\Big|_0^{\\sqrt2}$。',
            '$=2\\pi\\cdot\\dfrac{27-1}{12}=\\dfrac{13\\pi}{3}$。',
          ],
          answer: '$\\dfrac{13\\pi}{3}$',
        },
        {
          kind: 'example',
          id: 'ex-centroid',
          title: '例题 · 半球体的形心',
          problem: '求均匀半球体 $\\Omega:\\ x^2+y^2+z^2\\le R^2,\\ z\\ge0$ 的形心。',
          steps: [
            '$\\Omega$ 关于 $yOz$ 面和 $zOx$ 面都对称，所以 $\\bar x=\\bar y=0$，只需求 $\\bar z=\\dfrac{\\iiint_\\Omega z\\,\\mathrm{d}V}{V}$。',
            '$V=\\frac23\\pi R^3$。球面坐标：$\\displaystyle\\iiint_\\Omega z\\,\\mathrm{d}V=\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^{\\pi/2}\\cos\\varphi\\sin\\varphi\\,\\mathrm{d}\\varphi\\int_0^R\\rho^3\\,\\mathrm{d}\\rho=2\\pi\\cdot\\frac12\\cdot\\frac{R^4}{4}=\\frac{\\pi R^4}{4}$。',
            '$\\bar z=\\dfrac{\\pi R^4/4}{2\\pi R^3/3}=\\dfrac{3R}{8}$。',
          ],
          answer: '形心为 $\\left(0,0,\\dfrac{3R}{8}\\right)$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-inertia',
          title: '小测 · 转动惯量',
          question: '均匀圆盘 $x^2+y^2\\le1$（面密度 $\\mu=1$）对 $x$ 轴的转动惯量 $I_x=$',
          options: ['$\\dfrac{\\pi}{2}$', '$\\dfrac{\\pi}{4}$', '$\\pi$', '$\\dfrac{\\pi}{8}$'],
          answer: 1,
          explanation: '$I_x=\\iint_D y^2\\,\\mathrm{d}\\sigma$。由轮换对称它等于 $\\frac12\\iint_D(x^2+y^2)\\,\\mathrm{d}\\sigma=\\frac12\\cdot\\frac{\\pi}{2}=\\frac{\\pi}{4}$。$\\frac{\\pi}{2}$ 是对原点的转动惯量 $I_O$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-flux',
          title: '小测 · 通量',
          question: '向量场 $\\boldsymbol A=(x,y,z)$ 穿过球面 $x^2+y^2+z^2=4$ 外侧的通量为 ______',
          accept: ['32π', '32pi', '32\\pi'],
          placeholder: '如 8π',
          explanation: '高斯公式：$\\operatorname{div}\\boldsymbol A=3$，通量 $=3\\cdot\\frac43\\pi\\cdot2^3=32\\pi$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '本课小结',
          points: [
            '几何量：面积、体积、曲面面积、弧长都是被积函数取 $1$ 的积分。',
            '质量、质心、转动惯量：密度乘相应的权（$1$、坐标、到轴距离的平方）再积分；均匀物体的质心就是形心，先用对称性。',
            '功是第二类曲线积分，通量是第二类曲面积分，环流量是闭曲线上的第二类曲线积分。',
            '闭曲线、闭曲面上的场的量优先用格林、高斯、斯托克斯公式。',
          ],
        },
      ],
    },
  ],
}
