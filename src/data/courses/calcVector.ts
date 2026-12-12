import type { Chapter } from './schema'

/**
 * 高等数学 · 向量代数与空间解析几何（数一）（3 课时）
 * 对应考研数学大纲「向量代数和空间解析几何」全部 3 个考点（ca.4.1 ~ ca.4.3），本章只考数一，课内已注明。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文；例题与小测答案均已用 sympy 验证。
 */

const MATH = { domain: 'math', subject: '高等数学' } as const

export const CALC_VECTOR_CHAPTER: Chapter = {
  id: 'vector',
  title: '向量代数与空间解析几何（数一）',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'vector-algebra',
      title: '向量及其运算（数一）',
      minutes: 15,
      goal: '会用坐标做向量的线性运算，掌握数量积、向量积、混合积的计算与几何意义，会判断垂直、平行、共面。',
      syllabus: ['ca.4.1'],
      examLink: {
        ...MATH,
        chapterAny: ['数量积', '向量积', '混合积'],
        quizKeyword: '向量',
      },
      steps: [
        {
          kind: 'explain',
          id: 'intro',
          title: '向量与坐标',
          body: `> 本章「向量代数与空间解析几何」**只考数学一**，数二、数三的同学可以跳过。

既有大小又有方向的量叫**向量**，大小叫**模**，记 $|\\boldsymbol a|$。模为 $1$ 的是单位向量，模为 $0$ 的是零向量（方向任意）。

在空间直角坐标系里，$\\boldsymbol a=(a_x,a_y,a_z)$，于是

- 线性运算按分量做：$\\boldsymbol a\\pm\\boldsymbol b=(a_x\\pm b_x,\\,a_y\\pm b_y,\\,a_z\\pm b_z)$，$\\lambda\\boldsymbol a=(\\lambda a_x,\\lambda a_y,\\lambda a_z)$；
- 模：$|\\boldsymbol a|=\\sqrt{a_x^2+a_y^2+a_z^2}$；
- 方向余弦：$\\cos\\alpha=\\frac{a_x}{|\\boldsymbol a|}$，$\\cos\\beta=\\frac{a_y}{|\\boldsymbol a|}$，$\\cos\\gamma=\\frac{a_z}{|\\boldsymbol a|}$，且 $\\cos^2\\alpha+\\cos^2\\beta+\\cos^2\\gamma=1$；
- 平行：$\\boldsymbol b\\ne\\boldsymbol 0$ 时，$\\boldsymbol a\\parallel\\boldsymbol b\\iff\\boldsymbol a=\\lambda\\boldsymbol b\\iff$ 对应分量成比例。`,
        },
        {
          kind: 'explain',
          id: 'dot',
          title: '数量积（点积）',
          body: `$$\\boldsymbol a\\cdot\\boldsymbol b=|\\boldsymbol a||\\boldsymbol b|\\cos\\theta=a_xb_x+a_yb_y+a_zb_z$$

结果是一个**数**。它能干三件事：

1. **求夹角**：$\\cos\\theta=\\dfrac{\\boldsymbol a\\cdot\\boldsymbol b}{|\\boldsymbol a||\\boldsymbol b|}$，$\\theta\\in[0,\\pi]$；
2. **判垂直**：$\\boldsymbol a\\perp\\boldsymbol b\\iff\\boldsymbol a\\cdot\\boldsymbol b=0$；
3. **求投影**：$\\boldsymbol a$ 在 $\\boldsymbol b$ 上的投影 $\\operatorname{Prj}_{\\boldsymbol b}\\boldsymbol a=\\dfrac{\\boldsymbol a\\cdot\\boldsymbol b}{|\\boldsymbol b|}$。

运算律：交换律、分配律，$\\boldsymbol a\\cdot\\boldsymbol a=|\\boldsymbol a|^2$。`,
          callout: {
            tone: 'warn',
            text: '$\\boldsymbol a\\cdot\\boldsymbol b=0$ 推不出 $\\boldsymbol a=\\boldsymbol 0$ 或 $\\boldsymbol b=\\boldsymbol 0$，两个非零向量垂直时点积也是 $0$。同理 $\\boldsymbol a\\cdot\\boldsymbol b=\\boldsymbol a\\cdot\\boldsymbol c$ 不能约掉 $\\boldsymbol a$。',
          },
        },
        {
          kind: 'explain',
          id: 'cross',
          title: '向量积（叉积）',
          body: `$\\boldsymbol a\\times\\boldsymbol b$ 是一个**向量**：

- 模 $|\\boldsymbol a\\times\\boldsymbol b|=|\\boldsymbol a||\\boldsymbol b|\\sin\\theta$，等于以 $\\boldsymbol a,\\boldsymbol b$ 为邻边的平行四边形面积；
- 方向同时垂直于 $\\boldsymbol a$ 和 $\\boldsymbol b$，按右手法则确定。

坐标计算用三阶行列式按第一行展开：

$$\\boldsymbol a\\times\\boldsymbol b=\\begin{vmatrix}\\boldsymbol i&\\boldsymbol j&\\boldsymbol k\\\\ a_x&a_y&a_z\\\\ b_x&b_y&b_z\\end{vmatrix}=(a_yb_z-a_zb_y,\\ a_zb_x-a_xb_z,\\ a_xb_y-a_yb_x)$$

性质：$\\boldsymbol b\\times\\boldsymbol a=-\\boldsymbol a\\times\\boldsymbol b$（不满足交换律）；$\\boldsymbol a\\parallel\\boldsymbol b\\iff\\boldsymbol a\\times\\boldsymbol b=\\boldsymbol 0$。`,
          callout: {
            tone: 'tip',
            text: '叉积最常用的两个用途：求三角形面积 $S=\\frac12|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$；求同时垂直于两个向量的向量（下一课求平面法向量、直线方向向量都靠它）。',
          },
        },
        {
          kind: 'explain',
          id: 'mixed',
          title: '混合积',
          body: `$$[\\boldsymbol a\\,\\boldsymbol b\\,\\boldsymbol c]=(\\boldsymbol a\\times\\boldsymbol b)\\cdot\\boldsymbol c=\\begin{vmatrix}a_x&a_y&a_z\\\\ b_x&b_y&b_z\\\\ c_x&c_y&c_z\\end{vmatrix}$$

- **几何意义**：$|[\\boldsymbol a\\,\\boldsymbol b\\,\\boldsymbol c]|$ 是以三者为棱的平行六面体体积（四面体体积是它的 $\\frac16$）；
- **判共面**：$\\boldsymbol a,\\boldsymbol b,\\boldsymbol c$ 共面 $\\iff[\\boldsymbol a\\,\\boldsymbol b\\,\\boldsymbol c]=0$；
- 轮换不变：$[\\boldsymbol a\\,\\boldsymbol b\\,\\boldsymbol c]=[\\boldsymbol b\\,\\boldsymbol c\\,\\boldsymbol a]=[\\boldsymbol c\\,\\boldsymbol a\\,\\boldsymbol b]$；对调任意两个，变号。`,
        },
        {
          kind: 'example',
          id: 'ex-area',
          title: '例题 · 用叉积求三角形面积',
          problem: '已知 $A(1,0,0)$，$B(0,2,0)$，$C(0,0,3)$，求 $\\triangle ABC$ 的面积。',
          steps: [
            '取两条边向量：$\\overrightarrow{AB}=(-1,2,0)$，$\\overrightarrow{AC}=(-1,0,3)$。',
            '叉积：$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(2\\cdot3-0\\cdot0,\\ 0\\cdot(-1)-(-1)\\cdot3,\\ (-1)\\cdot0-2\\cdot(-1))=(6,3,2)$。',
            '模：$\\sqrt{36+9+4}=7$，这是平行四边形面积。',
            '三角形面积取一半：$S=\\frac72$。',
          ],
          answer: '$S_{\\triangle ABC}=\\dfrac72$。',
        },
        {
          kind: 'example',
          id: 'ex-angle',
          title: '例题 · 夹角、投影与垂直',
          problem: '设 $\\boldsymbol a=(1,1,0)$，$\\boldsymbol b=(1,0,1)$。求：(1) 夹角 $\\theta$；(2) $\\operatorname{Prj}_{\\boldsymbol b}\\boldsymbol a$；(3) 使 $\\boldsymbol a+\\lambda\\boldsymbol b$ 与 $\\boldsymbol b$ 垂直的 $\\lambda$。',
          steps: [
            '$\\boldsymbol a\\cdot\\boldsymbol b=1$，$|\\boldsymbol a|=|\\boldsymbol b|=\\sqrt2$，所以 $\\cos\\theta=\\frac{1}{2}$，$\\theta=\\frac\\pi3$。',
            '投影：$\\operatorname{Prj}_{\\boldsymbol b}\\boldsymbol a=\\frac{\\boldsymbol a\\cdot\\boldsymbol b}{|\\boldsymbol b|}=\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}$。',
            '垂直即点积为 $0$：$(\\boldsymbol a+\\lambda\\boldsymbol b)\\cdot\\boldsymbol b=\\boldsymbol a\\cdot\\boldsymbol b+\\lambda|\\boldsymbol b|^2=1+2\\lambda=0$。',
            '解得 $\\lambda=-\\frac12$。',
          ],
          answer: '$\\theta=\\dfrac\\pi3$；$\\operatorname{Prj}_{\\boldsymbol b}\\boldsymbol a=\\dfrac{\\sqrt2}{2}$；$\\lambda=-\\dfrac12$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-prop',
          title: '小测 · 运算性质',
          question: '对任意空间向量 $\\boldsymbol a,\\boldsymbol b,\\boldsymbol c$，下列说法**一定正确**的是',
          options: [
            '$(\\boldsymbol a\\times\\boldsymbol b)\\cdot\\boldsymbol a=0$',
            '$\\boldsymbol a\\times\\boldsymbol b=\\boldsymbol b\\times\\boldsymbol a$',
            '$(\\boldsymbol a\\cdot\\boldsymbol b)\\boldsymbol c=\\boldsymbol a(\\boldsymbol b\\cdot\\boldsymbol c)$',
            '若 $\\boldsymbol a\\cdot\\boldsymbol b=0$，则 $\\boldsymbol a=\\boldsymbol 0$ 或 $\\boldsymbol b=\\boldsymbol 0$',
          ],
          answer: 0,
          explanation:
            'A：$\\boldsymbol a\\times\\boldsymbol b$ 垂直于 $\\boldsymbol a$，点积为 $0$（也可看成混合积 $[\\boldsymbol a\\,\\boldsymbol b\\,\\boldsymbol a]$ 有两行相同）。B：叉积反交换，应为 $-\\boldsymbol b\\times\\boldsymbol a$。C：左边与 $\\boldsymbol c$ 平行，右边与 $\\boldsymbol a$ 平行，一般不等。D：两个非零向量垂直时点积也为 $0$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-coplanar',
          title: '小测 · 三向量共面',
          question: '向量 $\\boldsymbol a=(1,2,3)$，$\\boldsymbol b=(0,1,1)$，$\\boldsymbol c=(1,0,\\lambda)$ 共面，则 $\\lambda=$ ____',
          accept: ['1'],
          placeholder: '填一个数',
          explanation:
            '共面 $\\iff$ 混合积为 $0$：$\\begin{vmatrix}1&2&3\\\\0&1&1\\\\1&0&\\lambda\\end{vmatrix}=1\\cdot\\lambda-2\\cdot(0-1)+3\\cdot(0-1)=\\lambda-1=0$，所以 $\\lambda=1$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-cross-len',
          title: '小测 · 叉积的模',
          question: '已知 $|\\boldsymbol a|=2$，$|\\boldsymbol b|=3$，$\\boldsymbol a\\cdot\\boldsymbol b=3$，则 $|\\boldsymbol a\\times\\boldsymbol b|=$',
          options: ['$3$', '$3\\sqrt3$', '$6$', '$3\\sqrt2$'],
          answer: 1,
          explanation: '$\\cos\\theta=\\frac{3}{2\\cdot3}=\\frac12$，$\\sin\\theta=\\frac{\\sqrt3}{2}$，所以 $|\\boldsymbol a\\times\\boldsymbol b|=2\\cdot3\\cdot\\frac{\\sqrt3}{2}=3\\sqrt3$。也可用 $|\\boldsymbol a\\times\\boldsymbol b|^2+(\\boldsymbol a\\cdot\\boldsymbol b)^2=|\\boldsymbol a|^2|\\boldsymbol b|^2$：$36-9=27$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '本章只考数一；向量运算一律化成坐标做。',
            '点积是数：求夹角、判垂直（点积为 $0$）、求投影 $\\frac{\\boldsymbol a\\cdot\\boldsymbol b}{|\\boldsymbol b|}$。',
            '叉积是向量：模是平行四边形面积，方向垂直于两者；判平行（叉积为 $\\boldsymbol 0$）。',
            '混合积是三阶行列式：绝对值是平行六面体体积，为 $0$ 即共面。',
            '易错：点积为 $0$ 不代表有零向量；叉积不满足交换律。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'vector-plane-line',
      title: '平面与直线（数一）',
      minutes: 17,
      goal: '会求平面和直线的各种方程，会用法向量、方向向量判断位置关系、求夹角，会算点到平面和点到直线的距离。',
      syllabus: ['ca.4.2'],
      examLink: {
        ...MATH,
        chapterAny: ['平面方程', '平面与直线', '直线方程', '点到平面', '点到直线'],
        quizKeyword: '平面',
      },
      steps: [
        {
          kind: 'explain',
          id: 'plane',
          title: '平面方程：抓住法向量',
          body: `（数一）平面由**一个点 + 一个法向量** $\\boldsymbol n=(A,B,C)$ 确定。

- **点法式**：$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$；
- **一般式**：$Ax+By+Cz+D=0$，$x,y,z$ 的系数就是法向量；
- **截距式**：$\\frac xa+\\frac yb+\\frac zc=1$（与三轴交于 $a,b,c$）。

看一般式的特殊情形：$D=0$ 过原点；缺哪个变量就平行于哪条轴，例如 $By+Cz+D=0$ 平行于 $x$ 轴。

**过三点** $A,B,C$ 的平面：法向量取 $\\overrightarrow{AB}\\times\\overrightarrow{AC}$，再写点法式。`,
        },
        {
          kind: 'explain',
          id: 'line',
          title: '直线方程：抓住方向向量',
          body: `直线由**一个点 + 一个方向向量** $\\boldsymbol s=(m,n,p)$ 确定。

- **对称式（点向式）**：$\\dfrac{x-x_0}{m}=\\dfrac{y-y_0}{n}=\\dfrac{z-z_0}{p}$；
- **参数式**：$x=x_0+mt,\\ y=y_0+nt,\\ z=z_0+pt$；
- **一般式**：两个平面的交线 $\\begin{cases}A_1x+B_1y+C_1z+D_1=0\\\\A_2x+B_2y+C_2z+D_2=0\\end{cases}$，方向向量 $\\boldsymbol s=\\boldsymbol n_1\\times\\boldsymbol n_2$。

一般式化对称式：先用叉积求 $\\boldsymbol s$，再令某个变量取一个方便的值（如 $z=0$），解出直线上一点。`,
          callout: {
            tone: 'warn',
            text: '对称式中分母可以是 $0$，例如 $\\frac{x-1}{0}=\\frac{y}{2}=\\frac{z}{1}$ 表示 $x-1=0$ 且 $\\frac y2=\\frac z1$，并不是除以零。',
          },
        },
        {
          kind: 'explain',
          id: 'relation',
          title: '位置关系与夹角',
          body: `所有位置关系都化成 $\\boldsymbol n$、$\\boldsymbol s$ 之间的关系：

| 对象 | 夹角公式 | 垂直 | 平行 |
| --- | --- | --- | --- |
| 平面与平面 | $\\cos\\theta=\\frac{|\\boldsymbol n_1\\cdot\\boldsymbol n_2|}{|\\boldsymbol n_1||\\boldsymbol n_2|}$ | $\\boldsymbol n_1\\cdot\\boldsymbol n_2=0$ | $\\boldsymbol n_1\\parallel\\boldsymbol n_2$ |
| 直线与直线 | $\\cos\\theta=\\frac{|\\boldsymbol s_1\\cdot\\boldsymbol s_2|}{|\\boldsymbol s_1||\\boldsymbol s_2|}$ | $\\boldsymbol s_1\\cdot\\boldsymbol s_2=0$ | $\\boldsymbol s_1\\parallel\\boldsymbol s_2$ |
| 直线与平面 | $\\sin\\varphi=\\frac{|\\boldsymbol s\\cdot\\boldsymbol n|}{|\\boldsymbol s||\\boldsymbol n|}$ | $\\boldsymbol s\\parallel\\boldsymbol n$ | $\\boldsymbol s\\perp\\boldsymbol n$ |

注意直线与平面那一行是**反过来**的：线面垂直时 $\\boldsymbol s$ 与 $\\boldsymbol n$ 平行；线面夹角用正弦。

若 $\\boldsymbol s\\cdot\\boldsymbol n=0$，再代直线上一点进平面：满足则直线**在平面上**，不满足则直线与平面**平行**。`,
        },
        {
          kind: 'explain',
          id: 'dist',
          title: '距离公式',
          body: `**点到平面**：点 $M_0(x_0,y_0,z_0)$ 到平面 $Ax+By+Cz+D=0$ 的距离

$$d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$$

**点到直线**：在直线上取一点 $M_1$，方向向量 $\\boldsymbol s$，则

$$d=\\frac{|\\overrightarrow{M_1M_0}\\times\\boldsymbol s|}{|\\boldsymbol s|}$$

（平行四边形面积除以底边长，就是高。）

两平行平面 $Ax+By+Cz+D_1=0$ 与 $Ax+By+Cz+D_2=0$ 的距离为 $\\frac{|D_1-D_2|}{\\sqrt{A^2+B^2+C^2}}$。`,
        },
        {
          kind: 'example',
          id: 'ex-plane3',
          title: '例题 · 过三点的平面',
          problem: '求过 $A(1,1,1)$，$B(2,0,1)$，$C(1,2,3)$ 三点的平面方程。',
          steps: [
            '$\\overrightarrow{AB}=(1,-1,0)$，$\\overrightarrow{AC}=(0,1,2)$。',
            '法向量 $\\boldsymbol n=\\overrightarrow{AB}\\times\\overrightarrow{AC}=((-1)\\cdot2-0\\cdot1,\\ 0\\cdot0-1\\cdot2,\\ 1\\cdot1-(-1)\\cdot0)=(-2,-2,1)$。',
            '点法式（用点 $A$）：$-2(x-1)-2(y-1)+(z-1)=0$，整理得 $2x+2y-z-3=0$。',
            '验算：代入 $B$：$4+0-1-3=0$；代入 $C$：$2+4-3-3=0$。',
          ],
          answer: '$2x+2y-z-3=0$。',
        },
        {
          kind: 'example',
          id: 'ex-line-general',
          title: '例题 · 一般式化对称式',
          problem: '把直线 $\\begin{cases}x+y+z=1\\\\x-y+2z=0\\end{cases}$ 化为对称式。',
          steps: [
            '两个法向量 $\\boldsymbol n_1=(1,1,1)$，$\\boldsymbol n_2=(1,-1,2)$。',
            '方向向量 $\\boldsymbol s=\\boldsymbol n_1\\times\\boldsymbol n_2=(1\\cdot2-1\\cdot(-1),\\ 1\\cdot1-1\\cdot2,\\ 1\\cdot(-1)-1\\cdot1)=(3,-1,-2)$。',
            '找一点：令 $z=0$，得 $x+y=1$，$x-y=0$，所以 $x=y=\\frac12$，点 $\\left(\\frac12,\\frac12,0\\right)$。',
            '写对称式。',
          ],
          answer: '$\\dfrac{x-\\frac12}{3}=\\dfrac{y-\\frac12}{-1}=\\dfrac{z}{-2}$（点的取法不同，写法可以不同，方向向量与 $(3,-1,-2)$ 平行即可）。',
        },
        {
          kind: 'example',
          id: 'ex-dist',
          title: '例题 · 两个距离',
          problem: '(1) 求点 $M(1,2,3)$ 到平面 $2x-y+2z+3=0$ 的距离；(2) 求点 $P(1,0,0)$ 到直线 $x=y=z$ 的距离。',
          steps: [
            '(1) 直接代公式：$d=\\frac{|2\\cdot1-2+2\\cdot3+3|}{\\sqrt{4+1+4}}=\\frac{9}{3}=3$。',
            '(2) 直线过原点 $O$，方向向量 $\\boldsymbol s=(1,1,1)$；$\\overrightarrow{OP}=(1,0,0)$。',
            '$\\overrightarrow{OP}\\times\\boldsymbol s=(0\\cdot1-0\\cdot1,\\ 0\\cdot1-1\\cdot1,\\ 1\\cdot1-0\\cdot1)=(0,-1,1)$，模为 $\\sqrt2$。',
            '$d=\\frac{\\sqrt2}{\\sqrt3}=\\frac{\\sqrt6}{3}$。',
          ],
          answer: '(1) $d=3$；(2) $d=\\dfrac{\\sqrt6}{3}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-line-plane',
          title: '小测 · 线面位置关系',
          question: '直线 $\\frac{x-1}{2}=\\frac{y+1}{-1}=\\frac{z}{3}$ 与平面 $x+5y+z=0$ 的位置关系是',
          options: ['直线与平面垂直', '直线与平面平行，但不在平面上', '直线在平面上', '直线与平面斜交'],
          answer: 1,
          explanation: '$\\boldsymbol s=(2,-1,3)$，$\\boldsymbol n=(1,5,1)$，$\\boldsymbol s\\cdot\\boldsymbol n=2-5+3=0$，所以直线平行于平面或在平面上。再代直线上的点 $(1,-1,0)$：$1-5+0=-4\\ne0$，点不在平面上，故平行。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-angle',
          title: '小测 · 两平面夹角',
          question: '平面 $x-y+2z-6=0$ 与 $2x+y+z-5=0$ 的夹角为 ____（弧度）',
          accept: ['π/3', 'pi/3', '\\pi/3', '\\frac{\\pi}{3}', '\\frac\\pi3', '60°'],
          placeholder: '如 π/4',
          explanation: '$\\boldsymbol n_1\\cdot\\boldsymbol n_2=2-1+2=3$，$|\\boldsymbol n_1|=|\\boldsymbol n_2|=\\sqrt6$，$\\cos\\theta=\\frac36=\\frac12$，$\\theta=\\frac\\pi3$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '平面看法向量 $\\boldsymbol n$，直线看方向向量 $\\boldsymbol s$；过三点的平面、两平面的交线都用叉积求。',
            '面面、线线夹角用余弦；线面夹角用正弦，且线面垂直 $\\iff\\boldsymbol s\\parallel\\boldsymbol n$。',
            '$\\boldsymbol s\\cdot\\boldsymbol n=0$ 时还要代一个点，区分「平行」与「在平面上」。',
            '点到平面 $d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$；点到直线 $d=\\frac{|\\overrightarrow{M_1M_0}\\times\\boldsymbol s|}{|\\boldsymbol s|}$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'vector-surface',
      title: '曲面与空间曲线（数一）',
      minutes: 16,
      goal: '认识常用二次曲面、柱面和旋转曲面的方程，会写旋转曲面方程，会求空间曲线在坐标面上的投影。',
      syllabus: ['ca.4.3'],
      examLink: {
        ...MATH,
        chapterAny: ['空间曲线参数方程', '空间解析几何', '二次曲面'],
        quizKeyword: '曲面',
      },
      steps: [
        {
          kind: 'explain',
          id: 'surface',
          title: '曲面方程与柱面',
          body: `（数一）空间中满足 $F(x,y,z)=0$ 的点构成一张**曲面**。最熟悉的是球面

$$(x-a)^2+(y-b)^2+(z-c)^2=R^2$$

**柱面**：方程里**缺一个变量**，例如只含 $x,y$ 的 $F(x,y)=0$，在空间中表示母线平行于 $z$ 轴的柱面——平面上的曲线沿 $z$ 方向上下平移扫出来的面。

- $x^2+y^2=1$：圆柱面（不是圆！）；
- $y=x^2$：抛物柱面；
- $\\frac{x^2}{a^2}-\\frac{z^2}{c^2}=1$：缺 $y$，母线平行于 $y$ 轴的双曲柱面。`,
          callout: {
            tone: 'warn',
            text: '同一个方程在平面和空间里含义不同：$x^2+y^2=1$ 在 $xOy$ 平面上是圆，在空间里是圆柱面。空间中的圆要写成两个方程联立，如 $\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$。',
          },
        },
        {
          kind: 'explain',
          id: 'rotation',
          title: '旋转曲面',
          body: `坐标面上一条曲线绕该面内一条坐标轴转一圈，得到**旋转曲面**。

以 $yOz$ 面上的曲线 $f(y,z)=0$ 为例：

- 绕 $z$ 轴转：$z$ 不变，把 $y$ 换成 $\\pm\\sqrt{x^2+y^2}$，得 $f\\left(\\pm\\sqrt{x^2+y^2},\\,z\\right)=0$；
- 绕 $y$ 轴转：$y$ 不变，把 $z$ 换成 $\\pm\\sqrt{x^2+z^2}$，得 $f\\left(y,\\,\\pm\\sqrt{x^2+z^2}\\right)=0$。

口诀：**绕哪个轴，哪个变量不动；另一个变量换成「其余两个变量平方和开根号」**。

例：$z=y^2$ 绕 $z$ 轴 $\\Rightarrow$ $z=x^2+y^2$（旋转抛物面）；直线 $z=ky$ 绕 $z$ 轴 $\\Rightarrow$ $z^2=k^2(x^2+y^2)$（圆锥面）。`,
        },
        {
          kind: 'explain',
          id: 'quadric',
          title: '常用二次曲面',
          body: `认曲面的方法是**截痕法**：用平行于坐标面的平面去截，看截出的曲线。

| 方程（$a,b,c>0$） | 名称 |
| --- | --- |
| $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1$ | 椭球面 |
| $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1$ | 单叶双曲面 |
| $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=-1$ | 双叶双曲面 |
| $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=z^2$ | 椭圆锥面 |
| $z=\\frac{x^2}{a^2}+\\frac{y^2}{b^2}$ | 椭圆抛物面 |
| $z=\\frac{x^2}{a^2}-\\frac{y^2}{b^2}$ | 双曲抛物面（马鞍面） |

快速区分双曲面：平方项「两正一负」、右边为 $1$ 是**单叶**；「一正两负」（等价地，左边两正一负、右边为 $-1$）是**双叶**。`,
        },
        {
          kind: 'explain',
          id: 'curve',
          title: '空间曲线及其投影',
          body: `空间曲线有两种写法：

- **一般式**：两张曲面的交线 $\\begin{cases}F(x,y,z)=0\\\\G(x,y,z)=0\\end{cases}$；
- **参数式**：$x=x(t),\\ y=y(t),\\ z=z(t)$，例如螺旋线 $x=a\\cos t,\\ y=a\\sin t,\\ z=bt$。

**曲线在 $xOy$ 面上的投影**：

1. 从两个方程中消去 $z$，得到 $H(x,y)=0$，这是母线平行于 $z$ 轴的**投影柱面**；
2. 再与 $z=0$ 联立：$\\begin{cases}H(x,y)=0\\\\z=0\\end{cases}$ 就是投影曲线。

投影到 $yOz$、$zOx$ 面同理，分别消去 $x$、$y$。这一步在数一的重积分、曲面积分里求投影区域时天天用。`,
        },
        {
          kind: 'example',
          id: 'ex-rot',
          title: '例题 · 双曲线绕两条轴旋转',
          problem: '$xOz$ 面上的双曲线 $\\frac{x^2}{4}-\\frac{z^2}{9}=1$ 分别绕 $z$ 轴、$x$ 轴旋转，求旋转曲面方程并说出名称。',
          steps: [
            '绕 $z$ 轴：$z$ 不动，$x$ 换成 $\\pm\\sqrt{x^2+y^2}$，得 $\\frac{x^2+y^2}{4}-\\frac{z^2}{9}=1$。',
            '平方项两正一负、右边为 $1$，是**单叶**双曲面（旋转单叶双曲面）。',
            '绕 $x$ 轴：$x$ 不动，$z$ 换成 $\\pm\\sqrt{y^2+z^2}$，得 $\\frac{x^2}{4}-\\frac{y^2+z^2}{9}=1$。',
            '平方项一正两负、右边为 $1$，是**双叶**双曲面（旋转双叶双曲面）。',
          ],
          answer: '绕 $z$ 轴：$\\frac{x^2+y^2}{4}-\\frac{z^2}{9}=1$，单叶双曲面；绕 $x$ 轴：$\\frac{x^2}{4}-\\frac{y^2+z^2}{9}=1$，双叶双曲面。',
        },
        {
          kind: 'example',
          id: 'ex-proj',
          title: '例题 · 交线的投影',
          problem: '求上半球面 $z=\\sqrt{2-x^2-y^2}$ 与锥面 $z=\\sqrt{x^2+y^2}$ 的交线在 $xOy$ 面上的投影。',
          steps: [
            '两式右端相等以消去 $z$：$2-x^2-y^2=x^2+y^2$。',
            '整理得投影柱面 $x^2+y^2=1$。',
            '与 $z=0$ 联立，得投影曲线。（顺带：两曲面所围立体在 $xOy$ 面上的投影区域是 $x^2+y^2\\le1$。）',
          ],
          answer: '$\\begin{cases}x^2+y^2=1\\\\z=0\\end{cases}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-quadric',
          title: '小测 · 认曲面',
          question: '方程 $x^2-\\frac{y^2}{4}+z^2=1$ 表示的曲面是',
          options: ['椭球面', '单叶双曲面', '双叶双曲面', '圆锥面'],
          answer: 1,
          explanation: '平方项「两正一负」且右边为 $1$，是单叶双曲面；它可以看成 $xOy$ 面上的 $x^2-\\frac{y^2}{4}=1$ 绕 $y$ 轴旋转而成。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-rot',
          title: '小测 · 写旋转曲面',
          question: '$yOz$ 面上的直线 $z=2y$ 绕 $z$ 轴旋转一周，所得曲面方程为 $z^2=$ ____',
          accept: ['4(x^2+y^2)', '4x^2+4y^2', '4(y^2+x^2)', '4y^2+4x^2', '4(x²+y²)', '4x²+4y²'],
          placeholder: '用 x^2 表示平方',
          explanation: '绕 $z$ 轴，$z$ 不动，$y$ 换成 $\\pm\\sqrt{x^2+y^2}$：$z=\\pm2\\sqrt{x^2+y^2}$，平方得 $z^2=4(x^2+y^2)$，是圆锥面。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-cyl',
          title: '小测 · 柱面',
          question: '在空间直角坐标系中，方程 $y^2=2x$ 表示',
          options: ['一条抛物线', '母线平行于 $z$ 轴的抛物柱面', '旋转抛物面', '母线平行于 $x$ 轴的柱面'],
          answer: 1,
          explanation: '方程不含 $z$，在空间中表示 $xOy$ 面上的抛物线 $y^2=2x$ 沿 $z$ 方向平移扫出的抛物柱面，母线平行于 $z$ 轴。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '缺一个变量的方程表示柱面，母线平行于所缺变量对应的坐标轴。',
            '旋转曲面：绕哪个轴哪个变量不动，另一个换成其余两变量平方和开根号。',
            '六种二次曲面靠截痕法认；双曲面「两正一负 $=1$」单叶、「一正两负 $=1$」双叶。',
            '曲线在 $xOy$ 面上的投影：消去 $z$ 得投影柱面，再与 $z=0$ 联立。',
          ],
        },
      ],
    },
  ],
}
