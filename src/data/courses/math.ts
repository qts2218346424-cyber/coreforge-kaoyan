import type { Course } from './types'

/**
 * 数学一系统课程（按数学一大纲 22 章：高等数学 8 章 + 线性代数
 * 6 章 + 概率论与数理统计 8 章，章标题带子科前缀区分）。
 *
 * v1：高等数学第 1 章 3 讲、第 2 章 2 讲为完整讲次（status:
 * 'ready'，原创讲义 + 例题 + 随堂练习，未引用真题）；其余 20 章为
 * 'coming_soon'（待更新，后续 PR 逐章充实）。讲次 / 章节 id 发布后
 * 不要改名，以免丢失用户在 localStorage 中的学习进度。
 */

export const MATH_COURSE: Course = {
  id: 'math-1',
  subject: '数学一',
  domain: 'math',
  title: '数学一 · 系统课程',
  description: '按数学一大纲 22 章系统推进（高数 8 + 线代 6 + 概率 8）：讲义精讲 + 例题 + 随堂练习，已开放高数第 1、2 章共 5 讲。',
  status: 'ready',
  chapters: [
    {
      id: 'math-gs-ch1',
      title: '高等数学 · 函数、极限、连续',
      status: 'ready',
      description: '函数的概念与性质、数列与函数极限、无穷小与无穷大、连续与间断点。',
      lessons: [
        {
          id: 'math-gs-1-1',
          title: '1.1 函数的概念与性质',
          status: 'ready',
          objectives: [
            '能由解析式求定义域，并写出复合函数的定义域',
            '理解反函数存在的条件并能求简单函数的反函数',
            '会判断函数的单调性、奇偶性、周期性与有界性',
            '熟记基本初等函数的图像、定义域、值域与关键性质',
          ],
          contentMd: `## 一、先把函数看成一条流水线

函数 $y=f(x)$ 包含三件事：输入范围（定义域）、对应法则、输出范围（值域）。数学一很少单独考“背定义”，却常把定义域藏在极限、连续、积分的入口处：式子写得再漂亮，定义域先错，后面全错。求定义域时逐项排查：分母不为零、偶次根号内非负、对数真数大于零、$\\arcsin u,\\arccos u$ 要求 $|u|\\le 1$、$\\tan u$ 要求 $u\\ne k\\pi+\\dfrac{\\pi}{2}$。多个条件取**交集**，端点能不能取要逐个回代检查。

例如 $f(x)=\\sqrt{4-x^2}+\\ln(x-1)$，前项要求 $-2\\le x\\le 2$，后项要求 $x>1$，交集为 $(1,2]$。注意 $x=2$ 时根号为 $0$、对数为 $0$，可以取；$x=1$ 时对数无意义，不能取。

## 二、复合函数：先内层，再外层

复合函数 $f[g(x)]$ 的定义域由两层共同决定：$x$ 要使 $g(x)$ 有意义，且 $g(x)$ 的取值要落在 $f$ 的定义域内。解题顺序是**由外向内列不等式**：先写外层对“中间变量”的要求，再把中间变量换回 $x$ 求解，最后与内层自身定义域取交集。

若已知 $f(x)$ 的定义域为 $[0,2]$，求 $f(x+1)$ 的定义域，不能把区间简单平移了事还写反方向：应令 $0\\le x+1\\le 2$，得 $-1\\le x\\le 1$。口诀是“括号里整体的范围不变”，这在抽象函数题里最容易翻车。

## 三、反函数：交换角色，但先保证一一对应

反函数存在的前提是函数在所讨论区间上**一一对应**，严格单调是常用充分条件。求反函数的步骤：由 $y=f(x)$ 解出 $x$ 关于 $y$ 的表达式，再交换 $x,y$，并写明反函数的定义域（即原函数的值域）。

如 $y=e^x-1\\ (x\\in\\mathbb{R})$，值域为 $(-1,+\\infty)$，反函数为 $y=\\ln(x+1)$，定义域 $(-1,+\\infty)$。图像上两者关于直线 $y=x$ 对称。考研常考的还有反函数求导（第 2 章），本质都源于这里的互换关系。

## 四、四种性质，逐个说清判定方法

**单调性**：在区间内任取 $x_1<x_2$，比较 $f(x_1)$ 与 $f(x_2)$。以后可用导数符号判断，但定义法在证明题、抽象函数题中仍会出现。注意单调性是“区间上的性质”，说单调必须指明区间。

**奇偶性**：先看定义域是否关于原点对称，不对称直接判定为非奇非偶；再比较 $f(-x)$ 与 $f(x)$。奇函数图像关于原点对称，偶函数关于 $y$ 轴对称。运算规律：奇$\\times$奇=偶，奇$\\times$偶=奇，偶$\\times$偶=偶；复合时“内偶则偶，内奇同外”。

**周期性**：若存在 $T>0$ 使 $f(x+T)=f(x)$ 对定义域内一切 $x$ 成立。$\\sin x,\\cos x$ 周期 $2\\pi$，$\\tan x$ 周期 $\\pi$；$f(ax)$ 的周期为原周期除以 $|a|$。注意并非每个周期函数都有最小正周期，如常数函数、狄利克雷函数。

**有界性**：存在 $M>0$ 使 $|f(x)|\\le M$。有界也要指明范围：$\\dfrac1x$ 在 $[1,2]$ 上有界，在 $(0,1]$ 上无界。闭区间上连续函数必有界（第 3 讲），这是后面很多定理的根基。

## 五、基本初等函数速览（务必烂熟）

| 函数 | 定义域 | 关键性质 |
|---|---|---|
| $x^\\alpha$ | 随 $\\alpha$ 而定 | $\\alpha>0$ 过原点；$\\alpha<0$ 在 $0$ 处无定义 |
| $a^x\\ (a>0,a\\ne1)$ | $\\mathbb{R}$ | 值域 $(0,+\\infty)$，过 $(0,1)$ |
| $\\log_a x$ | $(0,+\\infty)$ | 过 $(1,0)$，与 $a^x$ 互为反函数 |
| $\\sin x,\\cos x$ | $\\mathbb{R}$ | 有界，周期 $2\\pi$ |
| $\\tan x$ | $x\\ne k\\pi+\\pi/2$ | 周期 $\\pi$，在每个区间内递增 |
| $\\arcsin x$ | $[-1,1]$ | 值域 $[-\\pi/2,\\pi/2]$，奇函数、递增 |
| $\\arctan x$ | $\\mathbb{R}$ | 值域 $(-\\pi/2,\\pi/2)$，奇函数、递增，有水平渐近线 |

## 六、考点与易错提醒

数学一中本讲多以选择、填空的“第一问”或大题的定义域前提出现：复合函数定义域、奇偶性结合定积分、周期性结合傅里叶级数（数一专有）都从这里出发。易错点集中在三处：端点取舍、抽象函数括号整体范围、奇偶性忘记先查定义域对称。把这三处养成肌肉记忆，本讲就稳了。`,
          examples: [
            {
              title: '例1 求定义域（多条件取交集）',
              problem: `求函数 $f(x)=\\dfrac{\\sqrt{x-1}}{\\ln(3-x)}$ 的定义域。`,
              solutionMd: `逐项列条件：根号要求 $x-1\\ge 0$，即 $x\\ge 1$；对数要求 $3-x>0$，即 $x<3$；分母不为零要求 $\\ln(3-x)\\ne 0$，即 $3-x\\ne 1$，$x\\ne 2$。

取交集得定义域为 $[1,2)\\cup(2,3)$。端点检查：$x=1$ 时分子为 $0$、分母为 $\\ln 2\\ne0$，可取；$x=3$ 对数无意义，不可取。`,
            },
            {
              title: '例2 复合函数定义域',
              problem: `设 $f(x)$ 的定义域为 $[-1,3]$，求 $g(x)=f(2x-1)$ 的定义域。`,
              solutionMd: `括号整体 $2x-1$ 必须落在 $f$ 的定义域内：$-1\\le 2x-1\\le 3$，解得 $0\\le x\\le 2$。

故 $g(x)$ 的定义域为 $[0,2]$。记住：变的是自变量的取值范围，不变的是“喂给 $f$ 的那个整体”的范围。`,
            },
            {
              title: '例3 奇偶性与周期性综合判断',
              problem: `判断 $f(x)=x^2\\sin x$ 的奇偶性，并说明 $g(x)=\\cos 3x+\\sin 2x$ 的周期。`,
              solutionMd: `$f$ 定义域为 $\\mathbb{R}$，关于原点对称。$f(-x)=(-x)^2\\sin(-x)=-x^2\\sin x=-f(x)$，故 $f$ 为奇函数（偶 $\\times$ 奇 = 奇）。

$\\cos 3x$ 周期为 $\\dfrac{2\\pi}{3}$，$\\sin 2x$ 周期为 $\\pi$；两者周期的最小公倍数为 $2\\pi$，故 $g(x)$ 以 $2\\pi$ 为周期（可验证这是最小正周期）。`,
            },
            {
              title: '例4 求反函数并写定义域',
              problem: `求 $y=\\dfrac{e^x}{1+e^x}\\ (x\\in\\mathbb{R})$ 的反函数。`,
              solutionMd: `先求值域：$e^x>0$，故 $0<y<1$。由 $y(1+e^x)=e^x$ 得 $y=e^x(1-y)$，即 $e^x=\\dfrac{y}{1-y}$，$x=\\ln\\dfrac{y}{1-y}$。

交换 $x,y$，反函数为 $y=\\ln\\dfrac{x}{1-x}$，定义域为 $(0,1)$（即原函数的值域）。`,
            },
          ],
          exercises: [
            {
              stem: `函数 $f(x)=\\sqrt{4-x^2}+\\ln(x-1)$ 的定义域是（　）`,
              options: [
                '$[-2,2]$',
                '$(1,2]$',
                '$(1,2)$',
                '$[1,2]$',
              ],
              answerIndex: 1,
              explanation: `根号要求 $-2\\le x\\le2$，对数要求 $x>1$，交集为 $(1,2]$。`,
            },
            {
              stem: `设 $f(x)=x^2$，$g(x)=\\sin x$，则 $g[f(x)]$ 是（　）`,
              options: [
                '奇函数',
                '非奇非偶函数',
                '偶函数',
                '周期为 $\\pi$ 的函数',
              ],
              answerIndex: 2,
              explanation: `$g[f(x)]=\\sin(x^2)$，$\\sin((-x)^2)=\\sin(x^2)$，为偶函数；它不是周期函数。`,
            },
            {
              stem: `函数 $y=2x+3$ 的反函数是（　）`,
              options: [
                '$y=\\dfrac{x-3}{2}$',
                '$y=\\dfrac{x+3}{2}$',
                '$y=2x-3$',
                '$y=\\dfrac{3-x}{2}$',
              ],
              answerIndex: 0,
              explanation: `由 $y=2x+3$ 解得 $x=\\dfrac{y-3}{2}$，交换 $x,y$ 得 $y=\\dfrac{x-3}{2}$。`,
            },
            {
              stem: `下列函数中，在 $\\mathbb{R}$ 上有界的是（　）`,
              options: [
                '$y=x\\sin x$',
                '$y=\\tan x$',
                '$y=e^x$',
                '$y=\\dfrac{1}{1+x^2}$',
              ],
              answerIndex: 3,
              explanation: `$0<\\dfrac1{1+x^2}\\le1$，有界；其余三者在 $\\mathbb{R}$（或其定义域）上均无界。`,
            },
            {
              stem: `函数 $f(x)=\\tan 2x$ 的最小正周期是（　）`,
              options: [
                '$2\\pi$',
                '$\\pi$',
                '$\\dfrac{\\pi}{2}$',
                '$\\dfrac{\\pi}{4}$',
              ],
              answerIndex: 2,
              explanation: `$\\tan u$ 周期为 $\\pi$，$u=2x$ 时周期为 $\\pi/2$。`,
            },
            {
              stem: `下列函数中为奇函数的是（　）`,
              options: [
                '$y=x^3\\cos x$',
                '$y=x^2\\sin x$',
                '$y=|x|\\cos x$',
                '$y=x+\\cos x$',
              ],
              answerIndex: 1,
              explanation: `B 为偶 $\\times$ 奇 = 奇函数；A 为奇$\\times$偶=偶函数，C 为偶$\\times$偶=偶函数，D 为非奇非偶函数。`,
            },
            {
              stem: `$\\arcsin x$ 的值域是（　）`,
              options: [
                '$[0,\\pi]$',
                '$\\left[-\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right]$',
                '$(0,\\pi)$',
                '$\\mathbb{R}$',
              ],
              answerIndex: 1,
              explanation: `$\\arcsin x$ 定义域 $[-1,1]$，值域 $[-\\pi/2,\\pi/2]$。`,
            },
          ],
          summary: `- 求定义域逐项排查、取交集、查端点
- 复合函数令括号整体落在外层定义域内
- 反函数先保证一一对应，定义域与值域互换
- 奇偶先查定义域对称；周期、有界都要指明范围`,
          pitfalls: [
            '端点能否取凭感觉，不回代检查',
            '抽象函数 $f(ax+b)$ 定义域平移方向写反',
            '判断奇偶性忘记先看定义域是否关于原点对称',
            '把 $\\tan x$ 的周期记成 $2\\pi$',
          ],
          resourceIds: [
            'res-am-02',
            'res-am-01',
            'res-am-07',
            'res-am-06',
          ],
          estimatedMinutes: 35,
        },
        {
          id: 'math-gs-1-2',
          title: '1.2 极限的概念与计算',
          status: 'ready',
          objectives: [
            '理解数列极限与函数极限的含义，会求左右极限并判断极限是否存在',
            '熟练运用极限四则运算与两个重要极限',
            '掌握常用等价无穷小及其替换条件',
            '能识别未定式类型并选择合适的化简路径',
          ],
          contentMd: `## 一、极限在说什么

$\\lim_{x\\to x_0}f(x)=A$ 的意思是：当 $x$ 无限接近 $x_0$（但不等于 $x_0$）时，$f(x)$ 无限接近 $A$。两个细节决定成败：第一，极限与 $f(x_0)$ 是否有定义、等于多少**无关**；第二，“接近”必须从左右两侧同时成立。因此

$$\\lim_{x\\to x_0}f(x)=A \\iff \\lim_{x\\to x_0^-}f(x)=\\lim_{x\\to x_0^+}f(x)=A.$$

分段函数在分段点、含绝对值、含 $e^{1/x}$ 或 $\\arctan\\frac1x$ 的式子，都必须先分左右。数列极限 $\\lim_{n\\to\\infty}a_n=A$ 是函数极限在 $x\\to+\\infty$ 且只取正整数时的特例；若函数极限存在，则对应数列极限存在且相等，反之不然。

## 二、四则运算：先看能不能直接代

若 $\\lim f=A$，$\\lim g=B$ 均存在（有限），则和、差、积的极限等于极限的和、差、积；商还要求 $B\\ne0$。能直接代入求值的，先代入——很多所谓“难题”只是被根号、对数吓住了。代入后出现 $\\dfrac00$、$\\dfrac\\infty\\infty$、$0\\cdot\\infty$、$\\infty-\\infty$、$1^\\infty$、$0^0$、$\\infty^0$ 这七类未定式，才需要化简：约分、有理化、通分、提公因子、取对数，都是把未定式变成可代入的形式。

当 $x\\to\\infty$ 时有理函数看最高次项：分子分母同次，极限为最高次系数之比；分子次数低，极限为 $0$；分子次数高，极限为无穷大（注意符号）。

## 三、两个重要极限

$$\\lim_{x\\to0}\\frac{\\sin x}{x}=1,\\qquad \\lim_{x\\to\\infty}\\left(1+\\frac1x\\right)^x=e.$$

第一个的推广是“$\\sin\\square/\\square\\to1$”，要求方框整体趋于 $0$。第二个可写成 $\\lim_{\\square\\to0}(1+\\square)^{1/\\square}=e$。更一般地，$1^\\infty$ 型有通式：若 $u\\to1$、$v\\to\\infty$，则

$$\\lim u^{v}=e^{\\lim (u-1)v},$$

前提是指数部分的极限存在（可以是无穷大，此时结果为 $0$ 或 $+\\infty$，要看符号）。这是改编自现有讲义“$1^\\infty$ 型通解”的核心结论，务必连同条件一起记。

## 四、无穷小的比较与等价替换

当 $x\\to0$ 时常用等价无穷小：$\\sin x\\sim x$，$\\tan x\\sim x$，$\\arcsin x\\sim x$，$\\arctan x\\sim x$，$1-\\cos x\\sim\\dfrac{x^2}{2}$，$\\ln(1+x)\\sim x$，$e^x-1\\sim x$，$(1+x)^\\alpha-1\\sim\\alpha x$。

替换的铁律：**乘除可以换，加减不能随便换**。原因是等价只保证相对误差趋于零，加减时首项可能抵消，被丢掉的误差反而成了主项。例如 $\\tan x-\\sin x$ 若都换成 $x$ 得到 $0$，但真实阶数是 $x^3$：$\\tan x-\\sin x\\sim\\dfrac{x^3}{2}$（例 3 会算）。加减中能换的判据是换完之后不发生首项抵消；拿不准就用泰勒展开多展一阶——现有讲义强调的“上下同阶、抵消多展一阶”正是这个道理，后续章节会系统讲泰勒公式，这里先建立意识。

比较阶数时记号：$\\alpha=o(\\beta)$ 表示 $\\alpha$ 比 $\\beta$ 高阶（更小），$\\alpha\\sim\\beta$ 表示同阶且比值趋于 $1$。$x\\to0$ 时 $x^2=o(x)$，$\\sin x=x+o(x)$。

## 五、保号性与“脱帽”意识

若 $\\lim f(x)=A>0$，则在 $x_0$ 附近 $f(x)>0$；反过来若附近 $f(x)\\ge0$ 且极限存在，则 $A\\ge0$（等号不能去掉）。选择题中常用它排除选项：先由极限符号反推函数在邻域内的符号，再与题干条件对照。

## 六、本讲在数学一中的位置

极限计算是每年必考的送分兼拉分题：选择填空考等价替换与 $1^\\infty$，大题第一问常是极限。失分几乎都来自三处：左右极限不分、加减乱换等价、$1^\\infty$ 通式漏乘 $(u-1)$。计算前先默念：分左右了吗？是乘除吗？未定式是哪一类？`,
          examples: [
            {
              title: '例1 有理化化简 0/0 型',
              problem: `计算 $\\lim_{x\\to0}\\dfrac{\\sqrt{x+4}-2}{x}$。`,
              solutionMd: `代入得 $\\dfrac00$。分子有理化：乘以共轭 $\\sqrt{x+4}+2$，

$$\\text{原式}=\\lim_{x\\to0}\\frac{(x+4)-4}{x(\\sqrt{x+4}+2)}=\\lim_{x\\to0}\\frac{1}{\\sqrt{x+4}+2}=\\frac14.$$`,
            },
            {
              title: '例2 等价无穷小在乘除中的使用',
              problem: `计算 $\\lim_{x\\to0}\\dfrac{e^{3x}-1}{\\sin 2x}$ 与 $\\lim_{x\\to0}\\dfrac{1-\\cos 2x}{x\\sin x}$。`,
              solutionMd: `第一式：$e^{3x}-1\\sim3x$，$\\sin2x\\sim2x$，乘除可换，得 $\\dfrac{3x}{2x}=\\dfrac32$。

第二式：$1-\\cos2x\\sim\\dfrac{(2x)^2}{2}=2x^2$，分母 $x\\sin x\\sim x^2$，得极限为 $2$。注意 $1-\\cos\\square\\sim\\square^2/2$ 中方框是 $2x$，别漏平方。`,
            },
            {
              title: '例3 加减不能乱换：tan x − sin x',
              problem: `计算 $\\lim_{x\\to0}\\dfrac{\\tan x-\\sin x}{x^3}$。`,
              solutionMd: `若把 $\\tan x,\\sin x$ 都换成 $x$，分子变 $0$，错误——首项抵消了。改写为乘积：

$$\\tan x-\\sin x=\\sin x\\left(\\frac1{\\cos x}-1\\right)=\\sin x\\cdot\\frac{1-\\cos x}{\\cos x}\\sim x\\cdot\\frac{x^2/2}{1}=\\frac{x^3}{2},$$

故极限为 $\\dfrac12$。技巧：加减式先想办法化成乘积，再用等价替换。`,
            },
            {
              title: '例4 1^∞ 型通式',
              problem: `计算 $\\lim_{x\\to\\infty}\\left(1+\\dfrac2x\\right)^x$。`,
              solutionMd: `底数趋于 $1$、指数趋于 $\\infty$，用通式 $e^{\\lim(u-1)v}$：$(u-1)v=\\dfrac2x\\cdot x=2$，故极限为 $e^2$。

也可凑重要极限：$\\left[\\left(1+\\dfrac2x\\right)^{x/2}\\right]^2\\to e^2$，两种写法一致。`,
            },
          ],
          exercises: [
            {
              stem: `$\\lim_{x\\to0}\\dfrac{\\sin 3x}{x}$ 等于（　）`,
              options: [
                '$1$',
                '$3$',
                '$\\dfrac13$',
                '$0$',
              ],
              answerIndex: 1,
              explanation: `$\\sin3x\\sim3x$，故极限为 $3$。`,
            },
            {
              stem: `$\\lim_{x\\to\\infty}\\dfrac{2x^2+1}{x^2-3x}$ 等于（　）`,
              options: [
                '$0$',
                '$\\infty$',
                '$2$',
                '$\\dfrac23$',
              ],
              answerIndex: 2,
              explanation: `分子分母同为二次，极限为最高次系数之比 $2/1=2$。`,
            },
            {
              stem: `当 $x\\to0$ 时，下列与 $x^2$ 等价的无穷小是（　）`,
              options: [
                '$2(1-\\cos x)$',
                '$\\sin x$',
                '$e^x-1$',
                '$\\ln(1+x)$',
              ],
              answerIndex: 0,
              explanation: `$1-\\cos x\\sim x^2/2$，故 $2(1-\\cos x)\\sim x^2$；其余三项均为一阶无穷小。`,
            },
            {
              stem: `$\\lim_{x\\to0^+}\\arctan\\dfrac1x$ 与 $\\lim_{x\\to0^-}\\arctan\\dfrac1x$ 分别是（　）`,
              options: [
                '$\\dfrac\\pi2,\\ \\dfrac\\pi2$',
                '$\\dfrac\\pi2,\\ -\\dfrac\\pi2$',
                '$0,\\ 0$',
                '$-\\dfrac\\pi2,\\ \\dfrac\\pi2$',
              ],
              answerIndex: 1,
              explanation: `$x\\to0^+$ 时 $1/x\\to+\\infty$，$\\arctan\\to\\pi/2$；$x\\to0^-$ 时 $1/x\\to-\\infty$，$\\arctan\\to-\\pi/2$。左右极限不等，故 $x\\to0$ 时极限不存在。`,
            },
            {
              stem: `$\\lim_{x\\to0}\\dfrac{\\ln(1+3x)}{e^x-1}$ 等于（　）`,
              options: [
                '$1$',
                '$\\dfrac13$',
                '$0$',
                '$3$',
              ],
              answerIndex: 3,
              explanation: `$\\ln(1+3x)\\sim3x$，$e^x-1\\sim x$，比值为 $3$。`,
            },
            {
              stem: `$\\lim_{x\\to0}\\dfrac{e^x-1-x}{x^2}$ 等于（　）`,
              options: [
                '$\\dfrac12$',
                '$1$',
                '$0$',
                '$\\dfrac16$',
              ],
              answerIndex: 0,
              explanation: `由 $e^x=1+x+x^2/2+o(x^2)$，分子 $\\sim x^2/2$，极限为 $1/2$。只用 $e^x-1\\sim x$ 会因首项抵消而出错。`,
            },
            {
              stem: `数列极限 $\\lim_{n\\to\\infty}\\left(1+\\dfrac1n\\right)^{2n}$ 等于（　）`,
              options: [
                '$e$',
                '$e^2$',
                '$2e$',
                '$1$',
              ],
              answerIndex: 1,
              explanation: `$\\left[\\left(1+\\dfrac1n\\right)^n\\right]^2\\to e^2$。`,
            },
          ],
          summary: `- 极限存在当且仅当左右极限存在且相等，与函数值无关
- 先代入识别未定式，再选化简手段
- 两个重要极限与 $1^\\infty$ 通式 $e^{\\lim(u-1)v}$
- 等价无穷小乘除可换、加减慎换，抵消时多展一阶`,
          pitfalls: [
            '分段点、绝对值、$e^{1/x}$ 不分左右极限',
            '加减中直接等价替换，首项抵消后全盘皆错',
            '$1-\\cos2x$ 误写成 $x^2/2$（漏掉方框的平方）',
            '保号性反推时把 $\\ge0$ 写成 $>0$',
          ],
          resourceIds: [
            'res-am-01',
            'res-am-04',
            'res-am-08',
            'res-am-07',
          ],
          estimatedMinutes: 40,
        },
        {
          id: 'math-gs-1-3',
          title: '1.3 函数的连续性与间断点',
          status: 'ready',
          objectives: [
            '用极限语言判断函数在一点及区间上的连续性',
            '会按顺序判定间断点类型：可去、跳跃、无穷、振荡',
            '能求含参数函数的连续条件',
            '理解闭区间上连续函数的有界性、最值与介值定理并会用零点定理证根存在',
          ],
          contentMd: `## 一、连续 = 极限等于函数值

$f$ 在 $x_0$ 处连续，指三件事同时成立：$f(x_0)$ 有定义、$\\lim_{x\\to x_0}f(x)$ 存在、两者相等。写成一句话就是 $\\lim_{x\\to x_0}f(x)=f(x_0)$。左连续、右连续分别只要求单侧极限等于函数值；连续当且仅当左右都连续。

初等函数在其定义区间内处处连续，所以判断连续性的战场只有三处：分段点、无定义点、参数待定点。做题顺序固定为：先求左右极限，再看函数值，最后比较——不要跳步。

## 二、间断点分类：先看左右极限，再下结论

设 $x_0$ 是间断点（不连续点）。分类只看左右极限：

| 类型 | 判定 | 例子 |
|---|---|---|
| 可去间断点 | 左右极限存在且相等，但不等于函数值（或函数无定义） | $\\dfrac{x^2-1}{x-1}$ 在 $x=1$ |
| 跳跃间断点 | 左右极限存在但不相等 | 符号函数在 $x=0$ |
| 无穷间断点 | 至少一侧极限为无穷大 | $\\dfrac1x$ 在 $x=0$ |
| 振荡间断点 | 至少一侧极限不存在且不为无穷 | $\\sin\\dfrac1x$ 在 $x=0$ |

前两类叫第一类间断点（左右极限都存在），后两类叫第二类。判断顺序务必是：**先分别求左右极限 → 都存在再比较相等与否 → 相等再与函数值比较**。常见错误是看到分母为零就喊“无穷间断点”，但 $\\dfrac{x^2-1}{x-1}$ 在 $x=1$ 处极限为 $2$，是可去间断点——分母为零只是线索，不是结论。

## 三、含参数的连续问题

分段函数在分段点连续，要求左极限 = 右极限 = 函数值，由此列方程解参数。若参数出现在两侧，可能得到两个方程。注意：题目只说“连续”时用等式；说“可导”时还要再加导数条件（下一章），不要提前混用。

## 四、闭区间上连续函数的三大性质

设 $f$ 在闭区间 $[a,b]$ 上连续，则：

1. **有界性与最值定理**：$f$ 在 $[a,b]$ 上有界，且能取到最大值与最小值。两个条件缺一不可：开区间上连续未必有界，如 $\\dfrac1x$ 在 $(0,1)$ 上；闭区间上不连续也未必取到最值。
2. **介值定理**：$f$ 能取到最大值与最小值之间的每一个值。
3. **零点定理**（介值定理的特例）：若 $f(a)\\cdot f(b)<0$，则 $(a,b)$ 内至少有一点 $\\xi$ 使 $f(\\xi)=0$。

零点定理是数学一证明题的常客：证方程有根，先构造辅助函数，再找两点使函数值异号，最后套定理。注意它只保证“至少一个根”，唯一性要再结合单调性。

## 五、考点提示

本讲在选择题中常以“判断间断点类型/个数”出现，陷阱是把可去点数成无穷点、漏掉定义域外的点（间断点通常只讨论定义区间的内点及无定义但两侧有定义的点）。大题中连续性多与零点定理、可导性衔接。把判断顺序练成条件反射，本讲基本不丢分。

## 六、连续性的运算与复合

连续函数经四则运算（分母不为零）仍连续；复合函数也保持连续：若 $g$ 在 $x_0$ 连续、$f$ 在 $g(x_0)$ 连续，则 $f[g(x)]$ 在 $x_0$ 连续。由此得到求极限的常用手法——**连续函数可把极限符号搬进函数里面**：$\\lim_{x\\to x_0}f[g(x)]=f[\\lim_{x\\to x_0}g(x)]$，前提是外层函数在内层极限值处连续。例如 $\\lim_{x\\to0}\\ln(1+\\sin x)=\\ln(1+0)=0$，$\\lim_{x\\to0}e^{\\cos x}=e^1=e$。反过来，若外层在该点不连续（如 $\\ln u$ 在 $u=0$ 处），这一步就不能做，必须回到左右极限逐项分析，这正是间断点题与极限题的交界地带。

还要注意“在区间上连续”与“在每一点连续”对开区间、闭区间端点的要求不同：$[a,b]$ 上连续指 $(a,b)$ 内每点连续、$a$ 处右连续、$b$ 处左连续。最值定理、介值定理的题干若只写“在 $(a,b)$ 内连续”，结论一般不成立，命题人常在此埋伏反例。`,
          examples: [
            {
              title: '例1 求参数使分段函数连续',
              problem: `设 $f(x)=\\begin{cases}\\dfrac{\\sin 2x}{x},&x\\ne0\\\\ a,&x=0\\end{cases}$，求 $a$ 使 $f$ 在 $x=0$ 处连续。`,
              solutionMd: `$\\lim_{x\\to0}\\dfrac{\\sin2x}{x}=2$（$\\sin2x\\sim2x$）。连续要求极限等于函数值 $a$，故 $a=2$。`,
            },
            {
              title: '例2 间断点分类（三个典型点）',
              problem: `指出 $f(x)=\\dfrac{x^2-1}{x-1}$ 在 $x=1$、$g(x)=\\dfrac1{x-1}$ 在 $x=1$、$h(x)=\\sin\\dfrac1x$ 在 $x=0$ 处的间断点类型。`,
              solutionMd: `$f$：$\\lim_{x\\to1}\\dfrac{(x-1)(x+1)}{x-1}=2$，极限存在但 $f(1)$ 无定义，为**可去间断点**。

$g$：$x\\to1^+$ 时 $g\\to+\\infty$，为**无穷间断点**。

$h$：$x\\to0$ 时 $\\sin\\dfrac1x$ 在 $[-1,1]$ 内无限振荡，极限不存在，为**振荡间断点**。`,
            },
            {
              title: '例3 跳跃间断点与左右极限',
              problem: `讨论 $f(x)=\\begin{cases}x+1,&x<0\\\\ x^2,&x\\ge0\\end{cases}$ 在 $x=0$ 处的连续性。`,
              solutionMd: `左极限 $\\lim_{x\\to0^-}(x+1)=1$，右极限 $\\lim_{x\\to0^+}x^2=0=f(0)$。左右极限存在但不相等，$x=0$ 为**跳跃间断点**，$f$ 在该点不连续（右连续但不左连续）。`,
            },
            {
              title: '例4 零点定理证根存在',
              problem: `证明方程 $x^3+x-1=0$ 在 $(0,1)$ 内至少有一个实根。`,
              solutionMd: `设 $f(x)=x^3+x-1$，在 $[0,1]$ 上连续。$f(0)=-1<0$，$f(1)=1>0$，由零点定理，存在 $\\xi\\in(0,1)$ 使 $f(\\xi)=0$，即方程在 $(0,1)$ 内至少有一根。（又 $f'(x)=3x^2+1>0$，根唯一。）`,
            },
          ],
          exercises: [
            {
              stem: `$x=1$ 是函数 $f(x)=\\dfrac{x^2-1}{x-1}$ 的（　）`,
              options: [
                '无穷间断点',
                '跳跃间断点',
                '可去间断点',
                '连续点',
              ],
              answerIndex: 2,
              explanation: `$\\lim_{x\\to1}f(x)=2$ 存在，但 $f(1)$ 无定义，为可去间断点。`,
            },
            {
              stem: `设 $f(x)=\\begin{cases}\\dfrac{1-\\cos x}{x^2},&x\\ne0\\\\ a,&x=0\\end{cases}$ 在 $x=0$ 处连续，则 $a=$（　）`,
              options: [
                '$1$',
                '$\\dfrac12$',
                '$0$',
                '$2$',
              ],
              answerIndex: 1,
              explanation: `$1-\\cos x\\sim x^2/2$，极限为 $1/2$，故 $a=1/2$。`,
            },
            {
              stem: `$x=0$ 是函数 $f(x)=e^{1/x}$ 的（　）`,
              options: [
                '可去间断点',
                '跳跃间断点',
                '振荡间断点',
                '无穷间断点',
              ],
              answerIndex: 3,
              explanation: `$x\\to0^+$ 时 $e^{1/x}\\to+\\infty$，为无穷间断点（第二类）；左极限为 $0$。`,
            },
            {
              stem: `下列函数在闭区间 $[0,1]$ 上必取到最大值的是（　）`,
              options: [
                '$f(x)=\\dfrac1x\\ (x>0),f(0)=0$',
                '$f(x)=x^2$',
                '$f(x)=\\dfrac{1}{1-x}\\ (x<1),f(1)=0$',
                '$f(x)=\\ln x\\ (x>0),f(0)=0$',
              ],
              answerIndex: 1,
              explanation: `闭区间上连续函数必取到最值，$x^2$ 在 $[0,1]$ 上连续；A、C、D 均在端点处不连续且无界，不能保证取到最大值。`,
            },
            {
              stem: `设 $f$ 在 $[a,b]$ 上连续，$f(a)=-2$，$f(b)=3$，则（　）`,
              options: [
                '$f$ 在 $(a,b)$ 内必有零点',
                '$f$ 在 $(a,b)$ 内必无零点',
                '$f$ 在 $[a,b]$ 上必单调',
                '$f$ 的最大值是 $3$',
              ],
              answerIndex: 0,
              explanation: `由零点定理，$f(a)f(b)<0$ 保证 $(a,b)$ 内至少有一零点；单调性与最大值均不能推出。`,
            },
            {
              stem: `函数 $f(x)=\\dfrac{|x|}{x}$ 在 $x=0$ 处是（　）`,
              options: [
                '可去间断点',
                '跳跃间断点',
                '无穷间断点',
                '连续点',
              ],
              answerIndex: 1,
              explanation: `左极限为 $-1$，右极限为 $1$，存在但不相等，为跳跃间断点。`,
            },
          ],
          summary: `- 连续即 $\\lim_{x\\to x_0}f(x)=f(x_0)$，分段点先算左右极限
- 间断点分类顺序：左右极限 → 是否相等 → 与函数值比较
- 闭区间连续 ⇒ 有界、取最值、介值；异号 ⇒ 有零点
- 初等函数在定义区间内连续，只查分段点与无定义点`,
          pitfalls: [
            '分母为零就断言无穷间断点，漏看约分后的可去点',
            '零点定理只给存在性，误当唯一性',
            '开区间上套用最值定理',
            '连续条件只列一侧极限，漏掉函数值',
          ],
          resourceIds: [
            'res-am-02',
            'res-am-01',
            'res-am-06',
            'res-am-07',
          ],
          estimatedMinutes: 35,
        },
      ],
    },
    {
      id: 'math-gs-ch2',
      title: '高等数学 · 一元函数微分学',
      status: 'ready',
      description: '导数与微分、中值定理、导数的应用。',
      lessons: [
        {
          id: 'math-gs-2-1',
          title: '2.1 导数的概念与求导法则',
          status: 'ready',
          objectives: [
            '能用导数定义求导并识别定义式极限的各种变形',
            '理解导数的几何意义，会求切线与法线方程',
            '分清可导与连续的关系，会判断分段点处的可导性',
            '熟练运用基本公式与四则、复合、反函数求导法则',
          ],
          contentMd: `## 一、导数是差商的极限

$f$ 在 $x_0$ 处的导数定义为

$$f'(x_0)=\\lim_{\\Delta x\\to0}\\frac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x}=\\lim_{x\\to x_0}\\frac{f(x)-f(x_0)}{x-x_0}.$$

数学一最爱考它的**变形识别**：看到 $\\lim\\limits_{h\\to0}\\dfrac{f(x_0+2h)-f(x_0)}{h}$，要意识到它等于 $2f'(x_0)$（分子自变量增量是 $2h$，分母要配齐）；看到 $\\lim\\limits_{h\\to0}\\dfrac{f(x_0+h)-f(x_0-h)}{2h}$，等于 $f'(x_0)$。判断标准只有一条：分子是“函数值之差”、分母与自变量增量之比是常数。反过来，已知某极限存在且形似差商，也能反推可导性——这是选择题的高频套路。

## 二、几何意义与切线

$f'(x_0)$ 是曲线 $y=f(x)$ 在点 $(x_0,f(x_0))$ 处切线的斜率。切线方程 $y-f(x_0)=f'(x_0)(x-x_0)$；法线斜率为 $-1/f'(x_0)$（$f'(x_0)\\ne0$ 时）。若 $f'(x_0)=0$，切线水平；若导数不存在但左右差商趋于无穷，可能有铅直切线，如 $y=\\sqrt[3]{x}$ 在原点。

## 三、可导与连续：单向通行

可导必连续，连续未必可导。反例记住两个：$y=|x|$ 在 $0$ 处连续但左右导数 $-1\\ne1$，不可导（尖点）；$y=\\sqrt[3]{x}$ 在 $0$ 处连续但差商趋于无穷，不可导（铅直切线）。

分段函数在分段点判可导，顺序是：**先查连续（不连续直接不可导）→ 再分别求左右导数 → 相等才可导**。左右导数要用定义求，不能简单把两段公式求导后代入——只有当每段导函数在该点连续时才等价，考试中正是利用这一点设陷阱。

## 四、基本求导公式（必须默写）

$$(x^\\alpha)'=\\alpha x^{\\alpha-1},\\quad (\\sin x)'=\\cos x,\\quad (\\cos x)'=-\\sin x,\\quad (\\tan x)'=\\sec^2x,$$
$$(e^x)'=e^x,\\quad (a^x)'=a^x\\ln a,\\quad (\\ln x)'=\\frac1x,\\quad (\\log_a x)'=\\frac1{x\\ln a},$$
$$(\\arcsin x)'=\\frac1{\\sqrt{1-x^2}},\\quad (\\arccos x)'=-\\frac1{\\sqrt{1-x^2}},\\quad (\\arctan x)'=\\frac1{1+x^2}.$$

## 五、四则、复合与反函数求导

四则：$(u\\pm v)'=u'\\pm v'$，$(uv)'=u'v+uv'$，$\\left(\\dfrac uv\\right)'=\\dfrac{u'v-uv'}{v^2}$。

复合函数链式法则：$[f(g(x))]'=f'(g(x))\\cdot g'(x)$，即“外层导数乘内层导数”，多层嵌套逐层相乘。最常见的错误是漏乘内层导数，如 $(\\sin2x)'$ 写成 $\\cos2x$（正确为 $2\\cos2x$）、$(\\ln(1+x^2))'$ 漏掉分子上的 $2x$。

反函数求导：若 $y=f(x)$ 的反函数为 $x=\\varphi(y)$，则 $\\varphi'(y)=\\dfrac1{f'(x)}$（$f'(x)\\ne0$），即“反函数的导数等于原函数导数的倒数”，注意自变量要对应。$\\arcsin x$ 的导数就是这样由 $\\sin y$ 推出的。

## 六、考点提示

本讲在数学一中：选择题考导数定义变形与可导性判断，填空考复合求导与切线，大题中求导是中值定理、单调极值的前置步骤。把公式默写到不假思索、链式法则逐层不漏，本讲就是纯送分。`,
          examples: [
            {
              title: '例1 用定义求导并识别变形',
              problem: `设 $f(x)=x^3$，用定义求 $f'(2)$，并求 $\\lim\\limits_{h\\to0}\\dfrac{f(2+2h)-f(2)}{h}$。`,
              solutionMd: `$f'(2)=\\lim\\limits_{h\\to0}\\dfrac{(2+h)^3-8}{h}=\\lim\\limits_{h\\to0}(12+6h+h^2)=12$。

第二个极限分子增量为 $2h$：$\\lim\\limits_{h\\to0}\\dfrac{f(2+2h)-f(2)}{h}=2\\lim\\limits_{h\\to0}\\dfrac{f(2+2h)-f(2)}{2h}=2f'(2)=24$。`,
            },
            {
              title: '例2 切线与法线方程',
              problem: `求曲线 $y=x^2$ 在点 $(1,1)$ 处的切线与法线方程。`,
              solutionMd: `$y'=2x$，在 $x=1$ 处斜率 $k=2$。切线：$y-1=2(x-1)$，即 $y=2x-1$。

法线斜率为 $-1/2$：$y-1=-\\dfrac12(x-1)$，即 $y=-\\dfrac12x+\\dfrac32$。`,
            },
            {
              title: '例3 分段点可导性（先连续后左右导数）',
              problem: `讨论 $f(x)=\\begin{cases}x^2,&x\\ge0\\\\ -x^2,&x<0\\end{cases}$ 在 $x=0$ 处的可导性。`,
              solutionMd: `先查连续：左右极限均为 $0=f(0)$，连续。再用定义求左右导数：

右导数 $\\lim\\limits_{h\\to0^+}\\dfrac{h^2-0}{h}=0$；左导数 $\\lim\\limits_{h\\to0^-}\\dfrac{-h^2-0}{h}=0$。左右导数相等，故 $f$ 在 $0$ 处可导且 $f'(0)=0$。`,
            },
            {
              title: '例4 复合函数求导（逐层不漏）',
              problem: `求 $y=\\ln\\sin(x^2)$ 的导数（在有定义处）。`,
              solutionMd: `三层嵌套：$\\ln u$、$u=\\sin v$、$v=x^2$。逐层相乘：

$$y'=\\frac1{\\sin(x^2)}\\cdot\\cos(x^2)\\cdot2x=2x\\cot(x^2).$$`,
            },
          ],
          exercises: [
            {
              stem: `设 $f'(x_0)=3$，则 $\\lim\\limits_{h\\to0}\\dfrac{f(x_0+h)-f(x_0-h)}{2h}$ 等于（　）`,
              options: [
                '$3$',
                '$6$',
                '$\\dfrac32$',
                '$0$',
              ],
              answerIndex: 0,
              explanation: `该极限即差商 $\\dfrac{f(x_0+h)-f(x_0-h)}{(x_0+h)-(x_0-h)}$ 的极限，等于 $f'(x_0)=3$。`,
            },
            {
              stem: `$(\\ln\\sin x)'$ 等于（　）`,
              options: [
                '$\\dfrac1{\\sin x}$',
                '$\\cot x$',
                '$-\\cot x$',
                '$\\tan x$',
              ],
              answerIndex: 1,
              explanation: `$(\\ln\\sin x)'=\\dfrac{\\cos x}{\\sin x}=\\cot x$。`,
            },
            {
              stem: `$(x^2e^x)'$ 等于（　）`,
              options: [
                '$2xe^x$',
                '$x^2e^x$',
                '$(x^2+2x)e^x$',
                '$(2x+1)e^x$',
              ],
              answerIndex: 2,
              explanation: `乘积法则：$2xe^x+x^2e^x=(x^2+2x)e^x$。`,
            },
            {
              stem: `曲线 $y=\\sqrt{x}$ 在点 $(4,2)$ 处切线的斜率是（　）`,
              options: [
                '$\\dfrac12$',
                '$2$',
                '$\\dfrac14$',
                '$4$',
              ],
              answerIndex: 2,
              explanation: `$y'=\\dfrac1{2\\sqrt{x}}$，$x=4$ 时为 $\\dfrac14$。`,
            },
            {
              stem: `下列函数在 $x=0$ 处连续但不可导的是（　）`,
              options: [
                '$y=x^2$',
                '$y=|x|$',
                '$y=\\sin x$',
                '$y=e^x$',
              ],
              answerIndex: 1,
              explanation: `$|x|$ 在 $0$ 处左导数 $-1$、右导数 $1$，不相等，故不可导；其余均可导。`,
            },
            {
              stem: `$(\\arcsin 2x)'$ 等于（　）`,
              options: [
                '$\\dfrac1{\\sqrt{1-4x^2}}$',
                '$\\dfrac2{\\sqrt{1-x^2}}$',
                '$\\dfrac1{\\sqrt{1-x^2}}$',
                '$\\dfrac2{\\sqrt{1-4x^2}}$',
              ],
              answerIndex: 3,
              explanation: `链式法则：$\\dfrac1{\\sqrt{1-(2x)^2}}\\cdot2=\\dfrac2{\\sqrt{1-4x^2}}$。`,
            },
            {
              stem: `若 $f$ 在 $x_0$ 处可导，则 $f$ 在 $x_0$ 处（　）`,
              options: [
                '必连续',
                '必不连续',
                '未必连续',
                '必有极值',
              ],
              answerIndex: 0,
              explanation: `可导必连续；反之不成立，极值更不能推出。`,
            },
          ],
          summary: `- 导数是差商极限，变形题先配齐自变量增量
- $f'(x_0)$ 是切线斜率；可导必连续，反之不然
- 分段点先查连续，再用定义求左右导数
- 链式法则逐层相乘，内层导数不可漏`,
          pitfalls: [
            '$\\lim\\dfrac{f(x_0+2h)-f(x_0)}{h}$ 误答 $f\'(x_0)$（应为 $2f\'(x_0)$）',
            '复合求导漏乘内层导数',
            '用两段公式的导数代入代替左右导数定义',
            '认为连续必可导',
          ],
          resourceIds: [
            'res-am-01',
            'res-am-04',
            'res-am-08',
            'res-am-02',
          ],
          estimatedMinutes: 40,
        },
        {
          id: 'math-gs-2-2',
          title: '2.2 隐函数、参数方程与高阶导数',
          status: 'ready',
          objectives: [
            '会用隐函数求导法求一阶、二阶导数',
            '会用对数求导法处理幂指函数与连乘连除',
            '会求参数方程确定函数的导数与二阶导数',
            '掌握高阶导数常见公式与莱布尼茨公式',
          ],
          contentMd: `## 一、隐函数求导：把 y 当作 x 的函数

方程 $F(x,y)=0$ 确定的 $y=y(x)$ 未必能显式解出，但求导时只需记住：**$y$ 是 $x$ 的函数，含 $y$ 的项求导要乘 $y'$**。两边同时对 $x$ 求导，得到关于 $y'$ 的方程，解出即可。例如 $x^2+y^2=1$ 两边求导：$2x+2yy'=0$，得 $y'=-\\dfrac{x}{y}$（$y\\ne0$）。

求二阶导数时，对一阶导数表达式再求导，其中 $y'$ 仍按复合函数处理，最后把 $y'$ 的表达式代回、并用原方程化简。结果中可以同时含 $x,y$，这是隐函数求导的常态，不必强行消去 $y$。

## 二、对数求导法：幂指与连乘的利器

形如 $y=u(x)^{v(x)}$（底、指都含 $x$）既不能用幂函数公式，也不能用指数公式。办法是两边取对数：$\\ln y=v\\ln u$，再求导解出 $y'$。连乘、连除、开方很多的函数同样适合：取对数后乘除变加减，求导大幅简化。注意取对数前要保证 $y>0$（或对 $|y|$ 取对数），定义域问题在答题时提一句即可。

## 三、参数方程求导：dy/dx = (dy/dt)/(dx/dt)

若 $x=x(t)$，$y=y(t)$，则

$$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}\\quad\\left(\\frac{dx}{dt}\\ne0\\right).$$

二阶导数是最常见的坑：$\\dfrac{d^2y}{dx^2}=\\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)=\\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{dy}{dx}\\right)}{dx/dt}$，即先对 $t$ 求导，再除以 $dx/dt$。直接写成 $\\dfrac{y''(t)}{x''(t)}$ 是典型错误，务必避开。

## 四、高阶导数：找规律，别硬算

常见函数的 $n$ 阶导数：

$$(e^x)^{(n)}=e^x,\\quad (\\sin x)^{(n)}=\\sin\\left(x+\\frac{n\\pi}{2}\\right),\\quad (\\cos x)^{(n)}=\\cos\\left(x+\\frac{n\\pi}{2}\\right),$$
$$(\\ln(1+x))^{(n)}=(-1)^{n-1}\\frac{(n-1)!}{(1+x)^n},\\quad \\left(\\frac1{1+x}\\right)^{(n)}=(-1)^n\\frac{n!}{(1+x)^{n+1}}.$$

乘积的 $n$ 阶导数用**莱布尼茨公式**：

$$(uv)^{(n)}=\\sum_{k=0}^{n}\\binom{n}{k}u^{(k)}v^{(n-k)}.$$

当一个因子是多项式时，它的高阶导数会变成零，求和只剩有限几项——这是考研计算题的标准设计，如 $(x^2e^x)^{(n)}$ 只需三项。

## 五、考点提示

本讲在数学一中：隐函数求导常与切线、中值定理结合；参数方程二阶导数是填空常客；高阶导数与泰勒展开、级数求和互相呼应。失分点高度集中：隐函数漏乘 $y'$、参数方程二阶导数写成比值、对数求导忘记乘回 $y$。每道题算完默查这三处。

## 六、微分概念一瞥与本章衔接

导数还有等价的微分表述：若 $\\Delta y=A\\Delta x+o(\\Delta x)$，则 $f$ 可微，微分 $dy=f'(x)dx$。一元函数中可导与可微等价，微分的价值在于线性近似：$f(x_0+\\Delta x)\\approx f(x_0)+f'(x_0)\\Delta x$，误差是 $\\Delta x$ 的高阶无穷小。数学一中微分形式不变性、近似计算偶有出现，理解 $dy$ 是切线上的增量、$\\Delta y$ 是曲线上的增量，两者之差为高阶无穷小，即可应对。下一讲的中值定理与导数应用，全部建立在本章两讲的求导基本功之上：求导不熟练，中值定理的辅助函数构造再巧也落不了地。建议学完本讲后限时默写全部求导公式并完成随堂练习，再进入下一章。`,
          examples: [
            {
              title: '例1 隐函数一阶导数与切线',
              problem: `由方程 $x^2+xy+y^2=3$ 确定 $y=y(x)$，求 $y'$ 及曲线在点 $(1,1)$ 处的切线方程。`,
              solutionMd: `两边对 $x$ 求导（$y$ 是 $x$ 的函数）：$2x+(y+xy')+2yy'=0$，整理得 $(x+2y)y'=-(2x+y)$，

$$y'=-\\frac{2x+y}{x+2y}.$$

在 $(1,1)$ 处 $y'=-1$，切线方程为 $y-1=-(x-1)$，即 $x+y=2$。`,
            },
            {
              title: '例2 对数求导法求 x^x 的导数',
              problem: `求 $y=x^x\\ (x>0)$ 的导数。`,
              solutionMd: `两边取对数：$\\ln y=x\\ln x$。求导：$\\dfrac{y'}{y}=\\ln x+x\\cdot\\dfrac1x=\\ln x+1$。

故 $y'=y(\\ln x+1)=x^x(\\ln x+1)$。注意最后要乘回 $y$ 本身。`,
            },
            {
              title: '例3 参数方程一阶与二阶导数',
              problem: `设 $x=t-\\sin t$，$y=1-\\cos t$，求 $\\dfrac{dy}{dx}$ 与 $\\dfrac{d^2y}{dx^2}$。`,
              solutionMd: `$\\dfrac{dx}{dt}=1-\\cos t$，$\\dfrac{dy}{dt}=\\sin t$，故 $\\dfrac{dy}{dx}=\\dfrac{\\sin t}{1-\\cos t}$（$t\\ne2k\\pi$）。

二阶导数：$\\dfrac{d^2y}{dx^2}=\\dfrac{\\dfrac{d}{dt}\\left(\\dfrac{\\sin t}{1-\\cos t}\\right)}{1-\\cos t}$。分子求导：$\\dfrac{\\cos t(1-\\cos t)-\\sin^2t}{(1-\\cos t)^2}=\\dfrac{\\cos t-1}{(1-\\cos t)^2}=-\\dfrac1{1-\\cos t}$。再除以 $1-\\cos t$，得 $\\dfrac{d^2y}{dx^2}=-\\dfrac1{(1-\\cos t)^2}$。`,
            },
            {
              title: '例4 莱布尼茨公式求 n 阶导数',
              problem: `求 $(x^2e^x)^{(n)}$。`,
              solutionMd: `取 $u=x^2$，$v=e^x$。$u'=2x$，$u''=2$，$u^{(k)}=0\\ (k\\ge3)$，$v^{(m)}=e^x$。由莱布尼茨公式只剩三项：

$$(x^2e^x)^{(n)}=x^2e^x+n\\cdot2x e^x+\\frac{n(n-1)}2\\cdot2e^x=e^x\\left[x^2+2nx+n(n-1)\\right].$$`,
            },
          ],
          exercises: [
            {
              stem: `由 $x^2+y^2=25$ 确定的隐函数在点 $(3,4)$ 处的导数 $y'$ 等于（　）`,
              options: [
                '$\\dfrac34$',
                '$-\\dfrac34$',
                '$\\dfrac43$',
                '$-\\dfrac43$',
              ],
              answerIndex: 1,
              explanation: `$2x+2yy'=0$，$y'=-x/y$，在 $(3,4)$ 处为 $-3/4$。`,
            },
            {
              stem: `$y=x^{\\sin x}\\ (x>0)$ 的导数 $y'$ 等于（　）`,
              options: [
                '$x^{\\sin x}\\left(\\cos x\\ln x+\\dfrac{\\sin x}{x}\\right)$',
                '$\\sin x\\cdot x^{\\sin x-1}$',
                '$x^{\\sin x}\\cos x\\ln x$',
                '$x^{\\sin x}\\dfrac{\\sin x}{x}$',
              ],
              answerIndex: 0,
              explanation: `取对数 $\\ln y=\\sin x\\ln x$，求导得 $y'/y=\\cos x\\ln x+\\sin x/x$，乘回 $y$ 即 A。`,
            },
            {
              stem: `设 $x=2t$，$y=t^2$，则 $\\dfrac{dy}{dx}$ 等于（　）`,
              options: [
                '$2t$',
                '$t$',
                '$\\dfrac t2$',
                '$4t$',
              ],
              answerIndex: 1,
              explanation: `$\\dfrac{dy}{dx}=\\dfrac{2t}{2}=t$。`,
            },
            {
              stem: `设 $x=t^2$，$y=t^3\\ (t\\ne0)$，则 $\\dfrac{d^2y}{dx^2}$ 等于（　）`,
              options: [
                '$\\dfrac{3}{4t}$',
                '$\\dfrac32t$',
                '$3t$',
                '$\\dfrac{3}{2t}$',
              ],
              answerIndex: 0,
              explanation: `$\\dfrac{dy}{dx}=\\dfrac{3t^2}{2t}=\\dfrac32t$；$\\dfrac{d^2y}{dx^2}=\\dfrac{d/dt(3t/2)}{2t}=\\dfrac{3/2}{2t}=\\dfrac3{4t}$。`,
            },
            {
              stem: `$(\\sin2x)^{(4)}$ 等于（　）`,
              options: [
                '$16\\cos2x$',
                '$-16\\sin2x$',
                '$16\\sin2x$',
                '$8\\sin2x$',
              ],
              answerIndex: 2,
              explanation: `逐次求导：$2\\cos2x\\to-4\\sin2x\\to-8\\cos2x\\to16\\sin2x$。`,
            },
            {
              stem: `$(\\ln(1+x))^{(3)}$ 等于（　）`,
              options: [
                '$\\dfrac{2}{(1+x)^3}$',
                '$-\\dfrac{2}{(1+x)^3}$',
                '$\\dfrac{1}{(1+x)^3}$',
                '$-\\dfrac{6}{(1+x)^4}$',
              ],
              answerIndex: 0,
              explanation: `由公式 $(-1)^{n-1}(n-1)!/(1+x)^n$，$n=3$ 时为 $2!/(1+x)^3=2/(1+x)^3$。`,
            },
            {
              stem: `由方程 $e^y+xy=1$ 确定的隐函数 $y'$ 等于（　）`,
              options: [
                '$-\\dfrac{y}{e^y+x}$',
                '$\\dfrac{y}{e^y+x}$',
                '$-\\dfrac{x}{e^y+y}$',
                '$\\dfrac{1}{e^y+x}$',
              ],
              answerIndex: 0,
              explanation: `两边求导：$e^y y'+y+xy'=0$，解得 $y'=-y/(e^y+x)$。`,
            },
          ],
          summary: `- 隐函数求导：含 $y$ 项乘 $y'$，解方程得导数
- 幂指函数取对数求导，最后乘回 $y$
- 参数方程 $dy/dx=(dy/dt)/(dx/dt)$，二阶导数再除以 $dx/dt$
- 高阶导数记公式，乘积用莱布尼茨公式`,
          pitfalls: [
            '隐函数求导漏乘 $y\'$',
            '参数方程二阶导数误写为 $y\'\'(t)/x\'\'(t)$',
            '对数求导后忘记乘回 $y$',
            '莱布尼茨公式二项系数漏写',
          ],
          resourceIds: [
            'res-am-01',
            'res-am-07',
            'res-am-02',
            'res-am-04',
          ],
          estimatedMinutes: 35,
        },
      ],
    },
    {
      id: 'math-gs-ch3',
      title: '高等数学 · 一元函数积分学',
      status: 'coming_soon',
      description: '不定积分、定积分、反常积分及应用。',
      lessons: [],
    },
    {
      id: 'math-gs-ch4',
      title: '高等数学 · 向量代数与空间解析几何',
      status: 'coming_soon',
      description: '向量代数、平面与直线、曲面与空间曲线。',
      lessons: [],
    },
    {
      id: 'math-gs-ch5',
      title: '高等数学 · 多元函数微分学',
      status: 'coming_soon',
      description: '偏导数、全微分、多元函数极值与最值。',
      lessons: [],
    },
    {
      id: 'math-gs-ch6',
      title: '高等数学 · 多元函数积分学',
      status: 'coming_soon',
      description: '二重积分、三重积分、曲线积分与曲面积分。',
      lessons: [],
    },
    {
      id: 'math-gs-ch7',
      title: '高等数学 · 无穷级数',
      status: 'coming_soon',
      description: '常数项级数、幂级数、傅里叶级数。',
      lessons: [],
    },
    {
      id: 'math-gs-ch8',
      title: '高等数学 · 常微分方程',
      status: 'coming_soon',
      description: '一阶与高阶微分方程、欧拉方程。',
      lessons: [],
    },
    {
      id: 'math-la-ch1',
      title: '线性代数 · 行列式',
      status: 'coming_soon',
      description: '行列式的概念、性质与计算。',
      lessons: [],
    },
    {
      id: 'math-la-ch2',
      title: '线性代数 · 矩阵',
      status: 'coming_soon',
      description: '矩阵运算、逆矩阵、初等变换与初等矩阵、矩阵的秩。',
      lessons: [],
    },
    {
      id: 'math-la-ch3',
      title: '线性代数 · 向量',
      status: 'coming_soon',
      description: '向量组的线性相关性、极大线性无关组、向量空间与正交化。',
      lessons: [],
    },
    {
      id: 'math-la-ch4',
      title: '线性代数 · 线性方程组',
      status: 'coming_soon',
      description: '克拉默法则、齐次与非齐次线性方程组解的结构。',
      lessons: [],
    },
    {
      id: 'math-la-ch5',
      title: '线性代数 · 特征值与特征向量',
      status: 'coming_soon',
      description: '特征值与特征向量、相似对角化、实对称矩阵。',
      lessons: [],
    },
    {
      id: 'math-la-ch6',
      title: '线性代数 · 二次型',
      status: 'coming_soon',
      description: '二次型及其矩阵、合同变换、正定二次型。',
      lessons: [],
    },
    {
      id: 'math-pr-ch1',
      title: '概率论与数理统计 · 随机事件和概率',
      status: 'coming_soon',
      description: '随机事件、概率的定义与性质、条件概率、全概率与贝叶斯公式。',
      lessons: [],
    },
    {
      id: 'math-pr-ch2',
      title: '概率论与数理统计 · 随机变量及其分布',
      status: 'coming_soon',
      description: '分布函数、离散型与连续型随机变量、常见分布。',
      lessons: [],
    },
    {
      id: 'math-pr-ch3',
      title: '概率论与数理统计 · 多维随机变量及其分布',
      status: 'coming_soon',
      description: '联合分布、边缘分布、条件分布、随机变量的独立性。',
      lessons: [],
    },
    {
      id: 'math-pr-ch4',
      title: '概率论与数理统计 · 随机变量的数字特征',
      status: 'coming_soon',
      description: '期望、方差、协方差与相关系数、矩。',
      lessons: [],
    },
    {
      id: 'math-pr-ch5',
      title: '概率论与数理统计 · 大数定律和中心极限定理',
      status: 'coming_soon',
      description: '切比雪夫不等式、大数定律、中心极限定理。',
      lessons: [],
    },
    {
      id: 'math-pr-ch6',
      title: '概率论与数理统计 · 数理统计的基本概念',
      status: 'coming_soon',
      description: '总体与样本、统计量、常用抽样分布。',
      lessons: [],
    },
    {
      id: 'math-pr-ch7',
      title: '概率论与数理统计 · 参数估计',
      status: 'coming_soon',
      description: '矩估计与最大似然估计、估计量的评价标准、区间估计。',
      lessons: [],
    },
    {
      id: 'math-pr-ch8',
      title: '概率论与数理统计 · 假设检验',
      status: 'coming_soon',
      description: '假设检验的基本思想、单个及两个正态总体的假设检验。',
      lessons: [],
    },
  ],
}
