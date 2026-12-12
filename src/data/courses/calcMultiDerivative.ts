import type { Chapter } from './schema'

/**
 * 高等数学 · 多元函数微分学（5 课时）
 * 对应考研数学大纲「多元函数微分学」全部 7 个考点（ca.5.1 ~ ca.5.7）：
 *   ca.5.4 方向导数和梯度、ca.5.5 空间曲线的切线和法平面及曲面的切平面和法线、ca.5.6 二阶泰勒公式 只考数一，课内已注明。
 * 内容为本项目自行编写的讲解，不摘录任何教材原文；例题与小测答案均已用 sympy 验证。
 */

const MATH = { domain: 'math', subject: '高等数学' } as const

export const CALC_MULTI_DERIVATIVE_CHAPTER: Chapter = {
  id: 'multi-derivative',
  title: '多元函数微分学',
  status: 'ready',
  lessons: [
    // ─────────────────────────────────────────────── 第 1 课
    {
      id: 'mderiv-limit',
      title: '多元函数的概念、极限与连续',
      minutes: 14,
      goal: '理解二元函数极限的「任意方式趋近」，会用路径法说明极限不存在、用夹逼法求极限，知道有界闭区域上连续函数的性质。',
      syllabus: ['ca.5.1'],
      examLink: {
        ...MATH,
        chapterAny: ['二元函数极限', '多元函数的偏导数与极限', '多元函数的可微性与偏导数连续性'],
        quizKeyword: '二元函数极限',
      },
      steps: [
        {
          kind: 'explain',
          id: 'concept',
          title: '二元函数与定义域',
          body: `对平面区域 $D$ 中的每个点 $(x,y)$，按某个法则都有唯一的 $z$ 与之对应，就得到**二元函数** $z=f(x,y)$。它的图形一般是空间中的一张曲面。三元及以上的函数同理，统称多元函数。

点 $P_0(x_0,y_0)$ 的 $\\delta$ **邻域**是圆盘 $\\{(x,y)\\mid\\sqrt{(x-x_0)^2+(y-y_0)^2}<\\delta\\}$，去掉圆心就是去心邻域。

求定义域和一元一样：分母不为 $0$，偶次根号下非负，对数真数为正……把每个条件都写出来取交集。例如

$$z=\\ln(y-x)+\\sqrt{1-x^2-y^2}\\ \\Rightarrow\\ D=\\{(x,y)\\mid y>x,\\ x^2+y^2\\le1\\}$$`,
        },
        {
          kind: 'explain',
          id: 'limit',
          title: '二重极限：任意方式趋近',
          body: `若 $P(x,y)$ 以**任意方式**趋于 $P_0(x_0,y_0)$ 时，$f(x,y)$ 都无限接近同一个常数 $A$，就记

$$\\lim_{(x,y)\\to(x_0,y_0)}f(x,y)=A$$

一元函数只能从左、右两个方向逼近；二元函数可以沿直线、抛物线、螺旋线……无数种方式逼近，**每一种都必须得到同一个 $A$**。

所以证明**不存在**很容易：

- 找两条路径，极限不同；或
- 找一条路径，极限不存在。

常用路径：$y=kx$、$y=kx^2$ 等，让极限结果依赖于 $k$。`,
          callout: {
            tone: 'warn',
            text: '沿所有直线 $y=kx$ 趋近极限都相同，**也不能**说明二重极限存在——换一条抛物线可能就不同了。说明存在要用夹逼等方法证明。',
          },
        },
        {
          kind: 'explain',
          id: 'compute',
          title: '求存在的极限',
          body: `证明极限存在、求出它，常用这几招：

1. **夹逼**：利用 $|xy|\\le\\frac{x^2+y^2}{2}$、$\\frac{x^2}{x^2+y^2}\\le1$ 等不等式，把 $|f-A|$ 压到一个趋于 $0$ 的量下面；
2. **无穷小乘有界量**仍是无穷小；
3. **换元**：令 $\\rho=\\sqrt{x^2+y^2}$ 或 $u=xy$，化成一元极限，再用等价无穷小、重要极限等一元方法；
4. 若 $f$ 在该点连续，直接代值。`,
        },
        {
          kind: 'explain',
          id: 'cont',
          title: '连续与闭区域上的性质',
          body: `若 $\\lim\\limits_{(x,y)\\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$，就说 $f$ 在 $P_0$ **连续**。多元初等函数在其定义区域内处处连续，所以求这类点的极限直接代入。

**有界闭区域** $D$ 上的连续函数，有和闭区间上一样的三条性质：

- **有界性**：在 $D$ 上有界；
- **最值定理**：在 $D$ 上一定取得最大值和最小值；
- **介值定理**：能取到最小值与最大值之间的任何值。

第 5 课求最值，正是以最值定理为依据。`,
        },
        {
          kind: 'example',
          id: 'ex-not-exist',
          title: '例题 · 路径法说明极限不存在',
          problem: '讨论 $\\lim\\limits_{(x,y)\\to(0,0)}\\dfrac{xy}{x^2+y^2}$ 是否存在。',
          steps: [
            '沿直线 $y=kx$（$x\\ne0$）趋于原点：$\\frac{x\\cdot kx}{x^2+k^2x^2}=\\frac{k}{1+k^2}$。',
            '这个值随 $k$ 而变：$k=0$ 时为 $0$，$k=1$ 时为 $\\frac12$。',
            '两条路径极限不同，所以二重极限不存在。',
          ],
          answer: '极限不存在。',
        },
        {
          kind: 'example',
          id: 'ex-squeeze',
          title: '例题 · 夹逼求极限',
          problem: '求 $\\lim\\limits_{(x,y)\\to(0,0)}\\dfrac{x^2y}{x^2+y^2}$。',
          steps: [
            '因为 $0\\le\\frac{x^2}{x^2+y^2}\\le1$，所以 $\\left|\\frac{x^2y}{x^2+y^2}\\right|\\le|y|$。',
            '$(x,y)\\to(0,0)$ 时 $|y|\\to0$。',
            '由夹逼准则，原极限为 $0$。也可看成「有界量 $\\frac{x^2}{x^2+y^2}$ 乘无穷小 $y$」。',
          ],
          answer: '$0$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-path',
          title: '小测 · 只看直线够不够',
          question: '设 $f(x,y)=\\dfrac{x^2y}{x^4+y^2}$，关于 $\\lim\\limits_{(x,y)\\to(0,0)}f(x,y)$，正确的是',
          options: [
            '沿任意直线 $y=kx$ 趋于原点极限都是 $0$，所以极限为 $0$',
            '沿 $y=x^2$ 趋于原点时极限为 $\\frac12$，所以极限不存在',
            '极限为 $\\frac12$',
            '无法判断',
          ],
          answer: 1,
          explanation: '沿 $y=kx$：$\\frac{kx^3}{x^4+k^2x^2}=\\frac{kx}{x^2+k^2}\\to0$；但沿 $y=x^2$：$\\frac{x^4}{2x^4}=\\frac12$。两种方式结果不同，极限不存在。这正是「只看直线不够」的反例。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-limit',
          title: '小测 · 化成一元',
          question: '$\\lim\\limits_{(x,y)\\to(0,2)}\\dfrac{\\sin(xy)}{x}=$ ____',
          accept: ['2'],
          placeholder: '填一个数',
          explanation: '$\\frac{\\sin(xy)}{x}=\\frac{\\sin(xy)}{xy}\\cdot y$。当 $(x,y)\\to(0,2)$ 时 $xy\\to0$，$\\frac{\\sin(xy)}{xy}\\to1$，$y\\to2$，所以极限为 $2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '二重极限要求以任意方式趋近都得同一个值。',
            '说明不存在：找两条路径极限不同（常用 $y=kx$、$y=kx^2$）。',
            '说明存在：夹逼、无穷小乘有界量、换元化一元；只验证直线路径不够。',
            '有界闭区域上的连续函数：有界、取得最大最小值、满足介值定理。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 2 课
    {
      id: 'mderiv-partial',
      title: '偏导数与全微分',
      minutes: 16,
      goal: '会求偏导数和全微分，理清连续、偏导存在、可微、偏导连续之间的关系，会用定义判断二元函数在一点是否可微。',
      syllabus: ['ca.5.2'],
      examLink: {
        ...MATH,
        chapterAny: ['偏导数的概念', '偏导数概念', '偏导数的计算', '全微分的概念', '全微分概念', '可微', '多元复合函数的全微分'],
        quizKeyword: '全微分',
      },
      steps: [
        {
          kind: 'explain',
          id: 'partial',
          title: '偏导数：只让一个变量动',
          body: `固定 $y=y_0$，只让 $x$ 变化：

$$f_x(x_0,y_0)=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}$$

同理有 $f_y(x_0,y_0)$。也记作 $\\frac{\\partial z}{\\partial x}$、$z_x$。

- **求法**：对 $x$ 求偏导时，把其他变量都当常数，用一元求导公式。分段函数在分段点处要用定义。
- **几何意义**：$f_x(x_0,y_0)$ 是曲面 $z=f(x,y)$ 与平面 $y=y_0$ 的交线在该点处切线对 $x$ 轴的斜率。`,
          callout: {
            tone: 'warn',
            text: '偏导数存在**推不出**连续。上一课的 $\\frac{xy}{x^2+y^2}$（补充定义 $f(0,0)=0$）在原点两个偏导数都是 $0$，却连极限都不存在。偏导只看两条坐标轴方向，管不住其他方向。',
          },
        },
        {
          kind: 'explain',
          id: 'diff',
          title: '全微分',
          body: `若全增量能写成

$$\\Delta z=f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)=A\\Delta x+B\\Delta y+o(\\rho),\\quad\\rho=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$$

（$A,B$ 与 $\\Delta x,\\Delta y$ 无关），就说 $f$ 在该点**可微**，$\\mathrm dz=A\\Delta x+B\\Delta y$ 叫**全微分**。

- **必要条件**：可微 $\\Rightarrow$ 偏导存在，且 $A=f_x$，$B=f_y$，所以 $\\mathrm dz=f_x\\,\\mathrm dx+f_y\\,\\mathrm dy$；可微也 $\\Rightarrow$ 连续。
- **充分条件**：两个偏导数在该点**连续** $\\Rightarrow$ 可微。`,
        },
        {
          kind: 'explain',
          id: 'relation',
          title: '四个概念的关系',
          body: `$$\\text{偏导连续}\\ \\Longrightarrow\\ \\text{可微}\\ \\Longrightarrow\\ \\begin{cases}\\text{连续}\\\\ \\text{偏导存在}\\end{cases}$$

反过来的箭头**全都不成立**，而且「连续」与「偏导存在」之间**互不蕴含**。

这和一元函数很不一样：一元里可导 $\\iff$ 可微 $\\Rightarrow$ 连续；二元里偏导存在既推不出可微，也推不出连续。

**用定义判断可微的两步**：

1. 求 $f_x(x_0,y_0)$、$f_y(x_0,y_0)$，有一个不存在就不可微；
2. 检查 $\\lim\\limits_{\\rho\\to0}\\dfrac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\rho}$ 是否等于 $0$：等于 $0$ 则可微，否则不可微。`,
        },
        {
          kind: 'example',
          id: 'ex-judge',
          title: '例题 · 连续、偏导存在却不可微',
          problem: '设 $f(x,y)=\\dfrac{xy}{\\sqrt{x^2+y^2}}\\ ((x,y)\\ne(0,0))$，$f(0,0)=0$。讨论 $f$ 在原点的连续性、偏导数与可微性。',
          steps: [
            '连续：$|f|=\\frac{|xy|}{\\sqrt{x^2+y^2}}\\le\\frac{x^2+y^2}{2\\sqrt{x^2+y^2}}=\\frac{\\sqrt{x^2+y^2}}{2}\\to0$，所以 $\\lim f=0=f(0,0)$，连续。',
            '偏导：$f(\\Delta x,0)=0$，故 $f_x(0,0)=\\lim\\frac{0-0}{\\Delta x}=0$；同理 $f_y(0,0)=0$。',
            '可微性：看 $\\frac{\\Delta z-0\\cdot\\Delta x-0\\cdot\\Delta y}{\\rho}=\\frac{\\Delta x\\Delta y}{(\\Delta x)^2+(\\Delta y)^2}$。',
            '沿 $\\Delta y=\\Delta x$ 这个比值恒为 $\\frac12$，不趋于 $0$，所以不可微。',
          ],
          answer: '在原点连续，$f_x(0,0)=f_y(0,0)=0$，但不可微。',
        },
        {
          kind: 'example',
          id: 'ex-dz',
          title: '例题 · 求全微分',
          problem: '设 $z=xe^{xy}$，求 $\\mathrm dz\\big|_{(1,0)}$。',
          steps: [
            '对 $x$（$y$ 当常数，用乘积法则）：$z_x=e^{xy}+xye^{xy}=(1+xy)e^{xy}$。',
            '对 $y$（$x$ 当常数）：$z_y=x\\cdot xe^{xy}=x^2e^{xy}$。',
            '代入 $(1,0)$：$z_x=1$，$z_y=1$。两个偏导数是初等函数，处处连续，所以可微。',
          ],
          answer: '$\\mathrm dz\\big|_{(1,0)}=\\mathrm dx+\\mathrm dy$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-rel',
          title: '小测 · 理清关系',
          question: '对二元函数 $f(x,y)$ 在点 $P_0$ 处，下列结论正确的是',
          options: ['偏导数存在 $\\Rightarrow$ 连续', '可微 $\\Rightarrow$ 偏导数连续', '偏导数连续 $\\Rightarrow$ 可微', '连续 $\\Rightarrow$ 偏导数存在'],
          answer: 2,
          explanation: 'C 是可微的充分条件。A：$\\frac{xy}{x^2+y^2}$ 反例；B：可微推不出偏导连续；D：$\\sqrt{x^2+y^2}$ 在原点连续，但 $f_x(0,0)=\\lim\\frac{|\\Delta x|}{\\Delta x}$ 不存在。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-dz',
          title: '小测 · 全微分',
          question: '设 $z=\\ln(1+x^2+y^2)$，则 $\\mathrm dz\\big|_{(1,2)}=\\frac13\\mathrm dx+$ ____ $\\mathrm dy$',
          accept: ['2/3', '\\frac{2}{3}', '\\frac23'],
          placeholder: '如 1/2',
          explanation: '$z_y=\\frac{2y}{1+x^2+y^2}$，在 $(1,2)$ 处为 $\\frac{4}{6}=\\frac23$。（$z_x=\\frac{2x}{1+x^2+y^2}=\\frac26=\\frac13$，与题中一致。）',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '求偏导：其余变量当常数；分段点用定义。',
            '可微：$\\Delta z=f_x\\Delta x+f_y\\Delta y+o(\\rho)$，$\\mathrm dz=f_x\\,\\mathrm dx+f_y\\,\\mathrm dy$。',
            '偏导连续 $\\Rightarrow$ 可微 $\\Rightarrow$ 连续且偏导存在；反向都不成立，连续与偏导存在互不蕴含。',
            '定义法判可微：先求两个偏导，再看 $\\frac{\\Delta z-f_x\\Delta x-f_y\\Delta y}{\\rho}\\to0$ 是否成立。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 3 课
    {
      id: 'mderiv-chain',
      title: '复合函数与隐函数求导，二阶偏导数',
      minutes: 17,
      goal: '会画变量关系图做链式求导，会求抽象复合函数的二阶偏导，会用公式法求隐函数的偏导数。',
      syllabus: ['ca.5.3'],
      examLink: {
        ...MATH,
        chapterAny: [
          '多元复合函数',
          '复合函数偏导',
          '复合函数求偏导',
          '复合函数二阶偏导',
          '二阶混合偏导',
          '隐函数求偏导',
          '隐函数偏导',
          '隐函数的二阶偏导',
          '隐函数的全微分',
          '多元隐函数偏导',
          '变量代换',
        ],
        quizKeyword: '偏导数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'chain',
          title: '链式法则：沿着关系图走',
          body: `设 $z=f(u,v)$ 可微，$u=u(x,y)$、$v=v(x,y)$ 的偏导存在，则

$$\\frac{\\partial z}{\\partial x}=\\frac{\\partial z}{\\partial u}\\frac{\\partial u}{\\partial x}+\\frac{\\partial z}{\\partial v}\\frac{\\partial v}{\\partial x},\\qquad \\frac{\\partial z}{\\partial y}=\\frac{\\partial z}{\\partial u}\\frac{\\partial u}{\\partial y}+\\frac{\\partial z}{\\partial v}\\frac{\\partial v}{\\partial y}$$

画一张关系图：$z\\to u,v$，$u,v\\to x,y$。**从 $z$ 到 $x$ 有几条路就加几项，每条路上的导数相乘**。

- 中间变量都只依赖一个 $t$：$\\frac{\\mathrm dz}{\\mathrm dt}=f_u\\frac{\\mathrm du}{\\mathrm dt}+f_v\\frac{\\mathrm dv}{\\mathrm dt}$，叫**全导数**；
- 抽象函数常把 $f$ 对第 1、2 个位置的偏导记为 $f_1'$、$f_2'$，二阶记为 $f_{11}''$、$f_{12}''$ 等。

**一阶全微分形式不变性**：无论 $u,v$ 是自变量还是中间变量，都有 $\\mathrm dz=f_u\\,\\mathrm du+f_v\\,\\mathrm dv$。`,
        },
        {
          kind: 'explain',
          id: 'second',
          title: '二阶偏导数',
          body: `对一阶偏导再求一次偏导，得到四个二阶偏导数：

$$f_{xx}=\\frac{\\partial^2 z}{\\partial x^2},\\quad f_{xy}=\\frac{\\partial^2 z}{\\partial x\\,\\partial y},\\quad f_{yx}=\\frac{\\partial^2 z}{\\partial y\\,\\partial x},\\quad f_{yy}=\\frac{\\partial^2 z}{\\partial y^2}$$

其中 $f_{xy}$ 表示先对 $x$ 再对 $y$。若两个混合偏导数在区域内**连续**，则 $f_{xy}=f_{yx}$，与求导次序无关。`,
          callout: {
            tone: 'warn',
            text: '抽象复合函数求二阶偏导最容易漏项：$f_1\'$、$f_2\'$ 仍然是 $(u,v)$ 的函数，对 $x$ 或 $y$ 再求导时**还要再走一遍链式法则**。题目给「$f$ 具有二阶连续偏导数」，就是允许你把 $f_{12}\'\'$ 与 $f_{21}\'\'$ 合并。',
          },
        },
        {
          kind: 'explain',
          id: 'implicit',
          title: '隐函数求导公式',
          body: `**一个方程确定一元函数**：$F(x,y)=0$，$F_y\\ne0$，则 $\\dfrac{\\mathrm dy}{\\mathrm dx}=-\\dfrac{F_x}{F_y}$。

**一个方程确定二元函数**：$F(x,y,z)=0$ 在点 $P_0$ 附近，若 $F$ 有连续偏导数、$F(P_0)=0$、$F_z(P_0)\\ne0$，就能确定唯一的可微函数 $z=z(x,y)$，且

$$\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\qquad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}$$

公式里 $F_x$ 是把 $x,y,z$ **都当自变量**求的偏导。

另一种做法是两边直接对 $x$ 求导，记住 $z$ 是 $x,y$ 的函数，再解出 $z_x$。**方程组**确定的隐函数就用这个办法：各方程两边对 $x$ 求导，得到关于所求偏导的线性方程组再解。求二阶偏导时，对 $z_x$ 再求导，遇到 $z$ 仍要乘 $z_x$。`,
        },
        {
          kind: 'example',
          id: 'ex-abstract',
          title: '例题 · 抽象复合函数的混合偏导',
          problem: '设 $z=f(xy,\\,x^2)$，$f$ 具有二阶连续偏导数，求 $\\dfrac{\\partial^2 z}{\\partial x\\,\\partial y}$。',
          steps: [
            '记 $u=xy$，$v=x^2$。$u_x=y$，$v_x=2x$，所以 $z_x=yf_1\'+2xf_2\'$。',
            '对 $y$ 求导。第一项用乘积法则：$\\frac{\\partial}{\\partial y}(yf_1\')=f_1\'+y\\left(f_{11}\'\'\\cdot u_y+f_{12}\'\'\\cdot v_y\\right)=f_1\'+y\\left(xf_{11}\'\'+0\\right)$。',
            '第二项：$2x$ 与 $y$ 无关，$\\frac{\\partial}{\\partial y}(2xf_2\')=2x\\left(f_{21}\'\'\\cdot x+f_{22}\'\'\\cdot0\\right)=2x^2f_{21}\'\'$。',
            '二阶偏导连续，$f_{21}\'\'=f_{12}\'\'$，合并。',
          ],
          answer: '$\\dfrac{\\partial^2 z}{\\partial x\\,\\partial y}=f_1\'+xyf_{11}\'\'+2x^2f_{12}\'\'$。',
        },
        {
          kind: 'example',
          id: 'ex-implicit',
          title: '例题 · 隐函数的一阶与二阶偏导',
          problem: '设 $z=z(x,y)$ 由 $x^2+y^2+z^2-4z=0$ 确定，求 $\\dfrac{\\partial z}{\\partial x}$ 与 $\\dfrac{\\partial^2 z}{\\partial x^2}$。',
          steps: [
            '令 $F=x^2+y^2+z^2-4z$，$F_x=2x$，$F_z=2z-4$。',
            '$\\frac{\\partial z}{\\partial x}=-\\frac{2x}{2z-4}=\\frac{x}{2-z}$（$z\\ne2$）。',
            '再对 $x$ 求导，$z$ 是 $x$ 的函数：$\\frac{\\partial^2 z}{\\partial x^2}=\\frac{(2-z)-x\\cdot(-z_x)}{(2-z)^2}=\\frac{(2-z)+xz_x}{(2-z)^2}$。',
            '代入 $z_x=\\frac{x}{2-z}$：$\\frac{(2-z)+\\frac{x^2}{2-z}}{(2-z)^2}=\\frac{(2-z)^2+x^2}{(2-z)^3}$。',
          ],
          answer: '$\\dfrac{\\partial z}{\\partial x}=\\dfrac{x}{2-z}$，$\\dfrac{\\partial^2 z}{\\partial x^2}=\\dfrac{(2-z)^2+x^2}{(2-z)^3}$。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-implicit',
          title: '小测 · 隐函数公式',
          question: '设 $z=z(x,y)$ 由 $e^z-xyz=0$ 确定，则 $\\dfrac{\\partial z}{\\partial x}=$',
          options: ['$\\dfrac{yz}{e^z-xy}$', '$-\\dfrac{yz}{e^z-xy}$', '$\\dfrac{e^z-xy}{yz}$', '$\\dfrac{xy}{e^z-xy}$'],
          answer: 0,
          explanation: '$F=e^z-xyz$，$F_x=-yz$，$F_z=e^z-xy$，所以 $z_x=-\\frac{F_x}{F_z}=\\frac{yz}{e^z-xy}$。注意公式本身带负号，而 $F_x$ 也是负的，两个负号抵消。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-total',
          title: '小测 · 全导数',
          question: '设 $z=u^2v$，$u=\\cos t$，$v=\\sin t$，则 $\\dfrac{\\mathrm dz}{\\mathrm dt}\\Big|_{t=0}=$ ____',
          accept: ['1'],
          placeholder: '填一个数',
          explanation: '$\\frac{\\mathrm dz}{\\mathrm dt}=2uv\\cdot(-\\sin t)+u^2\\cdot\\cos t$。$t=0$ 时 $u=1$，$v=0$，结果为 $0+1\\cdot1=1$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '链式法则：画关系图，几条路就几项，每条路上导数相乘。',
            '抽象函数求二阶偏导：$f_1\'$、$f_2\'$ 仍是复合函数，再求导要再用链式法则；二阶偏导连续时 $f_{12}\'\'=f_{21}\'\'$。',
            '隐函数：$z_x=-\\frac{F_x}{F_z}$，$z_y=-\\frac{F_y}{F_z}$，$F_x$ 把 $x,y,z$ 都当自变量求。',
            '隐函数二阶偏导：对 $z_x$ 再求导时，$z$ 仍是函数，最后代回一阶结果。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 4 课
    {
      id: 'mderiv-geometry',
      title: '方向导数、梯度、几何应用与二阶泰勒公式（数一）',
      minutes: 18,
      goal: '会求方向导数与梯度并理解梯度的意义，会求空间曲线的切线法平面、曲面的切平面法线，了解二元函数的二阶泰勒公式。',
      syllabus: ['ca.5.4', 'ca.5.5', 'ca.5.6'],
      examLink: {
        ...MATH,
        chapterAny: ['方向导数', '梯度', '切平面', '法平面', '微分学的几何应用', '空间曲线切线'],
        quizKeyword: '方向导数',
      },
      steps: [
        {
          kind: 'explain',
          id: 'dir',
          title: '方向导数',
          body: `> 本课全部内容（方向导数与梯度、空间曲线的切线与法平面、曲面的切平面与法线、二阶泰勒公式）**只考数学一**。

设 $\\boldsymbol e_l=(\\cos\\alpha,\\cos\\beta)$ 是单位向量，$f$ 在 $P_0$ 沿方向 $l$ 的**方向导数**为

$$\\frac{\\partial f}{\\partial l}\\Big|_{P_0}=\\lim_{t\\to0^+}\\frac{f(x_0+t\\cos\\alpha,\\,y_0+t\\cos\\beta)-f(x_0,y_0)}{t}$$

它是函数沿这个方向的变化率。**若 $f$ 在 $P_0$ 可微**，则

$$\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta$$

三元函数同理：$\\frac{\\partial f}{\\partial l}=f_x\\cos\\alpha+f_y\\cos\\beta+f_z\\cos\\gamma$。`,
          callout: {
            tone: 'warn',
            text: '定义里是 $t\\to0^+$ 的**单侧**极限，方向一定要先**单位化**。偏导数不存在时方向导数也可能存在：$\\sqrt{x^2+y^2}$ 在原点沿任何方向的方向导数都是 $1$，但两个偏导数都不存在。',
          },
        },
        {
          kind: 'explain',
          id: 'grad',
          title: '梯度',
          body: `$$\\operatorname{grad}f=\\nabla f=(f_x,\\,f_y,\\,f_z)$$

于是可微时 $\\frac{\\partial f}{\\partial l}=\\operatorname{grad}f\\cdot\\boldsymbol e_l=|\\operatorname{grad}f|\\cos\\theta$（$\\theta$ 是梯度与 $l$ 的夹角）。由此：

- 沿**梯度方向**，方向导数最大，最大值为 $|\\operatorname{grad}f|$；
- 沿负梯度方向最小，为 $-|\\operatorname{grad}f|$；
- 沿与梯度垂直的方向，方向导数为 $0$。

梯度垂直于过该点的等值线（三元时垂直于等值面），这正是下面求曲面法向量的依据。`,
        },
        {
          kind: 'example',
          id: 'ex-dir',
          title: '例题 · 方向导数与最大变化率',
          problem: '设 $u=x^2+2y^2+3z^2$，求 $u$ 在点 $P(1,1,1)$ 处沿 $\\boldsymbol l=(1,2,2)$ 的方向导数，以及在 $P$ 处方向导数的最大值。',
          steps: [
            '梯度：$\\operatorname{grad}u=(2x,4y,6z)$，在 $P$ 处为 $(2,4,6)$。',
            '单位化：$|\\boldsymbol l|=3$，$\\boldsymbol e_l=\\left(\\frac13,\\frac23,\\frac23\\right)$。',
            '方向导数：$(2,4,6)\\cdot\\left(\\frac13,\\frac23,\\frac23\\right)=\\frac{2+8+12}{3}=\\frac{22}{3}$。',
            '最大值是梯度的模：$\\sqrt{4+16+36}=\\sqrt{56}=2\\sqrt{14}$，沿 $(2,4,6)$ 方向取得。',
          ],
          answer: '$\\dfrac{\\partial u}{\\partial l}\\Big|_P=\\dfrac{22}{3}$；方向导数最大值为 $2\\sqrt{14}$。',
        },
        {
          kind: 'explain',
          id: 'curve-tangent',
          title: '空间曲线的切线与法平面',
          body: `**参数式** $x=\\varphi(t),\\ y=\\psi(t),\\ z=\\omega(t)$，在 $t=t_0$ 对应点 $M_0(x_0,y_0,z_0)$：

切向量 $\\boldsymbol T=(\\varphi'(t_0),\\,\\psi'(t_0),\\,\\omega'(t_0))$，

- 切线：$\\dfrac{x-x_0}{\\varphi'(t_0)}=\\dfrac{y-y_0}{\\psi'(t_0)}=\\dfrac{z-z_0}{\\omega'(t_0)}$；
- 法平面（过 $M_0$ 且垂直于切线）：$\\varphi'(t_0)(x-x_0)+\\psi'(t_0)(y-y_0)+\\omega'(t_0)(z-z_0)=0$。

**一般式** $\\begin{cases}F=0\\\\G=0\\end{cases}$：切向量同时垂直于两张曲面的法向量，取 $\\boldsymbol T=\\nabla F\\times\\nabla G$（在 $M_0$ 处取值）。`,
        },
        {
          kind: 'explain',
          id: 'surface-normal',
          title: '曲面的切平面与法线',
          body: `曲面 $F(x,y,z)=0$ 在点 $M_0$ 处的**法向量** $\\boldsymbol n=(F_x,F_y,F_z)\\big|_{M_0}$，即梯度。

- 切平面：$F_x(x-x_0)+F_y(y-y_0)+F_z(z-z_0)=0$；
- 法线：$\\dfrac{x-x_0}{F_x}=\\dfrac{y-y_0}{F_y}=\\dfrac{z-z_0}{F_z}$。

**显式曲面** $z=f(x,y)$：令 $F=f(x,y)-z$，法向量 $\\boldsymbol n=(f_x,\\,f_y,\\,-1)$。`,
          callout: {
            tone: 'tip',
            text: '记住两个「向量」就够了：曲线看切向量 $\\boldsymbol T$（切线用它当方向、法平面用它当法向）；曲面看法向量 $\\boldsymbol n$（切平面用它当法向、法线用它当方向）。',
          },
        },
        {
          kind: 'example',
          id: 'ex-tangent',
          title: '例题 · 螺旋线的切线与法平面',
          problem: '求螺旋线 $x=\\cos t,\\ y=\\sin t,\\ z=t$ 在 $t=\\frac\\pi2$ 对应点处的切线与法平面方程。',
          steps: [
            '对应点：$(\\cos\\frac\\pi2,\\sin\\frac\\pi2,\\frac\\pi2)=\\left(0,1,\\frac\\pi2\\right)$。',
            '切向量：$(-\\sin t,\\cos t,1)$ 在 $t=\\frac\\pi2$ 处为 $(-1,0,1)$。',
            '切线：$\\frac{x}{-1}=\\frac{y-1}{0}=\\frac{z-\\frac\\pi2}{1}$（分母为 $0$ 表示 $y=1$）。',
            '法平面：$-(x-0)+0\\cdot(y-1)+\\left(z-\\frac\\pi2\\right)=0$，即 $x-z+\\frac\\pi2=0$。',
          ],
          answer: '切线 $\\dfrac{x}{-1}=\\dfrac{y-1}{0}=\\dfrac{z-\\frac\\pi2}{1}$；法平面 $x-z+\\dfrac\\pi2=0$。',
        },
        {
          kind: 'explain',
          id: 'taylor',
          title: '二元函数的二阶泰勒公式',
          body: `设 $f$ 在 $(x_0,y_0)$ 的邻域内有二阶连续偏导数，记 $h=\\Delta x$，$k=\\Delta y$，$\\rho=\\sqrt{h^2+k^2}$，则

$$f(x_0+h,y_0+k)=f(x_0,y_0)+\\left(hf_x+kf_y\\right)+\\frac12\\left(h^2f_{xx}+2hkf_{xy}+k^2f_{yy}\\right)+o(\\rho^2)$$

其中各偏导数都在 $(x_0,y_0)$ 处取值。

- 一次项就是全微分 $\\mathrm df$；
- 在驻点处一次项为 $0$，$f$ 的增量由二次项 $\\frac12(Ah^2+2Bhk+Ck^2)$（$A=f_{xx},B=f_{xy},C=f_{yy}$）的符号决定——这就是下一课极值充分条件的来历。

实际展开时，常把已知的一元麦克劳林公式相乘，保留到二次项。`,
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-taylor',
          title: '小测 · 展开到二次项',
          question: '$f(x,y)=e^x\\ln(1+y)$ 在点 $(0,0)$ 处的二阶泰勒多项式（不含余项）为',
          options: ['$y+xy-\\frac12y^2$', '$x+y+xy$', '$y+xy+\\frac12y^2$', '$1+x+y+xy$'],
          answer: 0,
          explanation: '$e^x=1+x+\\frac{x^2}{2}+\\cdots$，$\\ln(1+y)=y-\\frac{y^2}{2}+\\cdots$。相乘只保留次数不超过 $2$ 的项：$1\\cdot y+1\\cdot\\left(-\\frac{y^2}{2}\\right)+x\\cdot y=y+xy-\\frac12y^2$。也可用公式验证：$f=0$，$f_x=0$，$f_y=1$，$f_{xx}=0$，$f_{xy}=1$，$f_{yy}=-1$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-plane',
          title: '小测 · 椭球面的切平面',
          question: '椭球面 $x^2+2y^2+3z^2=6$ 在点 $(1,1,1)$ 处的切平面方程为 $x+2y+3z=$ ____',
          accept: ['6'],
          placeholder: '填一个数',
          explanation: '$\\boldsymbol n=(2x,4y,6z)\\big|_{(1,1,1)}=(2,4,6)\\parallel(1,2,3)$。切平面 $(x-1)+2(y-1)+3(z-1)=0$，即 $x+2y+3z=6$。法线为 $\\frac{x-1}{1}=\\frac{y-1}{2}=\\frac{z-1}{3}$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '本课内容只考数一。可微时 $\\frac{\\partial f}{\\partial l}=\\operatorname{grad}f\\cdot\\boldsymbol e_l$，方向先单位化。',
            '梯度方向方向导数最大，最大值 $|\\operatorname{grad}f|$；梯度垂直于等值线（面）。',
            '曲线：切向量 $\\boldsymbol T=(\\varphi\',\\psi\',\\omega\')$，一般式取 $\\nabla F\\times\\nabla G$；切线用 $\\boldsymbol T$ 作方向，法平面用 $\\boldsymbol T$ 作法向。',
            '曲面：法向量 $\\boldsymbol n=(F_x,F_y,F_z)$，显式时 $(f_x,f_y,-1)$；切平面用 $\\boldsymbol n$ 作法向，法线用 $\\boldsymbol n$ 作方向。',
            '二阶泰勒：$f(x_0+h,y_0+k)=f+(hf_x+kf_y)+\\frac12(h^2f_{xx}+2hkf_{xy}+k^2f_{yy})+o(\\rho^2)$。',
          ],
        },
      ],
    },

    // ─────────────────────────────────────────────── 第 5 课
    {
      id: 'mderiv-extreme',
      title: '多元函数的极值、条件极值与最值',
      minutes: 18,
      goal: '会用必要条件找驻点、用 $AC-B^2$ 判别极值，会用拉格朗日乘数法求条件极值，会求有界闭区域上的最大值与最小值。',
      syllabus: ['ca.5.7'],
      examLink: {
        ...MATH,
        chapterAny: [
          '多元函数的极值',
          '多元函数极值',
          '二元函数极值',
          '二元函数的极值',
          '无条件极值',
          '条件极值',
          '拉格朗日乘数',
          '有界闭区域上的最值',
          '多元函数的最值',
          '多元函数最值',
          '隐函数的极值',
          '极值的充分条件',
          '多元函数微分与极值',
          '一元/多元导数与极值',
        ],
        quizKeyword: '极值',
      },
      steps: [
        {
          kind: 'explain',
          id: 'necessary',
          title: '极值的必要条件',
          body: `若在 $P_0$ 的某去心邻域内总有 $f(x,y)<f(x_0,y_0)$（或 $>$），就说 $f(x_0,y_0)$ 是**极大值**（或**极小值**）。

**必要条件**：$f$ 在 $P_0$ 偏导存在且取极值 $\\Rightarrow$ $f_x(x_0,y_0)=0$，$f_y(x_0,y_0)=0$。

满足这两个等式的点叫**驻点**。所以极值点只可能出现在两类点：

1. 驻点；
2. 偏导数不存在的点（如 $z=\\sqrt{x^2+y^2}$ 在原点取极小值，但偏导不存在）。

驻点不一定是极值点：$z=xy$ 在原点是驻点，但附近既有正值又有负值。`,
        },
        {
          kind: 'explain',
          id: 'sufficient',
          title: '极值的充分条件',
          body: `设 $f$ 在驻点 $P_0$ 的邻域内有二阶连续偏导数，记

$$A=f_{xx}(P_0),\\quad B=f_{xy}(P_0),\\quad C=f_{yy}(P_0)$$

| $AC-B^2$ | 结论 |
| --- | --- |
| $>0$ | 是极值：$A>0$ 极小值，$A<0$ 极大值 |
| $<0$ | 不是极值 |
| $=0$ | 判别法失效，需另行讨论（如用定义看附近函数值的符号） |

**求二元函数极值的步骤**：解 $f_x=0,\\ f_y=0$ 得全部驻点 → 逐个算 $A,B,C$ → 查表 → 算出极值。`,
          callout: {
            tone: 'warn',
            text: '解驻点方程组时要找**全**：像 $x^2=1$ 要取 $\\pm1$，$y(y-2)=0$ 要取 $0$ 和 $2$，两两搭配，漏一个就丢一个极值。',
          },
        },
        {
          kind: 'example',
          id: 'ex-free',
          title: '例题 · 无条件极值',
          problem: '求 $f(x,y)=x^3-y^3+3x^2+3y^2-9x$ 的极值。',
          steps: [
            '$f_x=3x^2+6x-9=3(x+3)(x-1)=0\\Rightarrow x=1$ 或 $-3$；$f_y=-3y^2+6y=-3y(y-2)=0\\Rightarrow y=0$ 或 $2$。驻点 $(1,0),(1,2),(-3,0),(-3,2)$。',
            '$A=f_{xx}=6x+6$，$B=f_{xy}=0$，$C=f_{yy}=-6y+6$。',
            '$(1,0)$：$A=12,C=6$，$AC-B^2=72>0$ 且 $A>0$，极小值 $f(1,0)=1+3-9=-5$。',
            '$(1,2)$：$A=12,C=-6$，$AC-B^2<0$，不是极值；$(-3,0)$：$A=-12,C=6$，不是极值。',
            '$(-3,2)$：$A=-12,C=-6$，$AC-B^2=72>0$ 且 $A<0$，极大值 $f(-3,2)=-27-8+27+12+27=31$。',
          ],
          answer: '极小值 $f(1,0)=-5$，极大值 $f(-3,2)=31$。',
        },
        {
          kind: 'explain',
          id: 'lagrange',
          title: '条件极值：拉格朗日乘数法',
          body: `求 $f(x,y,z)$ 在约束 $\\varphi(x,y,z)=0$ 下的极值：

1. 作拉格朗日函数 $L=f(x,y,z)+\\lambda\\varphi(x,y,z)$；
2. 解方程组 $L_x=0,\\ L_y=0,\\ L_z=0,\\ \\varphi=0$，得可能的极值点；
3. 实际问题中，若可能点唯一而最值确实存在，它就是所求的点。

两个约束 $\\varphi=0,\\ \\psi=0$ 时，令 $L=f+\\lambda\\varphi+\\mu\\psi$，方程组多一个未知数、多一个方程。

约束简单时（如能解出 $y=g(x)$），也可以直接代入，化成无条件极值。`,
          callout: {
            tone: 'tip',
            text: '解拉格朗日方程组的常用技巧：把含 $\\lambda$ 的几个式子两两相除或相减，先消去 $\\lambda$，找出 $x,y,z$ 之间的关系，再代回约束。',
          },
        },
        {
          kind: 'explain',
          id: 'max-min',
          title: '有界闭区域上的最值',
          body: `有界闭区域 $D$ 上的连续函数一定有最大值和最小值（第 1 课的最值定理）。求法：

1. 求 $D$ **内部**的驻点及偏导不存在的点，算出函数值（不必判断是不是极值）；
2. 求 $f$ 在 **边界** 上的最大值和最小值：边界能参数化就代入化成一元问题，否则用拉格朗日乘数法；
3. 把以上所有候选值放在一起比较，最大的是最大值，最小的是最小值。`,
        },
        {
          kind: 'example',
          id: 'ex-lagrange',
          title: '例题 · 表面积一定，体积最大的长方体',
          problem: '表面积为 $a^2$（$a>0$）的长方体中，求体积最大者的体积。',
          steps: [
            '设长宽高为 $x,y,z>0$，求 $V=xyz$ 在 $2(xy+yz+zx)=a^2$ 下的最大值。令 $L=xyz+\\lambda\\left(2xy+2yz+2zx-a^2\\right)$。',
            '$L_x=yz+2\\lambda(y+z)=0$，$L_y=xz+2\\lambda(x+z)=0$，$L_z=xy+2\\lambda(x+y)=0$。',
            '前两式相减：$z(y-x)+2\\lambda(y-x)=(y-x)(z+2\\lambda)=0$。若 $z=-2\\lambda$，代回第一式得 $yz-yz-z^2=-z^2=0$，与 $z>0$ 矛盾，故 $x=y$；同理 $y=z$。',
            '代入约束：$6x^2=a^2$，$x=y=z=\\frac{a}{\\sqrt6}$。可能点唯一，而最大体积确实存在，所以就是它。',
            '$V=\\left(\\frac{a}{\\sqrt6}\\right)^3=\\frac{a^3}{6\\sqrt6}=\\frac{\\sqrt6}{36}a^3$。',
          ],
          answer: '正方体时体积最大，$V_{\\max}=\\dfrac{\\sqrt6}{36}a^3$。',
        },
        {
          kind: 'example',
          id: 'ex-region',
          title: '例题 · 闭区域上的最值',
          problem: '求 $f(x,y)=x^2-xy+y^2$ 在闭圆盘 $D:\\ x^2+y^2\\le1$ 上的最大值和最小值。',
          steps: [
            '内部：$f_x=2x-y=0$，$f_y=2y-x=0$，只有驻点 $(0,0)$，$f(0,0)=0$。',
            '边界：令 $x=\\cos t,\\ y=\\sin t$，$f=1-\\sin t\\cos t=1-\\frac12\\sin2t$，$t\\in[0,2\\pi]$。',
            '边界上 $\\sin2t\\in[-1,1]$，所以 $f$ 的取值范围是 $\\left[\\frac12,\\frac32\\right]$。',
            '比较候选值 $0,\\ \\frac12,\\ \\frac32$。',
          ],
          answer: '最大值 $\\dfrac32$（在 $x=-y=\\pm\\frac{\\sqrt2}{2}$ 处），最小值 $0$（在原点）。',
        },
        {
          kind: 'quiz',
          mode: 'choice',
          id: 'q-test',
          title: '小测 · 用 $AC-B^2$ 判别',
          question: '函数 $f(x,y)=x^2+3xy+2y^2$ 在原点处',
          options: ['取得极大值', '取得极小值', '不取极值', '判别法失效，无法判断'],
          answer: 2,
          explanation: '原点是驻点。$A=2$，$B=3$，$C=4$，$AC-B^2=8-9=-1<0$，不是极值。例如沿 $y=-x$ 有 $f=x^2-3x^2+2x^2=0$，沿 $y=-\\frac23x$ 有 $f=x^2-2x^2+\\frac89x^2=-\\frac19x^2<0$，沿 $y=0$ 有 $f=x^2>0$。',
        },
        {
          kind: 'quiz',
          mode: 'fill',
          id: 'q-lagrange',
          title: '小测 · 条件极值',
          question: '在约束 $x+2y=4$ 下，$f=xy$ 的最大值为 ____',
          accept: ['2'],
          placeholder: '填一个数',
          explanation: '$L=xy+\\lambda(x+2y-4)$：$y+\\lambda=0$，$x+2\\lambda=0$，得 $x=2y$；代入约束 $4y=4$，$y=1$，$x=2$，$f=2$。也可代入：$f=(4-2y)y=-2(y-1)^2+2\\le2$。',
        },
        {
          kind: 'summary',
          id: 'sum',
          title: '小结',
          points: [
            '极值点只可能是驻点或偏导不存在的点；驻点不一定是极值点。',
            '驻点处 $AC-B^2>0$ 是极值（$A>0$ 小、$A<0$ 大），$<0$ 不是，$=0$ 另判。',
            '条件极值：$L=f+\\lambda\\varphi$，解 $L$ 的各偏导为 $0$ 与约束联立；先消 $\\lambda$。',
            '闭区域最值：内部候选点 + 边界最值，全部比较，不必判断是否为极值。',
          ],
        },
      ],
    },
  ],
}
